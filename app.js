{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const EN = window.Engine, ES = () => window.ESSENCES;
const STATUS = ['own', 'wishlist', 'considering', 'skipped'];
const STATUS_LABEL = { own: 'Own', wishlist: 'Wishlist', considering: 'Considering', skipped: 'Skipped', alle: 'All' };
const STATUS_MIGRATE = { 'ejer': 'own', 'ønskeliste': 'wishlist', 'overvejer': 'considering', 'købt': 'own', 'bought': 'own', 'sprunget over': 'skipped' };
const CATS = ['Overdel', 'Underdel', 'Kjole', 'Jakke', 'Sko', 'Taske', 'Smykke', 'Tilbehør'];
const CAT_LABEL = { Overdel: 'Top', Underdel: 'Bottom', Kjole: 'Dress', Jakke: 'Jacket', Sko: 'Shoes', Taske: 'Bag', Smykke: 'Jewellery', 'Tilbehør': 'Accessory' };
const catLabel = c => CAT_LABEL[c] || c;
const FLAGS = [['dramatic', 'Shine, bold shapes, statement'], ['romantic', 'Velvet, silk, draping, wrap'], ['classic', 'Tailored, symmetrical, traditional pattern'], ['natural', 'Textured, matte, relaxed, sporty'], ['hs', 'Playful, quirky, small repeating patterns'], ['youthful', 'Sweet, small-scale, bows, tiny flowers'], ['angelic', 'Delicate, sheer, floaty']];
const st = { profiles: [], me: null, items: [], looks: [], saved: [], find: { cat: '', ess: '', tab: 'clothes', acc: 'shoes' }, gar: 'alle', gtab: 'pieces', ownOnly: true, mus: { kind: '', ess: '', saved: false, n: 12, mode: 'ess' }, doll: { sel: null, layers: [] } };

function toast(t) { const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 2200); }
function sheet(html, onMount) { const s = $('#sheet'), i = $('.sheet-in', s); i.innerHTML = '<div class="grab"></div>' + html; s.hidden = false; document.body.style.overflow = 'hidden'; onMount && onMount(i); }
function closeSheet() { $('#sheet').hidden = true; document.body.style.overflow = ''; }
$('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet' || e.target.closest('[data-close]')) closeSheet(); });
// a small spinner + text, shown while the app waits for Claude
const busy = t => `<span class="spin" aria-hidden="true"></span> ${t}`;
const essColor = k => ES().list[k]?.color || '#999';
const essName = k => ES().list[k]?.name || '';
async function hydrate(root = document) { for (const im of $$('[data-blob]', root)) { const u = await DB.url(im.dataset.blob); if (im.tagName === 'IMG') im.src = u; else im.style.backgroundImage = `url("${u}")`; } }

// ---------- gender ----------
// Women's data is the default. For men, the app swaps in window.MEN (data/men.js) at load.
const BASE = {};
function applyGender(p) {
  const m = p?.gender === 'm' && window.MEN;
  if (!BASE.saved) {
    BASE.saved = 1; BASE.ess = structuredClone(window.ESSENCES.list); BASE.avoid = structuredClone(window.ESSENCE_AVOID); BASE.parts = structuredClone(window.ESSENCE_PARTS);
    BASE.noun = { ...window.GARMENT_NOUN }; BASE.jewel = structuredClone(window.JEWELLERY || {}); BASE.traits = structuredClone(window.TRAITS || []); BASE.muses = window.MUSES || []; BASE.acc = window.ACCESSORIES || {};
  }
  const L = window.ESSENCES.list;
  for (const k of Object.keys(BASE.ess)) L[k] = { ...BASE.ess[k], ...(m ? M_ess(k) : {}) };
  for (const k of Object.keys(BASE.avoid)) window.ESSENCE_AVOID[k] = m && window.MEN.avoid?.[k] ? { ...BASE.avoid[k], ...window.MEN.avoid[k] } : BASE.avoid[k];
  for (const k of Object.keys(BASE.parts)) window.ESSENCE_PARTS[k] = m && window.MEN.parts?.[k] ? window.MEN.parts[k] : BASE.parts[k];
  window.GARMENT_NOUN = m ? { ...BASE.noun, ...(window.MEN.garmentNoun || {}) } : { ...BASE.noun };
  if (m) delete window.GARMENT_NOUN.Kjole;
  for (const k of Object.keys(BASE.jewel)) window.JEWELLERY[k] = m && window.MEN.jewellery?.[k] ? window.MEN.jewellery[k] : BASE.jewel[k];
  window.TRAITS = BASE.traits.map(t => ({ ...t, a: t.a.map((a, i) => ({ ...a, t: (m && window.MEN.traitText?.[t.id + ':' + i]) || a.t })) }));
  window.MUSES = m ? (window.MEN.muses || []) : BASE.muses;
  window.ACCESSORIES = m && window.MEN.accessories ? window.MEN.accessories : BASE.acc;
  document.documentElement.dataset.g = m ? 'm' : 'w';
  function M_ess(k) { const x = window.MEN.essences?.[k] || {}; return Object.fromEntries(Object.entries(x).filter(([, v]) => v != null)); }
}
const isMan = () => st.me?.gender === 'm';
const cats = () => isMan() ? CATS.filter(c => c !== 'Kjole') : CATS;
const pro = x => x?.gender === 'm' ? { she: 'he', her: 'his', She: 'He', Her: 'His', herObj: 'him' } : { she: 'she', her: 'her', She: 'She', Her: 'Her', herObj: 'her' };

// ---------- data ----------
async function load() {
  st.profiles = await DB.all('profiles');
  const id = localStorage.getItem('stil.active');
  st.me = st.profiles.find(p => p.id === id) || st.profiles[0] || null;
  applyGender(st.me);
  await loadMine();
}
async function loadMine() {
  if (!st.me) return;
  const pid = st.me.id;
  st.items = (await DB.all('items')).filter(i => i.pid === pid).sort((a, b) => b.created - a.created);
  for (const i of st.items) if (STATUS_MIGRATE[i.status]) { i.status = STATUS_MIGRATE[i.status]; await DB.put('items', i); }
  st.looks = (await DB.all('looks')).filter(i => i.pid === pid).sort((a, b) => b.created - a.created);
  st.saved = (await DB.all('muses')).filter(i => i.pid === pid);
  $('#meBtn').textContent = st.me.name || 'Profile';
}
async function saveProfile(p) { await DB.put('profiles', p); localStorage.setItem('stil.active', p.id); await load(); }

// ---------- router ----------
const V = {};
function go(v) { if (location.hash !== '#' + v) location.hash = v; else render(); }
let lastView = '';
function render() {
  let v = location.hash.slice(1) || 'hjem';
  const keep = v === lastView ? window.scrollY : 0; lastView = v;
  if (!st.me && v !== 'start') v = 'start';
  document.body.classList.toggle('onboard', v === 'start');
  $$('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.go === v));
  const view = $('#view');
  // same view re-rendered: hold the old height until images have loaded, so the page does not jump to the top
  if (keep) { view.style.minHeight = view.offsetHeight + 'px'; setTimeout(() => { view.style.minHeight = ''; }, 600); }
  view.innerHTML = (V[v] || V.hjem)();
  window.scrollTo(0, keep);
  hydrate(view);
  (V[v + 'Mount'] || (() => {}))(view);
}
addEventListener('hashchange', render);
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); go(g.dataset.go); } });

// ---------- small building blocks ----------
function ribbon(ess) {
  const parts = EN.sorted(ess).filter(([, p]) => p > 0);
  return `<div class="ribbon" aria-label="Essence blend">${parts.map(([k, p]) => `<div style="flex:${p};--c:${essColor(k)}">${p >= 10 ? p + ' %' : ''}</div>`).join('')}</div>
  <div class="legend">${parts.map(([k, p]) => `<span style="--c:${essColor(k)}">${essName(k)} ${p} %</span>`).join('')}</div>`;
}
function paletteStrip(se) { if (!se) return ''; return `<div class="strip">${EN.allColors(se).filter((_, i) => i % 2 === 0).map(c => `<i style="--c:${c.h}"></i>`).join('')}</div>`; }
function seasonName(id) { const s = EN.season(id); return s ? `${s.name} (${s.da})` : 'No season chosen'; }
function typedLabel(t) { return { john: 'Typed by John Kitchener', konsulent: 'Typed by a consultant', selv: 'Self-typed with the quiz' }[t] || ''; }

// ---------- HJEM ----------
V.hjem = () => {
  const p = st.me, se = EN.season(p.season), f = EN.formula(p), av = EN.avoids(p);
  return `<section class="hero"><h1>${esc(p.name)}</h1><p class="mute">${esc(typedLabel(p.typedBy))} · ${esc(seasonName(p.season))}</p>${ribbon(p.essences)}</section>
  ${p.summary ? `<p><b>The style I am going for:</b> <i>${esc(p.summary)}</i></p>` : ''}
  <div class="acts"><button class="btn" id="vurder">Assess a piece</button><label class="btn">Assess an outfit<input type="file" accept="image/*" id="hofph" hidden></label></div>
  <h2>Your formula</h2>
  <div class="card">${f.map(x => `<div class="dose" style="--c:${essColor(x.k)}"><b class="pct">${x.p}</b><div><b>${x.info.name} · ${x.dose.label}</b><br><small>${esc(x.dose.text)}</small><details class="av"><summary><small>Wear it as cut, fabric or pattern</small></summary><p><b>Cut:</b> ${esc(x.info.shapes)}</p><p><b>Fabric:</b> ${esc(x.info.fabrics)}</p><p><b>Pattern:</b> ${esc(x.info.prints)}</p><p><b>Accessories:</b> ${esc(x.info.accessories)}</p></details></div></div>`).join('')}</div>
  <p class="mute">An essence does not have to be a whole garment. It can live only in the cut or only in the fabric, so one piece can carry two essences at once.</p>
  <p class="mute">Can you point to your biggest essences in the outfit, and is the rest calm? The percentages are a guide, not a rule.</p>
  <h2>Your colours</h2>
  ${se ? `<div class="card"><p>${esc(se.intro)}</p>${paletteStrip(se)}<p style="margin-top:10px"><button class="btn small ghost" id="farver">Open colour chart</button></p>
  <p><b>Black and white:</b> ${esc(se.black || '')}</p></div>` : '<p class="mute">Choose a colour season in your profile.</p>'}
  ${blendTension(p, se)}
  ${avoidGuide(p, se, av, f)}`;
};
function avoidGuide(p, se, av, f) {
  const A = window.ESSENCE_AVOID || {}, rows = [['shapes', 'Shapes'], ['fabrics', 'Fabrics'], ['prints', 'Prints'], ['accessories', 'Accessories']];
  const none = av.filter(x => A[x.k]).map(x => `<details class="av"><summary><span class="dot" style="--c:${essColor(x.k)}"></span>&nbsp;${x.info.name} <small>&nbsp;not in your blend</small></summary>
    ${rows.map(([k, t]) => `<p><b>${t}:</b> ${esc(A[x.k].none[k])}</p>`).join('')}
    <p class="mute">Typical pieces in this essence:</p><div class="links">${A[x.k].none.examples.map(e => `<span class="tag">${esc(e)}</span>`).join('')}</div></details>`).join('');
  const low = f.filter(x => x.p < 20 && A[x.k]).map(x => `<p><b>${x.info.name} ${x.p} %:</b> ${esc(A[x.k].overdo)}</p>`).join('');
  const high = f.filter(x => x.p >= 50).map(x => `<p><b>${x.info.name} ${x.p} %:</b> You can wear it head to toe, but balance it with accessories from your other essences so it does not tip into a caricature.</p>`).join('');
  const sw = c => `<div class="avc"><span class="sw" style="--c:${esc(c.h)}"></span><b>${esc(c.n)}</b><small>${esc(c.why || '')}</small></div>`;
  return `<h2>What is less you</h2>
  ${none ? `<div class="card"><h3>Not part of your expression</h3><p class="mute">These essences are not in your blend. Tap one to see what usually belongs to it. Nothing here is forbidden, it just may not feel like you.</p>${none}</div>` : ''}
  ${low || high ? `<div class="card"><h3>Easy to overdo</h3>${low}${high}</div>` : ''}
  ${se ? `<div class="card"><h3>Colours to avoid near your face</h3><p class="mute">Fine lower down on the body (trousers, shoes, bags), but not at the neckline.</p><div class="avgrid">${(se.avoid || []).map(sw).join('')}</div>
    ${se.makeup?.avoid && !isMan() ? `<p><b>Make-up:</b> ${esc(se.makeup.avoid)}</p>` : ''}</div>` : ''}
  <div class="card"><h3>Always</h3>${(window.GENERAL_AVOID || []).map(t => `<div class="vl bad">${esc(t)}</div>`).join('')}</div>`;
}
V.hjemMount = v => { $('#vurder', v).onclick = () => itemEditor(); $('#hofph', v).onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) outfitPhoto(f); }; const f = $('#farver', v); if (f) f.onclick = () => colorChart(EN.season(st.me.season)); };
function blendTension(p, se) {
  if (!se) return '';
  const rom = +p.essences.romantic || 0, dra = +p.essences.dramatic || 0;
  if (se.value > 0.3 && (rom >= 15 || dra >= 15)) return `<div class="card"><h3>Colours come from your season</h3><p>Your ${rom >= 15 ? 'Romantic' : 'Dramatic'} side is expressed through shape, fabric and pattern, never through colours outside ${esc(se.name)}. Get the richness from the fabric instead: velvet, satin or lace in your own season colours.</p></div>`;
  if (se.value < -0.3 && (+p.essences.youthful >= 15 || +p.essences.angelic >= 15)) return `<div class="card"><h3>The central tension</h3><p>Your light, delicate essences meet a deep season. Keep the fine shapes and fabrics, but in your deep colours.</p></div>`;
  return '';
}
function colorChart(se) {
  if (!se) return;
  const groups = [['neutrals', 'Neutrals'], ['lights', 'Lights'], ['mids', 'Mids'], ['accents', 'Accents'], ['darks', 'Darks']];
  sheet(`<h2 style="margin-top:0">${esc(se.name)}</h2><p class="mute">For use in the shop: turn off Night Shift and True Tone and turn the brightness up. Tap a colour to show it full screen.</p>
  ${groups.map(([g, n]) => `<h3>${n}</h3><div class="swatches">${(se.palette[g] || []).map(c => `<button class="sw" style="--c:${c.h}" data-h="${esc(c.h)}" data-n="${esc(c.n)}" aria-label="${esc(c.n)}"></button>`).join('')}</div>`).join('')}
  <h3>Colours to avoid near your face</h3><div class="swatches">${(se.avoid || []).map(c => `<button class="sw" style="--c:${c.h}" data-h="${esc(c.h)}" data-n="${esc(c.n)}" aria-label="${esc(c.n)}"></button>`).join('')}</div>
  ${isMan() ? '' : `<h3>Makeup</h3><div class="swatches">${['lips', 'blush', 'eyes'].flatMap(k => se.makeup?.[k] || []).map(c => `<button class="sw" style="--c:${c.h}" data-h="${esc(c.h)}" data-n="${esc(c.n)}" aria-label="${esc(c.n)}"></button>`).join('')}</div>
  <p class="mute">${esc(se.makeup?.avoid || '')}</p>`}<button class="btn ghost wide" data-close>Close</button>`, el => {
    el.onclick = e => { const b = e.target.closest('.sw'); if (!b) return; const d = document.createElement('div'); d.className = 'full'; d.style.background = b.dataset.h; d.innerHTML = `<h2>${esc(b.dataset.n)}</h2><p>${esc(b.dataset.h)} · tap to close</p>`; d.onclick = () => d.remove(); document.body.appendChild(d); };
  });
}

// ---------- START / PROFIL ----------
V.start = () => `<section class="hero"><h1>Welcome to Essence Outfit Helper</h1><p>Your personal style guide. Every piece of advice is worked out from your essences and your colour season, and everything you save stays on your own phone.</p></section>
  <div class="card"><label class="f" for="nm">Your name</label><input type="text" id="nm" autocomplete="given-name">
  ${window.MEN ? `<label class="f">Style advice for</label>` : ""}<div class="chips" id="gsel"${window.MEN ? "" : " hidden"}><button type="button" class="chip on" data-g="w">Women</button><button type="button" class="chip" data-g="m">Men</button></div>
  <label class="f">How were you typed?</label>
  <div class="quiz">${[['john', 'By John Kitchener'], ['konsulent', 'By another consultant'], ['selv', 'I want to test myself']].map(([k, t]) => `<button class="opt" data-t="${k}">${t}</button>`).join('')}</div></div>`;
