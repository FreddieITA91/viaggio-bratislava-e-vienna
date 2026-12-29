const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [n,cb] of [['appunti ok',1],['appunti negati',0]]){const c=await b.newContext({viewport:{width:360,height:740},isMobile:true,hasTouch:true,permissions:cb?['clipboard-read','clipboard-write']:[]});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
if(!cb)await p.addInitScript(()=>{navigator.clipboard.writeText=()=>Promise.reject(1);document.execCommand=()=>false});
await p.route(/google|modrahviezda/,r=>r.fulfill({status:204}));/* il link non porta da nessuna parte */
await p.goto('file://'+require('./pagina'));await p.waitForTimeout(1200);await p.click('[data-d="30"]');await p.click('#body [data-p="modra"]');await p.click('.acts a:has-text("Google Maps")');await p.waitForTimeout(1500);console.log(n,'aiuto visibile',await p.isVisible('#help'));await p.screenshot({path:'help'+cb+'.png'});
await p.click('#help-q');await p.waitForTimeout(200);console.log(await p.textContent('#help-m'),'|',cb?await p.evaluate(()=>navigator.clipboard.readText()):await p.inputValue('#help-u'));
await p.click('#help-l');await p.waitForTimeout(200);console.log(await p.textContent('#help-m'),'|',await p.inputValue('#help-u'));await p.click('#help-x');
await p.click('.acts a:has-text("Prenota")');await p.waitForTimeout(1500);console.log('sito: nome nascosto',!(await p.isVisible('#help-q')));}
await b.close()})()
