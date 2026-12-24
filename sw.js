// Fresh from the network first, so updates always show; saved copy only when offline
const CACHE='terratoka-1';
const CORE=['/','/index.html','/offline.html','/styles.css','/site.js','/images/logo.png','/images/circle.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{
    if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)))}
    return res;
  }).catch(async()=>await caches.match(r,{ignoreSearch:true})||(r.mode==='navigate'?caches.match('/offline.html'):Response.error())));
});
