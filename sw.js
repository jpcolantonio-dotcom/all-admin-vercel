self.addEventListener('install', function(e) {
  self.skipWaiting()
})

self.addEventListener('activate', function(e) {
  self.clients.claim()
})

self.addEventListener('fetch', function(e) {
  // No interceptar requests a Supabase
  if (e.request.url.includes('supabase.co')) return
  e.respondWith(fetch(e.request))
})
