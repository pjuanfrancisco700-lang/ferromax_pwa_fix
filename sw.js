// Very tiny network-first service worker suitable for GitHub Pages subpaths
const CACHE = 'ferromax-cache-v1';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html'])));
});
self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // Only handle same-origin GET
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      const resp = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, resp)).catch(()=>{});
      return r;
    }).catch(() => caches.match(e.request))
  );
});