V.startMount = v => {
  $$('[data-g]', v).forEach(b => b.onclick = () => $$('[data-g]', v).forEach(x => x.classList.toggle('on', x === b)));
  $$('[data-t]', v).forEach(b => b.onclick = () => {
    const name = $('#nm', v).value.trim(); if (!name) { toast('Enter your name first'); $('#nm', v).focus(); return; }
    const p = { id: DB.uid(), name, typedBy: b.dataset.t, gender: $('#gsel .on', v)?.dataset.g || 'w', essences: {}, season: '', created: Date.now() };
    applyGender(p);
    if (b.dataset.t !== 'selv') { profileForm(p, true); return; }
    sheet(`<h2 style="margin-top:0">How do you want to start?</h2><div class="warnbox"><b>Self-testing gives suggestions, not a typing.</b> The only reliable way to know your essences is to be typed by John Kitchener or another trained essence consultant.</div>
    <div class="quiz"><button class="opt" id="sq1">Take the essence quiz</button><button class="opt" id="sq2">Check my features</button></div>`, el => { $('#sq1', el).onclick = () => essenceQuiz(p, true); $('#sq2', el).onclick = () => traitsChecklist(p, true); });
  });
};
function profileForm(p, isNew) {
  const ess = { ...p.essences };
  sheet(`<h2 style="margin-top:0">${isNew ? 'Your essences' : 'Edit profile'}</h2>
  ${isNew ? '' : `<label class="f" for="pn">Name</label><input type="text" id="pn" value="${esc(p.name)}">
  <label class="f" for="pg">Style advice for</label><select id="pg"><option value="w"${p.gender !== 'm' ? ' selected' : ''}>Women</option><option value="m"${p.gender === 'm' ? ' selected' : ''}>Men</option></select>
  <label class="f" for="pt">Typed by</label><select id="pt">${[['john', 'John Kitchener'], ['konsulent', 'Another consultant'], ['selv', 'Myself (the quiz)']].map(([k, t]) => `<option value="${k}"${p.typedBy === k ? ' selected' : ''}>${t}</option>`).join('')}</select>`}
  <p class="mute">Enter the percentages from your typing. Together they should add up to 100.</p>
  ${ES().order.map(k => `<div class="ess-in"><label for="e-${k}"><span class="dot" style="--c:${essColor(k)}"></span> ${essName(k)}</label><input type="number" inputmode="numeric" id="e-${k}" min="0" max="100" step="5" value="${+ess[k] || 0}"></div>`).join('')}
  <p id="sum" class="mute"></p>
  <label class="f" for="ps">Colour season</label><select id="ps"><option value="">Choose season</option>${(window.SEASONS || []).map(s => `<option value="${s.id}"${p.season === s.id ? ' selected' : ''}>${esc(s.name)} · ${esc(s.da)}</option>`).join('')}</select>
  <p><button class="btn small ghost" id="sq">Not sure? Take the season quiz</button></p>
  <label class="f">Styles I love (optional)</label><div class="wishlist">${(window.STYLE_WISHES || []).map(w => `<button type="button" class="wopt${(p.wishes || []).includes(w.id) ? ' on' : ''}" data-wish="${w.id}"><b>${esc(w.name)}</b><small>${esc(w.d || '')}</small></button>`).join('')}</div>
  <label class="f">Pieces and fabrics I love (optional)</label>${[['piece', 'Pieces'], ['fabric', 'Fabrics']].map(([k, t]) => `<p class="mute" style="font-size:13px;margin:8px 0 4px">${t}</p><div class="chips" style="flex-wrap:wrap">${(window.STYLE_WORDS || []).filter(w => w.k === k).sort((x, y) => x.w.localeCompare(y.w)).map(w => `<button type="button" class="chip${(p.words || []).includes(w.w) ? ' on' : ''}" data-pw="${esc(w.w)}">${esc(w.w)}</button>`).join('')}</div>`).join('')}
  <p class="mute" style="font-size:13px">If something you love is not your essence, the Style words page shows a version that works for you.</p>
  <label class="f" for="psum">The style I want to go for (optional)</label><input type="text" id="psum" value="${esc(p.summary || '')}" placeholder="${p.gender === 'm' ? 'E.g. Relaxed tailoring with a rugged edge' : 'E.g. Elegant and feminine, with velvet and long coats'}">
  <p><button class="btn wide" id="ok">Save</button></p>${isNew ? '' : '<button class="btn ghost wide" data-close>Cancel</button>'}`, el => {
    const sum = () => { const t = ES().order.reduce((a, k) => a + (+$('#e-' + k, el).value || 0), 0); $('#sum', el).textContent = `Sum: ${t} %${t !== 100 ? ' (should be 100)' : ''}`; return t; };
    el.oninput = sum; sum();
    $$('[data-wish]', el).forEach(b => b.onclick = () => b.classList.toggle('on'));
    $$('[data-pw]', el).forEach(b => b.onclick = () => b.classList.toggle('on'));
    $('#sq', el).onclick = () => { collect(); seasonQuiz(p, isNew); };
    function collect() { ES().order.forEach(k => p.essences[k] = +$('#e-' + k, el).value || 0); p.season = $('#ps', el).value; p.summary = $('#psum', el).value.trim(); p.wishes = $$('[data-wish].on', el).map(b => b.dataset.wish); { const keep = (p.words || []).filter(w => !$$('[data-pw]', el).some(b => b.dataset.pw === w)); p.words = [...keep, ...$$('[data-pw].on', el).map(b => b.dataset.pw)]; } if (!isNew) { p.name = $('#pn', el).value.trim() || p.name; p.typedBy = $('#pt', el).value; p.gender = $('#pg', el).value; } }
    $('#ok', el).onclick = async () => { if (sum() !== 100) { toast('The percentages must add up to 100'); return; } collect(); await saveProfile(p); closeSheet(); go('hjem'); toast('Profile saved'); };
  });
}
function quizRunner(title, qs, onDone, intro = '') {
  const ans = [];
  let i = 0;
  const step = () => {
    const q = qs[i];
    sheet(`<div class="quiz"><h2 style="margin-top:0">${esc(title)}</h2>${i === 0 && intro ? `<p class="mute">${esc(intro)}</p>` : ''}<div class="progress"><i style="width:${i / qs.length * 100}%"></i></div>
    <p class="mute">Question ${i + 1} of ${qs.length}</p><h3>${esc(q.q)}</h3>${q.a.map((a, ai) => `<button class="opt${ans[i] === ai ? ' on' : ''}" data-a="${ai}">${esc(a.t)}</button>`).join('')}
    <div class="row between" style="margin-top:10px">${i ? '<button class="btn small ghost" id="bk">Back</button>' : '<span></span>'}<button class="btn small ghost" data-close>Quit</button></div></div>`, el => {
      $$('[data-a]', el).forEach(b => b.onclick = () => { ans[i] = +b.dataset.a; i++; i < qs.length ? step() : onDone(ans); });
      const bk = $('#bk', el); if (bk) bk.onclick = () => { i--; step(); };
    });
  };
  step();
}
function essenceQuiz(p, isNew) {
  const training = p.typedBy === 'john' || p.typedBy === 'konsulent';
  quizRunner('Essence quiz', window.ESSENCE_QUIZ, async ans => {
    if (training && Object.values(p.essences).some(v => v > 0)) {
      const r = EN.trainFromExample(ans, p.essences);
      await DB.put('examples', { id: DB.uid(), answers: ans, truth: p.essences, typedBy: p.typedBy, created: Date.now() });
      sheet(`<h2 style="margin-top:0">Thank you, the quiz has learned from you</h2><p>The quiz guessed:</p>${ribbon(r.guess)}<p>Your typing:</p>${ribbon(p.essences)}<p class="mute">Difference: ${Math.round(r.err)} percentage points. The quiz weights have been adjusted towards your typing, so it gets closer next time.</p><button class="btn wide" data-close>Close</button>`);
      return;
    }
    p.essences = EN.scoreEssenceQuiz(ans);
    sheet(`<h2 style="margin-top:0">Your quiz result</h2>${ribbon(p.essences)}<div class="warnbox"><b>Suggestions only, not certain.</b> A quiz cannot see you. The only reliable way to know your essences is to be typed by John Kitchener or another trained essence consultant.</div><p class="mute">Use it as a starting point and adjust the percentages if something feels off. You can also check your features to compare.</p><button class="btn wide" id="nx">On to colour season</button>`, el => {
      $('#nx', el).onclick = () => profileForm(p, isNew);
    });
  }, training ? 'You are already typed. When you take the quiz, the app uses your typing as the answer key and gets better at typing others.' : 'Answer based on yourself in daylight, without makeup and styling, not on the clothes you usually wear.');
}
// ---------- features checklist ----------
const TRAIT_WARN = 'These are suggestions, not a typing. A checklist cannot see your energy and presence, and features can point several ways. The only reliable way to know your essences is to be typed by John Kitchener or another trained essence consultant.';
function traitsChecklist(p, isNew) {
  const ans = { ...(p.traits || {}) }, T = window.TRAITS || [];
  const groups = [...new Set(T.map(t => t.g))];
  sheet(`<h2 style="margin-top:0">Check your features</h2>
  <div class="warnbox"><b>Suggestions only.</b> ${esc(TRAIT_WARN)}</div>
  <div class="card"><p style="margin-top:0"><b>Let the app suggest from two photos</b></p><p class="mute" style="font-size:13px">Daylight, little makeup, plain clothes, hair away from the face. Take the face photo at arm's length or further, straight on, no big smile, hair behind your ears (close up, phone cameras make noses bigger and faces rounder). The app gives its overall impression of your essences and ticks the checklist below. Change what you disagree with. The photos are sent to Claude to be looked at and are not stored.</p>
  <div class="row" style="gap:10px;align-items:flex-start;flex-wrap:nowrap">
    <div style="flex:1;text-align:center"><img id="trimgf" alt="" style="display:none;width:100%;max-height:200px;object-fit:contain;border-radius:10px;margin-bottom:6px"><label class="btn small">1. Face<input type="file" accept="image/*" id="trphf" hidden></label></div>
    <div style="flex:1;text-align:center"><img id="trimgb" alt="" style="display:none;width:100%;max-height:200px;object-fit:contain;border-radius:10px;margin-bottom:6px"><label class="btn small">2. Full body<input type="file" accept="image/*" id="trphb" hidden></label></div></div>
  <p><button class="btn wide" id="trgo" disabled>Suggest my essences</button></p>
  <p class="mute" id="trst" style="font-size:13px;margin:8px 0 0"></p><div id="trmix"></div></div>
  <p class="mute">Or look in a mirror in daylight and pick what you see. Skip anything you are unsure of.</p>
  ${groups.map(g => `<h3 style="margin:14px 0 2px">${esc(g)}</h3>${T.filter(t => t.g === g).map(t => `<p style="margin:10px 0 4px"><b>${esc(t.q)}</b></p><div class="chips" style="flex-wrap:wrap">${t.a.map((a, i) => `<button type="button" class="chip${ans[t.id] === i ? ' on' : ''}" data-tr="${t.id}" data-ti="${i}">${esc(a.t)}</button>`).join('')}</div>`).join('')}`).join('')}
  <p class="mute" id="trn" style="margin-top:14px"></p>
  <p><button class="btn wide" id="trok">See what my features point to</button></p><button class="btn ghost wide" data-close>Cancel</button>`, el => {
    const cnt = () => { $('#trn', el).textContent = `${Object.keys(ans).length} of ${T.length} answered. Answer at least 6.`; };
    cnt();
    $$('[data-tr]', el).forEach(b => b.onclick = () => {
      const id = b.dataset.tr, i = +b.dataset.ti;
      if (ans[id] === i) delete ans[id]; else ans[id] = i;
      $$(`[data-tr="${id}"]`, el).forEach(x => x.classList.toggle('on', ans[id] === +x.dataset.ti)); cnt();
    });
    const photos = {};
    const pick = (inp, im, key) => $(inp, el).onchange = e => { const f = e.target.files[0]; if (!f) return; photos[key] = f; const i = $(im, el); i.src = URL.createObjectURL(f); i.style.display = 'block'; $('#trgo', el).disabled = false; };
    pick('#trphf', '#trimgf', 'face'); pick('#trphb', '#trimgb', 'body');
    const toUrl = async f => { const bm = await createImageBitmap(await shrink(f, 1400)), k = Math.min(1, 1024 / Math.max(bm.width, bm.height)), cv = document.createElement('canvas'); cv.width = Math.round(bm.width * k); cv.height = Math.round(bm.height * k); cv.getContext('2d').drawImage(bm, 0, 0, cv.width, cv.height); bm.close(); return cv.toDataURL('image/jpeg', 0.85); };
    $('#trgo', el).onclick = async () => {
      const stt = $('#trst', el), box = $('#trmix', el), go = $('#trgo', el); go.disabled = true; box.innerHTML = '';
      stt.innerHTML = busy('The app is looking at the photos… (up to a minute the first time)');
      try {
        const body = { gender: p.gender, code: localStorage.getItem('stil.chatcode') || '', device: deviceId(), traits: T.map(t => ({ id: t.id, q: t.q, a: t.a.map(x => x.t) })) };
        if (photos.face) body.face = await toUrl(photos.face); if (photos.body) body.body = await toUrl(photos.body);
        const r = await fetch(CHAT_API + '/traits', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).catch(() => { throw new Error('The app could not reach its photo reader.'); });
        const j = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(j.error || 'Something went wrong.'), { code: j.code });
        if (!j.person) { stt.textContent = 'The app could not see one person clearly. Try other photos.'; return; }
        let n = 0; for (const t of T) { const i = j.answers?.[t.id]; if (Number.isInteger(i) && i >= 0 && t.a[i]) { ans[t.id] = i; n++; } }
        $$('[data-tr]', el).forEach(x => x.classList.toggle('on', ans[x.dataset.tr] === +x.dataset.ti)); cnt();
        const mix = EN.toPercents(j.mix || {}), list = EN.sorted(mix).filter(([, v]) => v > 0);
        const pro = p.typedBy === 'john' || p.typedBy === 'konsulent';
        stt.textContent = '';
        box.innerHTML = `<p style="margin:10px 0 6px"><b>The app's impression</b></p>${ribbon(mix)}<div class="chips" style="flex-wrap:wrap;margin:8px 0">${list.map(([k, v]) => `<span class="tag" style="--c:${essColor(k)}">${esc(essName(k))} ${v} %</span>`).join(' ')}</div>
          <p style="font-size:14px">${esc(j.why || '')}</p><p class="mute" style="font-size:13px">An estimate from photos, not a typing. It also ticked ${n} of ${T.length} answers in the checklist below.</p>
          ${pro ? `<p class="mute" style="font-size:13px">You are typed by a professional, so your own typing stays as it is. This is just for comparison.</p>` : `<p><button class="btn wide" id="truse">Use as my starting point (I can adjust it)</button></p>`}`;
        const u = $('#truse', box); if (u) u.onclick = () => { p.traits = ans; p.essences = mix; p.typedBy = 'selv'; p.essSource = 'photo'; profileForm(p, isNew); };
      } catch (err) { stt.textContent = err.code === 'locked' ? 'Add the access code under Profile first.' : err.message; }
      finally { go.disabled = false; }
    };
    $('#trok', el).onclick = async () => {
      if (Object.keys(ans).length < 6) { toast('Answer at least 6 features'); return; }
      p.traits = ans; if (!isNew) await saveProfile(p);
      traitsResult(p, isNew);
    };
  });
}
function traitsScore(ans) {
  const tot = {}, why = {};
  for (const t of window.TRAITS || []) { const a = t.a[ans[t.id]]; if (!a) continue; for (const [k, v] of Object.entries(a.e)) { tot[k] = (tot[k] || 0) + v; (why[k] = why[k] || []).push(`${t.q.replace(/ \(.*\)/, '').toLowerCase()} ${a.t.toLowerCase()}`); } }
  return { pct: EN.toPercents(tot), why };
}
function traitsResult(p, isNew) {
  const { pct, why } = traitsScore(p.traits || {});
  const list = EN.sorted(pct).filter(([, v]) => v > 0);
  const poss = list.filter(([, v]) => v >= 15), weak = list.filter(([, v]) => v > 0 && v < 15);
  const self = p.typedBy === 'selv' || isNew;
  sheet(`<h2 style="margin-top:0">What your features might point to</h2>
  <div class="warnbox"><b>Suggestions only, not certain.</b> ${esc(TRAIT_WARN)}</div>
  ${poss.map(([k, v]) => `<div class="card" style="margin:10px 0"><div class="row between"><h3 style="margin:0"><span class="dot" style="--c:${essColor(k)}"></span> Possibly ${essName(k)}</h3><span class="tag" style="--c:${essColor(k)}">around ${v} %</span></div>
    <p class="mute" style="margin:4px 0">Based on: ${esc(why[k].join('; '))}.</p>
    <details class="why"><summary>What ${essName(k)} means</summary><p>${esc(ES().list[k].core)}</p><p class="mute">${esc(ES().list[k].physical)}</p></details>
    ${st.me ? `<div class="row"><button class="btn small ghost" data-pm="${k}">See ${essName(k)} muses</button></div>` : ''}</div>`).join('')}
  ${weak.length ? `<p class="mute">A few features also point to ${weak.map(([k, v]) => `${essName(k)} (around ${v} %)`).join(', ')}. Too few to say much.</p>` : ''}
  <p class="mute" style="font-size:13px">The percentages are a rough estimate from your answers, rounded to 5. A trained consultant may see a quite different blend.</p>
  ${p.typedBy === 'john' || p.typedBy === 'konsulent' ? `<p class="mute">You are already typed by a professional. Your typing stays as it is: ${esc(EN.sorted(p.essences).filter(([, v]) => v > 0).map(([k, v]) => essName(k) + ' ' + v + ' %').join(', '))}.</p><button class="btn wide" data-close>Close</button>` : `
  <h3>How to go on</h3><p>Read about each possible essence, look at its muses and notice what feels like you. Take the essence quiz as well. When the checklist and the quiz agree, you have a better starting point, but still not a typing.</p>
  <p><button class="btn wide" id="tquiz">Take the essence quiz</button></p>
  <p><button class="btn ghost wide" id="tuse">Use this as my starting point for now</button></p>
  <p class="mute" style="font-size:13px">You can change your percentages at any time under Profile. Getting typed by John Kitchener or another trained consultant is the only reliable answer.</p>`}`, el => {
    $$('[data-pm]', el).forEach(b => b.onclick = () => { closeSheet(); st.mus.ess = b.dataset.pm; st.mus.mode = 'ess'; st.mus.n = 12; if (st.me) go('muser'); });
    const q = $('#tquiz', el); if (q) q.onclick = () => essenceQuiz(p, isNew);
    const u = $('#tuse', el); if (u) u.onclick = () => { p.essences = pct; p.typedBy = 'selv'; p.essSource = 'features'; profileForm(p, isNew); };
  });
}
function seasonQuiz(p, isNew) {
  quizRunner('Colour season quiz', window.SEASON_QUIZ, ans => {
    const r = EN.scoreSeasonQuiz(ans);
    if (!r.best) { toast('Season data is missing'); return; }
    sheet(`<h2 style="margin-top:0">You look like a ${esc(r.best.name)}</h2><p>${esc(r.best.intro)}</p>${paletteStrip(r.best)}
    <p class="mute" style="margin-top:10px">Runner-up: ${esc(r.runnerUp?.name || '')}. A professional colour analysis with drapes is more accurate.</p>
    <button class="btn wide" id="use">Use ${esc(r.best.name)}</button><p></p><button class="btn ghost wide" id="use2">Use ${esc(r.runnerUp?.name || '')}</button>`, el => {
      $('#use', el).onclick = () => { p.season = r.best.id; profileForm(p, isNew); };
      $('#use2', el).onclick = () => { p.season = r.runnerUp.id; profileForm(p, isNew); };
    });
  }, 'Answer in daylight without makeup.');
}
V.profil = () => {
  const p = st.me;
  return `<h1>${esc(p.name || 'Profile')}</h1><p><button class="btn wide" id="ed2">Edit my profile</button></p><p class="mute" style="font-size:13px;margin-top:-4px">Name, women or men, essences and percentages, colour season, styles I love, pieces and fabrics, and the style I want to go for.</p><div class="card">${ribbon(p.essences)}<p class="mute" style="margin-top:8px">${esc(typedLabel(p.typedBy))} · ${esc(seasonName(p.season))}</p>
  <div class="acts"><button class="btn small ghost" id="trc">Check my features</button><button class="btn small ghost" id="eq">Essence quiz</button><button class="btn small ghost" id="sq">Season quiz</button></div></div>
  ${p.typedBy === 'selv' ? '<div class="warnbox">Your essences come from self-testing, so they are suggestions, not a typing. The only reliable way to know them is to be typed by John Kitchener or another trained essence consultant.</div>' : ''}
  ${p.typedBy !== 'selv' ? '<p class="mute">You were typed by a professional. If you take the essence quiz, the app learns from your typing and gets better at typing others.</p>' : ''}
  <h2>Style chat</h2><div class="card"><label class="f" for="pcode" style="margin-top:0">Access code</label><div class="row" style="flex-wrap:nowrap;gap:8px"><input type="text" id="pcode" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(localStorage.getItem('stil.chatcode') || '')}"><button class="btn small" id="pcsave">Save</button></div><p class="mute" style="font-size:13px">The code you were given with the app. It lets the app read your photos and use the chat.</p></div>
  <h2>Full-length photo for AI-me</h2><div class="card"><p class="mute">Stand straight, whole body in frame, plain background and close-fitting clothes.</p><div class="row"><label class="btn small">Choose photo<input type="file" accept="image/*" id="bodyIn" hidden></label>${p.body ? '<span class="mute">Photo saved</span>' : ''}</div></div>
  <h2>Profiles on this phone</h2><div class="card">${st.profiles.map(x => `<div class="row between" style="padding:6px 0"><span>${esc(x.name)}${x.id === p.id ? ' <small>(active)</small>' : ''}</span>${x.id === p.id ? '' : `<button class="btn small ghost" data-sw="${x.id}">Switch</button>`}</div>`).join('')}
  <button class="btn small ghost" id="newp" style="margin-top:8px">New profile</button></div>
  <h2>Backup</h2><div class="card"><div class="row"><button class="btn small ghost" id="exp">Save backup</button><label class="btn small ghost">Restore backup<input type="file" accept="application/json" id="imp" hidden></label></div><p class="mute">The backup includes profiles, wardrobe and looks. Photos are not included.</p></div>`;
};
V.profilMount = v => {
  $('#ed2', v).onclick = () => profileForm(structuredClone(st.me), false);
  $('#pcode', v).oninput = e => localStorage.setItem('stil.chatcode', e.target.value.trim());
  $('#pcsave', v).onclick = () => { localStorage.setItem('stil.chatcode', $('#pcode', v).value.trim()); $('#pcode', v).blur(); toast('Code saved'); };
  $('#eq', v).onclick = () => essenceQuiz(structuredClone(st.me), false);
  $('#trc', v).onclick = () => traitsChecklist(structuredClone(st.me), false);
  $('#sq', v).onclick = () => seasonQuiz(structuredClone(st.me), false);
  $('#bodyIn', v).onchange = async e => { const f = e.target.files[0]; if (!f) return; const b = await shrink(f, 1400); st.me.body = await DB.putBlob(b); await saveProfile(st.me); toast('Photo saved'); render(); };
  $$('[data-sw]', v).forEach(b => b.onclick = async () => { localStorage.setItem('stil.active', b.dataset.sw); await load(); go('hjem'); });
  $('#newp', v).onclick = () => { localStorage.removeItem('stil.active'); st.me = null; go('start'); };
  $('#exp', v).onclick = async () => {
    const data = { v: 1, profiles: st.profiles, items: await DB.all('items'), looks: await DB.all('looks'), muses: await DB.all('muses') };
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' })); a.download = 'essence-backup.json'; a.click();
  };
  $('#imp', v).onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const d = JSON.parse(await f.text()); for (const k of ['profiles', 'items', 'looks', 'muses']) for (const o of d[k] || []) await DB.put(k, o); await load(); toast('Backup restored'); render(); } catch (err) { toast('The file could not be read'); } };
};

