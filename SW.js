const CACHE_NAME = 'digitalinfo-cache-v1';

const urlsToCache = [
  './index.html',
  './styles.css',
  './script.js',
  './manifest.json',
  './Images/web-app-manifest-192x192.png',
  './Images/web-app-manifest-512x512.png',
  './Images/DigitalInfo.jpg'
];

self.addEventListener('install', event => {

  event.waitUntil(

    caches.open(CACHE_NAME)
      .then(cache => {

        console.log('Arquivos armazenados em cache');

        return cache.addAll(urlsToCache);

      })
      .then(() => self.skipWaiting())

  );

});

self.addEventListener('activate', event => {

  event.waitUntil(

    caches.keys().then(keys => {

      return Promise.all(

        keys.map(key => {

          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }

        })

      );

    }).then(() => self.clients.claim())

  );

});

self.addEventListener('fetch', event => {

  event.respondWith(

    caches.match(event.request)
      .then(response => {

        if (response) {
          return response;
        }

        return fetch(event.request);

      })
      .catch(() => {

        return caches.match('./index.html');

      })

  );

});