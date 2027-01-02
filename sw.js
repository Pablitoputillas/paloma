self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('paloma26').then(k=>k.put(e.request,c)).catch(()=>{});return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./'))))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}e.waitUntil(self.registration.showNotification(d.t||'Paloma',{body:d.b||'Tienes un aviso.',icon:'icono-azul-192.png',badge:'aviso-96.png',tag:d.id||'paloma',lang:'es',data:{ir:d.ir||''}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{const c=L.find(x=>x.url.startsWith(self.registration.scope));const ir=(e.notification.data||{}).ir;if(c){if(ir==='inv')c.postMessage({ir});return c.focus()}return self.clients.openWindow(ir==='inv'?'./#inv':'./')}))});
