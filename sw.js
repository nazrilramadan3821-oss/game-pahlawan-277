// Selalu ambil versi terbaru; simpanan dipakai hanya kalau tidak ada internet.
var C='epicrest-v1';
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);if(u.origin!==location.origin&&u.hostname!=='cdnjs.cloudflare.com')return;
  if(r.headers.has('range'))return;
  e.respondWith(fetch(r).then(function(j){if(j.status===200){var s=j.clone();caches.open(C).then(function(c){c.put(r,s)})}return j})
    .catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(j){return j||Response.error()})}));
});
