/* Leesraket — offline-schil. Bump VERSIE bij elke nieuwe publicatie. */
var VERSIE = 'leesraket-10';
var SCHIL = ['./', './index.html', './manifest.webmanifest',
             './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(VERSIE).then(function(c){ return c.addAll(SCHIL); }).catch(function(){}));
});

self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(namen){
    return Promise.all(namen.map(function(n){ return n === VERSIE ? null : caches.delete(n); }));
  }).then(function(){ return self.clients.claim(); }));
});

self.addEventListener('fetch', function(e){
  if(e.request.method !== 'GET') return;
  /* alles buiten onze eigen map laten we met rust: de bezoekersteller mag
     niet in de cache belanden, anders groeit die vol met telverzoeken */
  if(new URL(e.request.url).origin !== location.origin) return;
  /* de pagina zelf: eerst het netwerk, zodat een update meteen binnenkomt */
  if(e.request.mode === 'navigate'){
    e.respondWith(
      fetch(e.request).then(function(res){
        var kopie = res.clone();
        caches.open(VERSIE).then(function(c){ c.put('./index.html', kopie); });
        return res;
      }).catch(function(){
        return caches.match('./index.html').then(function(r){ return r || caches.match('./'); });
      })
    );
    return;
  }
  /* al de rest (iconen, lettertype): eerst de cache, dan het netwerk */
  e.respondWith(caches.match(e.request).then(function(r){
    if(r) return r;
    return fetch(e.request).then(function(res){
      if(res && (res.status === 200 || res.type === 'opaque')){
        var kopie = res.clone();
        caches.open(VERSIE).then(function(c){ c.put(e.request, kopie); });
      }
      return res;
    }).catch(function(){ return new Response('', {status: 504, statusText: 'offline'}); });
  }));
});
