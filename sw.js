const prefix='zop-plus:'+self.registration.scope+':', cache=prefix+'28.1';
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','index.html','app.js','guide.js','insights.js','videos.js','photos.js','images.js','img/cableCrunch.png','img/carry.webp','img/chestrow.webp','img/ext.webp','img/face.webp','img/hammer.webp','img/incl.webp','img/pal.webp','img/push.webp','img/quad.webp','img/rdl.webp','img/rear.webp','img/split.webp','img/trap.webp','style.css','plan.js','manifest.json','icon-192.png','icon-512.png','covers/1.jpg','covers/2.jpg','covers/3.jpg','covers/4.jpg'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))
 e.respondWith(caches.open(cache).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});

