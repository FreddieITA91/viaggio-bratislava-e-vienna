const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});const [,,mode]=process.argv;
const m=mode=='m';const c=await b.newContext(m?{viewport:{width:390,height:844},hasTouch:true,isMobile:true}:{viewport:{width:1360,height:850}});
const p=await c.newPage();p.on('console',x=>['error','warning'].includes(x.type())&&console.log(mode,x.type(),x.text().slice(0,200)));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+require('./pagina'));
const t=Date.now();await p.waitForFunction(()=>document.documentElement.dataset.map=='ok',null,{timeout:40000});console.log(mode,'load',Date.now()-t);
const s=async n=>{await p.waitForTimeout(2200);await p.screenshot({path:`sh_${mode}_${n}.png`})};

const K=process.argv[3].split(',');
for(const k of K){if(k[0]=='D'){await p.click('[data-tab=poi]');if(await p.$('[data-back]'))await p.click('[data-back]');await p.click(`[data-d="${k.slice(1)}"]`)}
else if(k[0]=='P')await p.click(`#body [data-p="${k.slice(1)}"]`);else if(k[0]=='C')await p.click(`#city [data-city=${k.slice(1)}]`);
else{if(!(await p.$('.trip')))await p.click('[data-tab=trip]');if(!(await p.$(`#tr-${k}.on`)))await p.click(`#tr-${k}>button`)}
await s(k)}
console.log('hscroll',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));await b.close()})()