// ---------- images ----------
async function shrink(file, max) {
  try {
    const img = await createImageBitmap(file);
    const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return await new Promise(r => c.toBlob(r, 'image/jpeg', 0.86));
  } catch (e) { return file; }
}

// ---------- ASSESS / ITEM EDITOR ----------
const essSelect = (id, val, none = 'Not sure') => `<select id="${id}"><option value="">${none}</option>${ES().order.map(k => `<option value="${k}"${val === k ? ' selected' : ''}>${essName(k)}</option>`).join('')}</select>`;
// Read type, placement, cut, fabric and pattern from the name the user writes.
const TYPE_WORDS = [
  ['Kjole', ['dress', 'gown', 'kjole', 'gallakjole', 'jumpsuit', 'buksedragt']],
  ['Jakke', ['jacket', 'blazer', 'coat', 'trench', 'parka', 'cape', 'jakke', 'frakke', 'kåbe', 'overcoat', 'gilet', 'vest']],
  ['Sko', ['shoes', 'shoe', 'boots', 'boot', 'heels', 'pumps', 'loafers', 'sandals', 'sneakers', 'trainers', 'flats', 'mules', 'brogues', 'oxfords', 'sko', 'støvler', 'stiletter']],
  ['Taske', ['bag', 'tote', 'clutch', 'purse', 'backpack', 'briefcase', 'taske', 'pung']],
  ['Smykke', ['necklace', 'earrings', 'earring', 'ring', 'bracelet', 'brooch', 'pendant', 'watch', 'cufflinks', 'locket', 'choker', 'halskæde', 'øreringe', 'armbånd', 'broche', 'ur', 'vedhæng']],
  ['Tilbehør', ['scarf', 'belt', 'hat', 'sunglasses', 'glasses', 'gloves', 'tie', 'beret', 'cap', 'beanie', 'tørklæde', 'bælte', 'hat', 'solbriller', 'handsker', 'slips']],
  ['Underdel', ['skirt', 'trousers', 'pants', 'jeans', 'shorts', 'culottes', 'chinos', 'nederdel', 'bukser', 'leggings']],
  ['Overdel', ['blouse', 'shirt', 'top', 'tee', 't-shirt', 'tshirt', 'knit', 'sweater', 'jumper', 'cardigan', 'turtleneck', 'tank', 'camisole', 'bodysuit', 'polo', 'hoodie', 'bluse', 'skjorte', 'trøje', 'strik', 'rullekrave']]
];
function guessPiece(name) {
  const t = ' ' + (name || '').toLowerCase().replace(/[^a-zæøåéü0-9 -]+/g, ' ') + ' ';
  const has = w => t.includes(' ' + w + ' ') || t.includes(' ' + w + 's ');
  // the garment noun is usually last, so take the type word that appears latest
  let cat = '', at = -1;
  for (const [c, ws] of TYPE_WORDS) for (const w of ws) { const i = t.lastIndexOf(' ' + w); if (i > at && has(w)) { at = i; cat = c; } }
  if (cat === 'Kjole' && isMan()) cat = 'Overdel';
  const words = EN.findWords(name), best = kinds => { const tot = {}; words.filter(w => kinds.includes(w.k)).forEach(w => Object.entries(w.e).forEach(([k, v]) => tot[k] = (tot[k] || 0) + v * (w.k === 'piece' ? 0.4 : 1))); const b = Object.entries(tot).sort((a, b) => b[1] - a[1])[0]; return b && b[1] >= 1 ? b[0] : ''; };
  const why = kinds => words.filter(w => kinds.includes(w.k)).map(w => w.w).join(', ');
  const face = /\b(ring|bracelet|watch|armbånd|cufflinks|belt|bælte|gloves|handsker)\b/.test(t) ? 'tilbehør' : /\b(scarf|hat|beret|tørklæde|sunglasses|glasses|solbriller|tie|slips)\b/.test(t) ? 'ansigt' : '';
  const place = face || ({ Overdel: 'ansigt', Kjole: 'ansigt', Jakke: 'ansigt', Smykke: 'ansigt', Underdel: 'krop', Sko: 'krop', Taske: 'tilbehør', 'Tilbehør': 'tilbehør' })[cat] || '';
  return { cat, place, essence: best(['cut', 'piece', 'detail']), fabricEss: best(['fabric']), printEss: best(['pattern']), why: { cut: why(['cut', 'piece', 'detail']), fabric: why(['fabric']), print: why(['pattern']) }, words };
}
function itemEditor(item, status = 'considering') {
  const it = item ? structuredClone(item) : { id: DB.uid(), pid: st.me.id, name: '', cat: 'Overdel', essence: '', hex: '', place: 'ansigt', details: 0, flags: {}, price: '', status, note: '', created: Date.now() };
  let photoBlob = null, pendingCut = null;
  sheet(`<h2 style="margin-top:0">${item ? 'Edit' : 'Assess a piece'}</h2>
  <div class="pick" id="pick" ${it.photo ? '' : 'hidden'}>${it.photo ? `<img data-blob="${esc(it.photo)}" alt="" style="display:none">` : ''}<canvas id="cv" width="10" height="10" hidden></canvas></div>
  <div class="row" style="margin:8px 0"><label class="btn small ghost">${it.photo ? 'Change photo' : 'Take or choose a photo'}<input type="file" accept="image/*" id="ph" hidden></label>${it.photo ? '<button class="btn small ghost" id="rd">Read the photo again</button>' : ''}<small id="pickhelp" class="mute">${it.photo ? 'Tap the fabric to read its colour' : ''}</small></div>
  ${it.name ? '' : '<p class="mute" id="nmask" style="font-size:13px;margin:4px 0 0">Just take or choose a photo: the app reads the piece, the colour and the essences itself. <button class="linkbtn" id="nmshow">No photo? Describe it instead</button></p>'}
  <div id="nmwrap" ${it.name ? '' : 'hidden'}><label class="f" for="nm">Name</label><input type="text" id="nm" value="${esc(it.name)}" placeholder="E.g. velvet wrap blouse, tailored wool coat">
  <p class="mute" id="pwhint" style="font-size:13px;margin:4px 0 0"></p></div>
  <div id="rest" ${item ? '' : 'hidden'}><div id="read" class="readout"></div>
  <details id="adj"><summary>Adjust what the app read</summary>
  <div class="grid2"><div><label class="f" for="ct">Type</label><select id="ct">${cats().map(c => `<option value="${c}"${c === it.cat ? ' selected' : ''}>${catLabel(c)}</option>`).join('')}</select></div>
  <div><label class="f" for="pl">Placement</label><select id="pl">${[['ansigt', 'Near the face'], ['krop', 'Lower down'], ['tilbehør', 'Accessory']].map(([k, t]) => `<option value="${k}"${it.place === k ? ' selected' : ''}>${t}</option>`).join('')}</select></div></div>
  <p class="mute" id="pwexp" style="margin:14px 0 0"></p>
  <div class="grid2"><div><label class="f" for="es" id="lb-es">Cut / shape</label>${essSelect('es', it.essence)}</div><div><label class="f" for="ef" id="lb-ef">Fabric</label>${essSelect('ef', it.fabricEss)}</div></div>
  <label class="f" for="ep" id="lb-ep">Pattern</label>${essSelect('ep', it.printEss, 'No pattern / not sure')}
  <label class="f">What does the piece have? (tick all that apply)</label>${FLAGS.map(([k, t]) => `<label class="row" style="min-height:40px"><input type="checkbox" data-fl="${k}"${it.flags[k] ? ' checked' : ''} style="width:22px;height:22px"> ${t}</label>`).join('')}
  <div class="grid2"><div><label class="f" for="dt">Decorative details</label><input type="number" inputmode="numeric" id="dt" min="0" max="9" value="${it.details || 0}"></div></div></details>
  <div class="grid2"><div><label class="f" for="hx">Colour</label><div class="row" style="flex-wrap:nowrap"><input type="color" id="hx" value="${esc(it.hex || '#d4a5a5')}" style="width:52px;height:46px;border:0;background:none;padding:0"><small id="hxn" class="mute"></small></div></div><div></div></div>
  <div id="vd"></div>
  <label class="f" for="stt">Status</label><select id="stt">${STATUS.map(s => `<option value="${s}"${s === it.status ? ' selected' : ''}>${STATUS_LABEL[s]}</option>`).join('')}</select>
  <div id="buyf" ${['own', 'bought'].includes(it.status) ? 'hidden' : ''}><label class="f" for="pr">Price</label><input type="text" id="pr" inputmode="decimal" value="${esc(it.price)}">
  <label class="f" for="nt">Note or link</label><textarea id="nt">${esc(it.note)}</textarea></div>
  <p><button class="btn wide" id="sv">Save to wardrobe</button></p></div>
  <div class="row between">${item ? '<button class="btn small ghost" id="dl" style="color:var(--bad);border-color:var(--bad)">Delete</button>' : '<span></span>'}<button class="btn small ghost" data-close>Close</button></div>`, async el => {
    const cv = $('#cv', el), ctx = cv.getContext('2d', { willReadFrequently: true });
    $('#stt', el).addEventListener('change', e => { $('#buyf', el).hidden = ['own', 'bought'].includes(e.target.value); });
    let hasColor = !!it.hex;
    const draw = async src => { const img = new Image(); img.src = src; await img.decode(); const k = Math.min(1, 900 / img.width); cv.width = img.width * k; cv.height = img.height * k; ctx.drawImage(img, 0, 0, cv.width, cv.height); cv.hidden = false; $('#pick', el).hidden = false; $('#pickhelp', el).textContent = 'Tap the fabric to read its colour'; };
    if (it.photo) draw(await DB.url(it.cutout || it.photo));
    const look = async (blob, isNew, light) => {
      const help = $('#pickhelp', el), nm = $('#nm', el); help.innerHTML = busy('The app is looking at the photo… (up to a minute the first time)');
      try {
        const r = await analyzePhoto(blob, nm.dataset.auto ? '' : nm.value.trim());
        if (!r.found) { help.textContent = 'The app could not see a piece of clothing or jewellery on the photo.'; return; }
        if (!light && (!nm.value.trim() || nm.dataset.auto || !isNew)) { nm.value = cap(r.name); nm.dataset.auto = '1'; }
        $('#nmwrap', el).hidden = false; $('#rest', el).hidden = false; $('#nmask', el)?.remove();
        const ne = x => x === 'none' ? '' : x;
        if (!light) { $('#ct', el).value = r.cat; $('#pl', el).value = r.place; $('#es', el).value = ne(r.cut); $('#ef', el).value = ne(r.fabric); $('#ep', el).value = ne(r.pattern); $('#dt', el).value = r.details || 0;
        ['ct', 'pl', 'es', 'ef', 'ep'].forEach(id => touched.add(id)); }
        if (/^#[0-9a-f]{6}$/i.test(r.hex)) { $('#hx', el).value = r.hex.toLowerCase(); hasColor = true; it.colourName = String(r.colour || '').trim().toLowerCase(); }
        it.mix = Object.fromEntries(Object.entries(r.mix || {}).filter(([, v]) => v > 0)); it.why = r.why || ''; it.parts = Array.isArray(r.parts) ? r.parts : [];
        readout(); upd();
        help.innerHTML = busy('Read. Now removing the background…');
        clientLog('cut start, outline points ' + (r.outline || []).length);
        const timeout = ms => new Promise(res => setTimeout(() => { clientLog('cut: magic touch timed out'); res(null); }, ms));
        let c = await Promise.race([cutAt(blob, r.point, r.box), timeout(20000)]); if (!c) { c = await polygonCut(blob, r.outline).catch(() => null); clientLog('cut: magic touch gave nothing, outline ' + (c ? 'used' : 'failed too')); } if (c) { pendingCut = c; draw(URL.createObjectURL(c)); clientLog('cut ok, ' + c.size + ' bytes'); } else clientLog('cut: no cut-out at all');
        help.textContent = 'Read by the app from the photo. Change anything that is wrong.';
      } catch (err) {
        if (err.code === 'locked') {
          // without the code the app can only read colour from pixels, not the essences: ask for it right here
          help.innerHTML = `<b>The app needs the access code to find the essences in the piece.</b> Without it, it can only guess the colour.<br><input type="text" id="lcode" placeholder="Access code" autocapitalize="off" autocomplete="off" style="margin:8px 0"><button class="btn small" id="lgo">Try again</button>`;
          $('#lgo', el).onclick = () => { const c = $('#lcode', el).value.trim(); if (!c) return; localStorage.setItem('stil.chatcode', c); look(blob, isNew, light); };
        } else { help.textContent = err.message + ' Write what it is below.'; $('#nmwrap', el).hidden = false; $('#rest', el).hidden = false; $('#nmask', el)?.remove(); }
        toast(err.code === 'locked' ? 'Access code missing or wrong (Profile → Style chat)' : err.message);
        if (isNew) { pendingCut = await bestCutout(blob) || false; autoColour(); if (pendingCut) draw(URL.createObjectURL(pendingCut)); }
      }
    };
    $('#ph', el).onchange = async e => { const f = e.target.files[0]; if (!f) return; photoBlob = await shrink(f, 1400); pendingCut = null; await draw(URL.createObjectURL(photoBlob)); await look(photoBlob, true); };
    // pieces saved before the app could ask Claude got their colour from the photo's pixels, often wrong (shadows, background): re-read colour and blend once
    if (item && it.photo && !it.mix) (async () => { const b = await DB.blob(it.photo); await look(b, false, true); if (!it.mix) return; upd(); if (pendingCut) { it.cutout = await DB.putBlob(pendingCut); pendingCut = null; } await DB.put('items', it); await loadMine(); })();
    const rd = $('#rd', el); if (rd) rd.onclick = async () => { rd.disabled = true; const b = await DB.blob(it.photo); photoBlob = photoBlob || null; await look(b, false); if (pendingCut) { it.cutout = await DB.putBlob(pendingCut); pendingCut = null; } rd.disabled = false; };
    $('#nm', el).addEventListener('input', e => { delete e.target.dataset.auto; });
    const nms = $('#nmshow', el); if (nms) nms.onclick = () => { $('#nmwrap', el).hidden = false; $('#rest', el).hidden = false; $('#nmask', el).remove(); $('#nm', el).focus(); };
    cv.onclick = e => {
      const r = cv.getBoundingClientRect(), x = Math.round((e.clientX - r.left) / r.width * cv.width), y = Math.round((e.clientY - r.top) / r.height * cv.height);
      const d = ctx.getImageData(Math.max(0, x - 3), Math.max(0, y - 3), 7, 7).data; let R = 0, G = 0, B = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 128) continue; R += d[i]; G += d[i + 1]; B += d[i + 2]; n++; }
      if (!n) return; $('#hx', el).value = EN.rgbHex(R / n, G / n, B / n).toLowerCase(); hasColor = true; delete it.colourName; upd();
    };
    const upd = () => { try { upd0(); } catch (e) { clientLog('assessment failed: ' + (e.stack || e) + ' | ' + JSON.stringify({ cat: it.cat, place: it.place, essence: it.essence, fabricEss: it.fabricEss, printEss: it.printEss, hex: it.hex, mix: it.mix, flags: it.flags, details: it.details, status: it.status })); } };
    const upd0 = () => {
      it.name = $('#nm', el).value; it.cat = $('#ct', el).value; it.place = $('#pl', el).value; it.essence = $('#es', el).value; it.fabricEss = $('#ef', el).value; it.printEss = $('#ep', el).value;
      it.details = +$('#dt', el).value || 0; it.hex = hasColor ? $('#hx', el).value.toUpperCase() : ''; it.price = $('#pr', el).value; it.status = $('#stt', el).value; it.note = $('#nt', el).value;
      it.manual = [...touched]; it.flags = {}; $$('[data-fl]', el).forEach(c => { if (c.checked) it.flags[c.dataset.fl] = true; });
      const se = EN.season(st.me.season);
      if (it.hex) { const n = se ? EN.nearest(it.hex, EN.allColors(se)) : {}; $('#hxn', el).innerHTML = `<b style="color:var(--ink);font-size:15px">${esc(cap(it.colourName || colourWord(it.hex)))}</b>${n.c && n.d < 12 ? '<br>In your palette' : ''}`; }
      const v = EN.verdict(it, st.me), im = EN.itemMix(it);
      $('#vd', el).innerHTML = v.lines.length ? `<div class="verdict ${v.overall}"><h3>${v.label}</h3>${coverHtml(v)}${Object.keys(im).length ? '<b>The piece reads as:</b> ' + mixBar(im, true) : ''}${partsHtml(it, v)}${it.why ? `<div class="vl info">${esc(it.why)}</div>` : ''}${(() => { const L = l => `<div class="vl ${l.lvl}">${esc(l.t)}</div>`, yes = v.lines.filter(l => ['good', 'ok'].includes(l.lvl) && !l.no), no = v.lines.filter(l => ['bad', 'warn'].includes(l.lvl) || l.no), info = v.lines.filter(l => l.lvl === 'info');
        return `${yes.length ? `<p style="margin:12px 0 2px"><b>What works for you in this piece</b></p>${yes.map(L).join('')}` : ''}${no.length ? `<p style="margin:12px 0 2px"><b>What does not work for you in this piece</b></p>${no.map(L).join('')}` : ''}${info.filter(l => !l.t.startsWith('Budget: ')).length ? `<div style="margin-top:12px">${info.filter(l => !l.t.startsWith('Budget: ')).map(L).join('')}</div>` : ''}`; })()}</div>` : '';
    };
    const touched = new Set(item?.manual || []);
    ['ct', 'pl', 'es', 'ef', 'ep'].forEach(id => $('#' + id, el).addEventListener('change', () => touched.add(id)));
    const readout = () => {
      const lab = { ansigt: 'near the face', krop: 'lower down', 'tilbehør': 'accessory' }, g = guessPiece($('#nm', el).value);
      const part = (id, label, why) => { const v = $('#' + id, el).value; return v ? `<span class="tag" style="--c:${essColor(v)}">${label}: ${essName(v)}${why && !touched.has(id) ? ' (' + esc(why) + ')' : ''}</span>` : ''; };
      const PW = EN.partWords($('#ct', el).value), C = cap;
      $('#lb-es', el).textContent = C(PW.cut); $('#lb-ef', el).textContent = C(PW.fabric); $('#lb-ep', el).textContent = C(PW.pattern);
      $('#pwhint', el).textContent = photoBlob || it.photo ? '' : `Describe the ${PW.cut}, ${PW.fabric} and ${PW.pattern} in a few words. The app works out the rest.`;
      $('#pwexp', el).textContent = $('#ct', el).value === 'Smykke' ? 'An essence can sit in the whole piece, or only in the design, the material or the stones. A classic hoop in hammered gold is Classic in the design and Natural in the material.' : `An essence can sit in the whole piece, or only in the ${PW.cut}, the ${PW.fabric} or the ${PW.pattern}. A tailored blazer in velvet is Classic in the cut and Romantic in the fabric.`;
      $('#read', el).innerHTML = $('#nm', el).value.trim() ? `<div class="row" style="gap:6px;margin-top:8px"><span class="tag">${catLabel($('#ct', el).value)} · ${lab[$('#pl', el).value] || ''}</span>${part('es', C(PW.cut), g.why.cut)}${part('ef', C(PW.fabric), g.why.fabric)}${part('ep', C(PW.pattern), g.why.print)}</div>${!$('#es', el).value && !$('#ef', el).value ? `<p class="mute" style="font-size:13px;margin:6px 0 0">${esc(PW.hint)}</p>` : ''}` : '';
    };
    const guess = () => {
      const g = guessPiece($('#nm', el).value);
      if (g.cat && !touched.has('ct')) $('#ct', el).value = g.cat;
      if (!touched.has('pl')) $('#pl', el).value = g.place || ({ Overdel: 'ansigt', Kjole: 'ansigt', Jakke: 'ansigt', Smykke: 'ansigt', Underdel: 'krop', Sko: 'krop' })[$('#ct', el).value] || 'tilbehør';
      if (!touched.has('es')) $('#es', el).value = g.essence;
      if (!touched.has('ef')) $('#ef', el).value = g.fabricEss;
      if (!touched.has('ep')) $('#ep', el).value = g.printEss;
      if (!item) { const fl = new Set(g.words.flatMap(w => Object.entries(w.e).filter(([, v]) => v >= 3).map(([k]) => k))); $$('[data-fl]', el).forEach(c => c.checked = fl.has(c.dataset.fl)); }
    };
    $('#nm', el).addEventListener('input', guess);
    if (item) guess();   // re-read older pieces with the current rules (fields set by hand are kept)
    $('#ct', el).addEventListener('change', () => { if (!touched.has('pl')) { touched.delete('ct'); guess(); touched.add('ct'); } });
    el.addEventListener('input', readout); el.addEventListener('change', readout);
    // read the main colour from the photo automatically (centre of the piece)
    const autoColour = () => { if (cv.hidden || !cv.width) return; $('#hx', el).value = garmentColour(ctx, cv.width, cv.height); hasColor = true; delete it.colourName; upd(); readout(); };
    $('#hx', el).addEventListener('input', () => { hasColor = true; delete it.colourName; upd(); });
    el.addEventListener('input', upd); el.addEventListener('change', upd); upd(); readout();
    $('#sv', el).onclick = async () => {
      upd(); if (!it.name.trim() && (photoBlob || it.photo)) it.name = catLabel(it.cat) || 'Piece'; if (!it.name.trim()) { toast('Take a photo or write what the piece is'); $('#nm', el).focus(); return; }
      let cut = null;
      if (photoBlob) { it.photo = await DB.putBlob(photoBlob); delete it.cutout; cut = pendingCut === null ? await bestCutout(photoBlob) : pendingCut || null; if (cut) it.cutout = await DB.putBlob(cut); }
      await DB.put('items', it); await loadMine(); closeSheet(); toast(!photoBlob ? 'Saved to wardrobe' : cut ? 'Saved. The background is removed, fine-tune it under AI-me if needed' : 'Saved. The background was too busy to remove, you can cut it out under AI-me'); render();
    };
    const dl = $('#dl', el); if (dl) dl.onclick = async () => { if (dl.dataset.sure) { await DB.del('items', it.id); await loadMine(); closeSheet(); render(); toast('Deleted'); } else { dl.dataset.sure = 1; dl.textContent = 'Tap again to delete'; } };
  });
}

