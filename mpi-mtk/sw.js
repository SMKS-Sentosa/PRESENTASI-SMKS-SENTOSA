/* Service worker: membuat materi tetap bisa dibuka tanpa internet
   setelah dibuka sekali. Naikkan VERSION setiap kali file diperbarui. */
const VERSION = 'mpi-sptldv-v8';
const ASSETS = [
  './', './index.html', './guru.html', './manifest.webmanifest',
  './css/style.css',
  './js/ui.js', './js/extras.js', './js/graph.js', './js/data.js', './js/app.js', './js/quiz.js', './js/soal.js', './js/soal-lain.js', './js/lab.js', './js/guru.js',
  './js/screens/beranda.js', './js/screens/kesiapan.js', './js/screens/pemantik.js', './js/screens/konsep.js',
  './js/screens/model.js', './js/screens/lab.js', './js/screens/tafsir.js', './js/screens/lkpd.js', './js/screens/evaluasi.js', './js/screens/refleksi.js',
  './icons/logo.png', './icons/logo-96.png', './icons/icon-192.png', './icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !isFont) return;
  // stale-while-revalidate: tampilkan dari cache, perbarui di belakang layar
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: url.origin === location.origin });
    const net = fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
