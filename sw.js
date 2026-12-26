/* Giữ sẵn giao diện trên máy để mở là có ngay, kể cả khi mất mạng. Dữ liệu lịch không đi qua đây. */
const C='lich-6b73000dcf',F=["./", "c3-b478893f.js", "c3-b478893f.webp", "app.webmanifest", "i/48.png", "i/180.png", "i/192.png", "i/512.png", "f/vietnamese-400.woff2", "f/latin-400.woff2", "f/vietnamese-500.woff2", "f/latin-500.woff2", "f/vietnamese-600.woff2", "f/latin-600.woff2", "f/vietnamese-700.woff2", "f/latin-700.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting();});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>L.length?L[0].focus():self.clients.openWindow('./?s=cal')));});