// ---------- FIND ----------
V.find = () => {
  const seg = `<div class="chips"><button class="chip${st.find.tab !== 'jewel' ? ' on' : ''}" data-ft="clothes">Clothes</button><button class="chip${st.find.tab === 'jewel' ? ' on' : ''}" data-ft="jewel">Jewellery</button><button class="chip${st.find.tab === 'acc' ? ' on' : ''}" data-ft="acc">Accessories</button><button class="chip${st.find.tab === 'words' ? ' on' : ''}" data-ft="words">Style words</button></div>`;
  if (st.find.tab === 'acc') return `<h1>Accessories</h1>${seg}${accView()}`;
  if (st.find.tab === 'jewel') return `<h1>Jewellery</h1>${seg}${jewelView()}`;
  if (st.find.tab === 'words') return `<h1>Style words</h1>${seg}${wordsView()}`;
  return `<h1>Find clothes</h1>${seg}` + findClothes();
};
function accView() {
  const A = window.ACCESSORIES || {}, secs = (window.ACC_SECTIONS || {})[isMan() ? 'm' : 'w'] || [], cur = secs.find(x => x[0] === st.find.acc) ? st.find.acc : secs[0]?.[0];
  const f = EN.formula(st.me).filter(x => A[x.k]), se = EN.season(st.me.season);
  const neu = EN.allColors(se).filter(c => ['neutrals', 'darks'].includes(c.g));
  let n = 0;
  return `<p class="mute">Accessories are where the smaller essences in your blend get to show. Each idea gets a neutral from ${esc(se?.name || 'your colour season')}, so it works with most of your wardrobe.</p>
  <div class="chips" style="flex-wrap:wrap">${secs.map(([k, t]) => `<button class="chip${k === cur ? ' on' : ''}" data-acc="${k}">${esc(t)}</button>`).join('')}</div>
  ${f.map(x => { const items = A[x.k][cur] || []; if (!items.length) return ''; return `<div class="card"><div class="row between"><h3 style="margin:0"><span class="dot" style="--c:${essColor(x.k)}"></span> ${x.info.name} ${x.p} %</h3><span class="tag" style="--c:${essColor(x.k)}">${esc(EN.dosage(x.p).label)}</span></div>
    <p class="mute" style="margin:6px 0">${esc(A[x.k].note || '')}</p>
    ${items.map(q => { const c = neu.length ? neu[(n++ * 5) % neu.length] : null, query = (c ? c.n.toLowerCase() + ' ' : '') + q; return `<details class="acc"><summary><span class="sw" style="--c:${c?.h || '#ccc'}"></span>${esc(query)}</summary><div class="links shop">${EN.shopLinks(query).map(([nm, u]) => `<a href="${u}" target="_blank" rel="noopener">${nm}</a>`).join('')}</div></details>`; }).join('')}</div>`; }).join('')}`;
}
function jewelRole(p) { return p >= 35 ? 'Your everyday base' : p >= 20 ? 'One statement piece' : p >= 10 ? 'One piece in the outfit' : 'A tiny touch'; }
function jewelView() {
  const J = window.JEWELLERY || {}, f = EN.formula(st.me).filter(x => J[x.k]), se = EN.season(st.me.season), g = EN.gemsFor(st.me), av = EN.avoids(st.me).filter(x => J[x.k]);
  const link = q => `<div class="links shop">${EN.jewelLinks(q).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}</div>`;
  return `<div class="card shops"><b>Antique and vintage jewellery</b><p class="mute" style="margin:4px 0 10px">Each search idea below opens in these shops too.</p><div class="row"><a class="btn small" href="https://oldmineshop.com" target="_blank" rel="noopener">Oldmine</a><a class="btn small ghost" href="https://nextminejewelry.com" target="_blank" rel="noopener">Nextmine Jewelry</a></div></div>
  <p class="mute">Worked out from your essences (style, scale, shape) and ${esc(se?.name || 'your colour season')} (metals and stones). Jewellery is often where the smaller essences live.</p>
  <h2>Your jewellery formula</h2>
  ${f.map(x => { const j = J[x.k]; return `<div class="card"><div class="row between"><h3 style="margin:0"><span class="dot" style="--c:${essColor(x.k)}"></span> ${x.info.name} ${x.p} %</h3><span class="tag" style="--c:${essColor(x.k)}">${jewelRole(x.p)}</span></div>
    <p style="margin-top:8px"><b>Scale:</b> ${esc(j.scale)}</p><p><b>Shapes:</b> ${esc(j.shapes)}</p><p><b>Finish:</b> ${esc(j.finish)}</p><p><b>Eras to look at:</b> ${esc(j.eras.join(', '))}</p>
    <details class="why"><summary>Search ideas</summary>${j.pieces.map(q => `<div class="sug" style="grid-template-columns:1fr"><div><b>${esc(q)}</b>${link(q)}</div></div>`).join('')}</details></div>`; }).join('')}
  ${se ? `<h2>Metals</h2><div class="card"><p><b>Best:</b> ${esc((se.metals?.best || []).join(', '))}</p>${se.metals?.ok?.length ? `<p><b>Also good:</b> ${esc(se.metals.ok.join(', '))}</p>` : ''}${se.metals?.avoid?.length ? `<p><b>Avoid near the face:</b> ${esc(se.metals.avoid.join(', '))}</p>` : ''}</div>` : ''}
  ${g.good.length ? `<h2>Stones in your colours</h2><div class="card"><div class="gems">${g.good.map(x => `<a class="gem" href="${EN.jewelLinks(x.n.replace(/ \(.*\)/, '') + ' jewellery')[0][1]}" target="_blank" rel="noopener"><span class="sw" style="--c:${esc(x.h)}"></span><span>${esc(x.n)}</span></a>`).join('')}</div><p class="mute">Matched against your palette. Tap a stone to search for it.</p></div>` : ''}
  ${g.avoid.length ? `<h2>Stones to keep away from your face</h2><div class="card"><div class="gems">${g.avoid.map(x => `<span class="gem"><span class="sw" style="--c:${esc(x.h)}"></span><span>${esc(x.n)}<br><small>like ${esc(x.near.toLowerCase())}</small></span></span>`).join('')}</div><p class="mute">Fine in a ring or bracelet, further from the face.</p></div>` : ''}
  ${av.length ? `<h2>Jewellery that is not you</h2><div class="card">${av.map(x => `<p><b>${x.info.name}:</b> ${esc(J[x.k].scale)}. ${esc(J[x.k].shapes)}</p>`).join('')}</div>` : ''}`;
}
function wordsView() {
  const chosen = (st.me.words || []).map(w => (window.STYLE_WORDS || []).find(x => x.w === w)).filter(Boolean);
  const groups = [['piece', 'Pieces'], ['fabric', 'Fabrics'], ['cut', 'Cuts and shapes'], ['pattern', 'Patterns'], ['detail', 'Details'], ['mood', 'Moods']];
  const res = chosen.map(w => EN.translateWord(w, st.me));
  const lab = { fits: ['good', 'Fits your blend'], partly: ['warn', 'Partly yours'], not: ['bad', 'Not your essence, here is your version'] };
  return `<p class="mute">Write or pick the words for the style you love. The app shows which essences they point to and translates each one into a version that works with your own blend. You do not have to give up what you love.</p>
  <div class="card"><label class="f" for="wt" style="margin-top:0">Describe the style you want</label><textarea id="wt" placeholder="E.g. velvet, draped, smart but cosy, big roses"></textarea><p><button class="btn small" id="wadd">Find the words</button></p></div>
  ${res.length ? `<h2>Your words, translated</h2><div class="card"><b>What your words point to</b>${mixBarFn(EN.wordsMix(chosen))}<b>Your blend</b>${mixBarFn(st.me.essences)}</div>
  ${res.map(r => `<div class="card"><div class="row between"><h3 style="margin:0">${esc(r.word.w)}</h3><button class="btn small ghost" data-wrm="${esc(r.word.w)}" aria-label="Remove ${esc(r.word.w)}">Remove</button></div>
    <div class="row" style="gap:6px;margin:6px 0">${r.own.map(o => `<span class="tag" style="--c:${essColor(o.k)}">${essName(o.k)}${o.p ? ' · you ' + o.p + ' %' : ' · not yours'}</span>`).join('')}</div>
    <div class="vl ${lab[r.status][0]}"><b>${lab[r.status][1]}</b></div><p><b>Your version:</b> ${esc(r.yours)}</p>
    <div class="links shop">${EN.shopLinks(r.query).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}</div></div>`).join('')}
  <p><button class="btn ghost small" id="wclr">Clear all words</button></p>` : ''}
  <h2>Or pick words</h2>${groups.map(([k, t]) => `<h3 style="margin:12px 0 4px">${t}</h3><div class="chips" style="flex-wrap:wrap">${(window.STYLE_WORDS || []).filter(w => w.k === k).map(w => `<button class="chip${(st.me.words || []).includes(w.w) ? ' on' : ''}" data-word="${esc(w.w)}">${esc(w.w)}</button>`).join('')}</div>`).join('')}`;
}
function mixBarFn(m) { return mixBar(m, true); }
function myBudget() { try { return JSON.parse(localStorage.getItem('stil.budget') || '[]'); } catch (_) { return []; } }
function cap1(t) { return t.charAt(0).toUpperCase() + t.slice(1).toLowerCase(); }
function sugWhy(s) {
  const p = +st.me.essences[s.k] || 0, d = EN.dosage(p).label.toLowerCase();
  return `${cap1(s.q)} is a ${essName(s.k)} piece. ${essName(s.k)} is ${p} % of you, so wear it as ${d}.${s.color ? ` ${cap1(s.color.n)} is from your ${EN.season(st.me.season)?.name || 'colour season'} palette.` : ''}${s.metal ? ` ${cap1(s.metal.n)} is one of the best metals for ${EN.season(st.me.season)?.name || 'your colour season'}.` : ''}`;
}
function myShops() { try { return JSON.parse(localStorage.getItem('stil.shops') || '[]'); } catch (_) { return []; } }
function findClothes() {
  const f = st.find, mine = EN.formula(st.me);
  const list = EN.suggestions(st.me, { cat: f.cat, ess: f.ess, n: 14 }), mx = f.ess ? [] : EN.mixes(st.me, { cat: f.cat });
  return `<p class="mute">These are not specific products, but ideas for what to look for. Each idea is a piece that suits you: the colour comes from ${esc(EN.season(st.me.season)?.name || 'your colour season')}, the cut and fabric from your essences. Tap a shop under Shop the style to see real pieces like it, new or second hand.</p>
  <details class="why"><summary>My shops</summary><p class="mute">Choose by budget, or pick exact shops. Picked shops win over budget.</p><div class="chips">${[['l', 'Low budget'], ['m', 'Medium'], ['h', 'High']].map(([k, t]) => `<button class="chip${myBudget().includes(k) ? ' on' : ''}" data-bud="${k}">${t}</button>`).join('')}</div><div class="chips" style="flex-wrap:wrap">${EN.shopLinks('', true).map(([n]) => `<button class="chip${myShops().includes(n) ? ' on' : ''}" data-shop="${esc(n)}">${esc(n)}</button>`).join('')}</div></details>
  <div class="card"><label class="f" for="q" style="margin-top:0">Search for anything</label><input type="text" id="q" placeholder="E.g. champagne velvet blouse"><p class="mute" style="margin:6px 0 0;font-size:13px">Write what you are looking for, and the shop links appear below.</p><div class="links shop" id="ql"></div></div>
  <h2>Ideas for you</h2>
  <div class="chips">${['', ...cats()].map(c => `<button class="chip${f.cat === c ? ' on' : ''}" data-cat="${c}">${c ? catLabel(c) : 'All'}</button>`).join('')}</div>
  <div class="chips">${[['', 'All essences'], ...mine.map(x => [x.k, `${x.info.name} ${x.p} %`])].map(([k, t]) => `<button class="chip${f.ess === k ? ' on' : ''}" data-ess="${k}">${esc(t)}</button>`).join('')}</div>
  <div class="card">${list.length ? list.map((s, i) => `<div class="sug"><span class="sw" style="--c:${s.color?.h || s.metal?.h || '#ccc'}"></span><div><b>${esc(s.query)}</b><br><span class="tag" style="--c:${essColor(s.k)}">${essName(s.k)} · ${esc(EN.dosage(+st.me.essences[s.k]).label)}</span><p class="mute" style="margin:6px 0 0;font-size:13px">${esc(sugWhy(s))}</p>
  <div class="links shop">${EN.shopLinks(s.query).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}<a href="#" data-wish="${i}">+ Wishlist</a></div></div></div>`).join('') : '<p class="empty">No suggestions for that combination. Try another type.</p>'}</div>
  ${mx.length ? `<h2>One piece, two essences</h2><p class="mute">The cut from one of your essences, the fabric from another.</p><div class="card">${mx.map((s, i) => `<div class="sug"><span class="sw" style="--c:${s.color?.h || '#ccc'}"></span><div><b>${esc(s.query)}</b><br><span class="tag" style="--c:${essColor(s.cutK)}">${essName(s.cutK)} cut</span> <span class="tag" style="--c:${essColor(s.fabK)}">${essName(s.fabK)} fabric</span><p class="mute" style="margin:6px 0 0;font-size:13px">${esc(`The shape is ${essName(s.cutK)}, the fabric is ${essName(s.fabK)}, so one piece carries two of your essences.${s.color ? ` ${cap1(s.color.n)} is from your colour season.` : ''}`)}</p>
  <div class="links shop">${EN.shopLinks(s.query).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}<a href="#" data-wishm="${i}">+ Wishlist</a></div></div></div>`).join('')}</div>` : ''}
`;
}
V.findMount = v => {
  $$('[data-ft]', v).forEach(b => b.onclick = () => { st.find.tab = b.dataset.ft; render(); });
  if (st.find.tab === 'words') {
    const save = async ws => { st.me.words = [...new Set(ws)]; await saveProfile(st.me); const y = scrollY; render(); scrollTo(0, y); };
    $$('[data-word]', v).forEach(b => b.onclick = () => { const w = new Set(st.me.words || []); w.has(b.dataset.word) ? w.delete(b.dataset.word) : w.add(b.dataset.word); save([...w]); });
    $$('[data-wrm]', v).forEach(b => b.onclick = () => save((st.me.words || []).filter(w => w !== b.dataset.wrm)));
    const c = $('#wclr', v); if (c) c.onclick = () => save([]);
    $('#wadd', v).onclick = () => { const found = EN.findWords($('#wt', v).value); if (!found.length) { toast('No known style words found. Try picking some below.'); return; } toast(`Found: ${found.map(f => f.w).join(', ')}`); save([...(st.me.words || []), ...found.map(f => f.w)]); };
    return;
  }
  $$('[data-acc]', v).forEach(b => b.onclick = () => { st.find.acc = b.dataset.acc; render(); });
  if (st.find.tab === 'jewel' || st.find.tab === 'acc') return;
  $$('[data-bud]', v).forEach(b => b.onclick = () => { const s = new Set(myBudget()); s.has(b.dataset.bud) ? s.delete(b.dataset.bud) : s.add(b.dataset.bud); localStorage.setItem('stil.budget', JSON.stringify([...s])); const y = scrollY; render(); scrollTo(0, y); const d = $('details.why', $('#view')); if (d) d.open = true; });
  $$('[data-shop]', v).forEach(b => b.onclick = () => { const s = new Set(myShops()); s.has(b.dataset.shop) ? s.delete(b.dataset.shop) : s.add(b.dataset.shop); localStorage.setItem('stil.shops', JSON.stringify([...s])); const y = scrollY; render(); scrollTo(0, y); const d = $('details.why', $('#view')); if (d) d.open = true; });
  const list = EN.suggestions(st.me, { cat: st.find.cat, ess: st.find.ess, n: 14 });
  $$('[data-cat]', v).forEach(b => b.onclick = () => { st.find.cat = b.dataset.cat; render(); });
  $$('[data-ess]', v).forEach(b => b.onclick = () => { st.find.ess = b.dataset.ess; render(); });
  $$('[data-wish]', v).forEach(a => a.onclick = async e => { e.preventDefault(); const s = list[+a.dataset.wish]; await DB.put('items', { id: DB.uid(), pid: st.me.id, name: s.query, cat: s.cat, essence: s.k, hex: s.color?.h || '', place: ['Overdel', 'Kjole', 'Jakke', 'Smykke', 'Tilbehør'].includes(s.cat) ? 'ansigt' : 'krop', details: 0, flags: {}, price: '', status: 'wishlist', note: '', created: Date.now() }); await loadMine(); toast('Added to wishlist'); });
  const mx = st.find.ess ? [] : EN.mixes(st.me, { cat: st.find.cat });
  $$('[data-wishm]', v).forEach(a => a.onclick = async e => { e.preventDefault(); const s = mx[+a.dataset.wishm]; await DB.put('items', { id: DB.uid(), pid: st.me.id, name: s.query, cat: s.cat, essence: s.cutK, fabricEss: s.fabK, hex: s.color?.h || '', place: ['Overdel', 'Kjole', 'Jakke'].includes(s.cat) ? 'ansigt' : 'krop', details: 0, flags: {}, price: '', status: 'wishlist', note: '', created: Date.now() }); await loadMine(); toast('Added to wishlist'); });
  const q = $('#q', v); q.oninput = () => { $('#ql', v).innerHTML = q.value.trim() ? EN.shopLinks(q.value.trim()).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('') : ''; };
};

