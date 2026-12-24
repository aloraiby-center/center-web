/* أطلس الجسم — service worker
   الشبكة الأول للصفحة والسكربتات (عشان أي تحديث يبان فورًا)،
   والكاش الأول للموديلات والمكتبة (عشان تشتغل أوفلاين بسرعة). */
const CACHE = 'atlas-v29';
const SHELL = [
  './', 'index.html', 'styles.css', 'app.js', 'manifest.webmanifest', 'icon.svg',
  'vendor/three.module.min.js', 'data/catalog.json', 'data/quiz.json',
  'img/organs.webp', 'models/skeleton.bin.gz', 'models/circulatory.bin.gz', 'models/respiratory.bin.gz', 'models/digestive.bin.gz', 'models/muscles.bin.gz'
];
const NET_FIRST = /\/(index\.html|app\.js|styles\.css|sw\.js|manifest\.webmanifest|data\/.*\.json)$|\/$/;

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(SHELL.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (NET_FIRST.test(url.pathname)) {
    // network first: a deploy shows up on the next load
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('index.html')))
    );
    return;
  }

  // models, three.js, icons: cache first
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      return res;
    }))
  );
});
