/* Tata s'appelle MATU : l'ancienne adresse ne garde plus rien et laisse la place a /matu/ */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tata-')).map(x=>caches.delete(x)))).then(()=>self.registration.unregister())));
