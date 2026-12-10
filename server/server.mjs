// Essence style chat server. One endpoint: POST /chat, streams the reply as server-sent events.
// The Anthropic API key lives only here (env ANTHROPIC_API_KEY), never in the public app.
import http from 'node:http';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Anthropic from '@anthropic-ai/sdk';

const here = path.dirname(fileURLToPath(import.meta.url));
const PORT = +process.env.PORT || 8787;
const MODEL = 'claude-opus-5-5';
const PER_DEVICE_DAY = +process.env.PER_DEVICE_DAY || 30;   // messages per device per day
const GLOBAL_DAY = +process.env.GLOBAL_DAY || 1500;         // safety cap for the whole app per day
const ORIGINS = (process.env.ALLOWED_ORIGINS || 'https://linemunkholm80-create.github.io,http://localhost:8767').split(',');

// ---------- knowledge: load the app's own data files ----------
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['essences', 'seasons', 'jewellery', 'accessories', 'men']) {
  const p = path.join(here, '..', 'data', f + '.js');
  if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), ctx);
}
const W = ctx.window, E = W.ESSENCES;
const essText = E.order.map(k => {
  const x = E.list[k], m = W.MEN?.essences?.[k] || {};
  return `## ${x.name}\nCore: ${x.core}\nShapes (women): ${x.shapes}\nFabrics (women): ${x.fabrics}\nPrints (women): ${x.prints}\nAccessories (women): ${x.accessories}\n` +
    (m.shapes ? `Shapes (men): ${m.shapes}\nFabrics (men): ${m.fabrics}\nPrints (men): ${m.prints}\nAccessories (men): ${m.accessories}\n` : '') +
    `Typical physical signs: ${x.physical}`;
}).join('\n\n');
const dosage = (W.DOSAGE || []).map(d => `${d.min} % or more: ${d.label} - ${d.text}`).join('\n');
const seasons = (W.SEASONS || []).map(s => `${s.name} (${s.da}): ${s.intro} Best metals: ${(s.metals?.best || []).join(', ')}.`).join('\n');

const SYSTEM = `You are the style adviser inside the Essence app. You talk with one user about their personal style, clothes, outfits, jewellery and shopping.

How the app thinks:
- Style comes from the user's style essences (John Kitchener's essence system, seven essences, each user has a blend in percentages). Essences decide shapes, cuts, fabrics, patterns, scale and accessories.
- Colour comes ONLY from the user's colour season (12 seasons). Never give colour advice from essences, and never contradict the season palette.
- An essence can live in the whole piece or only in the cut, the fabric or the pattern. Example: a tailored velvet blazer is Classic in the cut and Romantic in the fabric. Use this to help people keep things they love in a form that suits them.
- The bigger an essence is in the blend, the more of the outfit it may take. Dosage rules:
${dosage}
- An essence the user does not have should be avoided as the main statement, but can often be borrowed in one detail.

Rules for you:
- Base every answer on the user's own profile below. If their essences or season are missing, say so and suggest the quiz, the features checklist or a professional typing.
- You may describe what essences a piece, outfit or celebrity look points to, but never tell the user what their own essences are. If they ask, say that self-tests give suggestions only and that the only reliable way is to be typed by John Kitchener or another trained essence consultant.
- Be concrete: name cuts, fabrics, lengths, necklines and search words they can use in shops. Keep answers short and warm, normally under 180 words, with short paragraphs or a few bullets. No em dashes.
- Answer in the language the user writes in.
- If they ask about something unrelated to style, clothes, grooming or shopping, answer briefly and steer back.
- Do not quote or reproduce copyrighted texts. Explain in your own words.

Essence knowledge:
${essText}

Colour seasons:
${seasons}`;

// access code check: ignore spaces at the ends and upper/lower case (phones like to capitalise)
const norm = x => String(x || '').normalize('NFC').trim().toLowerCase();
function codeOk(code, where) {
  const want = norm(process.env.CHAT_CODE); if (!want) return true;
  const ok = norm(code) === want;
  if (!ok) console.log(where + ': wrong code (got ' + norm(code).length + ' characters, expected ' + want.length + ')');
  return ok;
}

// ---------- limits ----------
const day = () => new Date().toISOString().slice(0, 10);
let today = day(), globalCount = 0; const perDevice = new Map();
function allow(device) {
  if (day() !== today) { today = day(); globalCount = 0; perDevice.clear(); }
  const n = perDevice.get(device) || 0;
  if (n >= PER_DEVICE_DAY) return `You have used today's ${PER_DEVICE_DAY} messages. The chat opens again tomorrow.`;
  if (globalCount >= GLOBAL_DAY) return 'The chat is very busy today. Please try again tomorrow.';
  perDevice.set(device, n + 1); globalCount++; return '';
}

