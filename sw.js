/* service worker المنصة: يخزّن الواجهة والصفحات اللي الطالب فتحها،
   وبيوري صفحة «مفيش نت» بدل صفحة خطأ المتصفح.

   قواعد مهمة عشان التحديثات ما تعلقش:
   - صفحات التنقل (HTML) بتيجي من الشبكة الأول دايمًا — الجديد بيفوز.
   - ملفات الواجهة (أسماءها فيها بصمة البناء) بتتخزن وتتحدّث في الخلفية.
   - أي نسخة قديمة من الكاش بتتمسح عند التفعيل.
   - إشعارات الويب من push-sw.js بتشتغل زي ما هي (بنستوردها هنا). */

importScripts('./push-sw.js');

const SHELL = 'oraiby-shell-v2';
const RUNTIME = 'oraiby-runtime-v3';
const PRECACHE = [
    './offline.html',
    './manifest.webmanifest',
    './icon-192.png',
    './icon-512.png',
    './icon-maskable-512.png',
    './apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(SHELL)
            .then((cache) => cache.addAll(PRECACHE))
            .catch(() => undefined)
            .then(() => self.skipWaiting()),
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => (key === SHELL || key === RUNTIME ? Promise.resolve() : caches.delete(key))));
        await self.clients.claim();
    })());
});

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') return;

    let url;
    try {
        url = new URL(request.url);
    } catch (error) {
        return;
    }
    /* مواقع تانية (يوتيوب مثلاً) مالناش دعوة بيها */
    if (url.origin !== self.location.origin) return;

    /* التنقل بين الصفحات: الشبكة الأول، ولو النت واقف نفتح نسخة المنصة المخزّنة
       أو صفحة «مفيش نت». */
    if (request.mode === 'navigate') {
        event.respondWith((async () => {
            try {
                const fresh = await fetch(request);
                if (fresh && fresh.ok) {
                    const cache = await caches.open(SHELL);
                    cache.put('./index.html', fresh.clone()).catch(() => undefined);
                }
                return fresh;
            } catch (error) {
                const cache = await caches.open(SHELL);
                const shell = await cache.match('./index.html');
                if (shell) return shell;
                const offline = await cache.match('./offline.html');
                if (offline) return offline;
                return new Response('مفيش نت', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
            }
        })());
        return;
    }

    /* ملفات الواجهة: من الكاش على طول، والتحديث في الخلفية */
    event.respondWith((async () => {
        const cache = await caches.open(RUNTIME);
        const hit = await cache.match(request);
        const network = fetch(request)
            .then((response) => {
                if (response && response.ok && response.type === 'basic') {
                    cache.put(request, response.clone()).catch(() => undefined);
                }
                return response;
            })
            .catch(() => null);
        return hit || (await network) || new Response('', { status: 504 });
    })());
});
