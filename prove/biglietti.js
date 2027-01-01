/* biglietti salvati sul telefono: aggiunta, riapertura senza rete, eliminazione, niente richieste in uscita */
const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path');(async()=>{const W=+process.argv[2]||360,P=path.join(__dirname,'..'),OUT=P+'/out';fs.mkdirSync(OUT,{recursive:true});let err=0;const ko=(...a)=>{err++;console.log(W,'ERRORE',...a)};
const srv=http.createServer((q,r)=>{const f=P+decodeURI(q.url.split('?')[0]).replace(/\/$/,'/index.html');fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.html')?'text/html':'application/octet-stream'});r.end(d)})}).listen(0);await new Promise(s=>srv.once('listening',s));const U='http://localhost:'+srv.address().port+'/';
const b=await chromium.launch(),c=await b.newContext({viewport:{width:W,height:800},isMobile:W<800,hasTouch:W<800,colorScheme:W<800?'light':'dark'});
const t=await c.newPage();await t.setContent('<body style="margin:0;background:#111;color:#fff;font:40px sans-serif"><div style="background:#fff;color:#000;padding:80px;margin:40px">BIGLIETTO DI PROVA</div></body>');const img=await t.screenshot();await t.close();
const p=await c.newPage();p.on('pageerror',e=>ko('pagina',e.message));p.on('request',r=>{if(r.method()!='GET')ko('richiesta in uscita',r.method(),r.url())});
const pronto=()=>p.waitForFunction(()=>document.documentElement.dataset.map=='ok');await p.goto(U);await pronto();
await p.click('[data-d=all]');if(await p.locator('.bgl li').count()!=6)ko('elenco biglietti');
await p.setInputFiles('.bgl [data-bk=sisi]',{name:'a.png',mimeType:'image/png',buffer:img});await p.waitForSelector('#tk img');
if(!(await p.$eval('#tk img',async i=>{await i.decode();return i.naturalWidth>100&&i.getBoundingClientRect().right<=innerWidth})))ko('immagine');
await p.screenshot({path:`${OUT}/bg-${W}-1.png`});await p.setInputFiles('#tk [data-bk]',{name:'a.txt',mimeType:'text/plain',buffer:Buffer.from('x')});await p.waitForTimeout(200);if(!/solo immagini o PDF/.test(await p.innerText('#tk')))ko('tipo sbagliato');
await p.setInputFiles('#tk [data-bk]',{name:'b.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF-1.4')});await p.waitForSelector('#tk a[download]');
await p.click('[data-bx]');if(await p.isVisible('#tk'))ko('chiusura');await p.locator('.bgl').scrollIntoViewIfNeeded();await p.screenshot({path:`${OUT}/bg-${W}-2.png`});
srv.closeAllConnections&&await p.waitForTimeout(100);await p.reload();await pronto();await p.click('[data-d="2"]');
await p.locator('.bgt').click();await p.waitForSelector('#tk img');if(await p.locator('#tk figure').count()!=2)ko('dopo la ricarica');await p.keyboard.press('Escape');if(await p.isVisible('#tk'))ko('Esc');
await p.locator('.bgt').scrollIntoViewIfNeeded();await p.screenshot({path:`${OUT}/bg-${W}-3.png`});
if(await p.locator('.tl .bga [data-bk=schon]').count()!=1)ko('allega nella tappa');await p.click('.tl [data-p=sisi]');if(!/Biglietto salvato/.test(await p.innerText('.bg1')))ko('scheda');await p.screenshot({path:`${OUT}/bg-${W}-4.png`});
if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))ko('larghezza');
await p.click('.bg1 [data-bv]');for(let i=0;i<2;i++){await p.locator('[data-bd]').first().click();await p.locator('[data-bd].si').click();await p.waitForTimeout(250)}
if(await p.isVisible('#tk')||!/Aggiungi/.test(await p.innerText('.bg1')))ko('eliminazione');
await b.close();srv.close();console.log(W,'biglietti, errori',err)})().catch(e=>{console.log('ERRORE',e.message);process.exit(1)});
