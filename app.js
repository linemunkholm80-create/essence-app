{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const EN = window.Engine, ES = () => window.ESSENCES;
const STATUS = ['own', 'wishlist', 'considering', 'bought', 'skipped'];
const STATUS_LABEL = { own: 'Own', wishlist: 'Wishlist', considering: 'Considering', bought: 'Bought', skipped: 'Skipped', alle: 'All' };
const STATUS_MIGRATE = { 'ejer': 'own', 'ønskeliste': 'wishlist', 'overvejer': 'considering', 'købt': 'bought', 'sprunget over': 'skipped' };
const CATS = ['Overdel', 'Underdel', 'Kjole', 'Jakke', 'Sko', 'Taske', 'Smykke', 'Tilbehør'];
const CAT_LABEL = { Overdel: 'Top', Underdel: 'Bottom', Kjole: 'Dress', Jakke: 'Jacket', Sko: 'Shoes', Taske: 'Bag', Smykke: 'Jewellery', 'Tilbehør': 'Accessory' };
const catLabel = c => CAT_LABEL[c] || c;
const FLAGS = [['dramatic', 'Shine, bold shapes, statement'], ['romantic', 'Velvet, silk, draping, wrap'], ['classic', 'Tailored, symmetrical, traditional pattern'], ['natural', 'Textured, matte, relaxed, sporty'], ['hs', 'Playful, quirky, small repeating patterns'], ['youthful', 'Sweet, small-scale, bows, tiny flowers'], ['angelic', 'Delicate, sheer, floaty']];
const st = { profiles: [], me: null, items: [], looks: [], saved: [], find: { cat: '', ess: '' }, gar: 'alle', mus: { kind: '', ess: '', saved: false }, doll: { sel: null, layers: [] } };

function toast(t) { const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 2200); }
function sheet(html, onMount) { const s = $('#sheet'), i = $('.sheet-in', s); i.innerHTML = '<div class="grab"></div>' + html; s.hidden = false; document.body.style.overflow = 'hidden'; onMount && onMount(i); }
function closeSheet() { $('#sheet').hidden = true; document.body.style.overflow = ''; }
$('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet' || e.target.closest('[data-close]')) closeSheet(); });
const essColor = k => ES().list[k]?.color || '#999';
const essName = k => ES().list[k]?.name || '';
async function hydrate(root = document) { for (const im of $$('[data-blob]', root)) { const u = await DB.url(im.dataset.blob); if (im.tagName === 'IMG') im.src = u; else im.style.backgroundImage = `url("${u}")`; } }

