// Offline support. Own files: network first. Libraries and fonts: cache first.
const CACHE = 'kloere-kapp-v8';
const SHELL = ['./', './index.html', './firebase-config.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './img/dall.webp', './snd/checkin.mp3', './snd/badge.mp3', './snd/ambient.mp3',
  ...['beier','wain','cremant','schnaps','cocktail','first','three','week','half','days21','month','weekend','money','notes','mood1','mood2','mood3','mood4','mood5','row14','row30','row60','row100','d50','d100','d200','d365','months3','spring','summer','autumn','winter','natday','silvester','weekends10','money500','money1000'].map(n => `./img/ico/${n}.webp`)];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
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
    try {
      // GitHub Pages lets the browser reuse files for 10 minutes; ask the server each time for our own
      const res = await (lib ? fetch(req) : fetch(req.url, { cache: 'no-cache' }));
      if (res.ok || res.type === 'opaque') cache.put(req, res.clone()); return res; }
    catch (err) { const hit = await cache.match(req, opts) || (req.mode === 'navigate' && await cache.match('./index.html')); if (hit) return hit; throw err; }
  })());
});
