/* Impose service worker (scope: the folder this file sits in).
 * Network-first for everything on this origin, falling back to the cache when offline, so a deploy is
 * never masked by a stale copy. Pages and files are cached as they are visited. Nothing user-specific
 * is stored: no API calls, no uploads, and PDFs/artwork never leave the page.
 * Cross-origin CDN copies of pdf.js / pdf-lib are not cached here; the local vendor/ copies are.
 */
const CACHE = 'impose-26.0.1';
const CORE = ['./', './manifest.webmanifest', './favicon.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.endsWith('/sw.js')) return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match('./'))),
  );
});
