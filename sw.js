// بوصلة الموارد البشرية: حفظ الموقع في الجوال ليعمل بدون إنترنت
var C='bawsala-v66';
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);if(u.origin!==self.location.origin)return;
  if(u.searchParams.has('nc'))return;
  if(u.pathname.includes('pdf-ans')||/\/en\.\d+\.json$/.test(u.pathname)||u.pathname.endsWith('moe-news.json')){e.respondWith(fetch(r).catch(function(){return caches.match(r,{ignoreSearch:true});}));return;}
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put('./',cp);});}return res;}).catch(function(){return caches.match('./');}));
    return;}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(function(m){return m||fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp);});}return res;});}));
});
