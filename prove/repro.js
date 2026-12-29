const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const mode=process.argv[2];const b=await chromium.launch({args:mode=='nogl'?['--disable-gpu','--disable-webgl','--disable-3d-apis']:['--enable-unsafe-swiftshader']});
const c=await b.newContext({viewport:{width:390,height:760},hasTouch:true,isMobile:true,javaScriptEnabled:mode!='nojs'});const p=await c.newPage();
p.on('pageerror',e=>console.log(mode,'ERR',e.message.slice(0,150)));
if(mode=='noworker')await p.addInitScript(()=>{window.Worker=function(){throw new Error('worker bloccato')}});
if(mode=='nostream')await p.addInitScript(()=>{delete window.DecompressionStream});
await p.goto('file://'+(process.argv[3]||require('./pagina')));await p.waitForTimeout(6000);
await p.screenshot({path:`rp_${mode}.png`});
if(mode!='nojs')console.log(mode,'mappa:',await p.evaluate(()=>document.documentElement.dataset.map||'NO'),'avviso:',await p.evaluate(()=>{const l=document.querySelector('#load');return l&&!l.hidden?l.textContent:''}));await b.close()})()
