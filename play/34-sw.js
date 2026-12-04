const C='nx23-v2',PARTS=['g00.txt', 'g01.txt', 'g02.txt', 'g03.txt', 'g04.txt', 'g05.txt', 'g06.txt', 'g07.txt', 'g08.txt', 'g09.txt', 'g10.txt', 'g11.txt', 'g12.txt', 'g13.txt', 'g14.txt', 'g15.txt'],SHELL=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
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
