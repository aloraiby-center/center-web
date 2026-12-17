/* service worker للإشعارات بس — مفيش أي تخزين مؤقت، عشان مايمنعش تحديث المنصة. */
self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener('push', (event) => {
    let data = {};
    try {
        data = event.data ? event.data.json() : {};
    } catch (error) {
        data = { title: 'سنتر العريبي التعليمي', body: event.data ? event.data.text() : '' };
    }
    const title = data.title || 'سنتر العريبي التعليمي';
    const options = {
        body: data.body || '',
        icon: 'icon-192.png',
        badge: 'icon-192.png',
        dir: 'rtl',
        lang: 'ar',
        data: { url: data.url || './' },
    };
    event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    const target = (event.notification.data && event.notification.data.url) || './';
    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
            for (const client of list) {
                if ('focus' in client) {
                    client.navigate(target).catch(() => undefined);
                    return client.focus();
                }
            }
            return self.clients.openWindow(target);
        }),
    );
});
