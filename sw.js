const cacheName='doughgesh-9';
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./artisan-basil-6cc9a9.webp','./basic.webp','./tavern.webp','./detroit.webp','./grandma.webp','./fonts/newsreader.woff2','./fonts/figtree.woff2','./clean-cut-512.png','./clean-cut-180.png','./pizza-dot-32.png?v=53','./favicon.svg?v=53','./manifest.webmanifest'].map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('doughgesh-8')]));
self.onfetch=e=>{
 const url=new URL(e.request.url);
 if(!url.href.startsWith(self.registration.scope)||e.request.method!=='GET')return;
 const key=e.request.mode==='navigate'?self.registration.scope:e.request;
 e.respondWith(fetch(e.request,e.request.mode==='navigate'?{cache:'no-cache'}:{}).then(r=>{
 if(r.ok){const copy=r.clone();caches.open(cacheName).then(c=>c.put(key,copy)).catch(()=>{});}
 return r;
 }).catch(()=>caches.match(key,{cacheName})));
};
