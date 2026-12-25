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
