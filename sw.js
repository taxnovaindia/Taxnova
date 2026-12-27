self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{
 if(e.request.method==='POST'&&new URL(e.request.url).pathname.endsWith('/share')){
  e.respondWith((async()=>{
   const files=(await e.request.formData()).getAll('files');
   await caches.delete('shared'); const c=await caches.open('shared');
   await Promise.all(files.map((f,i)=>c.put('f'+i,new Response(f,{headers:{'content-type':f.type,'x-name':encodeURIComponent(f.name)}}))));
   return Response.redirect('./?shared=1',303);
  })());
 }
});

self.addEventListener('push',e=>{let d={};try{d=e.data.json().data||{}}catch(x){}
 e.waitUntil(self.registration.showNotification('TaxNova',{body:d.body||'Naya update',tag:d.tag,renotify:!!d.tag,icon:'icon-192.png',badge:'icon-192.png',vibrate:[300,100,300],requireInteraction:true}))});
self.addEventListener('notificationclick',e=>{e.notification.close();
 e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>{const c=l.find(x=>x.url.startsWith(self.registration.scope));return c?c.focus():self.clients.openWindow(self.registration.scope)}))});
