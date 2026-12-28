/* Guardiões de Beberibe · service worker: deixa o jogo instalável e guarda no aparelho o que já foi baixado.
   Páginas, scripts e estilos: sempre tenta a rede primeiro (assim as atualizações chegam logo), e usa o guardado se estiver sem internet.
   Imagens, sons e fontes: usa o guardado e atualiza por trás. Vídeos não são guardados. */
const V = 'guardioes-v2';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(['./', './index.html', './manifest.webmanifest', './assets/icons/icon-192.png']).catch(() => {}))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('guardioes-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin || /\.mp4$/.test(u.pathname) || r.headers.has('range')) return;
  const codigo = r.mode === 'navigate' || /\.(html|js|css|webmanifest)$/.test(u.pathname);
  if (codigo) {
    e.respondWith(fetch(r).then(x => { const c = x.clone(); caches.open(V).then(ch => ch.put(r, c)); return x; }).catch(() => caches.match(r).then(m => m || caches.match('./index.html'))));
  } else {
    e.respondWith(caches.match(r).then(m => { const net = fetch(r).then(x => { if (x.ok) { const c = x.clone(); caches.open(V).then(ch => ch.put(r, c)); } return x; }).catch(() => m); return m || net; }));
  }
});
