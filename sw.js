// Keeps the app opening without signal. Sales data never goes through here.
// Pictures come from this phone first, so they show at once. A changed picture needs a new file name.
const V = 'duanato-2', FILES = ['./', 'index.html', 'pixel.woff2', 'icon.png'], PICS = ['prints.avif', 'pins2.webp', 'pizza.webp', 'stickers.webp', 'stickers2.webp', 'stickers3.webp'];
const keep = (q, r) => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(q, c)); } return r; };
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES).then(() => Promise.allSettled(PICS.map(p => c.add(p))))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('duanato-') && x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/\.(avif|webp|png|woff2)$/.test(u.pathname)) return e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(r => keep(e.request, r))));
  e.respondWith(fetch(e.request).then(r => keep(e.request, r))
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
