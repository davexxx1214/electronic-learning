// Retire the previous application's root-scoped Workbox worker after replacement.
// The replica itself does not register a service worker.
self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const scope = self.registration.scope;
    const names = await caches.keys();
    await Promise.all(names
      .filter((name) => name.startsWith('workbox-') && name.endsWith(scope))
      .map((name) => caches.delete(name)));
    await self.clients.claim();
    await self.registration.unregister();
  })());
});
