/* Guarda o app no aparelho para abrir sem internet. Mudou a versão -> troca o cache. */
const CACHE = 'pd1312-v0.6.1';
const ARQUIVOS = ['./', 'index.html', 'estilo.css', 'config.js', 'app.js', 'impressao.js', 'rdo.js', 'qrcode.js', 'manifest.json', 'icone.svg', 'icone-192.png', 'icone-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== self.location.origin) return;   // login Google: sempre da rede, nunca do cache
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
