// Ancienne adresse d'Isoloir : ce service worker efface l'ancien cache, se retire, et recharge les pages ouvertes
// pour qu'elles suivent la redirection vers https://thot-boomerang.github.io/isoloir/.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
})()));
