const CACHE_NAME = 'cuaderno-shua-v6';

const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './img/abdominal.png',
  './img/curl-femoral.png',
  './img/estacion-brazos.png',
  './img/extension-piernas.png',
  './img/jalon-pecho.png',
  './img/prensa-piernas.png',
  './img/press-hombros.png',
  './img/press-pecho.png',
  './img/remo-sentado.png',
  './img/68/sh-g6801.png',
  './img/68/sh-g6803.png',
  './img/68/sh-g6804.png',
  './img/68/sh-g6806.png',
  './img/68/sh-g6807.png',
  './img/68/sh-g6808.png',
  './img/68/sh-g6809.png',
  './img/68/sh-g6810.png',
  './img/68/sh-g6812.png',
  './img/68/sh-g6816.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      }).catch(() => {
        if (request.mode === 'navigate') return caches.match('./index.html');
        return new Response('', { status: 504, statusText: 'Sin conexión' });
      });
    })
  );
});
