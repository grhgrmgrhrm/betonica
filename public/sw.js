// Service Worker — офлайн-режим и кэш статики.
// Бампайте VERSION при каждом изменении этого файла.
const VERSION = 'v1';
const PAGES = `pages-${VERSION}`;
const ASSETS = `assets-${VERSION}`;

// ВНИМАНИЕ: пути с префиксом /betonica/ — под GitHub Pages project site.
// При переходе на свой домен убрать префикс (site -> https://домен, base -> '/').
const PRECACHE_PAGES = ['/betonica/', '/betonica/uslugi/', '/betonica/kontakty/', '/betonica/faq/', '/betonica/offline.html'];
const ASSET_RE = /\.(css|js|webp|png|svg|woff2?|json|webmanifest)$/;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(PAGES).then((cache) => cache.addAll(PRECACHE_PAGES)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => !k.endsWith(VERSION)).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Навигация: network-first -> кэш -> offline.html
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(PAGES).then((c) => c.put(request, copy));
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          return cached || caches.match('/betonica/offline.html');
        })
    );
    return;
  }

  // Статика: stale-while-revalidate
  if (ASSET_RE.test(url.pathname)) {
    event.respondWith(
      caches.open(ASSETS).then(async (cache) => {
        const cached = await cache.match(request);
        const network = fetch(request)
          .then((res) => {
            cache.put(request, res.clone());
            return res;
          })
          .catch(() => cached);
        return cached || network;
      })
    );
  }
});
