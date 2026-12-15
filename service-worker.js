const CACHE_NAME = 'mindbloom-shell-v5';
const APP_SHELL = [
  '/',
  '/styles.css',
  '/assistant-local.js',
  '/script.js',
  '/manifest.webmanifest',
  '/icons/mindbloom.svg',
  '/icons/mindbloom-192.png',
  '/icons/mindbloom-512.png'
];
const SHELL_PATHS = new Set(['/','/index.html','/styles.css','/assistant-local.js','/script.js','/manifest.webmanifest','/icons/mindbloom.svg','/icons/mindbloom-192.png','/icons/mindbloom-512.png']);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((key) => key.startsWith('mindbloom-shell-') && key !== CACHE_NAME)
        .map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const requestUrl = new URL(event.request.url);
  if (
    event.request.method !== 'GET' ||
    requestUrl.origin !== self.location.origin ||
    !SHELL_PATHS.has(requestUrl.pathname)
  ) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok) {
          const responseCopy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseCopy));
        }
        return response;
      })
      .catch(async () => {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match(event.request, { ignoreSearch: true });
        if (cached) return cached;
        if (requestUrl.pathname === '/index.html') {
          return cache.match('/');
        }
        throw new Error(`MindBloom app shell unavailable offline: ${requestUrl.pathname}`);
      })
  );
});
