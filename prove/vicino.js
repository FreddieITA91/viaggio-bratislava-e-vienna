/* spunte «fatto» e scheda «Nei dintorni»: una sola lettura della posizione, distanze giuste, messaggi chiari. node vicino.js 360 */
const {chromium}=require('playwright'),fs=require('fs');const D=new Function(fs.readFileSync(__dirname+'/../src/data.js','utf8')+';return{POI}')(),by=Object.fromEntries(D.POI.map(p=>[p.id,p]));
const w=+process.argv[2]||360;let bad=0;const ko=(...a)=>{bad++;console.log(w,'KO',...a)};
const m=(a,b)=>Math.hypot((a[0]-b[0])*74230,(a[1]-b[1])*111200),F='file://'+require('./pagina');
(async()=>{const b=await chromium.launch();
const apri=async(ora,geo,perm=true)=>{const c=await b.newContext({viewport:{width:w,height:w<800?740:850},isMobile:w<800,hasTouch:w<800,reducedMotion:'reduce',offline:true,...(geo?{geolocation:geo}:{}),permissions:perm?['geolocation']:[]});
 const p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>ko('ERR',e.message));await p.clock.setFixedTime(new Date(ora));
 await p.addInitScript(()=>{window.letture=0;const g=navigator.geolocation,o=g.getCurrentPosition.bind(g);g.getCurrentPosition=(...a)=>{window.letture++;o(...a)};g.watchPosition=()=>{window.letture+=1000}});
 await p.goto(F);await pronta(p);return p};
const pronta=p=>p.waitForFunction(()=>document.documentElement.dataset.map=='ok',null,{timeout:40000}),n=p=>p.evaluate(()=>window.letture),ids=(p,s='#body>ul')=>p.$$eval(s+' [data-p]',e=>e.map(x=>x.dataset.p));
const chk=(p,k)=>p.getAttribute(`#body [data-f="${k}"]`,'aria-checked'),largo=async(p,t)=>{const o=await p.evaluate(()=>[document.documentElement.scrollWidth>innerWidth,document.querySelector('#body').scrollWidth>document.querySelector('#body').clientWidth+1,...[...document.querySelectorAll('.tabs button')].map(e=>e.scrollWidth>e.clientWidth),[...document.querySelectorAll('#panel button,.ctl button')].filter(e=>e.offsetParent&&e.id!='grip'&&!e.closest('.src')&&e.getBoundingClientRect().height<43).length>0]);if(o.some(Boolean))ko('larghezza',t,o.join())};

await Promise.all([
(async()=>{/* spunte */
 const p=await apri('2026-12-30T14:10:00');if(await n(p))ko('posizione letta senza chiederla');
 const k='castle@30-10:00',kk='kormuth@30-9:00';await p.click(`#body [data-f="${k}"]`);await p.click(`#body [data-f="${kk}"]`);
 if(await chk(p,k)!='true'||!/2 di 9/.test(await p.innerText('.pg')))ko('tappe spuntate',await p.innerText('.pg'));
 if(!await p.$('.pin.fatto[data-pin=castle]'))ko('segnaposto non segnato');
 if(await p.evaluate(()=>document.activeElement.dataset.f)!=kk)ko('fuoco perso');await largo(p,'giorno');
 await p.reload();await pronta(p);if(await chk(p,k)!='true')ko('spunta persa alla ricarica');
 await p.click('[data-d="4"]');if(await chk(p,'kormuth@4-9:00')!='false')ko('la colazione del 4 risulta già fatta');
 await p.click('[data-tab=list]');const tot=(await ids(p,'#body')).length;if(await chk(p,'castle')!='true'||await chk(p,'kormuth')!='true')ko('elenco non segnato');
 const y0=await p.evaluate(()=>{document.querySelector('#body [data-f=roland]').scrollIntoView({block:'center'});return document.querySelector('#body').scrollTop});await p.click('#body [data-f=roland]');if(Math.abs(await p.evaluate(()=>document.querySelector('#body').scrollTop)-y0)>40)ko('elenco saltato');
 await p.click('[data-hid]');let l=await ids(p,'#body');if(l.length!=tot-3||['castle','kormuth','roland'].some(i=>l.includes(i)))ko('nascondi',l.length,tot);
 if(await p.evaluate(()=>document.querySelector('.pin[data-pin=castle]').style.display)!='none')ko('segnaposto nascosto visibile');
 await p.click('[data-hid]');await p.click('#body [data-f=castle]');if(await chk(p,'castle')!='false')ko('togli spunta');await p.click('[data-tab=poi]');await p.click('[data-d="30"]');if(await chk(p,k)!='false')ko('tappa ancora fatta');
 await p.click('#body [data-p=sng]');await p.click('.fb[data-f]');if(await p.getAttribute('.fb[data-f]','aria-checked')!='true'||!/Fatto/.test(await p.innerText('.fb[data-f]')))ko('pulsante della scheda');await p.click('[data-back]');if(await chk(p,'sng@30-14:45')!='true')ko('scheda e programma discordi');
 await p.click('.alt[data-k=cen] summary');await p.click('.alt[data-k=cen] [data-f=leber]');if(!await p.isVisible('.alt[data-k=cen] [data-f=leber]'))ko('alternative richiuse');
 await p.click('[data-d=all]');if(!/Già fatto o visto: 4/.test(await p.innerText('.fatti summary')))ko('riepilogo',await p.innerText('.fatti summary'))})(),
(async()=>{/* posizione al castello */
 const g={latitude:48.1428,longitude:17.1005,accuracy:18},P=[17.1005,48.1428],p=await apri('2026-12-30T14:10:00',g);
 await p.click('[data-tab=near]');if(await n(p))ko('letta aprendo la scheda');if(!/da casa/.test(await p.innerText('.gps')))ko('testo senza posizione');await largo(p,'senza posizione');
 await p.click('.gps [data-gps="1"]');await p.waitForSelector('.io i');if(await n(p)!=1)ko('letture',await n(p));await largo(p,'dintorni');
 await p.click('[data-piu]');let l=await ids(p);for(let i=1;i<l.length;i++)if(m(P,by[l[i-1]].p)>m(P,by[l[i]].p)+.1)ko('ordine',l[i-1],l[i]);if(l[0]!='castle')ko('primo',l[0]);
 if(l.some(i=>by[i].ci!='BA'||by[i].c=='base'))ko('estranei');for(const i of['nedbalka','trio','addio'])if(l.includes(i))ko('chiuso tra gli aperti',i);
 await p.click('.alt[data-k=no] summary');const no=await ids(p,'.alt');if(!no.includes('nedbalka')||!no.includes('trio'))ko('chiusi',no.join());if(l.length+no.length!=D.POI.filter(x=>x.ci=='BA'&&x.c!='base'&&!x.x).length)ko('posti mancanti');
 const t=await p.innerText('#body [data-p=banksy]');if(!/Aperto, chiude alle 19/.test(t)||!/320 m|310 m|330 m/.test(t))ko('riga',t);
 for(const k of['exp','cen','eve']){await p.click(`#cats [data-c=${k}]`);const q=[...await ids(p),...await ids(p,'.alt')];if(!q.length||q.some(i=>by[i].c!=k&&!(by[i].m||[]).includes(k)))ko('filtro',k)}
 await p.click('#cats [data-c=all]');await p.click('#body [data-p=banksy]');if(!/da voi/.test(await p.innerText('.dv')))ko('distanza nella scheda');
 const v=await p.evaluate(()=>{const P=document.querySelector('#panel').getBoundingClientRect(),mob=innerWidth<=820;return['.io i','.pin[data-pin=banksy]'].map(s=>{const r=document.querySelector(s).getBoundingClientRect(),x=r.x+r.width/2,y=r.bottom;return x>(mob?0:P.right)&&x<innerWidth&&y>0&&y<(mob?P.top:innerHeight)})});if(!v.every(Boolean))ko('fuori vista',v);
 await p.click('[data-back]');await p.reload();await pronta(p);await p.waitForSelector('.io i');if(await n(p)!=1)ko('letture alla riapertura',await n(p));
 await p.click('.gps [data-gps="0"]');if(await p.$('.io'))ko('puntino rimasto');await p.reload();await pronta(p);if(await n(p))ko('letta dopo «Disattiva»');
 if((await p.evaluate(()=>JSON.stringify({...localStorage,...sessionStorage}))).includes('17.1005'))ko('posizione salvata')})(),
(async()=>{/* pulsante sulla mappa, a Vienna la sera del 1° */
 const p=await apri('2027-01-01T16:30:00',{latitude:48.2047,longitude:16.3683,accuracy:30});await p.click('#gps');await p.waitForSelector('.io i');
 if(await p.getAttribute('#city [aria-pressed=true]','data-city')!='W')ko('città');const l=await ids(p);if(!['albertina','bernini','bitz'].includes(l[0]))ko('primo a Vienna',l[0]);
 if(!/Aperto, chiude alle 21/.test(await p.innerText('#body [data-p=albertina]')))ko('orario Albertina');if(!/Inizia alle 17/.test(await p.innerText('#body [data-p=genesis]').catch(()=>'Inizia alle 17')))ko('genesis');if(l.includes('nasch'))ko('Naschmarkt chiuso');
 await p.click('#city [data-city=BA]');if(!/Siete a Vienna/.test(await p.innerText('.gps')))ko('altra città',await p.innerText('.gps'));await p.click('.gps [data-city]');if(!/Posizione delle/.test(await p.innerText('.gps')))ko('ritorno')})(),
(async()=>{/* lontano, poi negata */
 let p=await apri('2026-12-30T14:10:00',{latitude:45.46,longitude:9.19,accuracy:30});await p.click('#gps');await p.waitForFunction(()=>/lontani/.test(document.querySelector('.gps').innerText));
 p=await apri('2026-12-30T14:10:00',null,false);await p.click('#gps');await p.waitForFunction(()=>/non consentita/.test(document.querySelector('.gps').innerText));await largo(p,'negata');if(!(await ids(p)).length)ko('elenco vuoto senza posizione');
 await p.reload();await pronta(p);if(await n(p))ko('richiesta di nuovo dopo il rifiuto')})()].map((q,i)=>q.catch(e=>ko('prova',i,e.message.split('\n')[0]))));
console.log(w,'spunte e dintorni, errori',bad);await b.close()})();
