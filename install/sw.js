/* 유치부 교사 앱 설치 페이지 — 서비스 워커
 * 안드로이드에서 ‘홈 화면에 추가’ 버튼 하나로 설치 창이 뜨려면 이 파일이 있어야 해요.
 * 설치 페이지와 아이콘만 보관해요. 교사 앱 내용(구글 주소)은 보관하지 않아서 늘 새 내용이 보여요.
 * 설치 페이지를 고쳐 올리면 아래 CACHE 숫자를 하나 올려 주세요(inst-v1 → inst-v2).
 */
const CACHE = 'inst-v1';
const ASSETS = ['./', 'manifest.webmanifest', '../favicon.png', '../icon-180.png', '../icon-192.png', '../icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('inst-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return; // 구글 주소 등은 그대로 인터넷에서
  if (req.mode === 'navigate') { // 페이지: 인터넷에서 먼저, 안 되면 보관본
    e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./', copy)).catch(() => {}); return res; })
      .catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req)));
});
