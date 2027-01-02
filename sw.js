// 홈 화면 설치(PWA)용 서비스워커 — 네트워크 우선이라 옛 화면이 남지 않아요.
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});
self.addEventListener('fetch', function(e){
  if(e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, {cache:'no-store'}).catch(function(){ return caches.match(e.request); })
  );
});
