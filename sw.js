// Service Worker for caching
const CACHE_NAME = 'naresh-it-v1';
const urlsToCache = [
  './mobile-app.html',
  './src/mobile-style.css',
  './src/mobile-script.js',
  './image/naresh-it-logo2.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});