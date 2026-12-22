const CACHE_NAME = 'driver95-cache-v31';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './style.css?v=20261222',
  './app.js',
  './app.js?v=20261222',
  './analytics.js?v=20261213',
  './language-suggestion.js?v=20261213',
  './data.js',
  './analytics.js',
  './ecosystem.js',
  './ecosystem.css',
  './manifest.json',
  './assets/logo-light.png',
  './assets/logo-dark.png',
  './assets/winter-road.webp',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './images/questions/157516.jpg',
  './images/questions/157723.jpg',
  './images/questions/157734.jpg',
  './images/questions/157747.jpg',
  './images/questions/157770.jpg',
  './images/questions/157790.svg',
  './images/questions/157801.jpg',
  './images/questions/157833.png',
  './images/questions/157865.svg',
  './images/questions/157941.svg'
];

// Install Event
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[Service Worker] Caching all static assets');
      return cache.addAll(ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// Activate Event (Cleanup Old Caches)
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            console.log('[Service Worker] Clearing old cache', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event (Network-First Strategy for all app assets to prevent caching stale files)
self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request)
      .then(response => {
        // If network response is valid, clone and save it to cache
        if (response && (response.status === 200 || response.type === 'opaque')) {
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseToCache);
          });
        }
        return response;
      })
      .catch(() => {
        // Network failed (offline), fallback to cache
        return caches.match(event.request).then(cachedResponse => {
          if (cachedResponse) {
            return cachedResponse;
          }
          // Offline navigation fallback
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        });
      })
  );
});
