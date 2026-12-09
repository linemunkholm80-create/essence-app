const C='essence-v31';
const FILES=['./','index.html','app.css','app.js','engine.js','db.js','data/essences.js','data/seasons.js','data/muses.js','data/jewellery.js','data/stylewords.js','data/traits.js','data/accessories.js','data/men.js','data/muse_photos.js','manifest.json','icons/icon-180.png','icons/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
