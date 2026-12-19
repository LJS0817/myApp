/**
 * ISMA STUDIO Minimal Service Worker (for PWA Add-to-Home-Screen / Desktop Install)
 */
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', () => {
  // Pass-through network fetch so live PHP/DB responses are never stale
});
