const CACHE='aarucien-pwa-20261214-v1';
const ASSETS=['./index.html','./manifest.webmanifest','./hero.jpg','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(e.request.url.includes('live.json')){e.respondWith(fetch(e.request).catch(()=>new Response('{}',{status:503,headers:{'Content-Type':'application/json'}})));return;}
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(cache=>cache.put(e.request,c));return r;})
    .catch(()=>caches.match(e.request).then(m=>m||caches.match('./index.html'))));
});
