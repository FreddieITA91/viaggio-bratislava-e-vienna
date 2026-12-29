/* percorsi da casa e dall'hotel: ogni posto ha linea, etichette leggibili e tempi coerenti. node vie.js 360 BA | node vie.js tema */
const {chromium}=require('playwright'),fs=require('fs');
const D=new Function(fs.readFileSync(__dirname+'/../src/data.js','utf8')+';return{POI}')(),V=JSON.parse(fs.readFileSync(__dirname+'/../dati/vie.json'));
const F='file://'+require('./pagina'),ok=p=>p.waitForFunction(()=>document.documentElement.dataset.map=='ok',null,{timeout:40000});
let bad=0;const A=process.argv,ko=(...a)=>{bad++;console.log(A.slice(2).join(' '),'KO',...a)};

/* dentro la pagina: cosa non va nella vista del percorso */
const guarda=id=>{
 const R=e=>e.getBoundingClientRect(),P=R(document.querySelector('#panel')),m=innerWidth<=820,o=[];
 const vis=r=>r.left>=(m?0:P.right)-1&&r.right<=innerWidth+1&&r.top>=0&&r.bottom<=(m?P.top:innerHeight)+1;
 const over=(a,b)=>Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));
 const f=[...document.querySelectorAll('.flag')].map(e=>[e.textContent,R(e)]),q=R(document.querySelector(`.pin[data-pin="${id}"]`)),pin={left:q.left,right:q.left+36,top:q.top,bottom:q.top+36};
 for(const[t,r]of f){
  if(!vis(r))o.push('etichetta fuori: '+t);
  if(over(r,pin)>60)o.push('etichetta sul posto: '+t);
  for(const c of document.querySelectorAll('.ctl'))if(over(r,R(c))>20)o.push('etichetta sotto i comandi: '+t);
 }
 for(let i=0;i<f.length;i++)for(let j=0;j<i;j++)if(over(f[i][1],f[j][1])>20)o.push('etichette sovrapposte: '+f[i][0]+' / '+f[j][0]);
 const b=R(document.querySelector(`.pin[data-pin="${id}"]`));
 if(!vis({left:b.x+18,right:b.x+18,top:b.top,bottom:b.bottom-1}))o.push('posto fuori vista');
 for(const e of document.querySelectorAll('.via button,.via a,.via summary'))if(R(e).height<43)o.push('piccolo '+e.textContent);
 const B=document.querySelector('#body');if(B.scrollWidth>B.clientWidth+1)o.push('scorre di lato');
 return{o,linee:document.querySelectorAll('#mapc path').length,f:f.length,t:document.querySelector('.vh b').textContent,g:document.querySelector('.via .acts a').href,passi:document.querySelectorAll('.vd li').length};
};

async function percorsi(b,w,ci){
 const p=await(await b.newContext({viewport:{width:w,height:w<800?740:850},isMobile:w<800,hasTouch:w<800,reducedMotion:'reduce',offline:true})).newPage();
 p.setDefaultTimeout(5000);p.on('pageerror',e=>ko('ERR',e.message));
 await p.goto(F);await ok(p);await p.click('[data-tab=list]');let n=0;
 for(const x of D.POI.filter(x=>x.ci==ci)){
  const v=V[x.id];
  if(!v){if(!x.x&&!['home','hotel'].includes(x.id))ko('senza percorso',x.id);continue}
  await p.click(`#body [data-p="${x.id}"]`);
  for(const k of v.w&&v.t?['t','w']:[v.t?'t':'w']){
   if(v.w&&v.t)await p.click(`[data-via=${k}]`);
   n++;await p.waitForTimeout(40);
   const r=await p.evaluate(guarda,x.id),s=k=='t'?v.t.s.length:0;
   r.o.forEach(e=>ko(x.id,k,e));
   if(r.linee<(k=='w'?2:4)||r.f!=(s?s+1:0))ko(x.id,k,'linee',r.linee,'etichette',r.f);
   if(!r.t.includes(String(k=='t'?v.t.m:v.w[1])))ko(x.id,'tempo',r.t);
   if(k=='t'&&r.passi!=1+s+(v.t.z?1:0))ko(x.id,'passaggi',r.passi);
   if(!r.g.includes(`destination=${x.p[1]}%2C${x.p[0]}`)||!r.g.includes(k=='w'?'walking':'transit'))ko(x.id,'link',r.g);
   if(k=='t'){const q=v.t,m=q.a[1]+q.s.reduce((a,s)=>a+s[4],0)+(q.z?q.z[1]:0);if(q.m<m||q.m>m+18)ko(x.id,'totale',q.m,'somma',m)}
  }
  if(n%9==1){await p.click('[data-zona]');await p.waitForTimeout(60);if(await p.$('.flag'))ko('zona con etichette');await p.click('[data-zona]')}
  await p.click('[data-back]');if(await p.$('.flag'))ko('etichette rimaste',x.id);
 }
 console.log(w,ci,'percorsi provati',n,'errori',bad);
}

