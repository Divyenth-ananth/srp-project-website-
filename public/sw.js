// Service Worker for Digital Civic Hub
// Enables offline functionality and caching

const CACHE_NAME = 'digital-civic-hub-v1'
const URLS_TO_CACHE = [
  '/',
  '/index.html',
  '/emergency',
  '/schemes',
  '/education',
  '/health',
  '/feedback',
  '/tutorials',
  '/manifest.json',
  '/icon.svg',
]

// Install event - cache assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(URLS_TO_CACHE).catch((error) => {
        console.log('Cache addAll error:', error)
        // Don't fail installation if some URLs can't be cached
        return Promise.resolve()
      })
    })
  )
  self.skipWaiting()
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName)
          }
          return Promise.resolve()
        })
      )
    })
  )
  self.clients.claim()
})

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') {
    return
  }

  // Skip non-HTTP(S) requests
  if (!event.request.url.startsWith('http')) {
    return
  }

  event.respondWith(
    caches
      .match(event.request)
      .then((response) => {
        // Return cached response if available
        if (response) {
          return response
        }

        // Otherwise, try to fetch from network
        return fetch(event.request)
          .then((response) => {
            // Don't cache non-successful responses
            if (!response || response.status !== 200 || response.type === 'error') {
              return response
            }

            // Clone the response
            const responseToCache = response.clone()

            // Cache successful responses for certain paths
            if (event.request.url.includes('/')) {
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(event.request, responseToCache)
              })
            }

            return response
          })
          .catch(() => {
            // Return offline fallback if available in cache
            return caches.match('/') || new Response('Offline - please check your connection')
          })
      })
      .catch(() => {
        return new Response('Offline - please check your connection')
      })
  )
})

// Handle messages from clients
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting()
  }
})
