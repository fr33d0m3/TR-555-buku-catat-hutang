/* Buku555 PWA service worker — cache-first, sifar rangkaian semasa offline.
   UPDATE APLIKASI: ganti buku555-app.html di server + naikkan nombor CACHE di bawah (cth v4.9.0). */
const CACHE = 'buku555-v4.9.10';
const ASSETS = [
  './',
  './index.html',
  './buku555-app.html',
  './pintu-ilmu-bisnes-2.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-180.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((k) => Promise.all(k.filter((x) => x !== CACHE).map((x) => caches.delete(x))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request))
  );
});
