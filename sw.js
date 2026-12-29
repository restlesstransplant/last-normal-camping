const CACHE_NAME = 'last-normal-camping-v12';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './logo-script.png',
  './camp-picks.js',
  './icon-192.png',
  './icon-512.png'
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Supabase live sync / realtime / storage: never cache, always network.
  if (url.hostname === 'supabase.co' || url.hostname.endsWith('.supabase.co')) return;

  // App shell (same origin): network-first, cache fallback so the app still opens offline.
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req, { ignoreSearch: true }).then((cached) => cached || caches.match('./index.html'))
        )
    );
    return;
  }

  // Supabase JS SDK from jsDelivr: bypass cache, network only.
  if (url.hostname === 'cdn.jsdelivr.net' && url.pathname.indexOf('/npm/@supabase/') !== -1) return;

  // Leaflet map SDK (jsDelivr / unpkg): never cache, always network.
  if ((url.hostname === 'cdn.jsdelivr.net' || url.hostname === 'unpkg.com') && /\/leaflet(@|\/)/.test(url.pathname)) return;

  // OpenStreetMap map tiles: never cache, always network.
  if (url.hostname === 'tile.openstreetmap.org' || url.hostname.endsWith('.tile.openstreetmap.org')) return;

  // Web fonts (Google Fonts / Pretendard via jsDelivr): cache-first after first load.
  if (FONT_HOSTS.includes(url.hostname)) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && (res.status === 200 || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        });
      })
    );
  }
});
