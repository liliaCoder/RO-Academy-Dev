const CACHE_NAME = 'ro-academy-v1';
const ASSETS = [
    './',
    './index.html',
    './style.css',
    './lang.js',
    './python-codes.js',
    './cours.js',
    './graph-engines.js',
    './RO2.png',
    './manifest.json'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((res) => res || fetch(event.request))
    );
});
