// Lokal lagring på telefonen (IndexedDB). Alt bliver på brugerens egen enhed.
(function () {
  const STORES = ['profiles', 'items', 'looks', 'muses', 'blobs', 'examples'];
  let dbp = null;
  function open() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      const r = indexedDB.open('stilapp', 1);
      r.onupgradeneeded = () => { for (const s of STORES) if (!r.result.objectStoreNames.contains(s)) r.result.createObjectStore(s, { keyPath: 'id' }); };
      r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); dbp = null; }; res(r.result); };
      r.onerror = () => rej(r.error);
    });
    return dbp;
  }
  async function tx(store, mode, fn) {
    const db = await open();
    return new Promise((res, rej) => {
      const t = db.transaction(store, mode), s = t.objectStore(store);
      const out = fn(s);
      t.oncomplete = () => res(out && 'result' in out ? out.result : out);
      t.onerror = () => rej(t.error);
    });
  }
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const urls = new Map();
  window.DB = {
    uid,
    all: s => tx(s, 'readonly', st => st.getAll()),
    get: (s, id) => tx(s, 'readonly', st => st.get(id)),
    put: (s, o) => tx(s, 'readwrite', st => { st.put(o); return o; }),
    del: (s, id) => tx(s, 'readwrite', st => { st.delete(id); }),
    async putBlob(blob) { const id = uid(); await this.put('blobs', { id, blob }); return id; },
    async url(id) {
      if (!id) return '';
      if (urls.has(id)) return urls.get(id);
      const r = await this.get('blobs', id); if (!r) return '';
      const u = URL.createObjectURL(r.blob); urls.set(id, u); return u;
    },
    async blob(id) { const r = await this.get('blobs', id); return r && r.blob; }
  };
})();
