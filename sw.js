// أصل العرب رقابة — Service Worker: الشبكة أولاً، والتخزين المؤقت عند انقطاع الاتصال.
// لا يتدخل أبداً في طلبات قاعدة البيانات (Supabase) حتى لا تظهر بيانات قديمة.
const CACHE='asl-shell-v2';
const SHELL=['./','./index.html','./manifest.webmanifest','./supabase.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL).catch(()=>{})).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.hostname.endsWith('supabase.co'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r&&r.ok&&u.origin===location.origin){const c=r.clone();caches.open(CACHE).then(ch=>ch.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))))});
