const C='nx23-v2',PARTS=['53-h00.txt', '38-g01.txt', '39-g02.txt', '40-g03.txt', '41-g04.txt', '42-g05.txt', '43-g06.txt', '44-g07.txt', '45-g08.txt', '46-g09.txt', '47-g10.txt', '48-g11.txt', '49-g12.txt', '50-g13.txt', '51-g14.txt', '52-g15.txt'],SHELL=['index.html','manifest.webmanifest','22-icon-180.png','23-icon-192.png','24-icon-512.png'];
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
