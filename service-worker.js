const CACHE_NAME = 'lampaat-v8';
const FILES_TO_CACHE = [
  './qrious.min.js',
  './',
  './index.html',
  './manifest.json',
  './lammas.png',
  './counting_sheep_puzzles.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key.startsWith('lampaat-') && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => matchCached(event.request))
  );
});
function matchCached(request, options) {
  return caches.open(CACHE_NAME).then(cache => cache.match(request, options));
}
