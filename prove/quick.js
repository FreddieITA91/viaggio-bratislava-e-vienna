const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();for(const w of[360,1360]){const p=await (await b.newContext({viewport:{width:w,height:800},hasTouch:w<800,isMobile:w<800,offline:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+require('./pagina'));await p.waitForFunction(()=>document.documentElement.dataset.map=='ok');
const chk=async(n,ids)=>{await p.waitForTimeout(1300);console.log(w,n,await p.evaluate(ids=>{const P=document.querySelector('#panel').getBoundingClientRect(),m=innerWidth<=820;return ids.map(i=>{const r=document.querySelector(`.pin[data-pin="${i}"]`).getBoundingClientRect(),x=r.x+r.width/2,y=r.bottom;return i+(x>(m?0:P.right)&&x<innerWidth&&y>0&&y<(m?P.top:innerHeight)?' ok':' FUORI')}).join()},ids),'linee',await p.$$eval('#mapc path',e=>e.length))};
await p.click('[data-city=W]');await p.click('[data-tab=trip]');await chk('tab da Vienna',['hbf','hotel']);
await p.click('#tr-arr>button');await p.click('#tr-hbf>button');await chk('due tocchi',['hbf','hotel']);
await p.click('[data-tab=poi]');await p.click('[data-d="29"]');await p.click('[data-d="1"]');await chk('giorni',['stephan','hotel']);
// tocco sul segnaposto e trascinamento
await p.click('.pin[data-pin="hotel"]');await chk('segnaposto',["hotel"]);console.log(' scheda:',await p.textContent('.dt h2'));
const a=await p.$eval('.leaflet-map-pane',e=>e.style.transform);await p.mouse.move(w-150,200);await p.mouse.down();await p.mouse.move(w-230,260,{steps:5});await p.mouse.up();await p.waitForTimeout(500);console.log(' trascina',a!=await p.$eval('.leaflet-map-pane',e=>e.style.transform));
await p.click('[data-back]');}
await b.close()})()
