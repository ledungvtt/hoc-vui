/* Cho app chạy được khi mất mạng: có mạng thì lấy bản mới nhất, mất mạng thì dùng bản đã lưu.
 * Khi thêm file dữ liệu mới (VD: data/toan.js), nhớ thêm tên file vào danh sách CORE. */
const CACHE = 'hoc-vui-lop1-v3';
const CORE = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './sync.js',
  './data/bai-hoc.js',
  './data/toan.js',
  './data/tieng-viet.js',
  './data/tieng-anh.js',
  './manifest.webmanifest',
  './icons/icon-180.png',
  './icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('timeout')), ms);
    promise.then(v => { clearTimeout(t); resolve(v); }, err => { clearTimeout(t); reject(err); });
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    withTimeout(fetch(req, { cache: 'no-store' }), 4000)
      .then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true })
        .then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
