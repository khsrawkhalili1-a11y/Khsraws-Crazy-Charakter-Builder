/* KCCB PWA app shell. Character data is stored by the existing app, not here. */
const VERSION = '1.0.136-pwa.1';
const PREFIX = 'kccb-shell:' + self.registration.scope + ':';
const CACHE = PREFIX + VERSION;
const assets = ['./index.html', './manifest.webmanifest', './icons/icon-192.png',
  './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];
const indexURL = new URL('./index.html', self.registration.scope).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(assets.map(url => new Request(url, {cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request, {cache:'no-cache'});
        if (response.ok && response.headers.get('content-type')?.includes('text/html')) {
          const url = new URL(request.url);
          const root = new URL(self.registration.scope);
          if (url.pathname === root.pathname || url.pathname === new URL(indexURL).pathname) {
            const cache = await caches.open(CACHE);
            await cache.put(indexURL, response.clone());
          }
        }
        if (response.status >= 500) throw new Error('Server unavailable');
        return response;
      } catch {
        return (await caches.match(indexURL, {cacheName:CACHE})) || new Response('KCCB is not cached yet. Open it online first.', {status:503,headers:{'Content-Type':'text/plain'}});
      }
    })());
  } else if (assets.some(path => new URL(path,self.registration.scope).href === request.url)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(request)) || fetch(request);
    })());
  }
});
