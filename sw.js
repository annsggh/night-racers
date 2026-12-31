// Офлайн-режим. Прогресс лежит в localStorage (ключ night-race-save-v1), кэш его не трогает:
// никогда не меняй этот ключ и не очищай localStorage при обновлении.
// При КАЖДОМ обновлении игры поменяй номер в CACHE,
// чтобы у игроков скачалась новая версия.
const CACHE = 'night-race-1.13.0';
const FILES = ['./', 'index.html', 'js/content.js', 'js/course-data.js', 'js/course.js', 'js/game.js', 'js/music.js', 'audio/neon-overdrive-v1.mp3', 'audio/harbor-frequency-v1.mp3', 'js/ui.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/fox.webp',
  'js/i18n.js', 'js/lang/en.js', 'js/lang/es.js', 'js/lang/fr.js', 'js/lang/de.js', 'js/lang/it.js', 'js/lang/zh.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('night-race-') && k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// Сначала сеть (чтобы обновления приходили сразу), без сети — из кэша.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => { if(r.ok){const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)).catch(()=>{})} return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true})));
});
