var C='sabaya-v1';
self.addEventListener('install',function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','./index.html'])}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  var u;
  try{u=new URL(e.request.url)}catch(err){return}
  if(u.origin!==self.location.origin)return;
  e.respondWith(
    fetch(e.request).then(function(res){
      var cp=res.clone();
      caches.open(C).then(function(c){c.put(e.request,cp)});
      return res;
    }).catch(function(){
      return caches.match(e.request).then(function(r){return r||caches.match('./index.html')});
    })
  );
});
