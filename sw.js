/* TOTONOERU - E.J.A - service worker : fonctionne hors ligne */
const CACHE='totonoeru-v21';
const FILES=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('totonoeru-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* seuls les fichiers de TOTONOERU sont gardes ici. La vitrine et AMUDDU passent directement :
   avant la v12, leurs images restaient en memoire et une couverture changee gardait son ancien dessin */
const MIENS=FILES.map(f=>new URL(f,self.location).pathname);
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!MIENS.includes(u.pathname))return;
  const garde=(k,res)=>{if(res.ok){const cp=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(k,cp)))}return res};
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>garde('./index.html',res)).catch(()=>caches.match('./index.html',{cacheName:CACHE})));
    return}
  e.respondWith(caches.match(r,{cacheName:CACHE}).then(h=>h||fetch(r).then(res=>garde(r,res))));
});