// ---------- GARDEROBE ----------
V.garderobe = () => {
  const tabs = `<div class="chips" style="margin-top:10px"><button class="chip${st.gtab === 'pieces' ? ' on' : ''}" data-gt="pieces">Pieces ${st.items.length}</button><button class="chip${st.gtab === 'outfits' ? ' on' : ''}" data-gt="outfits">Outfits ${outfits().length + st.looks.filter(l => l.kind === 'photo').length}</button></div>`;
  if (st.gtab === 'outfits') return `<div class="row between"><h1 style="margin:0">Wardrobe</h1><button class="btn small" id="newo">New outfit</button></div>${tabs}${outfitsView()}`;
  const f = st.gar, items = st.items.filter(i => f === 'alle' || i.status === f);
  return `<div class="row between"><h1 style="margin:0">Wardrobe</h1><div class="row" style="gap:8px"><label class="btn small ghost">Add many<input type="file" accept="image/*" multiple id="addm" hidden></label><button class="btn small" id="add">Add</button></div></div>${tabs}
  <div class="chips">${['alle', ...STATUS].map(s => `<button class="chip${f === s ? ' on' : ''}" data-st="${s}">${STATUS_LABEL[s] || s} <small>${s === 'alle' ? st.items.length : st.items.filter(i => i.status === s).length}</small></button>`).join('')}</div>
  ${items.length ? `<div class="items">${items.map(i => `<button class="it" data-id="${i.id}"><span class="ph" style="--c:${esc(i.hex || '#ddd')}">${i.photo ? `<img data-blob="${esc(i.cutout || i.photo)}" alt="">` : ''}</span><span class="tx"><b>${esc(i.name)}</b>${mixBar(EN.itemMix(i))}<small>${esc(STATUS_LABEL[i.status] || i.status)}${i.price ? ' · ' + esc(i.price) : ''}</small></span></button>`).join('')}</div>`
    : `<div class="empty"><p>Nothing here yet.</p><p>Take a photo of a piece you own or are considering, and get it assessed against your profile.</p></div>`}`;
};
const outfits = () => st.looks.filter(l => l.kind === 'outfit');
const photoLooks = t => st.looks.filter(l => l.kind === 'photo' && l.type === t).sort((a, b) => b.created - a.created);
function photoLooksHtml() {
  const sec = (t, title, hint) => { const ls = photoLooks(t); return ls.length ? `<h2 style="margin:18px 0 4px">${title}</h2><p class="mute" style="font-size:13px;margin:0 0 8px">${hint}</p><div class="items">${ls.map(l => `<button class="it" data-pl="${l.id}"><span class="ph"><img data-blob="${esc(l.photo)}" alt=""></span><span class="tx"><b>${esc(l.name || l.result?.summary || 'Outfit')}</b>${mixBar(EN.toPercents(l.result?.mix || {}))}<small>${new Date(l.created).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</small></span></button>`).join('')}</div>` : ''; };
  return sec('mine', 'My outfit photos', 'Outfits you have worn and checked.') + sec('inspo', 'Inspiration', 'Outfits you have seen and want to remember.');
}
function photoLookSheet(l) {
  sheet(`<h2 style="margin-top:0">${l.type === 'inspo' ? 'Inspiration' : 'My outfit'}</h2><img id="plimg" alt="Outfit" style="display:block;max-width:100%;max-height:420px;border-radius:12px;margin:0 auto 10px">
  <label class="f" for="pln">Name or note</label><input type="text" id="pln" value="${esc(l.name || '')}" placeholder="e.g. Friday dinner">
  ${outfitResultHtml(l.result || {})}
  <div class="row between" style="margin-top:16px"><button class="btn small ghost" id="plmv">Move to ${l.type === 'inspo' ? 'my outfits' : 'inspiration'}</button><button class="btn small ghost" id="pldl" style="color:var(--bad);border-color:var(--bad)">Delete</button></div>
  <p><button class="btn ghost wide" data-close>Close</button></p>`, async el => {
    $('#plimg', el).src = await DB.url(l.photo);
    $('#pln', el).onchange = async e => { l.name = e.target.value.trim(); await DB.put('looks', l); await loadMine(); render(); };
    $('#plmv', el).onclick = async () => { l.type = l.type === 'inspo' ? 'mine' : 'inspo'; await DB.put('looks', l); await loadMine(); closeSheet(); render(); toast('Moved'); };
    $('#pldl', el).onclick = async e => { const b = e.target; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Tap again to delete'; return; } await DB.del('looks', l.id); await DB.del('blobs', l.photo); await loadMine(); closeSheet(); render(); };
  });
}
const owned = () => st.items.filter(i => !st.ownOnly || i.status === 'own' || i.status === 'bought');
// how the piece's blend was worked out: each part's share of the surface and its essence
// How much of YOUR blend this one piece covers for an outfit: one bar per essence you have, filled by this piece.
function coverHtml(v) {
  // In words: for each of your essences, is it in this piece, and is there room for more of it in the outfit?
  if (!v.cover) return '';
  const P = st.me?.essences || {}, ks = Object.keys(v.cover).sort((a, b) => (+P[b] || 0) - (+P[a] || 0));
  const inP = ks.filter(k => v.cover[k] >= 0.05), out = ks.filter(k => v.cover[k] < 0.05);
  const row = k => { const c = v.cover[k], n = essName(k);
    const t = c >= 0.9 ? `This piece gives the outfit all the ${n} you need. Add no more ${n}.` : c >= 0.6 ? `This piece gives the outfit most of your ${n}. Add only a touch more ${n}.` : c >= 0.4 ? `This piece gives the outfit about half of your ${n}. Room for one more ${n} piece.` : `This piece gives the outfit some of your ${n}. Room for more ${n} in the other pieces.`;
    return `<div class="cvrow"><span class="dot" style="--c:${essColor(k)}"></span><span><b>${n}</b> <small class="mute">(you are ${+P[k]} %)</small><br>${t}</span></div>`; };
  const list = a => a.map(essName).join(', ').replace(/, ([^,]*)$/, ' and $1');
  return `<div class="cover"><p style="margin:2px 0 4px;font-weight:600">Your essences in this piece</p>
  ${inP.map(row).join('')}
  ${out.length ? `<div class="cvrow"><span class="dot" style="--c:var(--line)"></span><span><b>Not in this piece:</b> ${list(out)}. Bring ${out.length > 1 ? 'them' : 'it'} in with the rest of the outfit.</span></div>` : ''}</div>`;
}
function partsHtml(item, v) {
  // a plain explanation of the match: each part, its share of the piece, its essence, and how much it counts for you
  const P = st.me?.essences || {}, need = item.cat && ['Smykke', 'Taske', 'Tilbehør', 'Sko'].includes(item.cat) ? 10 : item.cat === 'Kjole' ? 35 : 20;
  const kind = need === 10 ? 'an accessory' : need === 35 ? 'a dress' : 'a garment';
  const rows = Array.isArray(item.parts) && item.parts.length ? item.parts : Object.entries(EN.itemMix(item)).map(([k, a]) => ({ what: 'the whole piece', area: a, essence: k }));
  if (!rows.length || v?.match == null) return '';
  const cnt = k => { const p = +P[k] || 0; return p >= need ? 'counts fully' : p === 0 ? 'counts 0' : `counts ${Math.round(p / need * 100)} %`; };
  return `<details class="parts"><summary>How the verdict is worked out</summary>
  <p style="font-size:13.5px;margin:8px 0 4px">Each part of the piece counts by how much of the piece it covers. Then the app asks: <b>do you have enough of that essence to wear it in ${kind}?</b></p>
  <ul style="font-size:13.5px;margin:4px 0 8px;padding-left:18px">
    <li>${kind.charAt(0).toUpperCase() + kind.slice(1)} needs about <b>${need} %</b> of an essence (John Kitchener's amounts: accessory 10 %, one garment 20 %, a dress 35 %).</li>
    <li>If you have that much or more, the part counts fully.</li>
    <li>If you have less, it counts partly. If you do not have the essence at all, it counts 0.</li>
  </ul>
  ${rows.map(x => `<div class="prow"><span>${esc(cap(x.what))} · ${x.area} %</span><span><span class="dot" style="--c:${essColor(x.essence)}"></span> ${essName(x.essence)} <small class="mute">(you ${+P[x.essence] || 0} %)</small></span><span class="${(+P[x.essence] || 0) >= need ? '' : 'mute'}">${cnt(x.essence)}</span></div>`).join('')}
  <p style="font-size:13.5px;margin:8px 0 0">Added up, the piece scores <b>${v.match} out of 100</b>. <b>90 % or more:</b> good choice. <b>80-89 %:</b> think it over. <b>Under 80 %:</b> probably not for you.</p>
  <p class="mute" style="font-size:12.5px;margin:6px 0 0">A piece in one of your small essences (under 20 %) can still be a good choice as an accessory. Then it is "your Natural piece", for example, and should be the only one like it in the outfit.</p></details>`;
}
// small stacked bar + labels showing essence percentages
function mixBar(m, big) {
  const e = Object.entries(m).filter(([, p]) => p > 0).sort((a, b) => b[1] - a[1]);
  if (!e.length) return '<small class="mute">No essence set</small><br>';
  return `<div class="strip" style="height:${big ? 14 : 8}px;margin:4px 0">${e.map(([k, p]) => `<i style="flex:${p};--c:${essColor(k)}"></i>`).join('')}</div><small>${e.map(([k, p]) => `${essName(k)} ${p} %`).join(' · ')}</small><br>`;
}
function thumb(i) { return `<span class="ot" style="--c:${esc(i.hex || '#ddd')}">${i.photo ? `<img data-blob="${esc(i.cutout || i.photo)}" alt="">` : ''}</span>`; }
function analysisHtml(items) {
  const a = EN.outfitAnalysis(items, st.me);
  return `<div class="row between" style="margin-top:8px"><b>Match with your blend</b><span class="score">${a.score}<small>% match</small></span></div><p class="mute" style="margin:2px 0 0">100 % means the outfit holds exactly your essence percentages and has no colour problems near the face. Each problem marked in red costs 10.</p>
  <table class="cmp"><tr><th></th><th>Outfit</th><th>You</th></tr>${a.rows.map(r => `<tr><td><span class="dot" style="--c:${essColor(r.k)}"></span> ${essName(r.k)}</td><td>${r.out} %</td><td>${r.you} %</td></tr>`).join('')}</table>
  ${a.lines.map(l => `<div class="vl ${l.lvl}">${esc(l.t)}</div>`).join('')}`;
}
function outfitsView() {
  const os = outfits(), canSuggest = owned().filter(i => i.essence || i.fabricEss).length >= 2;
  return `<p class="mute">Put outfits together from your own clothes. Each one gets a full analysis: how many percent of each essence it holds, compared with your blend.</p>
  <label class="row" style="min-height:40px;font-size:14px"><input type="checkbox" id="own" ${st.ownOnly ? 'checked' : ''} style="width:22px;height:22px"> Only pieces I own</label>
  <div class="card"><p style="margin-top:0"><b>Check an outfit from a photo</b></p><p class="mute" style="font-size:13px">Take a mirror photo of what you are wearing, or choose one. The app tells you what works for you and what does not. The photo is sent to Claude to be looked at. Afterwards you can save it as your own outfit or as inspiration.</p>
  <label class="btn small">Check an outfit photo<input type="file" accept="image/*" id="ofph" hidden></label></div>
  ${photoLooksHtml()}
  ${photoLooks('mine').length || photoLooks('inspo').length ? '<h2 style="margin:18px 0 4px">Outfits from my wardrobe</h2>' : ''}
  <p><button class="btn ghost small" id="sugg" ${canSuggest ? '' : 'disabled'}>Suggest outfits from my clothes</button></p><div id="sugbox"></div>
  ${os.length ? os.map(o => { const items = o.items.map(id => st.items.find(i => i.id === id)).filter(Boolean); return `<div class="card"><div class="row between"><h3 style="margin:0">${esc(o.name)}</h3><small>${items.length} pieces</small></div>
    <div class="othumbs">${items.map(thumb).join('')}</div>${mixBar(EN.outfitMix(items), true)}<details><summary>Full analysis</summary>${analysisHtml(items)}</details>
    <div class="row" style="margin-top:8px"><button class="btn small ghost" data-eo="${o.id}">Edit</button><button class="btn small ghost" data-try="${o.id}">Try on AI-me</button><button class="btn small ghost" data-do="${o.id}">Delete</button></div></div>`; }).join('')
    : '<div class="empty"><p>No outfits yet.</p><p>Tap New outfit, or let the app suggest some from your clothes.</p></div>'}`;
}
// the outfit-photo assessment as html (used right after the check and for saved outfit photos)
function outfitResultHtml(j) {
  const mix = EN.toPercents(j.mix || {}), P = st.me.essences || {};
      const rows = ES().order.filter(k => (+P[k] || 0) || mix[k]);
      const L = (t, lvl) => `<div class="vl ${lvl}">${esc(t)}</div>`;
      const V = { works: ['good', 'Works'], partly: ['warn', 'Partly'], not: ['bad', 'Does not work'] }, parts = ['Clothes', 'Shoes', 'Bag and accessories', 'Jewellery', 'Hair', 'Makeup', 'Nails'];
      const rev = (j.review || []), revHtml = parts.filter(pt => rev.some(x => x.part === pt)).map(pt => `<p style="margin:12px 0 2px"><b>${pt}</b></p>${rev.filter(x => x.part === pt).map(x => `<div class="vl ${(V[x.verdict] || V.partly)[0]}"><b>${esc(cap(x.what))}</b> · ${(V[x.verdict] || V.partly)[1]}. ${esc(x.comment)}</div>`).join('')}`).join('');
  return `<p><b>${esc(j.summary || '')}</b></p>
        ${revHtml ? `<h3 style="margin:16px 0 0">Everything in the outfit, one by one</h3>${revHtml}` : ''}
        ${!revHtml && (j.works || []).length ? `<p style="margin:12px 0 2px"><b>What works for you in this outfit</b></p>${j.works.map(t => L(t, 'good')).join('')}` : ''}
        ${!revHtml && (j.not || []).length ? `<p style="margin:12px 0 2px"><b>What does not work for you in this outfit</b></p>${j.not.map(t => L(t, 'bad')).join('')}` : ''}
        ${(j.tips || []).length ? `<p style="margin:12px 0 2px"><b>To make it more you</b></p>${j.tips.map(t => L(t, 'info')).join('')}` : ''}
        <h3 style="margin:18px 0 4px">The outfit's essences compared with yours</h3>${mixBar(mix, true)}
        <table class="cmp"><tr><th></th><th>Outfit</th><th>You</th></tr>${rows.map(k => `<tr><td><span class="dot" style="--c:${essColor(k)}"></span> ${essName(k)}</td><td>${mix[k] || 0} %</td><td>${+P[k] || 0} %</td></tr>`).join('')}</table>
        ${!revHtml && (j.pieces || []).length ? `<p class="mute" style="font-size:13px;margin-top:8px">Pieces the app saw: ${j.pieces.map(x => esc(x.name) + (x.essence !== 'none' ? ' (' + essName(x.essence) + ')' : '')).join(', ')}</p>` : ''}`;
}
async function outfitPhoto(f) {
  // show a small copy: a full-size iPhone photo (up to 48 MP) can freeze Safari
  sheet(`<h2 style="margin-top:0">Your outfit</h2><img id="ofimg" alt="Your outfit" style="display:block;max-width:100%;max-height:420px;border-radius:12px;margin:0 auto 10px"><div id="ofres"><p class="mute">${busy('The app is looking at the outfit… (up to a minute the first time)')}</p></div><button class="btn ghost wide" data-close>Close</button>`, async el => {
    const box = $('#ofres', el);
    try {
      const small = await shrink(f, 1400); $('#ofimg', el).src = URL.createObjectURL(small);
      const bm = await createImageBitmap(small), k = Math.min(1, 1200 / Math.max(bm.width, bm.height)), cv = document.createElement('canvas'); cv.width = Math.round(bm.width * k); cv.height = Math.round(bm.height * k); cv.getContext('2d').drawImage(bm, 0, 0, cv.width, cv.height); bm.close();
      const p = st.me, profile = { name: p.name, gender: p.gender, essences: p.essences, season: p.season, typedBy: p.typedBy, summary: p.summary, wishes: p.wishes, words: p.words };
      const r = await fetch(CHAT_API + '/outfit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ image: cv.toDataURL('image/jpeg', 0.85), profile, code: localStorage.getItem('stil.chatcode') || '', device: deviceId() }) }).catch(() => { throw new Error('The app could not reach its photo reader.'); });
      const j = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(j.error || 'Something went wrong.'), { code: j.code });
      if (!j.found) { box.innerHTML = '<p>The app could not see an outfit on the photo. Try a photo where the clothes are clearly visible.</p>'; return; }
      box.innerHTML = outfitResultHtml(j) + `<div class="card" style="margin-top:16px"><p style="margin-top:0"><b>Save this outfit</b></p><div class="row"><button class="btn small" data-ofsave="mine">As my own outfit</button><button class="btn small ghost" data-ofsave="inspo">As inspiration</button></div></div>`;
      $$('[data-ofsave]', box).forEach(b => b.onclick = async () => {
        const kind = b.dataset.ofsave, photo = await DB.putBlob(small);
        await DB.put('looks', { id: DB.uid(), pid: st.me.id, kind: 'photo', type: kind, photo, result: j, name: '', created: Date.now() });
        await loadMine(); $$('[data-ofsave]', box).forEach(x => x.disabled = true);
        b.textContent = 'Saved'; toast(kind === 'mine' ? 'Saved under Wardrobe, Outfits, My outfit photos' : 'Saved under Wardrobe, Outfits, Inspiration');
        if (location.hash.includes('garderobe')) render();
      });
    } catch (err) { box.innerHTML = `<p>${esc(err.code === 'locked' ? 'Add the access code under Profile first.' : err.message)}</p>`; }
  });
}
function outfitEditor(o) {
  const cur = o ? structuredClone(o) : { id: DB.uid(), pid: st.me.id, kind: 'outfit', name: '', items: [], created: Date.now() };
  const pool = owned(), sel = new Set(cur.items);
  sheet(`<h2 style="margin-top:0">${o ? 'Edit outfit' : 'New outfit'}</h2>
  <label class="f" for="on">Name</label><input type="text" id="on" value="${esc(cur.name)}" placeholder="E.g. Friday dinner">
  ${pool.length ? cats().filter(c => pool.some(i => i.cat === c)).map(c => `<h3 style="margin:14px 0 4px">${catLabel(c)}</h3><div class="rack">${pool.filter(i => i.cat === c).map(i => `<button class="pk${sel.has(i.id) ? ' on' : ''}" data-pk="${i.id}" style="--c:${esc(i.hex || '#ddd')}" ${i.photo ? `data-blob="${esc(i.photo)}"` : ''} aria-label="${esc(i.name)}"><span>${esc(i.name)}</span></button>`).join('')}</div>`).join('')
    : '<p class="empty">No pieces yet. Add your own clothes under Pieces first.</p>'}
  <div class="card" id="oan"></div>
  <p><button class="btn wide" id="ok">Save outfit</button></p><button class="btn ghost wide" data-close>Cancel</button>`, el => {
    const upd = () => { const items = [...sel].map(id => st.items.find(i => i.id === id)).filter(Boolean); $('#oan', el).innerHTML = items.length ? mixBar(EN.outfitMix(items), true) + analysisHtml(items) : '<p class="mute">Tap pieces above to build the outfit. The analysis updates as you go.</p>'; };
    $$('[data-pk]', el).forEach(b => b.onclick = () => { const id = b.dataset.pk; sel.has(id) ? sel.delete(id) : sel.add(id); b.classList.toggle('on'); upd(); });
    upd(); hydrate(el);
    $('#ok', el).onclick = async () => { if (!sel.size) { toast('Choose at least one piece'); return; } cur.items = [...sel]; cur.name = $('#on', el).value.trim() || 'Outfit'; await DB.put('looks', cur); await loadMine(); closeSheet(); render(); toast('Outfit saved'); };
  });
}
const SPOT = { Overdel: [0.5, 0.36, 0.42], Underdel: [0.5, 0.62, 0.4], Kjole: [0.5, 0.5, 0.5], Jakke: [0.5, 0.38, 0.55], Sko: [0.5, 0.94, 0.3], Taske: [0.78, 0.55, 0.24], Smykke: [0.5, 0.24, 0.14], Tilbehør: [0.5, 0.28, 0.3] };
function tryOn(items) {
  const D = st.doll, ok = items.filter(i => i.cutout), z0 = { Underdel: 1, Kjole: 1, Overdel: 2, Sko: 2, Jakke: 3, Taske: 4, Smykke: 5, Tilbehør: 5 };
  D.layers = ok.map(i => { const [x, y, w] = SPOT[i.cat] || [0.5, 0.5, 0.4]; return { uid: DB.uid(), item: i.id, x, y, w, r: 0, z: z0[i.cat] || 2, flip: false }; }); D.sel = null;
  if (ok.length < items.length) toast(`${items.length - ok.length} piece(s) need a cut-out first`);
  go('dukke');
}
V.garderobeMount = v => {
  $$('[data-gt]', v).forEach(b => b.onclick = () => { st.gtab = b.dataset.gt; render(); });
  if (st.gtab === 'outfits') {
    $('#newo', v).onclick = () => outfitEditor();
    $('#own', v).onchange = e => { st.ownOnly = e.target.checked; render(); };
    const ofph = $('#ofph', v); if (ofph) ofph.onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) outfitPhoto(f); };
    $('#sugg', v).onclick = () => {
      const res = EN.suggestOutfits(owned(), st.me, 3), box = $('#sugbox', v);
      box.innerHTML = res.length ? res.map((r, i) => `<div class="card"><div class="row between"><h3 style="margin:0">Suggestion ${i + 1}</h3><span class="score">${r.an.score}<small>% match</small></span></div><div class="othumbs">${r.items.map(thumb).join('')}</div><small>${r.items.map(x => esc(x.name)).join(' + ')}</small>${mixBar(r.an.mix, true)}<button class="btn small" data-keep="${i}">Save this outfit</button></div>`).join('') : '<p class="mute">Not enough pieces with an essence set. You need at least a dress, or a top and a bottom.</p>';
      hydrate(box);
      $$('[data-keep]', box).forEach(b => b.onclick = async () => { const r = res[+b.dataset.keep]; await DB.put('looks', { id: DB.uid(), pid: st.me.id, kind: 'outfit', name: 'Suggested outfit', items: r.items.map(x => x.id), created: Date.now() }); await loadMine(); render(); toast('Outfit saved'); });
    };
    $$('[data-pl]', v).forEach(b => b.onclick = () => photoLookSheet(st.looks.find(l => l.id === b.dataset.pl)));
    $$('[data-eo]', v).forEach(b => b.onclick = () => outfitEditor(outfits().find(o => o.id === b.dataset.eo)));
    $$('[data-try]', v).forEach(b => b.onclick = () => { const o = outfits().find(x => x.id === b.dataset.try); tryOn(o.items.map(id => st.items.find(i => i.id === id)).filter(Boolean)); });
    $$('[data-do]', v).forEach(b => b.onclick = async () => { if (b.dataset.sure) { await DB.del('looks', b.dataset.do); await loadMine(); render(); } else { b.dataset.sure = 1; b.textContent = 'Tap again to delete'; } });
    return;
  }
  $('#add', v).onclick = () => itemEditor(null, ['wishlist', 'considering', 'skipped'].includes(st.gar) ? st.gar : 'own');
  $('#addm', v).onchange = e => { const fs = [...e.target.files]; e.target.value = ''; if (fs.length) bulkAdd(fs, ['wishlist', 'considering', 'skipped'].includes(st.gar) ? st.gar : 'own'); };
  $$('[data-st]', v).forEach(b => b.onclick = () => { st.gar = b.dataset.st; render(); });
  $$('[data-id]', v).forEach(b => b.onclick = () => itemEditor(st.items.find(i => i.id === b.dataset.id)));
};