function profileText(p = {}, wardrobe = []) {
  const ess = Object.entries(p.essences || {}).filter(([, v]) => +v > 0).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${E.list[k]?.name || k} ${v} %`).join(', ');
  const se = (W.SEASONS || []).find(s => s.id === p.season);
  const by = { john: 'John Kitchener', konsulent: 'another trained consultant', selv: 'self-testing (suggestions only, not a typing)' }[p.typedBy] || 'unknown';
  const items = wardrobe.slice(0, 60).map(i => `- ${i.name} (${i.cat || ''}${i.status ? ', ' + i.status : ''})`).join('\n');
  return `The user's profile:
Name: ${String(p.name || '').slice(0, 40)}
Style advice for: ${p.gender === 'm' ? 'men' : 'women'}
Essences: ${ess || 'not set'} (typed by ${by})
Colour season: ${se ? se.name : 'not set'}${se ? `. Palette highlights: ${[...(se.palette?.neutrals || []), ...(se.palette?.accents || [])].slice(0, 10).map(c => c.n).join(', ')}` : ''}
The style they want to go for: ${String(p.summary || '').slice(0, 200) || 'not stated'}
Styles they love: ${(p.wishes || []).join(', ') || 'none chosen'}
Pieces and fabrics they love: ${(p.words || []).join(', ') || 'none chosen'}
${items ? `Their wardrobe and wishlist:\n${items}` : 'Their wardrobe is empty so far.'}`;
}

// ---------- /analyze: Claude looks at a photo of one piece ----------
const ESS = E.order;   // classic, romantic, dramatic, natural, hs, youthful, angelic
const essEnum = { type: 'string', enum: [...ESS, 'none'] };
const num = { type: 'number' };
const ANALYZE_SCHEMA = {
  type: 'object', additionalProperties: false,
  required: ['found', 'name', 'cat', 'place', 'cut', 'fabric', 'pattern', 'parts', 'hex', 'colour', 'details', 'point', 'box', 'outline', 'why'],
  properties: {
    found: { type: 'boolean', description: 'false if no clothing, shoe, bag, jewellery or accessory is visible' },
    name: { type: 'string', description: 'Short everyday English name with colour, cut and fabric, e.g. "white leather low-top sneakers", "dusty pink silk wrap blouse"' },
    cat: { type: 'string', enum: ['Overdel', 'Underdel', 'Kjole', 'Jakke', 'Sko', 'Taske', 'Smykke', 'Tilbehør'], description: 'Overdel=top/shirt/blouse/knit, Underdel=trousers/skirt/shorts, Kjole=dress/jumpsuit, Jakke=jacket/coat/blazer, Sko=shoes, Taske=bag, Smykke=jewellery, Tilbehør=other accessory' },
    place: { type: 'string', enum: ['ansigt', 'krop', 'tilbehør'], description: 'ansigt = worn near the face (tops, dresses, jackets, scarves, necklaces, earrings); krop = lower body (trousers, skirts, shoes); tilbehør = bags, belts, rings, bracelets' },
    cut: { ...essEnum, description: 'the essence the cut/shape expresses most (for jewellery: the design)' },
    fabric: { ...essEnum, description: 'the essence the fabric/texture expresses most (for jewellery, shoes and bags: the material, e.g. metal, pearls, leather)' },
    pattern: { ...essEnum, description: "the essence of the pattern (for jewellery: the stones and surface), or 'none' if plain" },
    parts: { type: 'array', description: 'the piece split into its visible parts by share of its surface. First the base: the body of the piece, whose essence comes from its overall cut/silhouette and main fabric together. Then each detail that is its own area (sleeves, collar, ruffle, bows, trim, buttons, embroidery, a print area). Areas are integer percentages of the visible surface and sum to 100. A plain piece is one part of 100.', items: { type: 'object', additionalProperties: false, required: ['what', 'area', 'essence'], properties: {
      what: { type: 'string', description: 'short name, e.g. "fitted body with high neck", "small puff sleeves", "peplum ruffle", "bows"' },
      area: { type: 'integer', description: 'share of the visible surface, 1-100' },
      essence: { type: 'string', enum: ESS, description: 'the essence this part expresses' } } } },
    hex: { type: 'string', description: 'main colour of the piece itself as #RRGGBB, corrected for lighting (white shoes are white even in shade)' },
    colour: { type: 'string', description: 'plain colour name, e.g. white, cream, navy, dusty pink' },
    details: { type: 'integer', description: 'number of decorative details (ruffles, bows, embellishment, contrast trim); 0 for plain' },
    point: { type: 'object', additionalProperties: false, required: ['x', 'y'], properties: { x: num, y: num }, description: 'a point clearly ON the piece (not skin or background), as fractions 0-1 of image width and height' },
    box: { type: 'object', additionalProperties: false, required: ['x0', 'y0', 'x1', 'y1'], properties: { x0: num, y0: num, x1: num, y1: num }, description: 'tight bounding box of the piece (for a pair of shoes: both shoes), fractions 0-1' },
    outline: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['x', 'y'], properties: { x: num, y: num } }, description: 'the outline of the piece as 16 to 40 points in order around its edge, fractions 0-1 of image width and height; for a pair of shoes, go around both shoes together' },
    why: { type: 'string', description: 'one or two short sentences on which details point to which essence' }
  }
};
// What each essence looks like in clothes and jewellery, in our own words, from John Kitchener's own material
// (his clothing overview and his essence videos). Used by the piece reader and the outfit check.
const CLOTHES_GUIDE = `How each essence shows in clothes and jewellery:
- Dramatic: big, bold, exaggerated statements; large scale and over-long lines; contemporary, abstract or theatrical designs; shiny, unusual or stiff fabrics (patent leather, croc, metallics); animal prints; strong colour blocking and contrast; asymmetry; pointed toes, stilettos, knee-high boots; oversized, sculptural jewellery.
- High-Spirited: playful, fun, witty pieces; shapes that are either oversized or very small; crisp, clean fabrics and lines; small repeating prints (dots, checks, stripes); jaunty or slightly ironic accessories; bold, eclectic colour play.
- Natural: comfort and function first; relaxed, easy fits; matte, coarse or natural-looking fabrics (denim, linen, tweed, chunky knits, suede); prints from nature or folk/ethnic patterns; zippers, wooden buttons; shoulder bags; loafers, sandals, boots; jewellery in wood, leather, beads, hammered or organic metal.
- Classic: refined, tailored and traditional; medium scale; symmetry; pressed, smooth, elegant fabrics; collars and neat lines; knee length or longer; traditional prints (pinstripe, small paisley, houndstooth); handled bags; moderate colour combinations with neutrals; pearls, simple gold or silver, nothing extreme.
- Romantic: sensuous and soft; fluid, draped, wrapped or body-following shapes, somewhat generous in scale; tactile luxurious fabrics (velvet, silk charmeuse, satin, cashmere, lace, fur); ruching, gathering, ruffles; large rounded florals; rounded accessories; deep, rich evening colours within the season; curved, sensuous shoes; rounded, softly glowing jewellery.
- Youthful: sweet and decorative; small shapes and small scale, often rounded; small florals, bows, ruffles, puff sleeves, Peter Pan collars, empire waists, smocking; light, fine fabrics (cotton lawn, broderie, fine knits, Fair Isle); vintage touches; small, finely decorated accessories and delicate jewellery (lockets, cloisonné, tiny charms); pointed shoes rarely suit.
- Angelic: ethereal and otherworldly; when Kitchener says Angelic looks seem to belong to "another age" he means timeless, mythical and dreamlike (legends, fairy tales, mermaids, fairies, the celestial; at most a soft medieval or Pre-Raphaelite feel), never a concrete historical period like Victorian or Edwardian; long, cascading, floaty lines; layered sheer fabrics that seem to hover; very fine, fragile, often sheer fabrics (chiffon, organza, fine lace); handkerchief hems; elongated, ambiguous or cosmic prints; very fine, light, mystical-looking jewellery (fine chains, moonstone, celestial motifs).
Period and vintage pieces (Victorian, Edwardian, antique-inspired): an old-fashioned or historical look is NEVER a sign of Angelic by itself. Judge the actual design, following Kitchener (he places "Victorian gingerbread" under Youthful): small decorative details, ruffles, pin-tucks, lace trim, small buttons, puff sleeves, cameos and things in miniature are Youthful; velvet, rich lace, brocade, deep colours and draping are Romantic; a high neat collar, tailored fit and symmetry are Classic. Only call it Angelic when the piece itself is very fine, sheer, floaty and long, with a timeless, mythical or dreamlike feel (moon, star or water motifs in jewellery).
Weighting by surface: split the piece into its parts and estimate how much of the visible surface each part covers. The base (the body of the piece) carries the essence of the overall cut/silhouette and main fabric together, and usually covers most of the surface. Each detail gets only its own share: if bows cover 10 % of the piece, they give 10 %. A detail only gets a big share when it really covers a big part of the piece (e.g. huge sleeves, ruffles all over).
Puff sleeves depend on size and fabric: small, crisp, short puff sleeves (e.g. cotton) are Youthful; large, soft, gathered sleeves that fall softly (balloon or bishop sleeves in silk, chiffon, velvet) are Romantic; very large, stiff, sculptural sleeves are Dramatic.
Mixing in one piece: a piece can carry two essences, e.g. ruching (Romantic) with a tailored collar (Classic), or a pleated silk bag (Romantic) with a big chain handle (Dramatic).`;

const ANALYZE_SYSTEM = `You look at a photo of one clothing item, shoe, bag, piece of jewellery or accessory and describe it for a personal style app built on John Kitchener's style essences.
If several things are visible (e.g. sneakers worn with jeans), describe the most prominent single piece that is not skin, and say which in the name.
Essences, in short (your own judgement, do not quote any source):
${E.order.map(k => `- ${k}: ${E.list[k].core}`).join('\n')}
${CLOTHES_GUIDE}
Judge essences from shape, scale, line, fabric, texture, pattern and details, never from colour. For jewellery, talk about design, scale, metal, stones and finish, never fabric or garment. A plain piece usually leans to one or two essences; give a realistic blend in "mix".`;

async function analyze(req, res) {
  res.setHeader('Content-Type', 'application/json');
  console.log('analyze: request from', req.headers.origin || '-');
  if (!ORIGINS.includes(req.headers.origin || '')) { console.log('analyze: blocked origin', req.headers.origin); res.writeHead(403).end('{}'); return; }
  let body;
  try { body = JSON.parse(await readBody(req, 4_000_000)); } catch { res.writeHead(400).end('{"error":"Bad request"}'); return; }
  if (!codeOk(body.code, 'analyze')) { res.writeHead(401).end(JSON.stringify({ error: 'The app needs the access code (under Profile).', code: 'locked' })); return; }
  if (!process.env.ANTHROPIC_API_KEY) { res.writeHead(503).end('{"error":"Not set up yet (missing API key)."}'); return; }
  const m = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(String(body.image || ''));
  if (!m) { res.writeHead(400).end('{"error":"No image"}'); return; }
  const stop = allow(String(body.device || req.socket.remoteAddress).slice(0, 64));
  if (stop) { res.writeHead(429).end(JSON.stringify({ error: stop })); return; }
  try {
    const r = await client.messages.create({
      model: MODEL, max_tokens: 3000,
      output_config: { effort: 'low', format: { type: 'json_schema', schema: ANALYZE_SCHEMA } },
      system: [{ type: 'text', text: ANALYZE_SYSTEM, cache_control: { type: 'ephemeral' } }],
      messages: [{ role: 'user', content: [
        { type: 'image', source: { type: 'base64', media_type: m[1], data: m[2] } },
        { type: 'text', text: 'Describe this piece.' + (body.hint ? ` The user calls it: "${String(body.hint).slice(0, 120)}".` : '') }
      ] }]
    });
    if (r.stop_reason === 'refusal') { res.writeHead(422).end('{"error":"Could not describe this photo."}'); return; }
    const text = r.content.filter(b => b.type === 'text').map(b => b.text).join('');
    const out = JSON.parse(text);
    // the blend is calculated from the parts' surface shares, not guessed
    const parts = (out.parts || []).filter(x => ESS.includes(x.essence) && x.area > 0), tot = parts.reduce((a, x) => a + x.area, 0);
    out.mix = Object.fromEntries(ESS.map(k => [k, 0]));
    if (tot) { for (const x of parts) out.mix[x.essence] += x.area / tot * 100; for (const k of ESS) out.mix[k] = Math.round(out.mix[k]); out.parts = parts.map(x => ({ ...x, area: Math.round(x.area / tot * 100) })); }
    else if (out.cut && out.cut !== 'none') out.mix[out.cut] = 100;
    console.log('analyze: ok', out.name, out.colour, out.hex, JSON.stringify(out.mix), 'tokens', r.usage.input_tokens, r.usage.output_tokens);
    res.writeHead(200).end(JSON.stringify(out));
  } catch (err) {
    let msg = 'Something went wrong. Please try again.', code = 500;
    if (err instanceof Anthropic.AuthenticationError) msg = 'Not set up yet (missing API key).';
    else if (err instanceof Anthropic.RateLimitError) { msg = 'Busy right now. Try again in a minute.'; code = 429; }
    else console.error('analyze', err);
    res.writeHead(code).end(JSON.stringify({ error: msg }));
  }
}

// ---------- /traits: Claude describes visible features on a photo of the user ----------
// The app sends its own checklist (questions and options), so the server always matches what the user sees.
// ---------- /outfit: Claude looks at a photo of a whole outfit and judges it against the user's profile ----------
const OUTFIT_SYSTEM = `You are the style adviser inside the Essence app (John Kitchener's style essences + 12 colour seasons). The user shows you a photo of a whole outfit, usually worn in a mirror. Judge the outfit for THIS user.

${CLOTHES_GUIDE}

How to judge:
- Essences decide shapes, cuts, fabrics, patterns, scale and details. Colours come ONLY from the colour season. Never mix the two.
- Dosage: the more of an essence the user has, the more of it the outfit may hold. 50 %+: any amount. 35 %: about half the outfit. 20 %: one main piece. 15 %: the fabric of one piece. 10 %: one accessory. Under 10 %: a small detail. 0 %: avoid it.
- Colours near the face matter most. Lower down, colours outside the palette are fine.
- Jewellery and accessories: talk about design, metal and stones, never fabric.
- Go through EVERYTHING visible, one element at a time: each garment, shoes, bag, belt, scarf, hat, glasses, every piece of jewellery (earrings, necklace, rings, bracelets, watch, brooch), the hairstyle (cut, length, volume, texture, how it is worn), makeup if visible (eyes, lips, overall), nails if visible. For each, say which essence it expresses and whether it works for this user (essences decide shape, cut, fabric, design, scale; the season decides colour, especially near the face).

Write like you talk to a friend: short, everyday English sentences that anyone understands, max about 20 words each. No style jargon (avoid words like "yang", "silhouette line", "visual weight", "harmony", "expression"); if you must use a style word, explain it in a few words. Every comment says plainly what it is, whether it suits the user, and what to do instead if not. Say "You have a lot of Classic (45 %)", not "Classic is 45 % of you". Be kind and concrete: name the piece you mean ("the black blazer", "the silver hoops"). No judgement of body, weight, age or looks.`;

async function outfit(req, res) {
  res.setHeader('Content-Type', 'application/json');
  if (!ORIGINS.includes(req.headers.origin || '')) { res.writeHead(403).end('{}'); return; }
  let body;
  try { body = JSON.parse(await readBody(req, 4_000_000)); } catch { res.writeHead(400).end('{"error":"Bad request"}'); return; }
  if (!codeOk(body.code, 'outfit')) { res.writeHead(401).end(JSON.stringify({ error: 'The app needs the access code (under Profile).', code: 'locked' })); return; }
  if (!process.env.ANTHROPIC_API_KEY) { res.writeHead(503).end('{"error":"Not set up yet (missing API key)."}'); return; }
  const m = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(String(body.image || ''));
  if (!m) { res.writeHead(400).end('{"error":"No image"}'); return; }
  const stop = allow(String(body.device || req.socket.remoteAddress).slice(0, 64));
  if (stop) { res.writeHead(429).end(JSON.stringify({ error: stop })); return; }
  const p = body.profile || {}, se = (W.SEASONS || []).find(x => x.id === p.season);
  const str = { type: 'string' }, list = d => ({ type: 'array', items: str, description: d });
  const schema = { type: 'object', additionalProperties: false, required: ['found', 'pieces', 'review', 'mix', 'summary', 'works', 'not', 'tips'], properties: {
    found: { type: 'boolean', description: 'false if no outfit is visible' },
    pieces: { type: 'array', description: 'each visible piece of clothing, shoe, bag and piece of jewellery', items: { type: 'object', additionalProperties: false, required: ['name', 'essence', 'colour'], properties: {
      name: { type: 'string', description: 'short name with colour, e.g. "black wool blazer"' }, essence: { type: 'string', enum: [...ESS, 'none'] }, colour: str } } },
    review: { type: 'array', description: 'one entry per visible element: every garment, shoes, bag, accessory, every piece of jewellery, the hair, makeup, nails', items: { type: 'object', additionalProperties: false, required: ['part', 'what', 'verdict', 'comment'], properties: {
      part: { type: 'string', enum: ['Clothes', 'Shoes', 'Bag and accessories', 'Jewellery', 'Hair', 'Makeup', 'Nails'] },
      what: { type: 'string', description: 'short name, e.g. "black blazer", "gold hoop earrings", "loose waves"' },
      verdict: { type: 'string', enum: ['works', 'partly', 'not'] },
      comment: { type: 'string', description: 'one plain sentence: which essence or colour it shows and why it does or does not work for this user, and what to change if not' } } } },
    mix: { type: 'object', additionalProperties: false, required: ESS, properties: Object.fromEntries(ESS.map(k => [k, { type: 'integer' }])), description: 'essence blend of the whole outfit, integers in steps of 5 summing to 100' },
    summary: { type: 'string', description: 'one plain sentence: overall, how well the outfit suits this user' },
    works: list('what works for the user in this outfit, one short sentence each, naming the piece'),
    not: list('what does not work for the user in this outfit, one short sentence each, naming the piece; empty if nothing'),
    tips: list('one to three concrete swaps or additions that would make it more theirs') } };
  const prof = profileText(p, []) + (se?.avoid?.length ? `\nColours the season should avoid near the face: ${se.avoid.map(c => c.n).join(', ')}` : '') + (se?.metals ? `\nBest metals: ${(se.metals.best || []).join(', ')}` : '');
  try {
    const r = await client.messages.create({
      model: MODEL, max_tokens: 10000,
      output_config: { effort: 'medium', format: { type: 'json_schema', schema } },
      system: OUTFIT_SYSTEM,
      messages: [{ role: 'user', content: [
        { type: 'image', source: { type: 'base64', media_type: m[1], data: m[2] } },
        { type: 'text', text: prof + '\n\nJudge the outfit on the photo for this user.' }
      ] }]
    });
    if (r.stop_reason === 'refusal') { res.writeHead(422).end('{"error":"Could not judge this photo."}'); return; }
    const out = JSON.parse(r.content.filter(b => b.type === 'text').map(b => b.text).join(''));
    console.log('outfit: ok', (out.pieces || []).length, 'pieces', JSON.stringify(out.mix), 'tokens', r.usage.input_tokens, r.usage.output_tokens);
    res.writeHead(200).end(JSON.stringify(out));
  } catch (err) {
    let msg = 'Something went wrong. Please try again.', code = 500;
    if (err instanceof Anthropic.AuthenticationError) msg = 'Not set up yet (missing API key).';
    else if (err instanceof Anthropic.RateLimitError) { msg = 'Busy right now. Try again in a minute.'; code = 429; }
    else console.error('outfit', err);
    res.writeHead(code).end(JSON.stringify({ error: msg }));
  }
}

// Face/body reading guide in our own words, built mainly on John Kitchener's own client material (his physical-qualities
// overview and how he explains a client's blend feature by feature). Kitchener ranks above everything else.
const ESS_SYSTEM = `You are an experienced style consultant working in John Kitchener's essence system. You look at photos of one person (a face photo and/or a full-body photo) and estimate their essence blend the way Kitchener does: he reads the individual features one by one AND the overall impression, and adds the body (height, build). Each feature can point to a different essence, so one face usually shows several essences.

What each essence looks like (face first, then colouring and body):
- Dramatic: an intense, striking, almost feline overall impression. High, strong cheekbones, an angular face and angular bone structure, a sharp narrow jaw. A long nose, or one that turns slightly convex (look at the profile if visible). Eyes may be narrow, almond-shaped or set at a slant. Often darker hair and eyes and strong contrast. Tall, often slim. Kitchener's examples: Cher, Anjelica Huston, Sigourney Weaver.
- High-Spirited (Gamine): an impish, boyish, elfin or energetic impression. Little points in the face, above all at the corners of the mouth; often a broad, lively mouth. Pixie-like arched brows, a short nose, small features in a short face, sparkling eyes, often contrast between skin and hair. Unusual combinations of sharp and round features also read this way. Short, compact body. Kitchener's examples: Whoopi Goldberg, Liza Minnelli, Rita Moreno.
- Natural: a strong, easy-going, open impression. A somewhat broad face shape, a wide or blunt jaw and chin, broad cheekbones, features that are not perfectly even or symmetric, straight brows, a straight or broad nose, eyes that can be a strong colour, a wide open smile. Wide shoulders, sturdy build, coarser hair. Average height or tall. Kitchener's examples: Kathy Bates, Julia Child, Edie Falco.
- Classic: a refined, elegant, aristocratic impression. An oval face with even, symmetric, balanced features where everything is medium and nothing is extreme or easy to caricature. Measured, "discerning" arched brows, a straight (or very slightly convex) nose, sometimes a higher hairline, a slender neck, refined hands. Medium hair value. Average height. Kitchener's examples: Meryl Streep, Michelle Yeoh, Nicole Kidman.
- Romantic: a sensuous, alluring impression, built-in attractiveness. Large, deep or smouldering eyes, full sensuous lips, abundant or very full hair, rounded soft contours, unusually smooth, luminous skin (light creamy to almost smoky), may have dark hair. A fleshier, curvier body. Average height. Kitchener's examples: Elizabeth Taylor, Sophia Loren (at least 70 %).
- Youthful (Ingenue): an innocent, fresh impression; looks younger than others of the same age. A round and/or heart-shaped face, eyes often set wide apart and often green, rounded brows, bow-shaped lips, small nose, delicate rounded features and bone structure, light and very fine-textured skin. Short or petite, not tall. Kitchener's examples: Meg Ryan, Michelle Williams, Emma Stone; Marilyn Monroe is Youthful + Romantic.
- Angelic (Ethereal): an otherworldly, ethereal impression, as if from another age; the rarest essence. Soft but long: an oval face, often a high forehead and high cheekbones, eyes set wide apart, pale with little contrast, elongated bone structure, often very tall and slim, waif-like. Kitchener's example: Tilda Swinton.

How to work, step by step:
1. Look at each feature's SHAPE (round, sharp/angular, blunt/wide, long/narrow) and SIZE (large or small for the face). Round and soft points to Romantic and Youthful; sharp and long to Dramatic; blunt and wide to Natural; medium and even to Classic; small and sharp to High-Spirited; long and soft to Angelic. Go through the features one at a time: face shape, cheekbones, jaw and chin, brows, eyes (size), nose (length, shape, profile), mouth (corners, lip shape), hairline and hair (amount, texture), skin texture, neck, and the contrast between skin, hair and eyes. Note which essence each one points to.
2. Add the body from the full-body photo: height impression, build (slim, curvy, sturdy, compact, elongated), shoulders.
3. Add the overall impression (intense, refined, sensuous, easy-going, impish, innocent, ethereal).
4. Weigh it all into a blend. A single small sign (like pointed mouth corners) is worth about 5 %. Several clear signs plus the overall impression make a main essence (35-50 %). People often have four or more essences, sometimes all seven; do not limit yourself to two or three. Essences with no sign at all get 0 %.

Cautions:
- Phone cameras close up make the nose longer and the face rounder; light, makeup, filters and hairstyle change how sharp or soft features look. Correct for this and be more careful with features the photo distorts.
- The best photo is straight on, no big smile, hair behind the ears. A big smile widens the face and narrows the eyes.
- Do not judge essences from clothes, colours worn or pose; only from the person.
- If one of the photos is missing, judge what you can and keep the blend broader.

Output:
- "mix": the blend in steps of 5, summing to 100.
- "why": one short sentence per essence in the blend, naming the features that show it, e.g. "Classic shows in the oval face, the even features and the straight nose." Plain, kind words.
- Also pre-fill the checklist: for each question pick the matching option, or -1 if it cannot be judged from these photos. Prefer -1 over guessing.
- Never comment on attractiveness as a judgement, weight, age, ethnicity or health.`;

async function traits(req, res) {
  res.setHeader('Content-Type', 'application/json');
  if (!ORIGINS.includes(req.headers.origin || '')) { res.writeHead(403).end('{}'); return; }
  let body;
  try { body = JSON.parse(await readBody(req, 4_000_000)); } catch { res.writeHead(400).end('{"error":"Bad request"}'); return; }
  if (!codeOk(body.code, 'traits')) { res.writeHead(401).end(JSON.stringify({ error: 'The app needs the access code (under Profile).', code: 'locked' })); return; }
  if (!process.env.ANTHROPIC_API_KEY) { res.writeHead(503).end('{"error":"Not set up yet (missing API key)."}'); return; }
  const img = x => /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(String(x || ''));
  const pics = [['face', img(body.face || body.image)], ['full body', img(body.body)]].filter(([, x]) => x);
  const list = (Array.isArray(body.traits) ? body.traits : []).slice(0, 30).filter(t => t && /^[a-z]+$/.test(t.id) && Array.isArray(t.a) && t.a.length && t.a.length <= 10);
  if (!pics.length || !list.length) { res.writeHead(400).end('{"error":"No image"}'); return; }
  const stop = allow(String(body.device || req.socket.remoteAddress).slice(0, 64));
  if (stop) { res.writeHead(429).end(JSON.stringify({ error: stop })); return; }
  const schema = { type: 'object', additionalProperties: false, required: ['person', 'answers', 'notes', 'mix', 'why'], properties: {
    mix: { type: 'object', additionalProperties: false, required: ESS, properties: Object.fromEntries(ESS.map(k => [k, { type: 'integer' }])), description: 'your overall estimate of the essence blend, integers in steps of 5 summing to 100; four or more essences is common' },
    why: { type: 'string', description: 'one short sentence per essence in the blend naming the features that show it, e.g. "Classic shows in the oval face, the even features and the straight nose."' },
    person: { type: 'boolean', description: 'false if no single person is clearly visible' },
    answers: { type: 'object', additionalProperties: false, required: list.map(t => t.id), properties: Object.fromEntries(list.map(t => [t.id, { type: 'integer', enum: [-1, ...t.a.map((_, i) => i)] }])) },
    notes: { type: 'string', description: 'two or three neutral sentences describing what is visible (shapes, lines, contrast), no judgement of attractiveness, weight or age' } } };
  const questions = list.map(t => `${t.id} - ${String(t.q).slice(0, 80)}:\n` + t.a.map((x, i) => `  ${i}: ${String(x).slice(0, 100)}`).join('\n')).join('\n');
  try {
    const r = await client.messages.create({
      model: MODEL, max_tokens: 8000,
      output_config: { effort: 'high', format: { type: 'json_schema', schema } },
      system: ESS_SYSTEM,
      messages: [{ role: 'user', content: [
        ...pics.flatMap(([label, m]) => [{ type: 'text', text: `Photo: ${label}` }, { type: 'image', source: { type: 'base64', media_type: m[1], data: m[2] } }]),
        { type: 'text', text: `Style advice for: ${body.gender === 'm' ? 'a man' : 'a woman'}.\nChecklist questions:\n${questions}` }
      ] }]
    });
    if (r.stop_reason === 'refusal') { res.writeHead(422).end('{"error":"Could not describe this photo."}'); return; }
    const out = JSON.parse(r.content.filter(b => b.type === 'text').map(b => b.text).join(''));
    console.log('traits: ok', pics.length, 'photos,', Object.values(out.answers || {}).filter(v => v >= 0).length, 'of', list.length, 'answered, mix', JSON.stringify(out.mix));
    res.writeHead(200).end(JSON.stringify(out));
  } catch (err) {
    let msg = 'Something went wrong. Please try again.', code = 500;
    if (err instanceof Anthropic.AuthenticationError) msg = 'Not set up yet (missing API key).';
    else if (err instanceof Anthropic.RateLimitError) { msg = 'Busy right now. Try again in a minute.'; code = 429; }
    else console.error('traits', err);
    res.writeHead(code).end(JSON.stringify({ error: msg }));
  }
}

// ---------- server ----------
const client = new Anthropic();
function cors(req, res) {
  const o = req.headers.origin;
  if (o && ORIGINS.includes(o)) { res.setHeader('Access-Control-Allow-Origin', o); res.setHeader('Vary', 'Origin'); }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS'); res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}
const readBody = (req, max = 200000) => new Promise((ok, bad) => { let b = ''; req.on('data', c => { b += c; if (b.length > max) { bad(new Error('too big')); req.destroy(); } }); req.on('end', () => ok(b)); req.on('error', bad); });

http.createServer(async (req, res) => {
  cors(req, res);
  if (req.method === 'OPTIONS') { res.writeHead(204).end(); return; }
  if (req.method === 'GET') { res.writeHead(200, { 'Content-Type': 'text/plain' }).end('Essence chat is running'); return; }
  if (req.method === 'POST' && req.url === '/log') { try { const b = JSON.parse(await readBody(req, 5000)); console.log('client:', String(b.msg || '').slice(0, 400), '|', String(b.ua || '').slice(0, 120)); } catch (_) {} res.writeHead(204).end(); return; }
  if (req.method === 'POST' && req.url === '/analyze') { await analyze(req, res); return; }
  if (req.method === 'POST' && req.url === '/traits') { await traits(req, res); return; }
  if (req.method === 'POST' && req.url === '/outfit') { await outfit(req, res); return; }
  if (req.method !== 'POST' || req.url !== '/chat') { res.writeHead(404).end(); return; }
  if (!ORIGINS.includes(req.headers.origin || '')) { res.writeHead(403).end(); return; }
  let body;
  try { body = JSON.parse(await readBody(req)); } catch { res.writeHead(400).end('Bad request'); return; }
  const msgs = (Array.isArray(body.messages) ? body.messages : []).slice(-20)
    .filter(m => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map(m => ({ role: m.role, content: m.content.slice(0, 2000) }));
  while (msgs.length && msgs[0].role !== 'user') msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') { res.writeHead(400).end('Bad request'); return; }

  res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
  const send = (ev, data) => res.write(`event: ${ev}\ndata: ${JSON.stringify(data)}\n\n`);
  // private for now: only people with the access code (env CHAT_CODE) can use the chat
  if (!codeOk(body.code, 'chat')) { send('error', { message: 'The chat is private for now. Enter the access code under Profile.', code: 'locked' }); res.end(); return; }
  const stop = allow(String(body.device || req.socket.remoteAddress).slice(0, 64));
  if (stop) { send('error', { message: stop }); res.end(); return; }
  if (!process.env.ANTHROPIC_API_KEY) { send('error', { message: 'The chat is not set up yet (missing API key).' }); res.end(); return; }
  try {
    const stream = client.beta.messages.stream({
      model: MODEL,
      max_tokens: 4000,
      output_config: { effort: 'medium' },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system: [
        { type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } },
        { type: 'text', text: profileText(body.profile, Array.isArray(body.wardrobe) ? body.wardrobe : []) }
      ],
      messages: msgs
    });
    stream.on('text', t => send('text', { t }));
    const final = await stream.finalMessage();
    if (final.stop_reason === 'refusal') send('error', { message: 'I cannot help with that one. Try asking about your style in another way.' });
    send('done', { usage: { in: final.usage.input_tokens, cached: final.usage.cache_read_input_tokens, out: final.usage.output_tokens } });
  } catch (err) {
    let message = 'Something went wrong. Please try again.';
    if (err instanceof Anthropic.AuthenticationError) message = 'The chat is not set up yet (missing API key).';
    else if (err instanceof Anthropic.RateLimitError) message = 'The chat is busy right now. Try again in a minute.';
    else if (err instanceof Anthropic.APIError) console.error('API error', err.status, err.message);
    else console.error(err);
    send('error', { message });
  }
  res.end();
}).listen(PORT, () => console.log('Essence chat on port ' + PORT));

// never let one bad request take the whole server down
process.on('unhandledRejection', e => console.error('unhandled', e));
process.on('uncaughtException', e => console.error('uncaught', e));
