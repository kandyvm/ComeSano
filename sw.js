/* Service worker de ComeSano: guarda la app en el dispositivo para que
   funcione sin internet (las recetas favoritas siguen disponibles). */
const CACHE = 'comesano-v3.13.3';
const SHELL = [
  './', 'index.html', 'css/styles.css', 'js/config.js', 'js/data.js', 'js/illustrations.js', 'js/app.js',
  'manifest.webmanifest', 'assets/plate-cover.png', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // Red primero (para recibir actualizaciones) y caché como respaldo sin conexión
    e.respondWith(fetch(req).then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; })
      .catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
  } else if (url.hostname.includes('fonts.g') || url.hostname.includes('wikimedia.org')) {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => { if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; })));
  }
});