// ---------- MUSER ----------
V.muser = () => {
  const m = st.mus, savedIds = new Set(st.saved.map(s => s.museId));
  const byWish = m.mode === 'wish', wishes = st.me.wishes || [];
  let list = (window.MUSES || []).map(x => ({ x, s: byWish ? EN.museWishParts(x, st.me).total : EN.museScore(x, st.me) }));
  if (m.kind) list = list.filter(o => o.x.kind === m.kind);
  if (m.ess) list = list.filter(o => (o.x.essences[m.ess] || 0) >= 20);
  if (m.saved) list = list.filter(o => savedIds.has(o.x.id));
  list.sort((a, b) => b.s - a.s);
  // an essence filter shows the strongest examples of that essence first
  if (m.ess) list.sort((a, b) => (b.x.essences[m.ess] || 0) - (a.x.essences[m.ess] || 0) || b.s - a.s);
  // by default only muses that suit you: no heavy essences outside your blend
  if (!byWish && !m.saved && !m.ess) list = list.filter(o => !EN.museParts(o.x, st.me).notYou.length);
  if (byWish) list = list.filter(o => EN.museWishParts(o.x, st.me).hits.length);
  const total = list.length;
  return `<h1>Style muses</h1><p class="mute">${isMan() ? 'Men' : 'Women'} from film and real life, sorted by how well their style matches your essences and colours. Borrow the cut, not necessarily the colour.</p>
  <div class="chips"><button class="chip${!byWish ? ' on' : ''}" data-mode="ess">By my essences</button><button class="chip${byWish ? ' on' : ''}" data-mode="wish">By the style I want</button></div>
  ${byWish ? `<div class="chips" style="flex-wrap:wrap">${(window.STYLE_WISHES || []).map(w => `<button class="chip${wishes.includes(w.id) ? ' on' : ''}" data-sw="${w.id}" title="${esc(w.d || '')}">${esc(w.name)}</button>`).join('')}</div>${wishes.length ? '' : '<p class="mute">Pick one or more styles you love. Muses are then matched on the look, whatever their essences.</p>'}` : ''}
  <div class="chips">${[['', 'All'], ['film', 'Film'], ['virkelighed', 'Real life']].map(([k, t]) => `<button class="chip${m.kind === k && !m.saved ? ' on' : ''}" data-kind="${k}">${t}</button>`).join('')}<button class="chip${m.saved ? ' on' : ''}" id="sv">My saved ${st.saved.length}</button></div>
  <div class="chips">${[['', 'All essences'], ...ES().order.map(k => [k, essName(k)])].map(([k, t]) => `<button class="chip${m.ess === k ? ' on' : ''}" data-me="${k}">${t}</button>`).join('')}</div>
  ${m.ess ? `<h2 style="margin-top:.4em">Strongest ${essName(m.ess)} muses</h2><p class="mute">${esc(ES().list[m.ess].core)} Sorted by how much ${essName(m.ess)} their style holds.</p>` : `<p class="mute">Showing your ${Math.min(m.n, total)} best matches of ${total}.</p>`}
  ${list.slice(0, m.n).map(({ x, s }) => museCard(x, s, savedIds.has(x.id))).join('') || '<p class="empty">No muses here yet.</p>'}
  ${total > m.n ? '<p><button class="btn ghost wide" id="more">Show more</button></p>' : ''}`;
};
// Photos come from Wikipedia (freely licensed portraits). For film characters we show the actress.
const WIKI_FIX = { 'Princess Diana': 'Diana, Princess of Wales', 'Princess Catherine': 'Catherine, Princess of Wales', 'Jacqueline Kennedy': 'Jacqueline Kennedy Onassis', 'Iman': 'Iman (model)', 'Twiggy': 'Twiggy' };
function wikiTitle(x) { const n = x.kind === 'film' ? (x.source.split(' - ').pop() || x.name) : x.name; return WIKI_FIX[n] || n; }
let wcache = {}; try { wcache = JSON.parse(localStorage.getItem('stil.wimg') || '{}'); } catch (e) {}
async function wikiImg(title) {
  if (title in wcache) return wcache[title];
  try {
    const r = await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(title.replace(/ /g, '_')));
    const d = r.ok ? await r.json() : null, src = d?.thumbnail?.source || '';
    wcache[title] = src && src.startsWith('https://') ? { src, page: d?.content_urls?.mobile?.page || '' } : null;
    try { localStorage.setItem('stil.wimg', JSON.stringify(wcache)); } catch (e) {}
    return wcache[title];
  } catch (e) { return null; }
}
const museIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(async en => {
  if (!en.isIntersecting) return; const fig = en.target; museIO.unobserve(fig);
  const mp = (window.MUSE_PHOTOS || {})[fig.dataset.id];
  const w = mp ? { src: mp.src, page: mp.page, credit: mp.credit, role: mp.role } : await wikiImg(fig.dataset.wiki); if (!w) return;
  const img = new Image(); img.alt = fig.dataset.wiki; img.referrerPolicy = 'no-referrer'; img.src = w.src; img.onload = () => fig.querySelector('.ph0').replaceWith(img);
  const cap = fig.querySelector('figcaption'); cap.textContent = 'Wikipedia'; if (w.page.startsWith('https://')) { const a = document.createElement('a'); a.href = w.page; a.target = '_blank'; a.rel = 'noopener'; a.textContent = (w.role ? 'In the role · ' : '') + (w.credit ? 'Photo: ' + w.credit : 'Photo: Wikipedia'); cap.replaceChildren(a); }
}), { rootMargin: '300px' }) : null;
function museTitle(x) { if (x.kind !== 'film') return x.name; const a = x.source.split(' - ').pop(); return a && a !== x.source ? `${a} as ${x.name}` : x.name; }
function andList(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
function matchExplain(x) {
  const P_ = pro(x);
  const P = st.me.essences || {}, H = x.essences || {};
  if (st.mus.mode === 'wish') { const w = EN.museWishParts(x, st.me); return `<div class="why"><p class="whyh">Why ${w.total} % match?</p><p>${w.hits.length ? `${P_.Her} look is <b>${esc(w.hits.join(' and '))}</b>, which you said you love.` : P_.Her + ' look is only loosely related to the styles you picked.'} ${esc(w.colText)}</p><p class="mute">Look ${w.style} % counts for three quarters, colours ${w.col} % for one quarter. Essences are ignored here.</p></div>`; }
  const m = EN.museParts(x, st.me);
  const keys = ES().order.filter(k => (+P[k] || 0) || (+H[k] || 0));
  const share = keys.filter(k => (+P[k] || 0) >= 10 && (+H[k] || 0) >= 10 && Math.abs(P[k] - H[k]) < 15).map(essName);
  const more = keys.filter(k => (+H[k] || 0) - (+P[k] || 0) >= 15).map(k => `more ${essName(k)} (${H[k]} % vs your ${+P[k] || 0} %)`);
  const less = keys.filter(k => (+P[k] || 0) - (+H[k] || 0) >= 15).map(k => `less ${essName(k)} (${+H[k] || 0} % vs your ${P[k]} %)`);
  const diff = [...more, ...less];
  return `<div class="why"><p class="whyh">Why ${m.total} % match?</p>
  <p>${share.length ? `${P_.She} shares your <b>${andList(share)}</b>.` : P_.Her + ' blend is quite different from yours.'} ${diff.length ? `${P_.She} has ${andList(diff)}.` : P_.Her + ' percentages are close to yours.'}</p>
  <p>${esc(m.colText)}</p>
  ${m.notYou.length ? `<p>Minus ${m.pen}: a lot of ${m.notYou.map(essName).join(' and ')}, which is not in your blend.</p>` : ''}
  <details><summary class="mute">How the number is worked out</summary><p class="mute">Essence likeness ${m.style} % counts for three quarters, colours ${m.col} % for one quarter${m.pen ? `, minus ${m.pen}` : ''}. 100 % would be exactly your percentages and your colour season.</p></details></div>`;
}
function museCard(x, s, saved) {
  const top = EN.sorted(x.essences).filter(([, p]) => p > 0).slice(0, 3);
  const note = st.saved.find(o => o.museId === x.id)?.note || '';
  const who = wikiTitle(x);
  return `<div class="card muse"><figure class="mimg" data-wiki="${esc(who)}" data-id="${esc(x.id)}"><span class="ph0" style="background:linear-gradient(160deg,${esc((x.colors || ['#ddd'])[0])},${esc((x.colors || ['#ddd', '#bbb'])[1] || '#bbb')})"></span><figcaption></figcaption></figure><div><h3 style="margin:0">${esc(museTitle(x))}</h3><small>${esc(x.kind === 'film' ? x.source.split(' - ')[0] : x.source)}${x.era && x.kind !== 'film' ? ' · ' + esc(x.era) : ''}</small><br><a class="btn small style-btn" href="https://www.pinterest.com/search/pins/?q=${encodeURIComponent(x.name + ' ' + (x.kind === 'film' ? x.source.split(' - ')[0] + ' outfit' : 'style'))}" target="_blank" rel="noopener">See ${pro(x).her} style</a></div><div class="score" title="Match">${s}<small>% match</small></div>
  <div style="grid-column:1/-1"><div class="row" style="gap:6px;margin:4px 0 8px">${(x.colors || []).map(c => `<span class="dot" style="--c:${esc(c)}"></span>`).join('')} ${top.map(([k, p]) => `<span class="tag" style="--c:${essColor(k)}">${essName(k)} ${p}</span>`).join(' ')}</div>
  ${matchExplain(x)}
  <p><b>Borrow:</b> ${esc(x.borrow)}</p>${x.scenes ? `<p class="mute">${esc(x.scenes)}</p>` : ''}
  <div class="links shop">${(x.pieces || []).map(q => `<a href="${EN.shopLinks(q)[0][1]}" target="_blank" rel="noopener">${esc(q)}</a>`).join('')}</div>
  <div class="links"><a href="#" data-save="${esc(x.id)}">${saved ? 'Saved, edit note' : '+ Save muse'}</a></div>
  ${note ? `<p class="mute" style="margin-top:8px">Your note: ${esc(note)}</p>` : ''}</div></div>`;
}
V.muserMount = v => {
  $$('[data-mode]', v).forEach(b => b.onclick = () => { st.mus.mode = b.dataset.mode; st.mus.n = 12; render(); });
  $$('[data-sw]', v).forEach(b => b.onclick = async () => { const w = new Set(st.me.wishes || []); w.has(b.dataset.sw) ? w.delete(b.dataset.sw) : w.add(b.dataset.sw); st.me.wishes = [...w]; await saveProfile(st.me); st.mus.n = 12; render(); });
  const mo = $('#more', v); if (mo) mo.onclick = () => { const y = scrollY; st.mus.n += 12; render(); scrollTo(0, y); };
  if (museIO) $$('.mimg', v).forEach(f => museIO.observe(f));
  $$('[data-kind]', v).forEach(b => b.onclick = () => { st.mus.kind = b.dataset.kind; st.mus.saved = false; st.mus.n = 12; render(); });
  $('#sv', v).onclick = () => { st.mus.saved = !st.mus.saved; render(); };
  $$('[data-me]', v).forEach(b => b.onclick = () => { st.mus.ess = b.dataset.me; st.mus.n = 12; render(); });
  $$('[data-save]', v).forEach(a => a.onclick = e => {
    e.preventDefault(); const id = a.dataset.save, x = window.MUSES.find(m => m.id === id), cur = st.saved.find(o => o.museId === id);
    sheet(`<h2 style="margin-top:0">${esc(x.name)}</h2><label class="f" for="mn">What would you like to borrow from her?</label><textarea id="mn">${esc(cur?.note || '')}</textarea>
    <p><button class="btn wide" id="ok">Save</button></p>${cur ? '<button class="btn ghost wide" id="rm">Remove from my muses</button>' : ''}<p></p><button class="btn ghost wide" data-close>Close</button>`, el => {
      $('#ok', el).onclick = async () => { await DB.put('muses', { id: st.me.id + ':' + id, pid: st.me.id, museId: id, note: $('#mn', el).value.trim(), created: Date.now() }); await loadMine(); closeSheet(); render(); toast('Saved'); };
      const rm = $('#rm', el); if (rm) rm.onclick = async () => { await DB.del('muses', st.me.id + ':' + id); await loadMine(); closeSheet(); render(); };
    });
  });
};

// ---------- DOLL ----------
V.dukke = () => {
  const p = st.me;
  if (!p.body) return `<h1>AI-me</h1><div class="card"><p>Add a full-length photo of yourself. Then you can drag clothes from your wardrobe onto yourself and see how they look before you buy.</p>
  <p class="mute">Best: stand straight, whole body in frame, plain background and close-fitting clothes.</p><label class="btn">Choose photo<input type="file" accept="image/*" id="bodyIn" hidden></label></div>`;
  const ready = st.items.filter(i => i.cutout), raw = st.items.filter(i => i.photo && !i.cutout);
  const sel = st.doll.layers.find(l => l.uid === st.doll.sel);
  return `<h1>AI-me</h1>
  <div class="stage" id="stage"><img class="body" data-blob="${esc(p.body)}" alt="You">${st.doll.layers.map(l => `<img class="layer${l.uid === st.doll.sel ? ' sel' : ''}" data-l="${l.uid}" data-blob="${esc(st.items.find(i => i.id === l.item)?.cutout || '')}" alt="" draggable="false" style="${layerStyle(l)}">`).join('')}</div>
  <p class="mute" id="cutbar" style="margin:6px 0" ${st.cutBusy ? '' : 'hidden'}>Cutting out pieces from your wardrobe…</p>
  <p class="mute" id="posebar" style="margin:6px 0" ${st.poseBusy ? '' : 'hidden'}>Finding your shoulders, waist and feet on the photo…</p>
  <p class="mute" style="margin:6px 0">Tap a piece below and the app puts it on you. A new top replaces the old one, a dress replaces top and bottom. To adjust, tap a piece on the photo and drag or pinch it.</p>
  ${sel ? `<div class="card"><label class="f">Size</label><input type="range" id="lw" min="0.05" max="1.6" step="0.01" value="${sel.w}"><label class="f">Rotation</label><input type="range" id="lr" min="-180" max="180" step="1" value="${sel.r}">
  <div class="row" style="margin-top:10px"><button class="btn small ghost" id="lf">Flip</button><button class="btn small ghost" id="lu">Forward</button><button class="btn small ghost" id="ld">Backward</button><button class="btn small ghost" id="lx">Remove</button></div></div>` : ''}
  <h3>Tap to put on</h3>${ready.length ? `<div class="rack">${ready.map(i => `<button data-add="${i.id}" data-blob="${esc(i.cutout)}" aria-label="${esc(i.name)}"><span>${esc(i.name)}</span></button>`).join('')}</div><details class="why"><summary>Fine-tune a cut-out</summary><div class="rack">${ready.map(i => `<button data-cut="${i.id}" data-blob="${esc(i.photo)}" aria-label="Fine-tune ${esc(i.name)}"><span>${esc(i.name)}</span></button>`).join('')}</div></details>` : '<p class="mute">No cut-outs yet. Cut out a piece below.</p>'}
  ${raw.length ? `<h3>Cut out from your wardrobe</h3><div class="rack">${raw.map(i => `<button data-cut="${i.id}" data-blob="${esc(i.photo)}" aria-label="Cut out ${esc(i.name)}"><span>${esc(i.name)}</span></button>`).join('')}</div>` : '<p class="mute">Add clothes with a photo in your Wardrobe to try them on.</p>'}
  <div class="row" style="margin-top:12px"><button class="btn small" id="save" ${st.doll.layers.length ? '' : 'disabled'}>Save look</button><button class="btn small ghost" id="clr">Clear clothes</button><label class="btn small ghost">Change photo<input type="file" accept="image/*" id="bodyIn2" hidden></label></div>
  ${st.looks.filter(l => !l.kind).length ? `<h2>My looks</h2>${st.looks.filter(l => !l.kind).map(l => `<div class="card row between"><span><b>${esc(l.name)}</b><br><small>${l.layers.length} pieces</small></span><span class="row"><button class="btn small ghost" data-look="${l.id}">Show</button><button class="btn small ghost" data-dlook="${l.id}">Delete</button></span></div>`).join('')}` : ''}`;
};
// ---------- automatic dressing ----------
// A small pose model (MediaPipe, runs on the phone) finds shoulders, hips, knees, ankles and wrists on the
// full-length photo once. Each piece is then placed on the right part of the body in the right size.
const POSE_V = '0.10.21';
let poser = null;
async function detectPose(blobId) {
  const blob = await DB.blob(blobId), img = new Image(); img.src = URL.createObjectURL(blob); await img.decode();
  const W = img.naturalWidth, H = img.naturalHeight;
  try {
    const vis = await import(`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${POSE_V}/vision_bundle.mjs`);
    if (!poser) {
      const fs = await vis.FilesetResolver.forVisionTasks(`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${POSE_V}/wasm`);
      poser = await vis.PoseLandmarker.createFromOptions(fs, { baseOptions: { modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_full/float16/1/pose_landmarker_full.task' }, runningMode: 'IMAGE', numPoses: 1 });
    }
    const lm = poser.detect(img).landmarks?.[0];
    URL.revokeObjectURL(img.src);
    if (!lm) return { ok: false, W, H, for: blobId };
    const g = i => [lm[i].x, lm[i].y];
    return { ok: true, W, H, for: blobId, nose: g(0), ls: g(11), rs: g(12), lw: g(15), rw: g(16), lh: g(23), rh: g(24), lk: g(25), rk: g(26), la: g(27), ra: g(28), lf: g(31), rf: g(32) };
  } catch (e) { console.warn('pose', e); URL.revokeObjectURL(img.src); return { ok: false, W, H, for: blobId, err: 1 }; }
}
// typical proportions of a straight, full-length photo, used when the model finds no person
const POSE_GUESS = { nose: [.5, .1], ls: [.6, .21], rs: [.4, .21], lw: [.66, .5], rw: [.34, .5], lh: [.56, .5], rh: [.44, .5], lk: [.55, .7], rk: [.45, .7], la: [.54, .9], ra: [.46, .9], lf: [.56, .95], rf: [.44, .95] };
const SLOT = { Overdel: 'top', Underdel: 'bottom', Kjole: 'dress', Jakke: 'jacket', Sko: 'shoes', Taske: 'bag', Smykke: 'jewel', Tilbehør: 'acc' };
function placePiece(item, pose, ar) {
  const P = pose && pose.ok ? pose : { ...POSE_GUESS, W: pose?.W || 600, H: pose?.H || 1400 };
  const W = P.W, H = P.H, px = k => ({ x: P[k][0] * W, y: P[k][1] * H }), mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
  const ls = px('ls'), rs = px('rs'), lh = px('lh'), rh = px('rh'), la = px('la'), ra = px('ra'), nose = px('nose');
  const sh = mid(ls, rs), hip = mid(lh, rh), ank = mid(la, ra), sw = Math.hypot(ls.x - rs.x, ls.y - rs.y), hw = Math.hypot(lh.x - rh.x, lh.y - rh.y);
  const torso = hip.y - sh.y, waist = sh.y + torso * 0.72, n = (item.name || '').toLowerCase();
  const neckY = sh.y - sw * 0.12, wrist = [px('lw'), px('rw')].sort((a, b) => b.y - a.y)[0];
  // box: centre x, top y, width (px). z = layer order
  const top = (w, y, x = sh.x) => ({ x, top: y, w });
  let b, z = 4;
  switch (item.cat) {
    case 'Overdel': b = top(sw * 1.45, neckY); z = 4; break;
    case 'Jakke': b = top(sw * 1.62, neckY - sw * 0.04); z = 6; break;
    case 'Kjole': b = top(sw * 1.5, neckY); z = 4; break;
    case 'Underdel': b = top(Math.max(hw * 1.95, sw * 1.05), waist); z = 3; break;
    case 'Sko': { const feet = mid(px('lf'), px('rf')); const w = Math.abs(la.x - ra.x) + sw * 0.55; b = { x: (ank.x + feet.x) / 2, w, top: ank.y - w * ar * 0.45 }; z = 2; break; }
    case 'Taske': b = { x: wrist.x, w: sw * 0.62, top: wrist.y - sw * 0.25 }; z = 8; break;
    case 'Smykke':
      if (/ring|bracelet|armb|bangle|cuff/.test(n)) b = { x: wrist.x, w: sw * 0.16, top: wrist.y - sw * 0.08 };
      else if (/earring|ørering|øreri/.test(n)) b = { x: nose.x + sw * 0.17, w: sw * 0.09, top: nose.y + sw * 0.02 };
      else if (/brooch|broche/.test(n)) b = { x: sh.x + sw * 0.18, w: sw * 0.15, top: sh.y + torso * 0.12 };
      else b = top(sw * 0.42, neckY + sw * 0.04);
      z = 9; break;
    default:
      if (/hat|cap|beret|hue|kasket/.test(n)) b = { x: nose.x, w: sw * 0.8, top: nose.y - sw * 0.75 };
      else if (/belt|bælte/.test(n)) b = { x: hip.x, w: sw * 1.05, top: waist - sw * 0.05 };
      else if (/scarf|tørklæde|shawl|sjal/.test(n)) b = top(sw * 0.9, neckY);
      else if (/sunglass|solbrille|glasses|brille/.test(n)) b = { x: nose.x, w: sw * 0.38, top: nose.y - sw * 0.17 };
      else if (/glove|handske/.test(n)) b = { x: wrist.x, w: sw * 0.3, top: wrist.y - sw * 0.1 };
      else b = top(sw * 0.6, neckY);
      z = 9;
  }
  if (item.cat === 'Kjole' || item.cat === 'Underdel') {           // stop a long skirt or dress at the feet
    const maxH = ank.y + sw * 0.1 - b.top; if (b.w * ar > maxH && maxH > 0) b.w = Math.max(b.w * 0.85, maxH / ar);
  }
  return { x: b.x / W, y: (b.top + b.w * ar / 2) / H, w: b.w / W, z };
}
async function dressWith(item) {
  const D = st.doll, slot = SLOT[item.cat] || 'acc';
  const img = new Image(); img.src = await DB.url(item.cutout); await img.decode();
  const ar = img.naturalHeight / img.naturalWidth;
  const clash = { dress: ['top', 'bottom', 'dress'], top: ['top', 'dress'], bottom: ['bottom', 'dress'] }[slot] || (slot === 'jewel' || slot === 'acc' ? [] : [slot]);
  D.layers = D.layers.filter(l => { const it = st.items.find(i => i.id === l.item); return it && !clash.includes(SLOT[it.cat] || 'acc'); });
  D.layers = D.layers.filter(l => l.item !== item.id);
  const p = placePiece(item, st.me.pose, ar), l = { uid: DB.uid(), item: item.id, x: p.x, y: p.y, w: p.w, r: 0, z: p.z, flip: false };
  D.layers.push(l); D.sel = null;
}

const layerStyle = l => `left:${l.x * 100}%;top:${l.y * 100}%;width:${l.w * 100}%;z-index:${l.z};transform:translate(-50%,-50%) rotate(${l.r}deg) scaleX(${l.flip ? -1 : 1})`;
V.dukkeMount = v => {
  const bi = $('#bodyIn', v);
  if (bi) { bi.onchange = async e => { const f = e.target.files[0]; if (!f) return; st.me.body = await DB.putBlob(await shrink(f, 1400)); await saveProfile(st.me); render(); }; return; }
  const stage = $('#stage', v), D = st.doll;
  $$('[data-add]', v).forEach(b => b.onclick = async () => { const it = st.items.find(i => i.id === b.dataset.add); if (!it) return; await dressWith(it); render(); });
  const todo = st.items.filter(i => i.photo && !i.cutout && !i.noCut);
  if (todo.length && !st.cutBusy) {
    st.cutBusy = true; const cb = $('#cutbar', v); if (cb) { cb.hidden = false; cb.textContent = `Cutting out ${todo.length} piece${todo.length > 1 ? 's' : ''} from your wardrobe…`; }
    (async () => { let ok = 0; for (const it of todo) { const b = await DB.blob(it.photo); const c = b && await bestCutout(b); if (c) { it.cutout = await DB.putBlob(c); ok++; } else it.noCut = true; await DB.put('items', it); }
      st.cutBusy = false; await loadMine(); toast(ok === todo.length ? 'All pieces are cut out' : `${ok} of ${todo.length} cut out. Fine-tune the rest by hand.`); if (location.hash === '#dukke') render(); })();
  }
  if (st.me.body && st.me.pose?.for !== st.me.body && !st.poseBusy) {
    st.poseBusy = true; const pb = $('#posebar', v); if (pb) pb.hidden = false;
    detectPose(st.me.body).then(async pose => { st.poseBusy = false; st.me.pose = pose; await saveProfile(st.me); if (!pose.ok) toast(pose.err ? 'Could not load the body finder. Pieces are placed by typical proportions.' : 'Could not find a person on the photo. Try a straight, full-length photo.'); if (location.hash === '#dukke') render(); });
  }
  $$('[data-cut]', v).forEach(b => b.onclick = () => cutoutEditor(st.items.find(i => i.id === b.dataset.cut)));
  const sel = () => D.layers.find(l => l.uid === D.sel);
  const repaint = l => { const el = $(`[data-l="${l.uid}"]`, stage); if (el) el.style.cssText = layerStyle(l); };
  const on = (id, fn) => { const el = $('#' + id, v); if (el) el.oninput = el.onclick = fn; };
  on('lw', e => { if (e.type !== 'input') return; sel().w = +e.target.value; repaint(sel()); });
  on('lr', e => { if (e.type !== 'input') return; sel().r = +e.target.value; repaint(sel()); });
  on('lf', e => { if (e.type !== 'click') return; sel().flip = !sel().flip; repaint(sel()); });
  on('lu', e => { if (e.type !== 'click') return; sel().z += 2; render(); });
  on('ld', e => { if (e.type !== 'click') return; sel().z = Math.max(0, sel().z - 2); render(); });
  on('lx', e => { if (e.type !== 'click') return; D.layers = D.layers.filter(l => l.uid !== D.sel); D.sel = null; render(); });
  // drag + pinch. Touch: one finger on a piece drags it; two fingers (anywhere on the photo, once a piece
  // is chosen) scale and rotate it. A finger on the photo alone scrolls the page. Mouse uses pointer events.
  let start = null;
  const P = list => [...list].map(t => ({ x: t.clientX, y: t.clientY }));
  const begin = pts => { const l = sel(); start = l && { l: { ...l }, pts }; };
  const move = pts => {
    const l = sel(); if (!l || !start) return; const R = stage.getBoundingClientRect();
    if (pts.length === 1 && start.pts.length === 1) { l.x = start.l.x + (pts[0].x - start.pts[0].x) / R.width; l.y = start.l.y + (pts[0].y - start.pts[0].y) / R.height; }
    else if (pts.length >= 2 && start.pts.length >= 2) {
      const d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) || 1, ang = (a, b) => Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
      l.w = Math.max(0.05, Math.min(2, start.l.w * d(pts[0], pts[1]) / d(start.pts[0], start.pts[1])));
      l.r = start.l.r + ang(pts[0], pts[1]) - ang(start.pts[0], start.pts[1]);
    }
    repaint(l);
  };
  const syncSliders = () => { const lw = $('#lw', v), lr = $('#lr', v), l = sel(); if (l && lw) { lw.value = l.w; lr.value = Math.round(l.r); } };
  const pick = t => { if (D.sel !== t.dataset.l) { const had = !!D.sel; D.sel = t.dataset.l; $$('.layer', stage).forEach(x => x.classList.toggle('sel', x === t)); if (!had) return true; } return false; };
  let needCard = false;
  stage.addEventListener('touchstart', e => {
    const t = e.target.closest('.layer');
    if (t) needCard = pick(t) || needCard;
    if (t || (e.touches.length >= 2 && D.sel)) { e.preventDefault(); begin(P(e.touches)); }
  }, { passive: false });
  stage.addEventListener('touchmove', e => { if (!start) return; e.preventDefault(); move(P(e.touches)); }, { passive: false });
  const tend = e => { if (!start) return; if (e.touches.length) begin(P(e.touches)); else { start = null; syncSliders(); if (needCard) { needCard = false; render(); } } };
  stage.addEventListener('touchend', tend); stage.addEventListener('touchcancel', tend);
  stage.addEventListener('gesturestart', e => e.preventDefault());
  // mouse
  stage.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;
    const t = e.target.closest('.layer');
    if (!t) { if (D.sel) { D.sel = null; render(); } return; }
    const fresh = pick(t); stage.setPointerCapture(e.pointerId); begin([{ x: e.clientX, y: e.clientY }]); needCard = fresh;
  });
  stage.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && start) move([{ x: e.clientX, y: e.clientY }]); });
  stage.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse' || !start) return; start = null; syncSliders(); if (needCard) { needCard = false; render(); } });
  const sv = $('#save', v); sv.onclick = () => sheet(`<h2 style="margin-top:0">Save look</h2><label class="f" for="ln">Name</label><input type="text" id="ln" placeholder="E.g. Christmas party"><p><button class="btn wide" id="ok">Save</button></p><button class="btn ghost wide" data-close>Cancel</button>`, el => {
    $('#ok', el).onclick = async () => { await DB.put('looks', { id: DB.uid(), pid: st.me.id, name: $('#ln', el).value.trim() || 'Look', layers: D.layers.map(l => ({ ...l })), created: Date.now() }); await loadMine(); closeSheet(); render(); toast('Look saved'); };
  });
  $('#clr', v).onclick = () => { if (!D.layers.length) { toast('No clothes on the photo yet'); return; } D.layers = []; D.sel = null; render(); toast('Clothes cleared'); };
  $('#bodyIn2', v).onchange = async e => { const f = e.target.files[0]; if (!f) return; st.me.body = await DB.putBlob(await shrink(f, 1400)); await saveProfile(st.me); render(); toast('Photo changed'); };
  $$('[data-look]', v).forEach(b => b.onclick = () => { const l = st.looks.find(x => x.id === b.dataset.look); D.layers = l.layers.filter(x => st.items.some(i => i.id === x.item && i.cutout)).map(x => ({ ...x })); D.sel = null; render(); });
  $$('[data-dlook]', v).forEach(b => b.onclick = async () => { await DB.del('looks', b.dataset.dlook); await loadMine(); render(); });
};
// Remove background: flood fill from the edges with colours similar to the background + eraser.
// Remove a plain background automatically. Returns a trimmed PNG blob, or null when the
// background is too busy to remove safely (then the user can do it by hand under AI-me).
// Read the colour of the garment, not the background: find the background colour from the photo's border,
// keep only pixels that differ clearly from it, drop shadows and highlights, and average the rest.
const cap = x => x ? x[0].toUpperCase() + x.slice(1) : x;
// Plain colour name from a hex value (used when the colour was picked by hand)
function colourWord(hex) {
  const [r, g, b] = EN.hexRgb(hex).map(v => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let h = 0; if (d) h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60;
  if (s < 0.12 || d < 0.06 || (s < 0.25 && (l < 0.3 || l > 0.88))) return l > 0.93 ? 'white' : l > 0.82 ? 'off-white' : l > 0.62 ? 'light grey' : l > 0.4 ? 'grey' : l > 0.16 ? 'charcoal' : 'black';
  const soft = s < 0.35, light = l > 0.75, dark = l < 0.28;
  let n;
  if (h < 12 || h >= 345) n = l > 0.65 ? (soft || s < 0.5 ? 'dusty pink' : 'pink') : dark ? 'burgundy' : 'red';
  else if (h < 40) n = light ? (soft ? 'beige' : 'peach') : dark ? 'brown' : s < 0.5 && l > 0.45 ? 'camel' : soft ? 'brown' : l < 0.45 ? 'rust' : 'orange';
  else if (h < 55) n = light ? 'cream' : dark ? 'brown' : soft ? 'camel' : 'mustard';
  else if (h < 70) n = light ? 'pale yellow' : dark ? 'olive' : 'yellow';
  else if (h < 160) n = dark ? 'dark green' : light ? 'mint' : soft ? 'sage green' : (h < 95 ? 'olive green' : 'green');
  else if (h < 195) n = dark ? 'teal' : light ? 'aqua' : 'turquoise';
  else if (h < (l > 0.85 ? 228 : 250)) n = dark ? 'navy' : light ? 'light blue' : soft ? 'dusty blue' : 'blue';
  else if (h < 290) n = dark ? 'aubergine' : light ? 'lavender' : 'purple';
  else n = dark ? 'plum' : light ? 'light pink' : soft ? 'dusty pink' : 'pink';
  return n;
}
function garmentColour(ctx, W, H) {
  const d = ctx.getImageData(0, 0, W, H).data, step = Math.max(1, Math.round(Math.sqrt(W * H / 40000)));
  const border = [];
  for (let x = 0; x < W; x += step) border.push(x, (H - 1) * W + x);
  for (let y = 0; y < H; y += step) border.push(y * W, y * W + W - 1);
  const med = a => a.slice().sort((x, y) => x - y)[a.length >> 1];
  const bg = [0, 1, 2].map(c => med(border.map(i => d[i * 4 + c])));
  const bgShare = border.filter(i => Math.hypot(d[i * 4] - bg[0], d[i * 4 + 1] - bg[1], d[i * 4 + 2] - bg[2]) < 40).length / border.length;
  let px = [];
  for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) {
    const i = (y * W + x) * 4; if (d[i + 3] < 128) continue;                       // transparent (cut-out)
    const far = Math.hypot(d[i] - bg[0], d[i + 1] - bg[1], d[i + 2] - bg[2]) > 45;
    const centre = x > W * .2 && x < W * .8 && y > H * .2 && y < H * .8;
    if (bgShare > 0.5 ? far : centre) px.push([d[i], d[i + 1], d[i + 2]]);
  }
  const sampled = Math.ceil(W / step) * Math.ceil(H / step);
  if (px.length < 50 || (bgShare > 0.5 && px.length < sampled * 0.12)) { px = []; for (let y = H * .3 | 0; y < H * .7; y += step) for (let x = W * .3 | 0; x < W * .7; x += step) { const i = (y * W + x) * 4; px.push([d[i], d[i + 1], d[i + 2]]); } }
  const L = p => 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2];
  px.sort((p, q) => L(p) - L(q));
  const keep = px.slice(Math.floor(px.length * 0.35), Math.ceil(px.length * 0.9));   // folds and shadows read too dark
  const avg = [0, 1, 2].map(c => Math.round(keep.reduce((s, p) => s + p[c], 0) / keep.length));
  return EN.rgbHex(avg[0], avg[1], avg[2]).toLowerCase();
}
// AI cut-out: a small segmentation model (MediaPipe "magic touch", runs on the phone) picks out the object
// in the middle of the photo, also on a busy background. Falls back to the plain-background method.
let segger = null;
async function aiCutout(blob, loadOnly) {
  const vis = await import(`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${POSE_V}/vision_bundle.mjs`);
  if (!segger) {
    const fs = await vis.FilesetResolver.forVisionTasks(`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${POSE_V}/wasm`);
    segger = await vis.InteractiveSegmenter.createFromOptions(fs, { baseOptions: { modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/interactive_segmenter/magic_touch/float32/1/magic_touch.tflite' }, outputCategoryMask: false, outputConfidenceMasks: true });
  }
  if (loadOnly) return null;
  const img = await createImageBitmap(blob);
  const k = Math.min(1, 900 / Math.max(img.width, img.height)), W = Math.round(img.width * k), H = Math.round(img.height * k);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, W, H); img.close();
  let conf = null;
  segger.segment(cv, { scribble: [0.38, 0.44, 0.5, 0.56, 0.62].map(y => ({ x: 0.5, y })) }, r => { conf = r.confidenceMasks?.[0]?.getAsFloat32Array().slice(); r.close?.(); });
  if (!conf || conf.length !== W * H) return null;
  if (conf[(H >> 1) * W + (W >> 1)] < 0.5) conf = conf.map(v => 1 - v);              // make sure 1 = the garment
  const d = ctx.getImageData(0, 0, W, H), p = d.data; let keep = 0;
  for (let i = 0; i < W * H; i++) { const a = Math.max(0, Math.min(1, (conf[i] - 0.35) / 0.3)); p[i * 4 + 3] = Math.round(a * 255); if (a > 0.5) keep++; }
  if (keep < W * H * 0.04 || keep > W * H * 0.97) return null;
  ctx.putImageData(d, 0, 0);
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (p[(y * W + x) * 4 + 3] > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const c2 = document.createElement('canvas'); c2.width = x1 - x0 + 1; c2.height = y1 - y0 + 1; c2.getContext('2d').drawImage(cv, x0, y0, c2.width, c2.height, 0, 0, c2.width, c2.height);
  return new Promise(r => c2.toBlob(r, 'image/png'));
}
// Add many pieces at once: each photo is read by the app (name, type, essences, colour), cut out and saved.
// Runs two at a time; the list shows progress, and each piece can be opened and corrected afterwards.
async function bulkAdd(files, status) {
  let stop = false;
  sheet(`<h2 style="margin-top:0">Adding ${files.length} piece${files.length > 1 ? 's' : ''}</h2>
  <label class="f" for="bst">Save them as</label><select id="bst">${STATUS.map(x => `<option value="${x}"${x === status ? ' selected' : ''}>${STATUS_LABEL[x]}</option>`).join('')}</select>
  <p class="mute" id="bsum" style="font-size:13px">${busy('The app is reading the photos. Keep this window open until it is done. Closing it stops the photos not yet read.')}</p>
  <div id="blist">${files.map((f, i) => `<div class="sug" id="b${i}"><span class="sw" style="--c:#e5e1da"></span><div><b>Photo ${i + 1}</b><br><small class="mute">Waiting…</small></div></div>`).join('')}</div>
  <p><button class="btn ghost wide" data-close>Close</button></p>`, el => {
    const open = () => !$('#sheet').hidden && !!$('#blist');
    let next = 0, ok = 0, fail = 0;
    const row = (i, name, note, hex, lvl) => { const r = $('#b' + i, el); if (!r) return; r.innerHTML = `<span class="sw" style="--c:${esc(hex || '#e5e1da')}"></span><div><b>${esc(name)}</b><br><small class="${lvl || 'mute'}">${esc(note)}</small></div>`; };
    const one = async i => {
      const f = files[i];
      row(i, 'Photo ' + (i + 1), 'Reading…');
      try {
        const blob = await shrink(f, 1400);
        const r = await analyzePhoto(blob, '');
        if (!r.found) { fail++; row(i, 'Photo ' + (i + 1), 'No piece of clothing or jewellery found, skipped', '', 'bad'); return; }
        const ne = x => x === 'none' ? '' : x;
        const it = { id: DB.uid(), pid: st.me.id, name: cap(r.name || 'Piece'), cat: r.cat, place: r.place, essence: ne(r.cut), fabricEss: ne(r.fabric), printEss: ne(r.pattern), details: r.details || 0,
          hex: /^#[0-9a-f]{6}$/i.test(r.hex) ? r.hex.toUpperCase() : '', colourName: String(r.colour || '').trim().toLowerCase(), mix: Object.fromEntries(Object.entries(r.mix || {}).filter(([, v]) => v > 0)), why: r.why || '', parts: Array.isArray(r.parts) ? r.parts : [],
          flags: {}, price: '', status: $('#bst', el)?.value || status, note: '', created: Date.now() };
        row(i, cap(it.name), 'Removing the background…', it.hex);
        it.photo = await DB.putBlob(blob);
        let c = await Promise.race([cutAt(blob, r.point, r.box).catch(() => null), new Promise(res => setTimeout(() => res(null), 20000))]);
        if (!c) c = await polygonCut(blob, r.outline).catch(() => null);
        if (c) it.cutout = await DB.putBlob(c);
        await DB.put('items', it); ok++;
        const v = EN.verdict(it, st.me);
        row(i, cap(it.name), 'Saved · ' + (v.label || ''), it.hex);
      } catch (err) {
        fail++;
        if (err.code === 'locked') { stop = true; $('#bsum', el).innerHTML = '<b>The app needs the access code (under Profile) to read photos.</b>'; }
        row(i, 'Photo ' + (i + 1), err.code === 'locked' ? 'Not read: access code missing' : 'Could not be read: ' + err.message, '', 'bad');
      }
    };
    const worker = async () => { while (!stop && open() && next < files.length) await one(next++); };
    Promise.all([worker(), worker()]).then(async () => {
      await loadMine(); if (location.hash.includes('garderobe')) render();
      const sum = $('#bsum', el); if (sum && !stop) sum.textContent = `Done: ${ok} saved${fail ? `, ${fail} skipped` : ''}. Open a piece in the wardrobe to see its full assessment or correct it.`;
    });
  });
}
async function analyzePhoto(blob, hint) {
  const bm = await createImageBitmap(blob), k = Math.min(1, 1024 / Math.max(bm.width, bm.height));
  const cv = document.createElement('canvas'); cv.width = Math.round(bm.width * k); cv.height = Math.round(bm.height * k); cv.getContext('2d').drawImage(bm, 0, 0, cv.width, cv.height); bm.close();
  const r = await fetch(CHAT_API + '/analyze', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ image: cv.toDataURL('image/jpeg', 0.85), hint: hint || '', code: localStorage.getItem('stil.chatcode') || '', device: deviceId() }) }).catch(() => { throw new Error('The app could not reach its photo reader.'); });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.error || 'The app could not look at the photo.'), { code: j.code });
  return j;
}
// report any error on the phone to the server log, so problems can be found without the phone
window.addEventListener('error', e => clientLog('error: ' + (e.error?.stack || e.message) + ' @ ' + location.hash));
window.addEventListener('unhandledrejection', e => clientLog('rejection: ' + (e.reason?.stack || e.reason) + ' @ ' + location.hash));
function clientLog(msg) { try { fetch(CHAT_API + '/log', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ msg, ua: navigator.userAgent }) }).catch(() => {}); } catch (_) {} }
// Fallback cut-out from Claude's outline of the piece: fill the polygon, soften the edge a little.
async function polygonCut(blob, outline) {
  if (!Array.isArray(outline) || outline.length < 3) return null;
  const img = await createImageBitmap(blob), k = Math.min(1, 900 / Math.max(img.width, img.height)), W = Math.round(img.width * k), H = Math.round(img.height * k);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d');
  ctx.filter = 'blur(2px)'; ctx.beginPath(); outline.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p.x * W, p.y * H)); ctx.closePath(); ctx.fillStyle = '#000'; ctx.fill(); ctx.filter = 'none';
  ctx.globalCompositeOperation = 'source-in'; ctx.drawImage(img, 0, 0, W, H); img.close();
  const xs = outline.map(p => p.x * W), ys = outline.map(p => p.y * H), x0 = Math.max(0, Math.floor(Math.min(...xs)) - 3), y0 = Math.max(0, Math.floor(Math.min(...ys)) - 3), x1 = Math.min(W, Math.ceil(Math.max(...xs)) + 3), y1 = Math.min(H, Math.ceil(Math.max(...ys)) + 3);
  if (x1 - x0 < 10 || y1 - y0 < 10) return null;
  const c2 = document.createElement('canvas'); c2.width = x1 - x0; c2.height = y1 - y0; c2.getContext('2d').drawImage(cv, x0, y0, c2.width, c2.height, 0, 0, c2.width, c2.height);
  return new Promise(r => c2.toBlob(r, 'image/png'));
}
async function cutAt(blob, pt, box) {
  if (!pt) return null;
  try {
    await aiCutout(new Blob([]), true).catch(() => {});   // loads the model
    const img = await createImageBitmap(blob), k = Math.min(1, 900 / Math.max(img.width, img.height)), W = Math.round(img.width * k), H = Math.round(img.height * k);
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d', { willReadFrequently: true }); ctx.drawImage(img, 0, 0, W, H); img.close();
    let conf = null; segger.segment(cv, { keypoint: { x: pt.x, y: pt.y } }, r => { conf = r.confidenceMasks?.[0]?.getAsFloat32Array().slice(); });
    if (!conf) return null;
    const pad = 0.03, bx = box ? [Math.max(0, box.x0 - pad) * W, Math.max(0, box.y0 - pad) * H, Math.min(1, box.x1 + pad) * W, Math.min(1, box.y1 + pad) * H] : [0, 0, W, H];
    const d = ctx.getImageData(0, 0, W, H), p = d.data; let keep = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, inBox = x >= bx[0] && x <= bx[2] && y >= bx[1] && y <= bx[3]; const a = inBox ? Math.max(0, Math.min(1, (conf[i] - 0.35) / 0.3)) : 0; p[i * 4 + 3] = Math.round(a * 255); if (a > 0.5) keep++; }
    if (keep < W * H * 0.01) return null;
    ctx.putImageData(d, 0, 0);
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (p[(y * W + x) * 4 + 3] > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const c2 = document.createElement('canvas'); c2.width = x1 - x0 + 1; c2.height = y1 - y0 + 1; c2.getContext('2d').drawImage(cv, x0, y0, c2.width, c2.height, 0, 0, c2.width, c2.height);
    return await new Promise(r => c2.toBlob(r, 'image/png'));
  } catch (e) { console.warn('cutAt', e); clientLog('cutAt failed: ' + (e && (e.stack || e.message) || e)); return null; }
}
async function bestCutout(blob) {
  try { const a = await aiCutout(blob); if (a) return a; } catch (e) { console.warn('ai cutout', e); clientLog('aiCutout failed: ' + (e && (e.stack || e.message) || e)); }
  try { return await autoCutout(blob); } catch (_) { return null; }
}
async function autoCutout(blob, tol = 40) {
  const img = new Image(); img.src = URL.createObjectURL(blob); await img.decode();
  const k = Math.min(1, 900 / Math.max(img.width, img.height)), W = Math.round(img.width * k), H = Math.round(img.height * k);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, W, H); URL.revokeObjectURL(img.src);
  const d = ctx.getImageData(0, 0, W, H), p = d.data, border = [];
  for (let x = 0; x < W; x += 4) border.push(x, (H - 1) * W + x); for (let y = 0; y < H; y += 4) border.push(y * W, y * W + W - 1);
  const ch = c => border.map(i => p[i * 4 + c]).sort((a, b) => a - b)[border.length >> 1], bg = [ch(0), ch(1), ch(2)];
  const near = i => Math.hypot(p[i * 4] - bg[0], p[i * 4 + 1] - bg[1], p[i * 4 + 2] - bg[2]) < tol;
  if (border.filter(near).length < border.length * 0.6) return null; // busy background
  const seen = new Uint8Array(W * H), q = []; let gone = 0;
  for (const i of border) if (near(i)) { seen[i] = 1; q.push(i); }
  while (q.length) { const i = q.pop(); p[i * 4 + 3] = 0; gone++; const x = i % W; for (const j of [i - 1, i + 1, i - W, i + W]) { if (j < 0 || j >= W * H || seen[j] || (j === i - 1 && x === 0) || (j === i + 1 && x === W - 1)) continue; seen[j] = 1; if (near(j)) q.push(j); } }
  if (gone < W * H * 0.08 || gone > W * H * 0.95) return null;
  ctx.putImageData(d, 0, 0);
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (p[(y * W + x) * 4 + 3]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const c2 = document.createElement('canvas'); c2.width = x1 - x0 + 1; c2.height = y1 - y0 + 1; c2.getContext('2d').drawImage(cv, x0, y0, c2.width, c2.height, 0, 0, c2.width, c2.height);
  return new Promise(r => c2.toBlob(r, 'image/png'));
}
function cutoutEditor(item) {
  sheet(`<h2 style="margin-top:0">Cut out ${esc(item.name)}</h2><p class="mute">The background is removed automatically. Adjust the sensitivity, and erase the rest with your finger.</p>
  <div class="checker" style="border-radius:14px;overflow:hidden"><canvas id="cc" style="display:block;width:100%;touch-action:none"></canvas></div>
  <label class="f" for="tol">Sensitivity</label><input type="range" id="tol" min="5" max="120" value="40">
  <div class="row" style="margin:10px 0"><button class="chip on" id="mErase">Erase</button><button class="chip" id="mKeep">Restore</button><label class="row" style="font-size:14px">Brush <input type="range" id="bs" min="6" max="60" value="22" style="width:110px"></label></div>
  <p><button class="btn wide" id="ok">Save cut-out</button></p><button class="btn ghost wide" data-close>Cancel</button>`, async el => {
    const cv = $('#cc', el), ctx = cv.getContext('2d', { willReadFrequently: true });
    const img = new Image(); img.src = await DB.url(item.photo); await img.decode();
    const k = Math.min(1, 900 / Math.max(img.width, img.height)); cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
    ctx.drawImage(img, 0, 0, cv.width, cv.height);
    const orig = ctx.getImageData(0, 0, cv.width, cv.height); let mask = new Uint8Array(cv.width * cv.height).fill(255), mode = 'erase';
    function auto(tol) {
      const W = cv.width, H = cv.height, p = orig.data, border = [];
      for (let x = 0; x < W; x += 4) border.push(x, (H - 1) * W + x); for (let y = 0; y < H; y += 4) border.push(y * W, y * W + W - 1);
      const ch = c => border.map(i => p[i * 4 + c]).sort((a, b) => a - b)[border.length >> 1], bg = [ch(0), ch(1), ch(2)];
      const near = i => Math.hypot(p[i * 4] - bg[0], p[i * 4 + 1] - bg[1], p[i * 4 + 2] - bg[2]) < tol;
      mask.fill(255); const seen = new Uint8Array(W * H), q = [];
      for (const i of border) if (near(i)) { seen[i] = 1; q.push(i); }
      while (q.length) { const i = q.pop(); mask[i] = 0; const x = i % W; for (const j of [i - 1, i + 1, i - W, i + W]) { if (j < 0 || j >= W * H || seen[j] || (j === i - 1 && x === 0) || (j === i + 1 && x === W - 1)) continue; seen[j] = 1; if (near(j)) q.push(j); } }
      paint();
    }
    function paint() { const out = new ImageData(new Uint8ClampedArray(orig.data), cv.width, cv.height); for (let i = 0; i < mask.length; i++) out.data[i * 4 + 3] = mask[i]; ctx.putImageData(out, 0, 0); }
    auto(40);
    $('#tol', el).oninput = e => auto(+e.target.value);
    $('#mErase', el).onclick = () => { mode = 'erase'; $('#mErase', el).classList.add('on'); $('#mKeep', el).classList.remove('on'); };
    $('#mKeep', el).onclick = () => { mode = 'keep'; $('#mKeep', el).classList.add('on'); $('#mErase', el).classList.remove('on'); };
    let down = false;
    const brush = e => { const r = cv.getBoundingClientRect(), s = cv.width / r.width, cx = (e.clientX - r.left) * s, cy = (e.clientY - r.top) * s, rad = +$('#bs', el).value * s / 2;
      for (let y = Math.max(0, cy - rad | 0); y < Math.min(cv.height, cy + rad); y++) for (let x = Math.max(0, cx - rad | 0); x < Math.min(cv.width, cx + rad); x++) if ((x - cx) ** 2 + (y - cy) ** 2 < rad * rad) mask[y * cv.width + x] = mode === 'erase' ? 0 : 255;
      paint(); };
    cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); brush(e); };
    cv.onpointermove = e => { if (down) brush(e); };
    cv.onpointerup = cv.onpointercancel = () => down = false;
    $('#ok', el).onclick = async () => {
      let x0 = cv.width, y0 = cv.height, x1 = 0, y1 = 0;
      for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) if (mask[y * cv.width + x]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      if (x1 <= x0) { toast('There is nothing left to save'); return; }
      const c2 = document.createElement('canvas'); c2.width = x1 - x0 + 1; c2.height = y1 - y0 + 1; c2.getContext('2d').drawImage(cv, x0, y0, c2.width, c2.height, 0, 0, c2.width, c2.height);
      const blob = await new Promise(r => c2.toBlob(r, 'image/png'));
      item.cutout = await DB.putBlob(blob); await DB.put('items', item); await loadMine(); closeSheet(); render(); toast('The cut-out is ready for AI-me');
    };
  });
}

