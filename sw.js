// 最小 service worker：快取 app 殼與模型檔，讓掃描可以離線執行。
const CACHE = 'mirai-v1'
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== location.origin) return
  const heavy = url.pathname.includes('/mediapipe/') || url.pathname.includes('/models/') || url.pathname.includes('/assets/')
  if (heavy) {
    e.respondWith(caches.open(CACHE).then(async (c) => (await c.match(e.request)) || fetch(e.request).then((r) => (c.put(e.request, r.clone()), r))))
  } else {
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)))
  }
})
