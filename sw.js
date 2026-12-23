const CACHE='nitro-besichtigung-v5';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nitro-besichtigung-')&&x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
// Nur die eigenen App-Dateien: Netz zuerst (immer neueste Version), offline aus dem Cache.
// GitHub-Anfragen (Sync, Leads) laufen NICHT hier durch – sonst kommt bei Verbindungsproblemen die App-Seite statt der Daten zurück.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))))});
