// Advice engine: everything is worked out from the user's essences + colour season.
(function () {
  const E = () => window.ESSENCES, S = () => window.SEASONS || [];

  // ---------- colours ----------
  function hexRgb(h) { h = (h || '#000').replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function rgbHex(r, g, b) { return '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase(); }
  function lab(hex) {
    let [r, g, b] = hexRgb(hex).map(v => { v /= 255; return v > 0.04045 ? ((v + 0.055) / 1.055) ** 2.4 : v / 12.92; });
    let x = (r * 0.4124 + g * 0.3576 + b * 0.1805) / 0.95047, y = r * 0.2126 + g * 0.7152 + b * 0.0722, z = (r * 0.0193 + g * 0.1192 + b * 0.9505) / 1.08883;
    const f = t => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
    x = f(x); y = f(y); z = f(z);
    return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
  }
  function dE(a, b) { const A = lab(a), B = lab(b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); }
  function season(id) { return S().find(s => s.id === id) || null; }
  function allColors(se) { if (!se) return []; const p = se.palette; return ['neutrals', 'lights', 'mids', 'accents', 'darks'].flatMap(g => (p[g] || []).map(c => ({ ...c, g }))); }
  function nearest(hex, list) { let best = null, d = 1e9; for (const c of list) { const x = dE(hex, c.h); if (x < d) { d = x; best = c; } } return { c: best, d }; }

  // ---------- essences ----------
  function sorted(ess) { return E().order.map(k => [k, +ess?.[k] || 0]).sort((a, b) => b[1] - a[1]); }
  function dosage(p) { return window.DOSAGE.find(d => p >= d.min); }
  function formula(profile) {
    return sorted(profile.essences).filter(([, p]) => p > 0).map(([k, p]) => ({ k, p, info: E().list[k], dose: dosage(p) }));
  }
  function avoids(profile) { return sorted(profile.essences).filter(([, p]) => p === 0).map(([k]) => ({ k, info: E().list[k] })); }

  // ---------- assessing a piece of clothing ----------
  // item: {essence, hex, place: 'ansigt'|'krop'|'tilbehør', details, flags:{}}
  // What the three parts of a piece are called: clothes have cut/fabric/pattern, jewellery has design/material/stones.
  function partWords(cat) {
    if (cat === 'Smykke') return { cut: 'design', fabric: 'material', pattern: 'stones', hint: 'Add a word about the design or material, e.g. delicate, chunky, geometric, pearls, hammered gold.' };
    if (cat === 'Sko' || cat === 'Tilbehør') return { cut: 'shape', fabric: 'material', pattern: 'pattern', hint: 'Add a word about the shape or material, e.g. pointed, chunky, sleek, suede, patent leather.' };
    return { cut: 'cut', fabric: 'fabric', pattern: 'pattern', hint: 'Add a word about the cut or fabric, e.g. tailored, draped, oversized, velvet, linen.' };
  }
  // Plain-language "how much of this essence suits you", used in the piece assessment.
  // Plain-language "how much of this essence do you have, and what does that mean for this piece".
  function howMuch(n, p) {
    if (p >= 50) return `You are mostly ${n} (${p} %), so this suits you perfectly.`;
    if (p >= 35) return `You have a lot of ${n} (${p} %), so this suits you well.`;
    if (p >= 20) return `You have a good amount of ${n} (${p} %), so this suits you.`;
    if (p >= 15) return `You have some ${n} (${p} %), so this works. Wear it with pieces from your main essences.`;
    if (p >= 10) return `You only have a little ${n} (${p} %). A whole piece in this style can be too much, it works best as an accessory.`;
    return `You only have a touch of ${n} (${p} %). A whole piece in this style is too much, keep it to a small detail.`;
  }
  // how much of an essence you need to wear a whole piece of this kind in it (Kitchener: accessory 10-15 %, one garment 20-30 %, half the body 35-45 %)
  function needFor(cat) { return ['Smykke', 'Taske', 'Tilbehør', 'Sko'].includes(cat) ? 10 : cat === 'Kjole' ? 35 : 20; }
  function needKind(cat) { return ['Smykke', 'Taske', 'Tilbehør', 'Sko'].includes(cat) ? 'accessory' : cat === 'Kjole' ? 'dress' : 'garment'; }
  function verdict(item, profile) {
    const out = [], se = season(profile.season);
    const add = (lvl, t, no) => out.push({ lvl, t, no: !!no });   // no = goes under "what does not work" even if mild
    // An essence can sit in the whole piece, only in the cut, only in the fabric or only in the pattern.
    const PW = partWords(item.cat), parts = [['essence', PW.cut], ['fabricEss', PW.fabric], ['printEss', PW.pattern]].filter(([f]) => item[f]);
    const seen = new Set();
    // THE FORMULA (Kitchener's amounts): each part of the piece counts by how much of the piece it covers, times how much
    // of its essence you have compared with what this kind of piece needs: accessory 10 %, garment 20 %, dress 35 %.
    // Enough = counts fully, less = counts partly, none = counts 0. The sum is the piece's match with you.
    const need = needFor(item.cat), mixAll = itemMix(item), have = k => +profile.essences?.[k] || 0;
    const val = k => Math.min(1, have(k) / need);
    const match = Math.round(Object.entries(mixAll).reduce((a, [k, v]) => a + v * val(k), 0));
    const essLvl = !Object.keys(mixAll).length ? 'good' : match >= 90 ? 'good' : match >= 80 ? 'warn' : 'bad';
    const topK = Object.entries(mixAll).sort((a, b) => b[1] - a[1])[0]?.[0];
    const plist = Array.isArray(item.parts) ? item.parts : [];
    const capf = t => String(t).charAt(0).toUpperCase() + String(t).slice(1);
    const kind = needKind(item.cat);
    const whatOf = (k, v) => { const ps = plist.filter(x => x.essence === k); return ps.length ? ps.map(x => `${capf(x.what)} (${x.area} % of the piece)`).join(', ') : (v >= 100 ? 'The whole piece' : `${capf(parts.filter(([f]) => item[f] === k).map(([, r]) => r).join(' and ') || 'Part of it')} (${v} % of the piece)`); };
    for (const [k, v] of Object.entries(mixAll).sort((a, b) => b[1] - a[1])) {
      const info = E().list[k], p = have(k);
      if (!info || v <= 0) continue;
      if (p === 0) {
        // not one of your essences: always a red dot and a reminder for the outfit
        add('bad', `${whatOf(k, v)}: ${info.name}, which is not one of your essences.${essLvl === 'bad' ? (v >= 20 ? ` That is a big part of the piece, and the main reason it is not for you. ${info.avoidIf0}` : '') : ` If you keep the piece, keep it in mind when you put the rest of the outfit together: let the other pieces carry your own essences, with no more ${info.name}.`}`, true);
      } else if (p < need) {
        // one of your essences, but you have less than this kind of piece needs
        add('bad', `${whatOf(k, v)}: ${info.name}. ${p >= 20 ? `You have ${p} % ${info.name}: enough for a top or a jacket, but a whole dress in it is more ${info.name} than you carry. ` : `${info.name} is only a small part of you (${p} %), so ${kind === 'accessory' || v < 70 ? 'this much of it' : 'a whole piece in it'} is more ${info.name} than you carry. `}${p >= 20 ? '' : p >= 10 ? `Your ${info.name} fits better in an accessory: a bag, a belt or a scarf.` : `Keep ${info.name} to a small detail.`}`, true);
      } else {
        add('good', `${whatOf(k, v)}: ${info.name}. ${p < 20 ? `You have ${p} % ${info.name}, which is just right for ${kind === 'accessory' ? 'an accessory' : 'this'}.` : howMuch(info.name, p)}`);
      }
      out[out.length - 1].x = true; seen.add(k);
    }
    // the match and what kind of "good" this is
    const small = topK && have(topK) > 0 && have(topK) < 20 && have(topK) >= need;
    const allYou = Object.entries(mixAll).every(([k, v]) => v <= 0 || val(k) >= 1);
    const redParts = Object.entries(mixAll).filter(([k, v]) => v > 0 && val(k) < 1).map(([k, v]) => { const ps = plist.filter(x => x.essence === k); return ps.length ? ps.map(x => /^the /i.test(x.what) ? x.what : 'the ' + x.what).join(', ') : (v >= 100 ? 'the whole piece' : `the ${E().list[k].name} part`); }).join(' and ');
    if (Object.keys(mixAll).length) add(essLvl === 'good' ? 'good' : essLvl, essLvl === 'good'
      ? (allYou ? 'Everything in this piece is in your essences.' : `Almost everything in this piece is in your essences, apart from ${redParts}.`) + (small ? ` Wear it as your ${E().list[topK].name} piece: ${E().list[topK].name} is a small part of you (${have(topK)} %), so one ${E().list[topK].name} piece per outfit is enough.` : '')
      : essLvl === 'warn' ? `Most of this piece is in your essences, but not ${redParts}. Think it over.` : `Too much of this piece is not you, or is more than you carry: ${redParts}.`);
    const essLabel = essLvl === 'good' && small ? `Good choice as your ${E().list[topK].name} piece` : null;
    // How much of your essence this piece uses up for one outfit (Kitchener: accessory ~10 %, one garment ~20 %, a dress ~35 % of an outfit).
    // Only for pieces worth keeping, and only for essences that cover at least 10 % of the piece.
    if (essLvl !== 'bad') for (const [k, v] of Object.entries(mixAll).sort((a, b) => b[1] - a[1])) {
      const p = have(k), info = E().list[k];
      if (!info || !p || v < 10) continue;
      const used = need * v / 100, frac = used / p, nm = info.name;
      add('info', frac >= 0.9 ? `Budget: this piece uses all of your ${nm} (${p} %) for one outfit. Keep the rest of the outfit free of ${nm}.`
        : frac >= 0.6 ? `Budget: this piece uses most of your ${nm} (about ${Math.round(used)} of your ${p} %). Add only a touch more ${nm} in the rest of the outfit.`
        : frac >= 0.4 ? `Budget: this piece uses about half of your ${nm} (about ${Math.round(used)} of your ${p} %). There is room for one more ${nm} piece in the outfit.`
        : frac >= 0.25 ? `Budget: this piece uses about a third of your ${nm} (about ${Math.round(used)} of your ${p} %). There is room for more ${nm} in the outfit.`
        : `Budget: this piece uses only a little of your ${nm} (about ${Math.round(used)} of your ${p} %). There is plenty of room for more ${nm} in the outfit.`);
      out[out.length - 1].x = true;
    }
    if (!item.essence && !item.fabricEss && !item.printEss && !(item.mix && Object.keys(item.mix).length)) add('info', 'The app could not tell the essence from the name. ' + PW.hint);
    if (parts.length > 1 && new Set(parts.map(([f]) => item[f])).size > 1 && parts.every(([f]) => +profile.essences?.[item[f]] > 0))
      add('good', 'Good mix: two of your essences in one piece. That is an easy way to wear both.');
    for (const k of ['youthful', 'angelic', 'dramatic', 'romantic', 'natural', 'hs', 'classic']) {
      if (item.flags?.[k] && !(+profile.essences?.[k]) && !seen.has(k)) { add('bad', `The piece has ${E().list[k].name} touches, and ${E().list[k].name} is not one of your essences. Keep it in mind when you put the rest of the outfit together.`, true); out[out.length - 1].x = true; }
    }
    if (item.details >= 3) add('warn', `${item.details} decorative details on one piece is a lot. One or two is often better; keep the rest of the outfit plain.`, true);
    if (item.details >= 3) out[out.length - 1].x = true;   // advice only, never decides the verdict
    else if (item.details) add('good', `${item.details} decorative detail${item.details > 1 ? 's' : ''}, which is just right.`);
    if (item.hex && se) {
      const face = item.place === 'ansigt';
      const av = nearest(item.hex, se.avoid || []), pal = nearest(item.hex, allColors(se)), L = lab(item.hex)[0];
      if (av.c && av.d < 14 && av.d < pal.d) add(face ? 'bad' : 'ok', face ? `The colour is close to ${av.c.n.toLowerCase()}, which is hard for your season (${se.name}) near the face.${av.c.why ? ' It is ' + av.c.why.replace(/\.$/, '') + '.' : ''}` : `The colour is close to ${av.c.n.toLowerCase()}, which is hard for your season near the face, but fine lower down on the body like here.`);
      else if (pal.d < 12) add('good', `The colour is in your palette (${pal.c.n.toLowerCase()}), so it suits you.`);
      else if (pal.d < 22) add('ok', `The colour is near ${pal.c.n.toLowerCase()} from your palette, so it works.`);
      else add(face ? 'warn' : 'ok', `The colour is not in your palette (your nearest colour is ${pal.c.n.toLowerCase()}).${face ? ' Wear it lower down on the body, or put a colour from your palette near your face.' : ' Lower down on the body, that is fine.'}`);
      if (face && se.value > 0.3 && L < 28 && !out.some(o => o.lvl === 'bad' && o.t.startsWith('The colour'))) add('warn', `Very dark colours near the face are hard for your season (${se.name}). An open neckline and light jewellery help. ${se.black || ''}`);
    }
    const cover = {};
    for (const [k, p] of Object.entries(profile.essences || {})) if (+p > 0) cover[k] = Math.min(1, (need * (mixAll[k] || 0) / 100) / +p);
    const cnt = out.filter(o => !o.x), worst = essLvl === 'bad' || cnt.some(o => o.lvl === 'bad') ? 'bad' : essLvl === 'warn' || cnt.some(o => o.lvl === 'warn') ? 'warn' : 'good';
    // if something other than the essences (the colour, a ticked box) lowers the verdict, say so plainly
    const rank = { good: 0, warn: 1, bad: 2 }, lowered = cnt.filter(o => rank[o.lvl] > rank[essLvl] && rank[o.lvl] === rank[worst]);
    if (lowered.length && Object.keys(mixAll).length) out.unshift({ lvl: worst, t: `The cut and fabric are not the problem. The verdict is lowered by: ${lowered.map(o => o.t.split(/[.:]/)[0].toLowerCase()).join('; ')}.`, no: true, x: true });
    return { lines: out, overall: worst, match: Object.keys(mixAll).length ? match : null, cover: Object.keys(mixAll).length ? cover : null, label: worst === 'good' && essLabel ? essLabel : { bad: 'Probably not for you', warn: 'Think it over', good: 'Good choice' }[worst] };
  }

  // ---------- outfit slots from percentages ----------
  function slots(profile) {
    return formula(profile).map(f => ({ k: f.k, label: `${f.info.name} · ${f.dose.label}`, dose: f.dose.label }));
  }

  function metalHex(m) {
    const t = [[/rose gold/, '#E0A890'], [/champagne/, '#E2CFA6'], [/white gold/, '#DCDCD6'], [/platinum/, '#D5D6D2'], [/gunmetal/, '#53565A'], [/pewter/, '#8E918F'], [/silver/, '#C0C2C4'], [/copper/, '#C27A4E'], [/brass/, '#C9A646'], [/bronze/, '#9C7445'], [/antique gold|matte gold/, '#B8954F'], [/gold/, '#D9B96E']];
    return (t.find(([r]) => r.test(m)) || [0, '#ccc'])[1];
  }
  // ---------- clothing suggestions ----------
  function suggestions(profile, { cat = '', ess = '', n = 12 } = {}) {
    const se = season(profile.season), fm = formula(profile).filter(f => !ess || f.k === ess);
    const pool = [], tot = fm.reduce((a, f) => a + f.p, 0) || 1;
    for (const f of fm) {
      let ideas = f.info.ideas.filter(i => !cat || i.cat === cat);
      if (!cat && f.p < 15) ideas = ideas.filter(i => ['Smykke', 'Tilbehør', 'Taske', 'Sko'].includes(i.cat));
      const quota = Math.max(1, Math.round(n * f.p / tot));
      // spread evenly: each essence gets slots in proportion to its percentage
      ideas.slice(0, quota).forEach((i, ix) => pool.push({ ...i, k: f.k, w: (ix + 0.5) / quota }));
    }
    pool.sort((a, b) => a.w - b.w);
    const colors = allColors(se);
    const pick = (i, idx) => {
      const near = ['Overdel', 'Kjole', 'Jakke', 'Smykke', 'Tilbehør'].includes(i.cat);
      const groups = near ? ['lights', 'mids', 'accents', 'neutrals'] : ['neutrals', 'darks', 'mids'];
      const list = colors.filter(c => groups.includes(c.g));
      return list.length ? list[(idx * 7 + i.q.length) % list.length] : null;
    };
    // jewellery is chosen by metal from the colour season, never by a palette colour (no "turquoise pearls")
    const metals = [...(se?.metals?.best || []), ...(se?.metals?.ok || [])];
    return pool.slice(0, n).map((i, idx) => {
      if (i.cat === 'Smykke') {
        const m = metals.length ? metals[idx % metals.length] : '';
        const hasMetal = /gold|silver|platinum|copper|brass|bronze|pewter/.test(i.q), pearl = /pearl/.test(i.q);
        return { ...i, color: null, metal: m ? { n: m, h: metalHex(m) } : null, query: !m || hasMetal ? i.q : pearl ? `${i.q} ${m}` : `${m} ${i.q}` };
      }
      const c = pick(i, idx); return { ...i, color: c, query: (c ? c.n.toLowerCase() + ' ' : '') + i.q };
    });
  }
  // Mixed pieces: the cut from one of your essences, the fabric from another.
  function mixes(profile, { cat = '', n = 8 } = {}) {
    const P = window.ESSENCE_PARTS, N = window.GARMENT_NOUN, fm = formula(profile).filter(f => P[f.k]);
    if (fm.length < 2) return [];
    const colors = allColors(season(profile.season)).filter(c => ['lights', 'mids', 'neutrals', 'accents'].includes(c.g));
    const cats = cat ? [cat].filter(c => N[c]) : Object.keys(N), out = [];
    for (const a of fm) for (const b of fm) {
      if (a.k === b.k || b.p < 10) continue;
      cats.forEach((c, ci) => {
        const cut = P[a.k].cut[ci % P[a.k].cut.length], fab = P[b.k].fabric[ci % P[b.k].fabric.length];
        out.push({ cat: c, cutK: a.k, fabK: b.k, w: a.p + b.p - ci * 3, q: `${cut} ${fab} ${N[c]}` });
      });
    }
    out.sort((x, y) => y.w - x.w);
    const used = new Set(), res = [];
    for (const m of out) { const key = m.cutK + m.fabK; if (used.has(key + m.cat) || res.filter(r => r.cutK + r.fabK === key).length >= 2) continue; used.add(key + m.cat); res.push(m); if (res.length >= n) break; }
    return res.map((m, i) => { const c = colors.length ? colors[(i * 5 + 3) % colors.length] : null; return { ...m, color: c, query: (c ? c.n.toLowerCase() + ' ' : '') + m.q }; });
  }
  // b = budget levels a shop serves: l(ow), m(edium), h(igh)
  const SHOPS = [
    ['H&M', 'l', 'https://www2.hm.com/en_gb/search-results.html?q='],
    ['Zara', 'l', 'https://www.zara.com/search?searchTerm='],
    ['ASOS', 'l', 'https://www.asos.com/search/?q='],
    ['Vinted', 'lm', 'https://www.vinted.com/catalog?search_text='],
    ['eBay', 'lmh', 'https://www.ebay.com/sch/i.html?_nkw='],
    ['Mango', 'm', 'https://shop.mango.com/gb/en/search?q='],
    ['COS', 'm', 'https://www.cos.com/en-gb/search?q='],
    ['Zalando', 'lm', 'https://www.zalando.co.uk/catalog/?q='],
    ['Massimo Dutti', 'm', 'https://www.massimodutti.com/gb/search?term='],
    ['Vestiaire', 'mh', 'https://www.vestiairecollective.com/search/?q='],
    ['Net-a-Porter', 'h', 'https://www.net-a-porter.com/en-gb/shop/search/'],
    ['Mytheresa', 'h', 'https://www.mytheresa.com/gb/en/women/search?q='],
    ['Google', 'lmh', 'https://www.google.com/search?tbm=shop&q=']
  ];
  const ls = k => { try { return JSON.parse(localStorage.getItem(k) || '[]'); } catch (_) { return []; } };
  function shopLinks(q, all) {
    const men = document.documentElement.dataset.g === 'm' && q && !/\bmen'?s?\b/i.test(q);
    const e = encodeURIComponent(men ? "men's " + q : q), mine = ls('stil.shops'), bud = ls('stil.budget');
    let list = SHOPS;
    if (!all && mine.length) list = list.filter(s => mine.includes(s[0]));
    else if (!all && bud.length) list = list.filter(s => bud.some(b => s[1].includes(b)));
    return list.map(([n, , u]) => [n, u + e]);
  }

  // ---------- muses ----------
  // Match between a muse and the user, split into parts so the app can explain it.
  function museParts(m, profile) {
    let diff = 0; for (const k of E().order) diff += Math.abs((+m.essences?.[k] || 0) - (+profile.essences?.[k] || 0));
    const style = Math.round((1 - diff / 200) * 100);
    const se = season(profile.season); const Hr = m.gender === 'm' ? 'His' : 'Her'; let col = 0, colText = `${Hr} colours are from a different season than yours.`;
    if (se && m.seasons?.length) {
      if (m.seasons.includes(se.id)) { col = 100; colText = `${Hr} colours are from your season, ${se.name}.`; }
      else if (m.seasons.some(s => (se.neighbours || []).includes(s))) { col = 60; colText = `${Hr} colours are from a neighbouring season of ${se.name}.`; }
      else if (m.seasons.some(s => season(s)?.family === se.family)) { col = 35; colText = `${Hr} colours are from the same family as ${se.name}.`; }
    }
    const notYou = E().order.filter(k => !(+profile.essences?.[k]) && (+m.essences?.[k] || 0) >= 25);
    const pen = notYou.length * 15;
    const total = Math.max(0, Math.round(style * 0.75 + col * 0.25 - pen));
    return { total, style, col, colText, notYou, pen };
  }
  function museScore(m, profile) { return museParts(m, profile).total; }
  // ---------- style words: what you love, translated into your own essences ----------
  function findWords(text) {
    const t = ' ' + (text || '').toLowerCase().replace(/[^a-zæøåéü0-9 -]+/g, ' ') + ' ', hits = [];
    for (const w of window.STYLE_WORDS || []) for (const v of [w.w, ...w.da]) if (t.includes(' ' + v + ' ') || t.includes(' ' + v + 's ') || t.includes(' ' + v + 'e ')) { if (!hits.includes(w)) hits.push(w); break; }
    return hits;
  }
  function translateWord(word, profile) {
    const P = profile.essences || {}, parts = window.ESSENCE_PARTS, N = window.GARMENT_NOUN;
    const mine = sorted(P).filter(([, p]) => p > 0), top = mine[0]?.[0];
    const own = Object.entries(word.e).map(([k, v]) => ({ k, v, p: +P[k] || 0 })).sort((a, b) => b.v - a.v);
    const fit = own.reduce((a, o) => a + o.v * Math.min(1, o.p / 20), 0) / own.reduce((a, o) => a + o.v, 0);
    const status = fit >= 0.6 ? 'fits' : fit > 0.15 ? 'partly' : 'not';
    const host = own.find(o => o.p > 0)?.k || top; // the essence of yours that can carry it
    const dose = own.some(o => o.p > 0) ? dosage(+P[host] || 0).label.toLowerCase() : 'a single piece';
    const cut = parts[top]?.cut[0], fab = parts[top]?.fabric[0], name = k => E().list[k].name;
    let yours = '', query = word.w;
    if (word.k === 'fabric') {
      const noun = top === 'classic' ? 'blazer' : top === 'dramatic' ? 'long coat' : top === 'natural' ? 'shirt' : top === 'romantic' ? 'wrap top' : 'jacket';
      yours = status === 'fits' ? `${cap(word.w)} suits you. Wear it as ${dose}.` : `Keep the ${word.w}, but give it your ${name(top)} shape: a ${cut} ${word.w} ${noun}. Wear it as ${dose}.`;
      query = status === 'fits' ? word.w : `${cut} ${word.w} ${noun}`;
    } else if (word.k === 'cut') {
      yours = status === 'fits' ? `${cap(word.w)} suits you. Wear it as ${dose}.` : `Keep the ${word.w} line, but in your ${name(top)} fabric, ${fab}, and medium scale, so it reads as yours.`;
      query = status === 'fits' ? word.w : `${fab} ${word.w} ${top === 'classic' ? 'dress' : 'top'}`;
    } else if (word.k === 'pattern') {
      yours = status === 'fits' ? `${cap(word.w)} suits you. Wear it as ${dose}.` : `Keep ${word.w}, but softened: woven tone-on-tone or in ${fab}, in your season colours, on one piece only.`;
      query = status === 'fits' ? word.w : `tone on tone ${word.w}`;
    } else if (word.k === 'detail') {
      yours = status === 'fits' ? `${cap(word.w)} suits you, one at a time.` : `Keep it to one small touch of ${word.w}, in a ${name(top)} way: refined and medium scale.`;
    } else {
      const alt = (window.STYLE_WORDS || []).filter(x => x.k !== 'mood' && (x.e[host] || 0) >= 2 && (x.e[top] || 0) >= 1).slice(0, 3).map(x => x.w);
      yours = status === 'fits' ? `${cap(word.w)} is very you.` : `Get the ${word.w} feeling through your own essences, for example ${alt.join(', ') || (fab + ' and ' + cut + ' shapes')}.`;
      query = alt[0] || word.w;
    }
    return { word, own, status, yours, query, host };
  }
  const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
  function wordsMix(words) {
    const t = {}; for (const w of words) for (const [k, v] of Object.entries(w.e)) t[k] = (t[k] || 0) + v;
    const sum = Object.values(t).reduce((a, b) => a + b, 0); if (!sum) return {};
    for (const k in t) t[k] = t[k] / sum * 100; return roundMix(t);
  }
  // Gemstones whose colour sits in the user's palette, and ones that resemble colours to avoid.
  function gemsFor(profile) {
    const se = season(profile.season); if (!se) return { good: [], avoid: [] };
    const pal = allColors(se), av = se.avoid || [], good = [], bad = [];
    for (const g of window.GEMS || []) {
      const p = nearest(g.h, pal), a = nearest(g.h, av);
      if (a.c && a.d < 16 && a.d < p.d) bad.push({ ...g, near: a.c.n });
      else if (p.d < 16 && !(p.c.g === 'darks' && se.value > 0.3)) good.push({ ...g, near: p.c.n, d: p.d });
    }
    good.sort((x, y) => x.d - y.d);
    return { good, avoid: bad };
  }
  function jewelLinks(q) {
    const e = encodeURIComponent(q);
    return [['Oldmine', 'https://oldmineshop.com/search?type=product&q=' + e], ['Nextmine', 'https://nextminejewelry.com/s?keywords=' + e], ['Etsy', 'https://www.etsy.com/search?q=' + e], ['eBay', 'https://www.ebay.com/sch/i.html?_nkw=' + e], ['Vinted', 'https://www.vinted.com/catalog?search_text=' + e], ['Google', 'https://www.google.com/search?tbm=shop&q=' + e]];
  }
  // Match on the look a user wants (style wishes), independent of essence percentages.
  function museWishParts(m, profile) {
    const W = (window.STYLE_WISHES || []).filter(w => (profile.wishes || []).includes(w.id));
    W.push(...(window.STYLE_WORDS || []).filter(w => (profile.words || []).includes(w.w) && (w.k === 'piece' || w.k === 'fabric')).map(w => ({ id: 'w:' + w.w, name: w.w, kw: [w.w, ...w.da] })));
    const text = [m.name, m.source, m.era, m.borrow, m.scenes, ...(m.pieces || [])].join(' ').toLowerCase();
    const hits = W.map(w => ({ w, n: w.kw.filter(k => text.includes(k)).length })).filter(h => h.n);
    const style = W.length ? Math.round(W.reduce((a, w) => a + Math.min(1, (hits.find(h => h.w === w)?.n || 0) / (w.id.startsWith('w:') ? 1 : 2)), 0) / W.length * 100) : 0;
    const c = museParts(m, profile);
    return { total: Math.round(style * 0.75 + c.col * 0.25), style, col: c.col, colText: c.colText, hits: hits.sort((a, b) => b.n - a.n).map(h => h.w.name) };
  }

  // ---------- self-typing ----------
  function quizWeights() { try { return JSON.parse(localStorage.getItem('stil.quizw') || 'null') || {}; } catch (e) { return {}; } }
  function scoreEssenceQuiz(answers) { // answers: index per question
    const tot = {}, W = quizWeights();
    window.ESSENCE_QUIZ.forEach((q, qi) => { const a = q.a[answers[qi]]; if (!a) return; for (const [k, v] of Object.entries(a.s)) tot[k] = (tot[k] || 0) + v * (W[qi + ':' + answers[qi] + ':' + k] ?? 1); });
    return toPercents(tot);
  }
  function toPercents(tot) {
    const sum = Object.values(tot).reduce((a, b) => a + b, 0) || 1, res = {};
    E().order.forEach(k => res[k] = Math.round((tot[k] || 0) / sum * 100 / 5) * 5);
    // small amounts under 5 disappear; adjust to 100
    let diff = 100 - Object.values(res).reduce((a, b) => a + b, 0);
    const top = sorted(res)[0][0]; res[top] += diff;
    return res;
  }
  function scoreSeasonQuiz(answers) {
    const v = { temp: 0, value: 0, chroma: 0 }, n = { temp: 0, value: 0, chroma: 0 };
    window.SEASON_QUIZ.forEach((q, qi) => { const a = q.a[answers[qi]]; if (!a) return; for (const [k, d] of Object.entries(a.d)) { v[k] += d; n[k]++; } });
    for (const k in v) v[k] = n[k] ? Math.max(-1, Math.min(1, v[k] / n[k] * 1.4)) : 0;
    const ranked = S().map(s => ({ s, d: Math.hypot(s.temp - v.temp, s.value - v.value, (s.chroma - v.chroma) * 0.9) })).sort((a, b) => a.d - b.d);
    return { vec: v, best: ranked[0]?.s, runnerUp: ranked[1]?.s };
  }
  // Training: when a John-typed user takes the quiz, weights move towards the answer key.
  function trainFromExample(answers, truth) {
    const W = quizWeights(), guess = scoreEssenceQuiz(answers), lr = 0.15;
    window.ESSENCE_QUIZ.forEach((q, qi) => { const a = q.a[answers[qi]]; if (!a) return; for (const k of Object.keys(a.s)) {
      const key = qi + ':' + answers[qi] + ':' + k, err = ((+truth[k] || 0) - (guess[k] || 0)) / 100;
      W[key] = Math.max(0.2, Math.min(3, (W[key] ?? 1) * (1 + lr * err * 4)));
    } });
    try { localStorage.setItem('stil.quizw', JSON.stringify(W)); } catch (e) {}
    const err = E().order.reduce((s, k) => s + Math.abs((+truth[k] || 0) - (guess[k] || 0)), 0) / 2;
    return { guess, err };
  }

  // ---------- essence percentages per piece and per outfit ----------
  // A piece's essences come from its cut (50 %), fabric (35 %) and pattern (15 %).
  // Missing parts hand their share to the parts that are filled in.
  function itemMix(i) {
    if (i.mix && Object.keys(i.mix).length) return roundMix(i.mix);
    const parts = [[i.essence, 50], [i.fabricEss, 35], [i.printEss, 15]].filter(([k]) => k);
    const t = {}, sum = parts.reduce((a, [, w]) => a + w, 0);
    for (const [k, w] of parts) t[k] = (t[k] || 0) + w / sum * 100;
    return roundMix(t);
  }
  function roundMix(t) {
    const r = {}; let tot = 0;
    for (const k of E().order) if (t[k]) { r[k] = Math.round(t[k]); tot += r[k]; }
    const top = Object.keys(r).sort((a, b) => r[b] - r[a])[0];
    if (top && tot && tot !== 100) r[top] += 100 - tot;
    return r;
  }
  // How much each piece weighs in the whole outfit.
  const WEIGHT = { Kjole: 5, Overdel: 3, Underdel: 3, Jakke: 3.5, Sko: 1.2, Taske: 1, Smykke: 0.7, Tilbehør: 0.7 };
  function outfitMix(items) {
    const t = {};
    for (const i of items) { const m = itemMix(i), w = WEIGHT[i.cat] || 1; for (const k in m) t[k] = (t[k] || 0) + m[k] * w; }
    const sum = Object.values(t).reduce((a, b) => a + b, 0);
    if (!sum) return {};
    for (const k in t) t[k] = t[k] / sum * 100;
    return roundMix(t);
  }
  function outfitAnalysis(items, profile) {
    const mix = outfitMix(items), lines = [], add = (lvl, t) => lines.push({ lvl, t }), P = profile.essences || {};
    const rows = E().order.filter(k => (+P[k] || 0) || mix[k]).map(k => ({ k, you: +P[k] || 0, out: mix[k] || 0, diff: (mix[k] || 0) - (+P[k] || 0) }));
    const unknown = items.filter(i => !i.essence && !i.fabricEss && !i.printEss);
    if (unknown.length) add('info', `${unknown.length} piece${unknown.length > 1 ? 's have' : ' has'} no essence set yet and ${unknown.length > 1 ? 'are' : 'is'} left out of the numbers.`);
    for (const r of rows) {
      const n = E().list[r.k].name;
      if (!r.you && r.out) add('bad', `${n} is ${r.out} % of the outfit but not part of your blend.`);
      else if (r.you >= 15 && !r.out) add('warn', `No ${n} yet. Add it as ${dosage(r.you).label.toLowerCase()}.`);
      else if (r.diff >= 15) add('warn', `${n} takes up ${r.out} %, more than your ${r.you} %. Tone it down.`);
    }
    const det = items.reduce((a, i) => a + (+i.details || 0), 0);
    if (det >= 4) add('warn', `${det} decorative details in total. Let one piece carry the detail.`);
    const se = season(profile.season);
    if (se) for (const i of items.filter(x => x.place === 'ansigt' && x.hex)) {
      const v = verdict({ hex: i.hex, place: 'ansigt' }, profile).lines.find(l => l.lvl === 'bad' || l.lvl === 'warn');
      if (v) add(v.lvl, `${i.name}: ${v.t}`);
    }
    const diffSum = rows.reduce((a, r) => a + Math.abs(r.diff), 0) / 2;
    const score = Math.max(0, Math.round(100 - diffSum - lines.filter(l => l.lvl === 'bad').length * 10));
    if (!lines.some(l => l.lvl === 'bad' || l.lvl === 'warn') && items.length) add('good', 'Balanced: the outfit follows your blend and your colours.');
    return { mix, rows, lines, score };
  }
  function suggestOutfits(items, profile, n = 3) {
    const by = c => items.filter(i => i.cat === c && (i.essence || i.fabricEss)).slice(0, 6);
    const opt = c => [null, ...by(c)];
    const bases = [...by('Kjole').map(d => [d]), ...by('Overdel').flatMap(t => by('Underdel').map(b => [t, b]))];
    const res = [];
    for (const b of bases) for (const j of opt('Jakke')) for (const s of opt('Sko')) for (const g of opt('Taske')) for (const a of [null, ...by('Smykke'), ...by('Tilbehør')]) {
      const set = [...b, j, s, g, a].filter(Boolean), an = outfitAnalysis(set, profile);
      res.push({ items: set, score: an.score - (set.length < 3 ? 8 : 0), an });
      if (res.length > 6000) break;
    }
    res.sort((x, y) => y.score - x.score);
    const out = [], used = new Set();
    for (const r of res) { const key = r.items.slice(0, 2).map(i => i.id).join(); if (used.has(key)) continue; used.add(key); out.push(r); if (out.length >= n) break; }
    return out;
  }

  window.Engine = { partWords, findWords, translateWord, wordsMix, gemsFor, jewelLinks, museWishParts, museParts, itemMix, outfitMix, outfitAnalysis, suggestOutfits, hexRgb, rgbHex, lab, dE, season, allColors, nearest, sorted, dosage, formula, avoids, verdict, slots, suggestions, mixes, shopLinks, museScore, scoreEssenceQuiz, scoreSeasonQuiz, trainFromExample, toPercents };
})();
