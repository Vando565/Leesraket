/* Rekenster service worker — netwerk eerst, cache als reserve */
var VERSIE = 'rekenster-2';
var BESTANDEN = ['./', './index.html', './manifest.webmanifest', './icon.svg',
                 './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(VERSIE).then(function(c){
    return Promise.all(BESTANDEN.map(function(b){
      return c.add(b).catch(function(){});
    }));
  }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(k){
    return Promise.all(k.map(function(n){ if(n !== VERSIE) return caches.delete(n); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  if(e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(function(r){
      var kopie = r.clone();
      caches.open(VERSIE).then(function(c){ c.put(e.request, kopie); });
      return r;
    }).catch(function(){
      return caches.match(e.request).then(function(r){
        return r || caches.match('./index.html');
      });
    })
  );
});
