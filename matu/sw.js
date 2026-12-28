/* MATU : s'ouvre aussi sans internet, apres une premiere visite. Ne touche qu'au dossier /matu/ */
const CACHE='matu-v4',F=['./','./qrcode.js','./polices/matu.woff2','./polices/gabarito.woff2','./polices/schibsted-grotesk.woff2','./polices/familjen-grotesk.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('matu-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open(CACHE).then(k=>k.put(r.mode==='navigate'?'./':r,c)))}return x})
    .catch(()=>caches.match(r.mode==='navigate'?'./':r,{cacheName:CACHE}).then(x=>x||Response.error())))});
