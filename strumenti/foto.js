/* mappe come immagini per la versione da leggere */
const {chromium}=require('playwright'),fs=require('fs'),{execFileSync}=require('child_process');(async()=>{const OUT=require('path').join(__dirname,'..','out');fs.mkdirSync(OUT,{recursive:true});
const N=JSON.parse(execFileSync('node',[__dirname+'/leggi.js','num']));let h=fs.readFileSync(__dirname+'/../viaggio-bratislava-vienna.html','utf8');
const r=(a,b)=>{if(h.split(a).length!=2)throw Error('replace '+a);h=h.replace(a,()=>b)};
r(':shown().map(p=>p.id));',':[]);');r('names.list.push(p)','void 0');h=h.replace(/const pad=\(\)=>.*\n/,()=>'const pad=()=>({top:58,left:44,right:44,bottom:40});\n');
r('function go(p,z){','window.__b=(ids,rs)=>{const b=bounds([...rs.flatMap(r=>R[r].c),...ids.map(i=>by[i].p)]),q=pad();map.fitBounds([ll(b[0]),ll(b[1])],{paddingTopLeft:[q.left,q.top],paddingBottomRight:[q.right,q.bottom],maxZoom:16,animate:false})};\nfunction go(p,z){');
r('</style>\n<script>','#panel,.ctl,#help{display:none!important}#app{display:block!important}#map{position:absolute;inset:0}.leaflet-bottom{bottom:0!important}.hid{display:none!important}#nb{position:absolute;inset:0;z-index:900;pointer-events:none}#nb b{position:absolute;width:34px;height:34px;margin:-17px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:750;font-size:19px;border:2px solid #fff;box-shadow:0 1px 4px #0007}#nb svg{position:absolute;inset:0;width:100%;height:100%}</style>\n<script>');
fs.writeFileSync(OUT+'/foto.html',h);fs.mkdirSync(OUT+'/foto',{recursive:true});
const b=await chromium.launch();const c=await b.newContext({viewport:{width:480,height:480},deviceScaleFactor:2.5,reducedMotion:'reduce',colorScheme:'light'});
const V={d29:[],d30:[],d31a:['31',['hotel','prater','riesenrad'],['d31a']],d31b:['31',['stephan','graben','nye'],['d31b']],d1a:['1',['landtmann','eistraum','concert','brezl','khm'],['d01']],d1b:['1',['prater','reinthaler'],['d01b']],d2a:['2',['schon','mk_sch'],['d02a']],d2b:['2',['lock','nasch','belv','salm'],['d02b','d02c']],d3:[]};
const J=[...Object.keys(V),'t-arr','t-hbf','t-sch'];
await Promise.all([0,1].map(async()=>{const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+OUT+'/foto.html');await p.waitForFunction(()=>document.documentElement.dataset.map=='ok');
while(J.length){const k=J.shift(),v=V[k]&&(V[k].length?V[k]:[k.slice(1)]);await p.evaluate(([k,v])=>{const q=s=>document.querySelector(s);q('#nb')?.remove();
 if(v){q('[data-tab=poi]').click();q(`[data-d="${v[0]}"]`).click();if(v[1])__b(v[1],v[2])}
 else{q('[data-tab=trip]').click();const i=k.slice(2);if(!q(`#tr-${i}.on`))q(`#tr-${i}>button`).click()}
 document.querySelectorAll('.pin').forEach(e=>e.classList.toggle('hid',!!v));},[k,v]);await p.waitForTimeout(300);
 if(v)await p.evaluate(([v,n])=>{/* numeri: si scostano se si sovrappongono, con una linea fino al punto vero */
  const M=document.querySelector('#map'),B=[],W=innerWidth;for(const id in n){const e=document.querySelector(`.pin[data-pin="${id}"]`);e.classList.remove('hid');const r=e.getBoundingClientRect();e.classList.add('hid');const small=r.width<20,x=r.x+r.width/2,y=small?r.y+r.height/2:r.bottom;if(B.some(b=>b.n==n[id])||x<0||y<0||x>W||y>W)continue;B.push({n:n[id],c:e.style.getPropertyValue('--c'),x,y,u:x,v:y-22})}
  for(let t=0;t<400;t++)for(const a of B){for(const b of B)if(a!=b){let dx=a.u-b.u,dy=a.v-b.v,d=Math.hypot(dx,dy)||.1;if(d<39){const k=(39-d)/2/d;if(d<1){dx=1;dy=.3}a.u+=dx*k;a.v+=dy*k;b.u-=dx*k;b.v-=dy*k}}
   for(const b of B){let dx=a.u-b.x,dy=a.v-b.y,d=Math.hypot(dx,dy)||.1;if(d<21){a.u+=dx/d*(21-d);a.v+=dy/d*(21-d)}}a.u=Math.max(20,Math.min(W-20,a.u));a.v=Math.max(20,Math.min(W-36,a.v))}
  const h=document.createElement('div');h.id='nb';h.innerHTML='<svg>'+B.map(b=>`<path d="M${b.x} ${b.y}L${b.u} ${b.v}" stroke="#fff" stroke-width="5"/><path d="M${b.x} ${b.y}L${b.u} ${b.v}" stroke="${b.c}" stroke-width="2.5"/><circle cx="${b.x}" cy="${b.y}" r="5" fill="${b.c}" stroke="#fff" stroke-width="2"/>`).join('')+'</svg>'+B.map(b=>`<b style="left:${b.u}px;top:${b.v}px;background:${b.c}">${b.n}</b>`).join('');M.append(h)},[v,N[v[0]]]);
 await p.waitForTimeout(700);await p.screenshot({path:`${OUT}/foto/${k}.png`})}}));await b.close()})()
