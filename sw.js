const cacheName='doughgesh-2';
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./pizza.webp','./basic.webp','./tavern.webp','./detroit.webp','./grandma.webp','./icon.png','./manifest.webmanifest'])).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{
 const url=new URL(e.request.url);
 if(!url.href.startsWith(self.registration.scope)||e.request.method!=='GET')return;
 const key=e.request.mode==='navigate'?self.registration.scope:e.request;
 e.respondWith(fetch(e.request).then(r=>{
 if(r.ok){const copy=r.clone();caches.open(cacheName).then(c=>c.put(key,copy)).catch(()=>{});}
 return r;
 }).catch(()=>caches.match(key)));
};
