const CACHE_NAME = 'ahorroclaro-pwa-v2';
const APP_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];
const TAILWIND_URL = 'https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js';

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_ASSETS);
    // Warm the external Tailwind script when online. Opaque responses are cacheable.
    try {
      const response = await fetch(TAILWIND_URL, { mode: 'no-cors' });
      if (response) await cache.put(TAILWIND_URL, response);
    } catch (_) {}
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith('ahorroclaro-') && key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const isAppAsset = url.origin === self.location.origin;
  const isTailwind = event.request.url === TAILWIND_URL;
  if (!isAppAsset && !isTailwind) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(event.request);
    if (cached) return cached;
    try {
      const response = await fetch(event.request);
      if (response && (response.ok || response.type === 'opaque')) {
        event.waitUntil(cache.put(event.request, response.clone()));
      }
      return response;
    } catch (error) {
      if (isAppAsset) {
        const fallback = await cache.match('./index.html');
        if (fallback) return fallback;
      }
      throw error;
    }
  })());
});
