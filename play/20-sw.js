const C='nx23-v1',PARTS=['p0.txt','p1.txt','p2.txt','p3.txt','p4.txt'],SHELL=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  if(u.pathname.endsWith('/game.html')){
    e.respondWith((async()=>{
      const c=await caches.open(C);
      const rs=[];for(const p of PARTS){const r=await c.match(p);if(!r)return Response.redirect(new URL('index.html',self.registration.scope).href,302);rs.push(r)}
      let i=0,rd=null;
      const st=new ReadableStream({async pull(ctl){
        while(true){
          if(!rd){if(i>=rs.length){ctl.close();return}rd=rs[i++].body.getReader()}
          const x=await rd.read();
          if(x.done){rd=null;continue}
          ctl.enqueue(x.value);return;
        }}});
      return new Response(st,{headers:{'Content-Type':'text/html; charset=utf-8'}});
    })());
    return;
  }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
