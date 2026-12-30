const CACHE_NAME = "ACHZ-tracker-v3";
const CACHE_PREFIX = "ACHZ-tracker-";
const APP_BASE_URL = new URL("./", self.registration.scope);
const INDEX_URL = new URL("index.html", APP_BASE_URL);
const PRECACHE_URLS = [
  INDEX_URL,
  new URL("styles.css", APP_BASE_URL),
  new URL("manifest.json", APP_BASE_URL),
  new URL("icons/icon-192.png", APP_BASE_URL),
  new URL("icons/icon-512.png", APP_BASE_URL)
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_URLS.map(url => url.href)))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(cacheNames => Promise.all(
        cacheNames
          .filter(cacheName => cacheName.startsWith(CACHE_PREFIX) && cacheName !== CACHE_NAME)
          .map(cacheName => caches.delete(cacheName))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;
  if (!requestUrl.href.startsWith(APP_BASE_URL.href)) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response && response.ok) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(INDEX_URL.href, responseClone));
          }
          return response;
        })
        .catch(() => caches.match(INDEX_URL.href, {ignoreSearch: true}))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cachedResponse => {
      if (cachedResponse) return cachedResponse;
      return fetch(request).then(response => {
        if (!response || response.status !== 200 || response.type === "opaque") return response;
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, responseClone));
        return response;
      });
    })
  );
});
