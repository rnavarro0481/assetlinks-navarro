const C='uvas-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('uvas-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Red primero y copia guardada si no hay conexión. Las consultas de hora (HEAD) nunca pasan por aquí.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const page=e.request.mode==='navigate',font=/fonts\.(googleapis|gstatic)\.com$/.test(new URL(e.request.url).hostname);
  if(!page&&!font)return;
  e.respondWith((async()=>{const c=await caches.open(C),key=page?'./':e.request;
    try{const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(key,r.clone());return r}
    catch(x){return await c.match(key)||Response.error()}})());
});
