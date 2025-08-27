// Service Worker for offline functionality
const CACHE_NAME = 'agriweather-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        return response || fetch(event.request);
      })
  );
});

// Background sync for offline data
self.addEventListener('sync', (event) => {
  if (event.tag === 'weather-sync') {
    event.waitUntil(syncWeatherData());
  }
});

async function syncWeatherData() {
  try {
    // Sync weather data when connection is restored
    const response = await fetch('/api/weather');
    const data = await response.json();
    
    // Store in cache for offline access
    const cache = await caches.open(CACHE_NAME);
    await cache.put('/api/weather', new Response(JSON.stringify(data)));
  } catch (error) {
    console.log('Sync failed:', error);
  }
}