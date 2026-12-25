// Uygulamayı internetsiz çalıştırır. İçerik değişince V değerini artır.
const V = 'zabit-v19';
const FILES = ['./', 'index.html', 'arama.js', 'bolum1.html', 'bolum2.html', 'bolum3.html', 'bolum4.html', 'bolum5.html', 'bolum6.html', 'h9b1.html', 'h9b2.html', 'h9b3.html', 'h9b4.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  ...['latin', 'latin-ext'].flatMap(s => [`fonts/barlow-${s}-400-normal.woff2`, `fonts/barlow-${s}-600-normal.woff2`, `fonts/barlow-condensed-${s}-600-normal.woff2`])];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('zabit-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
