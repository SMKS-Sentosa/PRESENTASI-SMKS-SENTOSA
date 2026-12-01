/* Service worker: materi tetap bisa dibuka tanpa internet setelah dibuka sekali.
   Naikkan VERSION setiap kali file diperbarui. Cache diberi awalan sendiri agar
   tidak bentrok dengan MPI lain di domain yang sama. */
const PREFIX = 'mpi-bindo-';
const VERSION = PREFIX + 'v2';
const ASSETS = [
  "./",
  "./index.html",
  "./guru.html",
  "./manifest.webmanifest",
  "./css/style.css",
  "./css/tema.css",
  "./js/ui.js",
  "./js/extras.js",
  "./js/data.js",
  "./js/app.js",
  "./js/quiz.js",
  "./js/soal.js",
  "./js/widgets.js",
  "./js/screens/beranda.js",
  "./js/screens/kesiapan.js",
  "./js/screens/pemantik.js",
  "./js/screens/materi.js",
  "./js/screens/baca.js",
  "./js/screens/cermati.js",
  "./js/screens/banding.js",
  "./js/screens/lkpd.js",
  "./js/screens/evaluasi.js",
  "./js/screens/refleksi.js",
  "./js/guru.js",
  "./icons/logo.png",
  "./icons/logo-96.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  const scope = new URL(self.registration.scope);
  if (!isFont && (url.origin !== location.origin || !url.pathname.startsWith(scope.pathname))) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: !isFont });
    const net = fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
