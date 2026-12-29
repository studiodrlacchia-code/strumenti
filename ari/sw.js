const CACHE="registro-ari";
const SDK="https://www.gstatic.com/firebasejs/10.12.2/firebase-";
const FILES=["./","index.html","manifest.json","icona.png",SDK+"app-compat.js",SDK+"auth-compat.js",SDK+"firestore-compat.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=e.request.url;
  if(!u.startsWith(self.location.origin)&&!u.startsWith(SDK))return; // accesso e archivio non passano dalla cache
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