// ---------- data ----------
async function load() {
  st.profiles = await DB.all('profiles');
  const id = localStorage.getItem('stil.active');
  st.me = st.profiles.find(p => p.id === id) || st.profiles[0] || null;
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
function render() {
  let v = location.hash.slice(1) || 'hjem';
  if (!st.me && v !== 'start') v = 'start';
  document.body.classList.toggle('onboard', v === 'start');
  $$('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.go === v));
  const view = $('#view');
  view.innerHTML = (V[v] || V.hjem)();
  window.scrollTo(0, 0);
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
  ${p.summary ? `<p><i>${esc(p.summary)}</i></p>` : ''}
  <div class="row" style="margin:14px 0"><button class="btn" id="vurder">Assess a piece</button><button class="btn ghost" data-go="find">Find clothes</button></div>
  <h2>Your formula</h2>
  <div class="card">${f.map(x => `<div class="dose" style="--c:${essColor(x.k)}"><b class="pct">${x.p}</b><div><b>${x.info.name} · ${x.dose.label}</b><br><small>${esc(x.dose.text)}</small><br><small>${esc(x.info.fabrics)}</small></div></div>`).join('')}</div>
  <p class="mute">Can you point to your biggest essences in the outfit, and is the rest calm? The percentages are a guide, not a rule.</p>
  ${avoidGuide(p, se, av, f)}
  <h2>Your colours</h2>
  ${se ? `<div class="card"><p>${esc(se.intro)}</p>${paletteStrip(se)}<p style="margin-top:10px"><button class="btn small ghost" id="farver">Open colour chart</button></p>
  <p><b>Metal:</b> ${esc((se.metals?.best || []).join(', '))}${se.metals?.ok?.length ? ', also ' + esc(se.metals.ok.join(', ')) : ''}</p>
  <p><b>Prints:</b> ${esc(se.prints || '')}</p><p><b>Black and white:</b> ${esc(se.black || '')}</p></div>` : '<p class="mute">Choose a colour season in your profile.</p>'}
  ${blendTension(p, se)}`;
};
function avoidGuide(p, se, av, f) {
  const A = window.ESSENCE_AVOID || {}, rows = [['shapes', 'Shapes'], ['fabrics', 'Fabrics'], ['prints', 'Prints'], ['accessories', 'Accessories']];
  const none = av.filter(x => A[x.k]).map(x => `<details class="av"><summary><span class="dot" style="--c:${essColor(x.k)}"></span>&nbsp;${x.info.name} <small>&nbsp;not in your blend</small></summary>
    ${rows.map(([k, t]) => `<p><b>${t}:</b> ${esc(A[x.k].none[k])}</p>`).join('')}
    <p class="mute">Typical pieces to pass on:</p><div class="links">${A[x.k].none.examples.map(e => `<span class="tag" style="--c:var(--bad)">${esc(e)}</span>`).join('')}</div></details>`).join('');
  const low = f.filter(x => x.p < 20 && A[x.k]).map(x => `<p><b>${x.info.name} ${x.p} %:</b> ${esc(A[x.k].overdo)}</p>`).join('');
  const high = f.filter(x => x.p >= 50).map(x => `<p><b>${x.info.name} ${x.p} %:</b> You can wear it head to toe, but balance it with accessories from your other essences so it does not tip into a caricature.</p>`).join('');
  const sw = c => `<div class="sug"><span class="sw" style="--c:${esc(c.h)}"></span><div><b>${esc(c.n)}</b><br><small>${esc(c.why || '')}</small></div></div>`;
  return `<h2>What to avoid</h2>
  ${none ? `<div class="card"><h3>Essences that are not you</h3><p class="mute">Tap one to see what to steer clear of.</p>${none}</div>` : ''}
  ${low || high ? `<div class="card"><h3>Easy to overdo</h3>${low}${high}</div>` : ''}
  ${se ? `<div class="card"><h3>Colours near your face</h3><p class="mute">Fine lower down on the body (trousers, shoes, bags), but not at the neckline.</p>${(se.avoid || []).map(sw).join('')}
    ${se.metals?.avoid?.length ? `<p style="margin-top:10px"><b>Metals:</b> avoid ${esc(se.metals.avoid.join(', '))}.</p>` : ''}
    ${se.makeup?.avoid ? `<p><b>Make-up:</b> ${esc(se.makeup.avoid)}</p>` : ''}</div>` : ''}
  <div class="card"><h3>Always</h3>${(window.GENERAL_AVOID || []).map(t => `<div class="vl bad">${esc(t)}</div>`).join('')}</div>`;
}
V.hjemMount = v => { $('#vurder', v).onclick = () => itemEditor(); const f = $('#farver', v); if (f) f.onclick = () => colorChart(EN.season(st.me.season)); };
function blendTension(p, se) {
  if (!se) return '';
  const rom = +p.essences.romantic || 0, dra = +p.essences.dramatic || 0;
  if (se.value > 0.3 && (rom >= 15 || dra >= 15)) return `<div class="card"><h3>The central tension</h3><p>${rom >= 15 ? 'Romantic wants deep evening colours' : 'Dramatic wants strong contrast'}, while ${esc(se.name)} wants light colours. Your colour season decides the colours near your face, your essences decide shape, fabric and pattern. Find the richness in the fabric: champagne velvet rather than black, cream lace rather than black. Deep colours can go lower down.</p></div>`;
  if (se.value < -0.3 && (+p.essences.youthful >= 15 || +p.essences.angelic >= 15)) return `<div class="card"><h3>The central tension</h3><p>Your light, delicate essences meet a deep season. Keep the fine shapes and fabrics, but in your deep colours.</p></div>`;
  return '';
}
function colorChart(se) {
  if (!se) return;
  const groups = [['neutrals', 'Neutrals'], ['lights', 'Lights'], ['mids', 'Mids'], ['accents', 'Accents'], ['darks', 'Darks']];
  sheet(`<h2 style="margin-top:0">${esc(se.name)}</h2><p class="mute">For use in the shop: turn off Night Shift and True Tone and turn the brightness up. Tap a colour to show it full screen.</p>
  ${groups.map(([g, n]) => `<h3>${n}</h3><div class="swatches">${(se.palette[g] || []).map(c => `<button class="sw" style="--c:${c.h}" data-h="${esc(c.h)}" data-n="${esc(c.n)}" aria-label="${esc(c.n)}"></button>`).join('')}</div>`).join('')}
  <h3>Avoid near the face</h3><div class="swatches">${(se.avoid || []).map(c => `<button class="sw" style="--c:${c.h}" data-h="${esc(c.h)}" data-n="${esc(c.n)}" aria-label="${esc(c.n)}"></button>`).join('')}</div>
  <h3>Makeup</h3><div class="swatches">${['lips', 'blush', 'eyes'].flatMap(k => se.makeup?.[k] || []).map(c => `<button class="sw" style="--c:${c.h}" data-h="${esc(c.h)}" data-n="${esc(c.n)}" aria-label="${esc(c.n)}"></button>`).join('')}</div>
  <p class="mute">${esc(se.makeup?.avoid || '')}</p><button class="btn ghost wide" data-close>Close</button>`, el => {
    el.onclick = e => { const b = e.target.closest('.sw'); if (!b) return; const d = document.createElement('div'); d.className = 'full'; d.style.background = b.dataset.h; d.innerHTML = `<h2>${esc(b.dataset.n)}</h2><p>${esc(b.dataset.h)} · tap to close</p>`; d.onclick = () => d.remove(); document.body.appendChild(d); };
  });
}

// ---------- START / PROFIL ----------
V.start = () => `<section class="hero"><h1>Welcome to Essence</h1><p>Your personal style guide. Every piece of advice is worked out from your essences and your colour season, and everything you save stays on your own phone.</p></section>
  <div class="card"><label class="f" for="nm">Your name</label><input type="text" id="nm" autocomplete="given-name">
  <label class="f">How were you typed?</label>
  <div class="quiz">${[['john', 'By John Kitchener'], ['konsulent', 'By another consultant'], ['selv', 'I want to test myself']].map(([k, t]) => `<button class="opt" data-t="${k}">${t}</button>`).join('')}</div></div>`;
V.startMount = v => {
  $$('[data-t]', v).forEach(b => b.onclick = () => {
    const name = $('#nm', v).value.trim(); if (!name) { toast('Enter your name first'); $('#nm', v).focus(); return; }
    const p = { id: DB.uid(), name, typedBy: b.dataset.t, essences: {}, season: '', created: Date.now() };
    if (b.dataset.t === 'selv') essenceQuiz(p, true); else profileForm(p, true);
  });
};
function profileForm(p, isNew) {
  const ess = { ...p.essences };
  sheet(`<h2 style="margin-top:0">${isNew ? 'Your essences' : 'Edit profile'}</h2>
  ${isNew ? '' : `<label class="f" for="pn">Name</label><input type="text" id="pn" value="${esc(p.name)}">
  <label class="f" for="pt">Typed by</label><select id="pt">${[['john', 'John Kitchener'], ['konsulent', 'Another consultant'], ['selv', 'Myself (the quiz)']].map(([k, t]) => `<option value="${k}"${p.typedBy === k ? ' selected' : ''}>${t}</option>`).join('')}</select>`}
  <p class="mute">Enter the percentages from your typing. Together they should add up to 100.</p>
  ${ES().order.map(k => `<div class="ess-in"><label for="e-${k}"><span class="dot" style="--c:${essColor(k)}"></span> ${essName(k)}</label><input type="number" inputmode="numeric" id="e-${k}" min="0" max="100" step="5" value="${+ess[k] || 0}"></div>`).join('')}
  <p id="sum" class="mute"></p>
  <label class="f" for="ps">Colour season</label><select id="ps"><option value="">Choose season</option>${(window.SEASONS || []).map(s => `<option value="${s.id}"${p.season === s.id ? ' selected' : ''}>${esc(s.name)} · ${esc(s.da)}</option>`).join('')}</select>
  <p><button class="btn small ghost" id="sq">Not sure? Take the season quiz</button></p>
  <label class="f" for="psum">Your style description (optional)</label><input type="text" id="psum" value="${esc(p.summary || '')}" placeholder="E.g. Elegant and Sensually Feminine with a Theatrical Edge">
  <p><button class="btn wide" id="ok">Save</button></p>${isNew ? '' : '<button class="btn ghost wide" data-close>Cancel</button>'}`, el => {
    const sum = () => { const t = ES().order.reduce((a, k) => a + (+$('#e-' + k, el).value || 0), 0); $('#sum', el).textContent = `Sum: ${t} %${t !== 100 ? ' (should be 100)' : ''}`; return t; };
    el.oninput = sum; sum();
    $('#sq', el).onclick = () => { collect(); seasonQuiz(p, isNew); };
    function collect() { ES().order.forEach(k => p.essences[k] = +$('#e-' + k, el).value || 0); p.season = $('#ps', el).value; p.summary = $('#psum', el).value.trim(); if (!isNew) { p.name = $('#pn', el).value.trim() || p.name; p.typedBy = $('#pt', el).value; } }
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
    sheet(`<h2 style="margin-top:0">Your quiz result</h2>${ribbon(p.essences)}<p class="mute">The quiz is a starting point. Feel free to adjust the percentages if something feels off, and perhaps get typed by a consultant later.</p><button class="btn wide" id="nx">On to colour season</button>`, el => {
      $('#nx', el).onclick = () => profileForm(p, isNew);
    });
  }, training ? 'You are already typed. When you take the quiz, the app uses your typing as the answer key and gets better at typing others.' : 'Answer based on yourself without makeup and in daylight, not on the clothes you usually wear.');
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
  return `<h1>Profile</h1><div class="card">${ribbon(p.essences)}<p class="mute" style="margin-top:8px">${esc(typedLabel(p.typedBy))} · ${esc(seasonName(p.season))}</p>
  <div class="row"><button class="btn small" id="ed">Edit</button><button class="btn small ghost" id="eq">Take the essence quiz</button><button class="btn small ghost" id="sq">Take the season quiz</button></div></div>
  ${p.typedBy !== 'selv' ? '<p class="mute">You were typed by a professional. If you take the essence quiz, the app learns from your typing and gets better at typing others.</p>' : ''}
  <h2>Full-length photo for the doll</h2><div class="card"><p class="mute">Stand straight, whole body in frame, plain background and close-fitting clothes.</p><div class="row"><label class="btn small">Choose photo<input type="file" accept="image/*" id="bodyIn" hidden></label>${p.body ? '<span class="mute">Photo saved</span>' : ''}</div></div>
  <h2>Profiles on this phone</h2><div class="card">${st.profiles.map(x => `<div class="row between" style="padding:6px 0"><span>${esc(x.name)}${x.id === p.id ? ' <small>(active)</small>' : ''}</span>${x.id === p.id ? '' : `<button class="btn small ghost" data-sw="${x.id}">Switch</button>`}</div>`).join('')}
  <button class="btn small ghost" id="newp" style="margin-top:8px">New profile</button></div>
  <h2>Backup</h2><div class="card"><div class="row"><button class="btn small ghost" id="exp">Save backup</button><label class="btn small ghost">Restore backup<input type="file" accept="application/json" id="imp" hidden></label></div><p class="mute">The backup includes profiles, wardrobe and looks. Photos are not included.</p></div>`;
};
V.profilMount = v => {
  $('#ed', v).onclick = () => profileForm(structuredClone(st.me), false);
  $('#eq', v).onclick = () => essenceQuiz(structuredClone(st.me), false);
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
function itemEditor(item) {
  const it = item ? structuredClone(item) : { id: DB.uid(), pid: st.me.id, name: '', cat: 'Overdel', essence: '', hex: '', place: 'ansigt', details: 0, flags: {}, price: '', status: 'considering', note: '', created: Date.now() };
  let photoBlob = null;
  sheet(`<h2 style="margin-top:0">${item ? 'Edit' : 'Assess a piece'}</h2>
  <div class="pick" id="pick">${it.photo ? `<img data-blob="${esc(it.photo)}" alt="" style="display:none">` : ''}<canvas id="cv" width="10" height="10" hidden></canvas></div>
  <div class="row" style="margin:8px 0"><label class="btn small ghost">${it.photo ? 'Change photo' : 'Take or choose a photo'}<input type="file" accept="image/*" id="ph" hidden></label><small id="pickhelp" class="mute">${it.photo ? 'Tap the fabric to read its colour' : ''}</small></div>
  <label class="f" for="nm">Name</label><input type="text" id="nm" value="${esc(it.name)}" placeholder="E.g. pink satin cowl-neck blouse">
  <div class="grid2"><div><label class="f" for="ct">Type</label><select id="ct">${CATS.map(c => `<option value="${c}"${c === it.cat ? ' selected' : ''}>${catLabel(c)}</option>`).join('')}</select></div>
  <div><label class="f" for="pl">Placement</label><select id="pl">${[['ansigt', 'Near the face'], ['krop', 'Lower down'], ['tilbehør', 'Accessory']].map(([k, t]) => `<option value="${k}"${it.place === k ? ' selected' : ''}>${t}</option>`).join('')}</select></div></div>
  <label class="f" for="es">Which essence does the piece express most?</label><select id="es"><option value="">Not sure</option>${ES().order.map(k => `<option value="${k}"${it.essence === k ? ' selected' : ''}>${essName(k)}</option>`).join('')}</select>
  <label class="f">What does the piece have? (tick all that apply)</label>${FLAGS.map(([k, t]) => `<label class="row" style="min-height:40px"><input type="checkbox" data-fl="${k}"${it.flags[k] ? ' checked' : ''} style="width:22px;height:22px"> ${t}</label>`).join('')}
  <div class="grid2"><div><label class="f" for="dt">Decorative details</label><input type="number" inputmode="numeric" id="dt" min="0" max="9" value="${it.details || 0}"></div>
  <div><label class="f" for="hx">Colour</label><div class="row" style="flex-wrap:nowrap"><input type="color" id="hx" value="${esc(it.hex || '#d4a5a5')}" style="width:52px;height:46px;border:0;background:none;padding:0"><small id="hxn" class="mute"></small></div></div></div>
  <div id="vd"></div>
  <div class="grid2"><div><label class="f" for="pr">Price</label><input type="text" id="pr" inputmode="decimal" value="${esc(it.price)}"></div>
  <div><label class="f" for="stt">Status</label><select id="stt">${STATUS.map(s => `<option value="${s}"${s === it.status ? ' selected' : ''}>${STATUS_LABEL[s]}</option>`).join('')}</select></div></div>
  <label class="f" for="nt">Note or link</label><textarea id="nt">${esc(it.note)}</textarea>
  <p><button class="btn wide" id="sv">Save to wardrobe</button></p>
  <div class="row between">${item ? '<button class="btn small ghost" id="dl" style="color:var(--bad);border-color:var(--bad)">Delete</button>' : '<span></span>'}<button class="btn small ghost" data-close>Close</button></div>`, async el => {
    const cv = $('#cv', el), ctx = cv.getContext('2d', { willReadFrequently: true });
    let hasColor = !!it.hex;
    const draw = async src => { const img = new Image(); img.src = src; await img.decode(); const k = Math.min(1, 900 / img.width); cv.width = img.width * k; cv.height = img.height * k; ctx.drawImage(img, 0, 0, cv.width, cv.height); cv.hidden = false; $('#pickhelp', el).textContent = 'Tap the fabric to read its colour'; };
    if (it.photo) draw(await DB.url(it.photo));
    $('#ph', el).onchange = async e => { const f = e.target.files[0]; if (!f) return; photoBlob = await shrink(f, 1400); await draw(URL.createObjectURL(photoBlob)); };
    cv.onclick = e => {
      const r = cv.getBoundingClientRect(), x = Math.round((e.clientX - r.left) / r.width * cv.width), y = Math.round((e.clientY - r.top) / r.height * cv.height);
      const d = ctx.getImageData(Math.max(0, x - 3), Math.max(0, y - 3), 7, 7).data; let R = 0, G = 0, B = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) { R += d[i]; G += d[i + 1]; B += d[i + 2]; n++; }
      $('#hx', el).value = EN.rgbHex(R / n, G / n, B / n).toLowerCase(); hasColor = true; upd();
    };
    const upd = () => {
      it.name = $('#nm', el).value; it.cat = $('#ct', el).value; it.place = $('#pl', el).value; it.essence = $('#es', el).value;
      it.details = +$('#dt', el).value || 0; it.hex = hasColor ? $('#hx', el).value.toUpperCase() : ''; it.price = $('#pr', el).value; it.status = $('#stt', el).value; it.note = $('#nt', el).value;
      it.flags = {}; $$('[data-fl]', el).forEach(c => { if (c.checked) it.flags[c.dataset.fl] = true; });
      const se = EN.season(st.me.season);
      if (it.hex && se) { const n = EN.nearest(it.hex, EN.allColors(se)); $('#hxn', el).textContent = n.c ? 'Closest: ' + n.c.n.toLowerCase() : ''; }
      const v = EN.verdict(it, st.me);
      $('#vd', el).innerHTML = v.lines.length ? `<div class="verdict ${v.overall}"><h3>${v.label}</h3>${v.lines.map(l => `<div class="vl ${l.lvl}">${esc(l.t)}</div>`).join('')}</div>` : '';
    };
    $('#hx', el).addEventListener('input', () => { hasColor = true; upd(); });
    el.addEventListener('input', upd); el.addEventListener('change', upd); upd();
    $('#sv', el).onclick = async () => {
      upd(); if (!it.name.trim()) { toast('Give the piece a name'); $('#nm', el).focus(); return; }
      if (photoBlob) { it.photo = await DB.putBlob(photoBlob); delete it.cutout; }
      await DB.put('items', it); await loadMine(); closeSheet(); toast('Saved to wardrobe'); render();
    };
    const dl = $('#dl', el); if (dl) dl.onclick = async () => { if (dl.dataset.sure) { await DB.del('items', it.id); await loadMine(); closeSheet(); render(); toast('Deleted'); } else { dl.dataset.sure = 1; dl.textContent = 'Tap again to delete'; } };
  });
}

// ---------- FIND ----------
V.find = () => {
  const f = st.find, mine = EN.formula(st.me);
  const list = EN.suggestions(st.me, { cat: f.cat, ess: f.ess, n: 14 });
  return `<h1>Find clothes</h1><p class="mute">Suggestions worked out from your essences and ${esc(EN.season(st.me.season)?.name || 'your season')}. Searches open on Vinted, Zara, H&amp;M, eBay and Google Shopping.</p>
  <div class="chips">${['', ...CATS].map(c => `<button class="chip${f.cat === c ? ' on' : ''}" data-cat="${c}">${c ? catLabel(c) : 'All'}</button>`).join('')}</div>
  <div class="chips">${[['', 'All essences'], ...mine.map(x => [x.k, `${x.info.name} ${x.p} %`])].map(([k, t]) => `<button class="chip${f.ess === k ? ' on' : ''}" data-ess="${k}">${esc(t)}</button>`).join('')}</div>
  <div class="card">${list.length ? list.map((s, i) => `<div class="sug"><span class="sw" style="--c:${s.color?.h || '#ccc'}"></span><div><b>${esc(s.query)}</b><br><span class="tag" style="--c:${essColor(s.k)}">${essName(s.k)} · ${esc(EN.dosage(+st.me.essences[s.k]).label)}</span>
  <div class="links">${EN.shopLinks(s.query).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}<a href="#" data-wish="${i}">+ Wishlist</a></div></div></div>`).join('') : '<p class="empty">No suggestions for that combination. Try another type.</p>'}</div>
  <h2>Search yourself</h2><div class="card"><label class="f" for="q">What are you looking for?</label><input type="text" id="q" placeholder="E.g. champagne velvet blouse"><div class="links" id="ql"></div></div>`;
};
V.findMount = v => {
  const list = EN.suggestions(st.me, { cat: st.find.cat, ess: st.find.ess, n: 14 });
  $$('[data-cat]', v).forEach(b => b.onclick = () => { st.find.cat = b.dataset.cat; render(); });
  $$('[data-ess]', v).forEach(b => b.onclick = () => { st.find.ess = b.dataset.ess; render(); });
  $$('[data-wish]', v).forEach(a => a.onclick = async e => { e.preventDefault(); const s = list[+a.dataset.wish]; await DB.put('items', { id: DB.uid(), pid: st.me.id, name: s.query, cat: s.cat, essence: s.k, hex: s.color?.h || '', place: ['Overdel', 'Kjole', 'Jakke', 'Smykke', 'Tilbehør'].includes(s.cat) ? 'ansigt' : 'krop', details: 0, flags: {}, price: '', status: 'wishlist', note: '', created: Date.now() }); await loadMine(); toast('Added to wishlist'); });
  const q = $('#q', v); q.oninput = () => { $('#ql', v).innerHTML = q.value.trim() ? EN.shopLinks(q.value.trim()).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('') : ''; };
};

// ---------- GARDEROBE ----------
V.garderobe = () => {
  const f = st.gar, items = st.items.filter(i => f === 'alle' || i.status === f);
  return `<div class="row between"><h1 style="margin:0">Wardrobe</h1><button class="btn small" id="add">Add</button></div>
  <div class="chips" style="margin-top:10px">${['alle', ...STATUS].map(s => `<button class="chip${f === s ? ' on' : ''}" data-st="${s}">${STATUS_LABEL[s] || s} <small>${s === 'alle' ? st.items.length : st.items.filter(i => i.status === s).length}</small></button>`).join('')}</div>
  ${items.length ? `<div class="items">${items.map(i => `<button class="it" data-id="${i.id}"><span class="ph" style="--c:${esc(i.hex || '#ddd')}">${i.photo ? `<img data-blob="${esc(i.photo)}" alt="">` : ''}</span><span class="tx"><b>${esc(i.name)}</b>${i.essence ? `<span class="tag" style="--c:${essColor(i.essence)}">${essName(i.essence)}</span> ` : ''}<small>${esc(STATUS_LABEL[i.status] || i.status)}${i.price ? ' · ' + esc(i.price) : ''}</small></span></button>`).join('')}</div>`
    : `<div class="empty"><p>Nothing here yet.</p><p>Take a photo of a piece you own or are considering, and get it assessed against your profile.</p></div>`}`;
};
V.garderobeMount = v => {
  $('#add', v).onclick = () => itemEditor();
  $$('[data-st]', v).forEach(b => b.onclick = () => { st.gar = b.dataset.st; render(); });
  $$('[data-id]', v).forEach(b => b.onclick = () => itemEditor(st.items.find(i => i.id === b.dataset.id)));
};

// ---------- MUSER ----------
V.muser = () => {
  const m = st.mus, savedIds = new Set(st.saved.map(s => s.museId));
  let list = (window.MUSES || []).map(x => ({ x, s: EN.museScore(x, st.me) }));
  if (m.kind) list = list.filter(o => o.x.kind === m.kind);
  if (m.ess) list = list.filter(o => (o.x.essences[m.ess] || 0) >= 20);
  if (m.saved) list = list.filter(o => savedIds.has(o.x.id));
  list.sort((a, b) => b.s - a.s);
  return `<h1>Style muses</h1><p class="mute">Women from film and real life, sorted by how well their style matches your essences and colours. Borrow the cut, not necessarily the colour.</p>
  <div class="chips">${[['', 'All'], ['film', 'Film'], ['virkelighed', 'Real life']].map(([k, t]) => `<button class="chip${m.kind === k && !m.saved ? ' on' : ''}" data-kind="${k}">${t}</button>`).join('')}<button class="chip${m.saved ? ' on' : ''}" id="sv">My saved ${st.saved.length}</button></div>
  <div class="chips">${[['', 'All essences'], ...ES().order.map(k => [k, essName(k)])].map(([k, t]) => `<button class="chip${m.ess === k ? ' on' : ''}" data-me="${k}">${t}</button>`).join('')}</div>
  ${list.slice(0, 40).map(({ x, s }) => museCard(x, s, savedIds.has(x.id))).join('') || '<p class="empty">No muses here yet.</p>'}`;
};
function museCard(x, s, saved) {
  const top = EN.sorted(x.essences).filter(([, p]) => p > 0).slice(0, 3);
  const note = st.saved.find(o => o.museId === x.id)?.note || '';
  return `<div class="card muse"><div><h3 style="margin:0">${esc(x.name)}</h3><small>${esc(x.source)}${x.era ? ' · ' + esc(x.era) : ''}</small></div><div class="score" title="Match">${s}</div>
  <div style="grid-column:1/-1"><div class="row" style="gap:6px;margin:4px 0 8px">${(x.colors || []).map(c => `<span class="dot" style="--c:${esc(c)}"></span>`).join('')} ${top.map(([k, p]) => `<span class="tag" style="--c:${essColor(k)}">${essName(k)} ${p}</span>`).join(' ')}</div>
  <p><b>Borrow:</b> ${esc(x.borrow)}</p>${x.scenes ? `<p class="mute">${esc(x.scenes)}</p>` : ''}
  <div class="links">${(x.pieces || []).map(q => `<a href="${EN.shopLinks(q)[0][1]}" target="_blank" rel="noopener">${esc(q)}</a>`).join('')}</div>
  <div class="links"><a href="https://www.pinterest.com/search/pins/?q=${encodeURIComponent(x.name + ' ' + (x.kind === 'film' ? x.source.split(' - ')[0] + ' outfit' : 'style'))}" target="_blank" rel="noopener">See photos</a><a href="#" data-save="${esc(x.id)}">${saved ? 'Saved, edit note' : '+ Save muse'}</a></div>
  ${note ? `<p class="mute" style="margin-top:8px">Your note: ${esc(note)}</p>` : ''}</div></div>`;
}
V.muserMount = v => {
  $$('[data-kind]', v).forEach(b => b.onclick = () => { st.mus.kind = b.dataset.kind; st.mus.saved = false; render(); });
  $('#sv', v).onclick = () => { st.mus.saved = !st.mus.saved; render(); };
  $$('[data-me]', v).forEach(b => b.onclick = () => { st.mus.ess = b.dataset.me; render(); });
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
  if (!p.body) return `<h1>Dress-up doll</h1><div class="card"><p>Add a full-length photo of yourself. Then you can drag clothes from your wardrobe onto yourself and see how they look before you buy.</p>
  <p class="mute">Best: stand straight, whole body in frame, plain background and close-fitting clothes.</p><label class="btn">Choose photo<input type="file" accept="image/*" id="bodyIn" hidden></label></div>`;
  const ready = st.items.filter(i => i.cutout), raw = st.items.filter(i => i.photo && !i.cutout);
  const sel = st.doll.layers.find(l => l.uid === st.doll.sel);
  return `<h1>Dress-up doll</h1>
  <div class="stage" id="stage"><img class="body" data-blob="${esc(p.body)}" alt="You">${st.doll.layers.map(l => `<img class="layer${l.uid === st.doll.sel ? ' sel' : ''}" data-l="${l.uid}" data-blob="${esc(st.items.find(i => i.id === l.item)?.cutout || '')}" alt="" draggable="false" style="${layerStyle(l)}">`).join('')}</div>
  <p class="mute" style="margin:6px 0">Drag the clothes into place. Pinch with two fingers to scale and rotate.</p>
  ${sel ? `<div class="card"><label class="f">Size</label><input type="range" id="lw" min="0.05" max="1.6" step="0.01" value="${sel.w}"><label class="f">Rotation</label><input type="range" id="lr" min="-180" max="180" step="1" value="${sel.r}">
  <div class="row" style="margin-top:10px"><button class="btn small ghost" id="lf">Flip</button><button class="btn small ghost" id="lu">Forward</button><button class="btn small ghost" id="ld">Backward</button><button class="btn small ghost" id="lx">Remove</button></div></div>` : ''}
  <h3>Ready for the doll</h3>${ready.length ? `<div class="rack">${ready.map(i => `<button data-add="${i.id}" data-blob="${esc(i.cutout)}" aria-label="${esc(i.name)}"><span>${esc(i.name)}</span></button>`).join('')}</div>` : '<p class="mute">No cut-outs yet. Cut out a piece below.</p>'}
  ${raw.length ? `<h3>Cut out from your wardrobe</h3><div class="rack">${raw.map(i => `<button data-cut="${i.id}" data-blob="${esc(i.photo)}" aria-label="Cut out ${esc(i.name)}"><span>${esc(i.name)}</span></button>`).join('')}</div>` : '<p class="mute">Add clothes with a photo in your Wardrobe to try them on.</p>'}
  <div class="row" style="margin-top:12px"><button class="btn small" id="save" ${st.doll.layers.length ? '' : 'disabled'}>Save look</button><button class="btn small ghost" id="clr" ${st.doll.layers.length ? '' : 'disabled'}>Clear</button></div>
  ${st.looks.length ? `<h2>My looks</h2>${st.looks.map(l => `<div class="card row between"><span><b>${esc(l.name)}</b><br><small>${l.layers.length} pieces</small></span><span class="row"><button class="btn small ghost" data-look="${l.id}">Show</button><button class="btn small ghost" data-dlook="${l.id}">Delete</button></span></div>`).join('')}` : ''}`;
};
const layerStyle = l => `left:${l.x * 100}%;top:${l.y * 100}%;width:${l.w * 100}%;z-index:${l.z};transform:translate(-50%,-50%) rotate(${l.r}deg) scaleX(${l.flip ? -1 : 1})`;
V.dukkeMount = v => {
  const bi = $('#bodyIn', v);
  if (bi) { bi.onchange = async e => { const f = e.target.files[0]; if (!f) return; st.me.body = await DB.putBlob(await shrink(f, 1400)); await saveProfile(st.me); render(); }; return; }
  const stage = $('#stage', v), D = st.doll;
  $$('[data-add]', v).forEach(b => b.onclick = () => { const z = Math.max(0, ...D.layers.map(l => l.z)) + 1; const l = { uid: DB.uid(), item: b.dataset.add, x: 0.5, y: 0.45, w: 0.5, r: 0, z, flip: false }; D.layers.push(l); D.sel = l.uid; render(); });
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
  // drag + pinch
  const ptr = new Map(); let start = null;
  stage.addEventListener('pointerdown', e => {
    const t = e.target.closest('.layer');
    if (!t) { if (!ptr.size && D.sel) { D.sel = null; render(); } return; }
    if (D.sel !== t.dataset.l) { D.sel = t.dataset.l; $$('.layer', stage).forEach(x => x.classList.toggle('sel', x === t)); }
    stage.setPointerCapture(e.pointerId); ptr.set(e.pointerId, { x: e.clientX, y: e.clientY }); start = snap();
  });
  function snap() { const l = sel(), pts = [...ptr.values()]; return l && { l: { ...l }, pts: pts.map(p => ({ ...p })) }; }
  stage.addEventListener('pointermove', e => {
    if (!ptr.has(e.pointerId) || !start) return; ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const l = sel(), R = stage.getBoundingClientRect(), pts = [...ptr.values()];
    if (pts.length === 1 && start.pts.length === 1) { l.x = start.l.x + (pts[0].x - start.pts[0].x) / R.width; l.y = start.l.y + (pts[0].y - start.pts[0].y) / R.height; }
    else if (pts.length >= 2 && start.pts.length >= 2) {
      const d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), ang = (a, b) => Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
      l.w = Math.max(0.05, Math.min(2, start.l.w * d(pts[0], pts[1]) / d(start.pts[0], start.pts[1])));
      l.r = start.l.r + ang(pts[0], pts[1]) - ang(start.pts[0], start.pts[1]);
    }
    repaint(l);
  });
  const end = e => { ptr.delete(e.pointerId); start = ptr.size ? snap() : null; if (!ptr.size) { const lw = $('#lw', v), lr = $('#lr', v), l = sel(); if (l && lw) { lw.value = l.w; lr.value = l.r; } } };
  stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
  const sv = $('#save', v); sv.onclick = () => sheet(`<h2 style="margin-top:0">Save look</h2><label class="f" for="ln">Name</label><input type="text" id="ln" placeholder="E.g. Christmas party"><p><button class="btn wide" id="ok">Save</button></p><button class="btn ghost wide" data-close>Cancel</button>`, el => {
    $('#ok', el).onclick = async () => { await DB.put('looks', { id: DB.uid(), pid: st.me.id, name: $('#ln', el).value.trim() || 'Look', layers: D.layers.map(l => ({ ...l })), created: Date.now() }); await loadMine(); closeSheet(); render(); toast('Look saved'); };
  });
  $('#clr', v).onclick = () => { D.layers = []; D.sel = null; render(); };
  $$('[data-look]', v).forEach(b => b.onclick = () => { const l = st.looks.find(x => x.id === b.dataset.look); D.layers = l.layers.filter(x => st.items.some(i => i.id === x.item && i.cutout)).map(x => ({ ...x })); D.sel = null; render(); });
  $$('[data-dlook]', v).forEach(b => b.onclick = async () => { await DB.del('looks', b.dataset.dlook); await loadMine(); render(); });
};
// Remove background: flood fill from the edges with colours similar to the background + eraser.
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
      item.cutout = await DB.putBlob(blob); await DB.put('items', item); await loadMine(); closeSheet(); render(); toast('The cut-out is ready for the doll');
    };
  });
}

// ---------- start ----------
(async () => {
  try { await load(); } catch (e) { $('#view').innerHTML = '<p class="empty">The app cannot save data in this browser (private mode?).</p>'; return; }
  render();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
}
