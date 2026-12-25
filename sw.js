var CACHE='projects-v126';
var ASSETS=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./favicon-32.png','./svalka_top.jpg','./calendar.jpg','./face.jpg','./arrow.png','./fire.jpg','./yoga.png','./action.jpg','./think.jpg','./sprav.jpg','./pieicon.png','./kanban.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS).catch(function(){});}));
  self.skipWaiting();
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  var isHtml=req.mode==='navigate'||/\.html($|\?)/.test(req.url)||/\/$/.test(req.url.split('?')[0]);
  if(isHtml){
    e.respondWith(fetch(req,{cache:'no-store'}).then(function(r){
      var copy=r.clone();caches.open(CACHE).then(function(c){c.put(req,copy);}).catch(function(){});
      return r;
    }).catch(function(){return caches.match(req).then(function(m){return m||caches.match('./index.html');});}));
    return;
  }
  e.respondWith(caches.match(req).then(function(m){return m||fetch(req).then(function(r){
    var copy=r.clone();caches.open(CACHE).then(function(c){c.put(req,copy);}).catch(function(){});
    return r;});}));
});
