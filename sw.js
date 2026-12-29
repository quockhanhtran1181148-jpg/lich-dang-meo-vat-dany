const C='meo-vat-v5';
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
  const cache=await caches.open(C);
  try{
   const response=await fetch(e.request,{cache:'no-cache'});
   if(response.ok)await cache.put(e.request,response.clone());
   return response;
  }catch{
   return await cache.match(e.request)||await caches.match(e.request)||Response.error();
  }
 })());
});


