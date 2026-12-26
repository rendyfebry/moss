// Keeps the app usable without a connection. Raise V when sounds or pictures change.
const V = 'hello-moss-7', DASAR = ['./', 'style.css', 'js/main.js', 'js/kurikulum.js', 'js/gambar.js', 'js/suara.js', 'js/latihan.js', 'js/bahan.js', 'js/susunan.js', 'js/muat.js', 'js/permainan.js', 'js/bagi.js', 'suara/daftar.json', 'suara/lagu.json', 'gambar/0.json', 'gambar/1.json', 'gambar/2.json', 'gambar/3.json', 'gambar/4.json', 'gambar/tekstur.webp', 'font/outfit.woff2', 'font/andika.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(DASAR)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return; const tetap = /\/(suara\/.+\.mp3|gambar\/|font\/)/.test(u.pathname);
  const ambil = async () => { const c = await caches.open(V), j = await fetch(r); if (j.status === 200) c.put(r, j.clone()); return j; };
  e.respondWith((async () => { const c = await caches.open(V), ada = await c.match(r, { ignoreSearch: true }); if (tetap && ada) return ada; try { return await ambil(); } catch (x) { if (ada) return ada; throw x; } })()); });
