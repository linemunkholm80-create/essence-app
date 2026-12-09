// Finds fashion-type, freely licensed photos (red carpet, premieres, festivals, galas)
// on Wikimedia Commons for each muse and writes data/muse_photos.js.
// Run: node tools/find_photos.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const root = new URL('..', import.meta.url).pathname;
global.window = {};
eval(readFileSync(root + 'data/muses.js', 'utf8'));
const M = window.MUSES;
const FIX = { 'Princess Diana': 'Diana, Princess of Wales', 'Princess Catherine': 'Catherine, Princess of Wales', 'Jacqueline Kennedy': 'Jacqueline Kennedy' };
const who = m => { const n = m.kind === 'film' ? (m.source.split(' - ').pop() || m.name) : m.name; return FIX[n] || n; };
const GOOD = /cannes|premi|red carpet|festival|gala|oscar|academy award|golden globe|met gala|berlinale|venice|venezia|tiff|bafta|fashion|vogue|dior|chanel|valentino|armani|givenchy|gown|dress|award|ceremony|tribeca|sundance|emmy/i;
const BAD = /signature|grave|tomb|logo|\.svg|\.pdf|\.tif|\.webm|\.ogv|map|poster|stamp|statue|wax|madame tussaud|mural|graffiti|caricature|autograph|plaque|star on|walk of fame|coat of arms|crop|headshot|face|portrait of|close-up|closeup/i;
const UA = { 'User-Agent': 'essence-style-app/1.0 (static site photo picker)' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
// polite fetch with backoff on rate limiting
async function get(u) { for (let i = 0; i < 6; i++) { const r = await fetch(u, { headers: UA }); if (r.status !== 429) return r; await sleep(5000 * (i + 1)); } return { ok: false }; }
async function search(name) {
  const q = `"${name}" (Cannes OR premiere OR "red carpet" OR festival OR gala OR Oscars OR fashion OR award)`;
  const u = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=40&gsrsearch=' + encodeURIComponent(q) + '&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=480';
  const r = await get(u); if (!r.ok) return [];
  const d = await r.json(); return Object.values(d.query?.pages || {});
}
function score(p, name) {
  const t = p.title, ii = p.imageinfo?.[0]; if (!ii) return -1e9;
  if (BAD.test(t) || !/\.(jpe?g|png)$/i.test(t)) return -1e9;
  const last = name.split(/[ ,]+/).filter(w => w.length > 2).pop() || name;
  if (!t.toLowerCase().includes(last.toLowerCase())) return -1e9;
  const lic = (ii.extmetadata?.LicenseShortName?.value || '');
  if (!/cc|public domain|pd/i.test(lic)) return -1e9;
  const ratio = ii.height / ii.width; let s = 0;
  if (GOOD.test(t)) s += 30;
  if (ratio > 1.35) s += 25; else if (ratio > 1.1) s += 12; else s -= 15;
  if (ii.width >= 1000) s += 5;
  // group shots: several names joined by "and"/"&"/","
  if (/ and | & |, .*,/.test(t.replace(/^File:/, ''))) s -= 20;
  return s;
}
// For film roles: look for free stills of the actress IN the role (public-domain trailers
// and publicity photos of older films). Only accepted if the file names the film or the role.
async function roleSearch(m) {
  const film = m.source.split(' - ')[0].replace(/\s*\(.*$/, '').trim(), actress = who(m);
  const last = actress.split(' ').pop();
  const u = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=40&gsrsearch=' + encodeURIComponent(`"${film}" ${last}`) + '&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=480';
  const r = await get(u); if (!r.ok) return null;
  const pages = Object.values((await r.json()).query?.pages || {});
  const firstName = m.name.split(/[ (]/)[0];
  const ok = pages.filter(p => {
    const t = p.title, ii = p.imageinfo?.[0]; if (!ii || !/\.(jpe?g|png)$/i.test(t) || /poster|logo|\.svg|lobby card|title card|signature/i.test(t)) return false;
    const lic = ii.extmetadata?.LicenseShortName?.value || ''; if (!/cc|public domain|pd/i.test(lic)) return false;
    const tl = t.toLowerCase();
    return tl.includes(film.toLowerCase().split(':')[0].slice(0, 14)) && (tl.includes(last.toLowerCase()) || tl.includes(firstName.toLowerCase()));
  }).map(p => ({ p, s: (p.imageinfo[0].height / p.imageinfo[0].width > 1.1 ? 20 : 0) + (/trailer|screenshot/i.test(p.title) ? 0 : 10) }));
  ok.sort((a, b) => b.s - a.s);
  return ok[0]?.p || null;
}
let out = {};
try { window.MUSE_PHOTOS = null; eval(readFileSync(root + 'data/muse_photos.js', 'utf8')); out = window.MUSE_PHOTOS || {}; } catch (e) {}
for (const m of M) {
  if (out[m.id]) continue;
  const name = who(m);
  let pages = [], role = null;
  if (m.kind === 'film') { try { role = await roleSearch(m); } catch (e) {} }
  if (role) {
    const ii = role.imageinfo[0], md = ii.extmetadata || {};
    out[m.id] = { src: ii.thumburl, page: ii.descriptionurl, title: role.title.replace(/^File:/, ''), credit: [(md.Artist?.value || '').replace(/<[^>]+>/g, '').trim().slice(0, 60), md.LicenseShortName?.value].filter(Boolean).join(', '), role: true };
    process.stdout.write('R ' + m.id + '\n'); await sleep(1500); continue;
  }
  try { pages = await search(name); } catch (e) {}
  const best = pages.map(p => ({ p, s: score(p, name) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s)[0];
  if (best) {
    const ii = best.p.imageinfo[0], md = ii.extmetadata || {};
    const artist = (md.Artist?.value || '').replace(/<[^>]+>/g, '').trim().slice(0, 60);
    out[m.id] = { src: ii.thumburl, page: ii.descriptionurl, title: best.p.title.replace(/^File:/, ''), credit: [artist, md.LicenseShortName?.value].filter(Boolean).join(', ') };
  }
  process.stdout.write((best ? '+' : '-') + ' ' + m.id + '\n');
  await sleep(1500);
}
writeFileSync(root + 'data/muse_photos.js', '// Freely licensed photos from Wikimedia Commons, picked by tools/find_photos.mjs\nwindow.MUSE_PHOTOS = ' + JSON.stringify(out, null, 1) + ';\n');
console.log('found', Object.keys(out).length, 'of', M.length);
