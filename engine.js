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
  function verdict(item, profile) {
    const out = [], se = season(profile.season), p = +profile.essences?.[item.essence] || 0;
    const add = (lvl, t) => out.push({ lvl, t });
    if (item.essence) {
      const info = E().list[item.essence];
      if (p === 0) add('bad', `${info.name} is not in your blend. ${info.avoidIf0}`);
      else add(p >= 20 ? 'good' : 'ok', `${info.name} ${p} %: ${dosage(p).text}`);
    }
    for (const k of ['youthful', 'angelic', 'dramatic', 'romantic', 'natural', 'hs', 'classic']) {
      if (item.flags?.[k] && !(+profile.essences?.[k])) add('bad', `The piece has ${E().list[k].name} traits, which are not in your blend. ${E().list[k].avoidIf0}`);
    }
    if (item.details >= 3) add('bad', `${item.details} decorative details on one piece is too much. Stick to one or two.`);
    else if (item.details) add('good', `${item.details} decorative detail${item.details > 1 ? 's' : ''} ${item.details > 1 ? 'are' : 'is'} just right.`);
    if (item.hex && se) {
      const face = item.place === 'ansigt';
      const av = nearest(item.hex, se.avoid || []), pal = nearest(item.hex, allColors(se)), L = lab(item.hex)[0];
      if (av.c && av.d < 14 && av.d < pal.d) add(face ? 'bad' : 'ok', face ? `The colour resembles ${av.c.n.toLowerCase()}, which ${se.name} should avoid near the face. ${av.c.why || ''}` : `The colour resembles ${av.c.n.toLowerCase()}. Lower down on the body it works.`);
      else if (pal.d < 12) add('good', `The colour is in your palette (close to ${pal.c.n.toLowerCase()}).`);
      else if (pal.d < 22) add('ok', `The colour is close to ${pal.c.n.toLowerCase()} in your palette.`);
      else add(face ? 'warn' : 'ok', `The colour is outside your palette. The closest is ${pal.c.n.toLowerCase()}.${face ? ' Wear it lower down or with a palette colour near the face.' : ''}`);
      if (face && se.value > 0.3 && L < 28) add('warn', `A very dark colour near the face for ${se.name}. An open neckline and light jewellery help. ${se.black || ''}`);
      out.push({ lvl: 'info', t: 'Metal: ' + metalFor(item.hex, se) });
    }
    const worst = out.some(o => o.lvl === 'bad') ? 'bad' : out.some(o => o.lvl === 'warn') ? 'warn' : 'good';
    return { lines: out, overall: worst, label: { bad: 'Skip it', warn: 'Think it over', good: 'Good choice' }[worst] };
  }
  function metalFor(hex, se) {
    const [, a, b] = lab(hex), warm = b > 8 || a > 12 && b > 0;
    const best = (se.metals?.best || []).join(', ');
    if (se.temp > 0.3) return `${best || 'gold'}.`;
    if (se.temp < -0.3) return `${best || 'silver'}.`;
    return warm ? `the colour is warm, so gold or ${best}.` : `the colour is cool, so silver or ${best}.`;
  }

  // ---------- outfit slots from percentages ----------
  function slots(profile) {
    return formula(profile).map(f => ({ k: f.k, label: `${f.info.name} · ${f.dose.label}`, dose: f.dose.label }));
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
    return pool.slice(0, n).map((i, idx) => { const c = pick(i, idx); return { ...i, color: c, query: (c ? c.n.toLowerCase() + ' ' : '') + i.q }; });
  }
  function shopLinks(q) {
    const e = encodeURIComponent(q);
    return [
      ['Vinted', 'https://www.vinted.com/catalog?search_text=' + e],
      ['Zara', 'https://www.zara.com/search?searchTerm=' + e],
      ['H&M', 'https://www2.hm.com/en_gb/search-results.html?q=' + e],
      ['eBay', 'https://www.ebay.com/sch/i.html?_nkw=' + e],
      ['Google', 'https://www.google.com/search?tbm=shop&q=' + e]
    ];
  }

  // ---------- muses ----------
  function museScore(m, profile) {
    let diff = 0; for (const k of E().order) diff += Math.abs((+m.essences?.[k] || 0) - (+profile.essences?.[k] || 0));
    const essScore = 1 - diff / 200;
    const se = season(profile.season); let col = 0;
    if (se && m.seasons?.length) {
      if (m.seasons.includes(se.id)) col = 1;
      else if (m.seasons.some(s => (se.neighbours || []).includes(s))) col = 0.6;
      else if (m.seasons.some(s => season(s)?.family === se.family)) col = 0.35;
    }
    // penalty for essences the user has 0 % of
    let pen = 0; for (const k of E().order) if (!(+profile.essences?.[k]) && (+m.essences?.[k] || 0) >= 25) pen += 0.15;
    return Math.max(0, Math.round((essScore * 0.75 + col * 0.25 - pen) * 100));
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

  window.Engine = { hexRgb, rgbHex, lab, dE, season, allColors, nearest, sorted, dosage, formula, avoids, verdict, slots, suggestions, shopLinks, museScore, scoreEssenceQuiz, scoreSeasonQuiz, trainFromExample, toPercents };
})();