async function tema(b){
 const p=await(await b.newContext({viewport:{width:360,height:740},isMobile:true,hasTouch:true,reducedMotion:'reduce',offline:true,colorScheme:'light'})).newPage();
 p.setDefaultTimeout(5000);p.on('pageerror',e=>ko('ERR',e.message));await p.goto(F);await ok(p);
 const st=()=>p.evaluate(()=>{const c=document.querySelector('.leaflet-tile'),b=c.getContext('2d').getImageData(3,3,1,1).data;return[getComputedStyle(document.body).backgroundColor,b[0]+b[1]+b[2]<330?'mappa scura':'mappa chiara',document.querySelector('.ctl [data-tema]').title].join(' | ')});
 const exp=async(t,x)=>{await p.waitForTimeout(150);const s=await st();if(s!=x)ko(t,s)};
 const L='rgb(255, 255, 255) | mappa chiara | Modalità scura',S='rgb(20, 24, 31) | mappa scura | Modalità chiara';
 await exp('inizio',L);await p.click('.ctl [data-tema]');await exp('scura',S);
 await p.reload();await ok(p);await exp('scura dopo ricarica',S);
 await p.click('#read-on');if(!/Modalità chiara/.test(await p.innerText('#read-t')))ko('pulsante lettura');
 await p.click('#read-t');await p.click('#read-off');await exp('chiara dalla lettura',L);
 await p.emulateMedia({colorScheme:'dark'});await exp('segue il telefono',S);await p.click('.ctl [data-tema]');await exp('chiara forzata',L);
 await p.emulateMedia({colorScheme:'light'});
 const ids=()=>p.$$eval('#body [data-p]',e=>e.map(x=>x.dataset.p));
 await p.click('[data-tab=list]');await p.fill('#cerca','schon');let l=await ids();
 if(!l.includes('schon')||!l.includes('mk_sch')||l.length>12)ko('ricerca schon',l.join());
 await p.fill('#cerca','schonbrunn');if(await p.getAttribute('#city [aria-pressed=true]','data-city')!='W')ko('città della ricerca');
 await p.fill('#cerca','zzz');if(!/Nessun posto/.test(await p.innerText('#body')))ko('ricerca vuota');
 await p.fill('#cerca','caffè');const a=(await ids()).length;await p.fill('#cerca','CAFFE');if(!a||a!=(await ids()).length)ko('accenti',a);
 await p.fill('#cerca','sissi');await p.keyboard.press('Enter');await p.click('#body [data-p=sisi]');await p.click('[data-back]');
 if(await p.inputValue('#cerca')!='sissi'||(await ids()).length>3)ko('ricerca persa al ritorno');
 await p.click('[data-tab=poi]');await p.click('[data-tab=list]');if((await ids()).length!=D.POI.length)ko('ricerca non azzerata');
 console.log('tema e ricerca, errori',bad);
}
(async()=>{const b=await chromium.launch();if(A[2]=='tema')await tema(b);else await percorsi(b,+A[2],A[3]);await b.close()})();
