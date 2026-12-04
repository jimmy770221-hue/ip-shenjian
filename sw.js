// IP神剪：讓瀏覽器認得這是可安裝的 App。不做快取，永遠抓最新版，所以更新後馬上看到新版。
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { /* 直接走網路 */ });
