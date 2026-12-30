/* orari del giorno letti da src/ore.js: nessun giorno senza senso. node ore.js | node ore.js tabella */
const fs=require('fs'),S=__dirname+'/../src/';const{POI,GG,ORE}=new Function(fs.readFileSync(S+'data.js','utf8')+fs.readFileSync(S+'ore.js','utf8')+';return{POI,GG,ORE}')();
let bad=0;const ko=(...a)=>{bad++;console.log('KO',...a)},by=Object.fromEntries(POI.map(p=>[p.id,p]));
if(process.argv[2]=='tabella')for(const p of POI.filter(p=>p.c!='base'))console.log(p.id.padEnd(11),GG.slice(p.ci=='W'?2:0).filter(d=>p.ci=='BA'?!['31','1','2'].includes(d):['31','1','2'].includes(d)).map(d=>{const o=ORE.di(p,d);return d+':'+(!o?'?':o.no?'CHIUSO':o.sempre?'sempre':o.f.map(f=>f.map(x=>x==null?'':x/60).join('-')).join('+')||'"'+o.t+'"')}).join('  '),'   | ',p.h.map(h=>h.join(' ')).join('; ').slice(0,110));
const at=(id,d,h,m,k,t)=>{const r=ORE.ora(by[id],d,h*60+m);if(r[0]!=k||(t&&r[1]!=t))ko(id,d,h+':'+m,r.join(' | '))};
at('banksy','30',18,0,'ok','Aperto, chiude alle 19');at('banksy','30',9,0,'poi','Apre alle 10');at('castle','29',12,0,'no');at('nedbalka','30',14,0,'no');at('nedbalka','3',14,0,'ok','Aperto, chiude alle 19');
at('nye','1',1,0,'ok','Aperto, chiude alle 2');at('bitz','1',2,0,'ok');at('sudek','4',14,0,'no');at('fleder','1',12,0,'poi','Inizia alle 19');at('addio','3',17,0,'poi','Inizia alle 18');at('addio','30',19,0,'no','Non oggi');at('slavin','30',23,0,'ok','Sempre aperto');at('palmen','31',12,0,'ok');at('skybar','3',19,0,'no');at('vino','4',12,0,'no');at('nasch','1',12,0,'no');
for(const p of POI)for(const d of p.d){const o=ORE.di(p,d);if(o&&o.no&&p.id+d!='michael29')ko('proposto ma chiuso',p.id,d,o.t)}
console.log('orari, errori',bad);
