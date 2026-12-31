/* salva la pagina per l'uso senza connessione; la versione cambia a ogni costruzione */
const V="87bf8f0eac51",NOME="viaggio-ba-w-",C=NOME+V,ALTRI=["manifest.webmanifest","icone/180.png","icone/192.png","icone/512.png"];
self.addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(C);
 /* ?v= evita una copia vecchia rimasta nei server di GitHub */
 const r=await fetch("./?v="+V,{cache:"reload"});if(!r.ok)throw Error(r.status);await c.put("./",r);await c.addAll(ALTRI)})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(NOME)&&k!=C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener("message",e=>{if(e.data=="aggiorna")self.skipWaiting()});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url),b=new URL("./",self.location);
 if(e.request.method!="GET"||u.origin!=b.origin||!u.pathname.startsWith(b.pathname))return;
 const p=u.pathname.slice(b.pathname.length),k=p==""||p=="index.html"?"./":ALTRI.includes(p)?p:null;
 if(k)e.respondWith(caches.open(C).then(c=>c.match(k)).then(r=>r||fetch(e.request)))});
