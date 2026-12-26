self.addEventListener('install',function(e){e.waitUntil(caches.open('w').then(function(c){return c.addAll(['./','index.html'])}))});
self.addEventListener('fetch',function(e){e.respondWith(fetch(e.request).then(function(r){var c=r.clone();if(r.ok)caches.open('w').then(function(x){x.put(e.request,c)});return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true})}))});
