/* service worker بسيط لتطبيق الأدمن: مابيخزّنش أي حاجة، كل الطلبات بتروح للسيرفر
   مباشرة (passthrough) — موجود بس عشان المتصفح يسمح بتثبيت التطبيق،
   ومن غير أي كاش قديم يمنع التحديثات. */
self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
    event.respondWith(fetch(event.request));
});
