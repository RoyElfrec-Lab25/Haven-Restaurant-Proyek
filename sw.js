const CACHE_NAME = 'haven-pwa-v1';
const ASSETS_TO_CACHE = [
  '../index.html',
  '../menu.html',
  '../reservation.html',
  '../order.html',
  'style.css',
  'app.js',
  '../manifest.json'
];

// Inisialisasi Service Worker & Caching
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[ServiceWorker] Caching App Shell & Offline Pages');
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// Mengambil Resource dari Cache saat Offline
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});