// ---------- CHAT ----------
const CHAT_API = localStorage.getItem('stil.chatapi') || (location.hostname === 'localhost' ? 'http://localhost:8787' : 'https://essence-chat-ff9a.onrender.com');
const chatKey = () => 'stil.chat.' + st.me.id;
const chatLoad = () => { try { return JSON.parse(localStorage.getItem(chatKey()) || '[]'); } catch (_) { return []; } };
const chatSave = m => localStorage.setItem(chatKey(), JSON.stringify(m.slice(-40)));
const deviceId = () => { let d = localStorage.getItem('stil.device'); if (!d) { d = DB.uid(); localStorage.setItem('stil.device', d); } return d; };
function md(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').split(/\n{2,}/).map(p => /^\s*[-•] /m.test(p) ? '<ul>' + p.split('\n').filter(l => l.trim()).map(l => '<li>' + l.replace(/^\s*[-•] /, '') + '</li>').join('') + '</ul>' : '<p>' + p.replace(/\n/g, '<br>') + '</p>').join(''); }
V.chat = () => {
  const m = chatLoad();
  const starters = ['What should I wear to a summer wedding?', 'Which of my pieces work well together?', 'How can I wear velvet in a way that suits me?', 'What is missing in my wardrobe?'];
  return `<h1>Style chat</h1><p class="mute">Talk with the app about your style. It knows your essences, your colour season and your wardrobe.</p>
  <div class="chat" id="chat">${m.length ? m.map(x => `<div class="bub ${x.role}">${x.role === 'assistant' ? md(x.content) : esc(x.content)}</div>`).join('') : `<div class="chips" style="flex-wrap:wrap">${starters.map(q => `<button class="chip" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>`}</div>
  <div id="chatlock"></div>
  <div class="chatbar"><textarea id="cin" rows="1" placeholder="Ask about your style"></textarea><button class="btn" id="csend">Send</button></div>
  ${m.length ? '<p><button class="btn small ghost" id="cnew">New conversation</button></p>' : ''}`;
};
V.chatMount = v => {
  const box = $('#chat', v), inp = $('#cin', v), btn = $('#csend', v);
  const down = () => window.scrollTo(0, document.body.scrollHeight);
  down();
  inp.oninput = () => { inp.style.height = 'auto'; inp.style.height = Math.min(140, inp.scrollHeight) + 'px'; };
  $$('[data-q]', v).forEach(b => b.onclick = () => { inp.value = b.dataset.q; send(); });
  const nw = $('#cnew', v); if (nw) nw.onclick = () => { chatSave([]); render(); };
  inp.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !('ontouchstart' in window)) { e.preventDefault(); send(); } };
  btn.onclick = send;
  function lock(msg) {
    $('#chatlock', v).innerHTML = `<div class="card"><p>${esc(msg)}</p><label class="f" for="ccode">Access code</label><input type="text" id="ccode" autocomplete="off" value="${esc(localStorage.getItem('stil.chatcode') || '')}"><p><button class="btn small" id="csave">Save code</button></p></div>`;
    $('#csave', v).onclick = () => { localStorage.setItem('stil.chatcode', $('#ccode', v).value.trim()); $('#chatlock', v).innerHTML = ''; toast('Code saved. Send your message again.'); };
  }
  async function send() {
    const q = inp.value.trim(); if (!q || btn.disabled) return;
    const m = chatLoad(); m.push({ role: 'user', content: q }); chatSave(m);
    if (!box.querySelector('.bub')) box.innerHTML = '';
    box.insertAdjacentHTML('beforeend', `<div class="bub user">${esc(q)}</div><div class="bub assistant typing"><span></span><span></span><span></span></div>`);
    inp.value = ''; inp.style.height = 'auto'; btn.disabled = true; down();
    const out = box.lastElementChild; let text = '', err = '';
    try {
      const r = await fetch(CHAT_API + '/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
        device: deviceId(), code: localStorage.getItem('stil.chatcode') || '',
        profile: { name: st.me.name, gender: st.me.gender, essences: st.me.essences, season: st.me.season, typedBy: st.me.typedBy, summary: st.me.summary, wishes: st.me.wishes, words: st.me.words },
        wardrobe: st.items.map(i => ({ name: i.name, cat: catLabel(i.cat), status: STATUS_LABEL[i.status] || i.status })),
        messages: m.slice(-20) }) });
      if (!r.ok || !r.body) throw new Error('http ' + r.status);
      const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '';
      for (;;) {
        const { value, done } = await rd.read(); if (done) break;
        buf += dec.decode(value, { stream: true });
        let i; while ((i = buf.indexOf('\n\n')) >= 0) {
          const chunk = buf.slice(0, i); buf = buf.slice(i + 2);
          const ev = /^event: (.*)$/m.exec(chunk)?.[1], data = JSON.parse(/^data: (.*)$/m.exec(chunk)?.[1] || '{}');
          if (ev === 'text') { text += data.t; out.classList.remove('typing'); out.innerHTML = md(text); down(); }
          else if (ev === 'error') { err = data.message; if (data.code === 'locked') lock(data.message); }
        }
      }
    } catch (e) { err = 'The chat could not be reached. Check your connection and try again.'; }
    if (text) { const m2 = chatLoad(); m2.push({ role: 'assistant', content: text }); chatSave(m2); }
    else { out.classList.remove('typing'); out.classList.add('err'); out.textContent = err || 'No answer came back. Try again.'; const m2 = chatLoad(); if (m2.at(-1)?.role === 'user') { m2.pop(); chatSave(m2); } }
    btn.disabled = false; down();
  }
};

// ---------- start ----------
(async () => {
  try { await load(); } catch (e) { $('#view').innerHTML = '<p class="empty">The app cannot save data in this browser (private mode?).</p>'; return; }
  render();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
}
