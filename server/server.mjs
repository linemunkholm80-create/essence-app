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

// ---------- server ----------
const client = new Anthropic();
function cors(req, res) {
  const o = req.headers.origin;
  if (o && ORIGINS.includes(o)) { res.setHeader('Access-Control-Allow-Origin', o); res.setHeader('Vary', 'Origin'); }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS'); res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}
const readBody = req => new Promise((ok, bad) => { let b = ''; req.on('data', c => { b += c; if (b.length > 200000) { bad(new Error('too big')); req.destroy(); } }); req.on('end', () => ok(b)); req.on('error', bad); });

http.createServer(async (req, res) => {
  cors(req, res);
  if (req.method === 'OPTIONS') { res.writeHead(204).end(); return; }
  if (req.method === 'GET') { res.writeHead(200, { 'Content-Type': 'text/plain' }).end('Essence chat is running'); return; }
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
  if (process.env.CHAT_CODE && String(body.code || '') !== process.env.CHAT_CODE) { send('error', { message: 'The chat is private for now. Enter the access code under Profile.', code: 'locked' }); res.end(); return; }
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
