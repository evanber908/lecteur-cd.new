const CACHE_NAME = 'ecoute-taylor-v2.0.0';
const ASSETS_TO_CACHE = [
  './',
  './nouveautes.html',
  './index.html',
  './radio.html',
  './univers.html',
  './actus.html',
  './jeux.html',
  './liens.html',
  './style.css',
  './manifest.json',
  './java/script.js',
  './java/radio.js',
  './java/data.js',
  './java/popup.js',
  './java/common.js',
  './java/univers.js',
  './java/actus.js',
  './java/jeux.js',
  './java/liens.js',
  './img/favicon.svg',
  './img/icon-192_20years-of-taylor-swift.png',
  './img/icon-512_20years-of-taylor-swift.png',
  './img/20years-of-taylor-swift.png'
];

// Installation : mise en cache tolérante (un fichier manquant ne bloque pas le reste)
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(ASSETS_TO_CACHE.map((url) => cache.add(new Request(url, { cache: 'reload' })).catch(() => null)))
    )
  );
  self.skipWaiting();
});

// Activation : suppression des anciens caches
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch : réseau d'abord pour les pages, le JS et le CSS (toujours à jour ensemble),
// cache en secours ; cache d'abord pour le reste. Les API externes (YouTube, NRJ, proxy) ne sont pas interceptées.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  const isPage = e.request.mode === 'navigate' || /\.(js|css)$/.test(url.pathname);

  if (isPage) {
    e.respondWith(
      fetch(e.request, { cache: 'no-cache' })
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
          }
          return response;
        })
        .catch(() => caches.match(e.request))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;
      return fetch(e.request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
        }
        return response;
      });
    })
  );
});
