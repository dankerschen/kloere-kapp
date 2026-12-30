// Offline support. Own files: network first. Libraries and fonts: cache first.
const CACHE = 'kloere-kapp-v4';
const SHELL = ['./', './index.html', './firebase-config.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './img/dall.webp',
  ...['beier','wain','cremant','schnaps','cocktail','first','three','week','half','days21','month','weekend','money','notes'].map(n => `./img/ico/${n}.webp`)];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith('kloere-kapp-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  const lib = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com' || (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/'));
  if (url.origin !== location.origin && !lib) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), opts = { ignoreSearch: url.origin === location.origin };
    if (lib) { const hit = await cache.match(req); if (hit) return hit; }
    try { const res = await fetch(req); if (res.ok || res.type === 'opaque') cache.put(req, res.clone()); return res; }
    catch (err) { const hit = await cache.match(req, opts) || (req.mode === 'navigate' && await cache.match('./index.html')); if (hit) return hit; throw err; }
  })());
});
