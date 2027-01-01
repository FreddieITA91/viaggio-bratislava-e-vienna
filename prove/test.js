const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--enable-unsafe-swiftshader']});const w=+process.argv[2],part=process.argv[3];
const c=await b.newContext({viewport:{width:w,height:w<800?760:850},hasTouch:w<800,isMobile:w<800,reducedMotion:'reduce',offline:true});const p=await c.newPage();p.setDefaultTimeout(4000);let err=0;
p.on('pageerror',e=>{err++;console.log('ERR',e.message)});p.on('console',m=>m.type()=='error'&&(err++,console.log('CE',m.text())));
await p.goto('file://'+require('./pagina'));await p.waitForFunction(()=>document.documentElement.dataset.map=='ok',null,{timeout:40000});
const hs=()=>p.evaluate(()=>{const o=[];if(document.documentElement.scrollWidth>innerWidth)o.push('page');const B=document.querySelector('#body');if(B.scrollWidth>B.clientWidth+1)o.push('body');return o.join()});
const inview=(ids)=>p.evaluate(ids=>{const P=document.querySelector('#panel').getBoundingClientRect(),mob=innerWidth<=820;return ids.filter(i=>{const e=document.querySelector(`.pin[data-pin="${i}"]`);if(!e||e.style.display=='none')return true;const r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.bottom;return x<(mob?0:P.right)||x>innerWidth||y<0||y>(mob?P.top:innerHeight)})},ids);
let n=0;
if(part=='poi'){for(const d of process.argv[4].split(',')){await p.click(d in{BA:1,W:1}?'[data-tab=list]':`[data-d="${d}"]`);await p.waitForTimeout(150);
 await p.evaluate(()=>document.querySelectorAll('.alt').forEach(e=>e.open=true));const h=await hs();if(h)console.log('SCROLL',d,h);
 const ids=await p.$$eval('#body [data-p]',(e,d)=>{const w=document.querySelector('#l-W');return[...new Set(e.filter(x=>!w||(d=='W')==!!(w.compareDocumentPosition(x)&4)).map(x=>x.dataset.p))]},d);const key=await p.$$eval('.tl [data-p]',e=>[...new Set(e.map(x=>x.dataset.p))]);
 const o=(await inview(key)).filter(k=>!['bts','devin','nyedinner',...(d=='2'?['hotel','mk_hl','funki','home']:[])]/* la sera del 2 è a Bratislava, la mappa resta su Vienna */.includes(k));if(o.length)console.log('FUORI VISTA',d,o.join());
 for(const i of ids){await p.click(`#body [data-p="${i}"]`);n++;await p.waitForTimeout(60);const h=await hs();if(h)console.log('SCROLL',i,h);const v=await inview([i]);if(v.length&&i!='nyedinner')console.log('PIN non visibile',i);await p.click('[data-back]')}}}
else{await p.click('[data-tab=trip]');const T=await p.$$eval('.trip',e=>e.map(x=>x.id.slice(3)));for(const t of T){if(!await p.$(`#tr-${t}.on`))await p.click(`#tr-${t}>button`);await p.waitForTimeout(350);n++;const h=await hs();if(h)console.log('SCROLL',t,h);
 const o=await p.evaluate(()=>{const P=document.querySelector('#panel').getBoundingClientRect(),mob=innerWidth<=820;return [...document.querySelectorAll('.flag')].filter(e=>{const r=e.getBoundingClientRect();return r.x<(mob?0:P.right)||r.right>innerWidth||r.y<0||r.bottom>(mob?P.top:innerHeight)}).map(e=>e.textContent)});if(o.length)console.log('ETICHETTA tagliata',t,o.join())
 await p.click('[data-tab=poi]');await p.click('[data-tab=trip]')}
 const small=await p.evaluate(()=>[...document.querySelectorAll('#panel button,#panel a,#map .ctl button')].filter(e=>e.offsetParent&&e.id!='grip'&&!e.closest('.src')&&e.getBoundingClientRect().height<43).map(e=>e.textContent.slice(0,20)));console.log('piccoli',small.length,small.slice(0,5))}
console.log(w,part,'provati',n,'errori',err);await b.close()})()
