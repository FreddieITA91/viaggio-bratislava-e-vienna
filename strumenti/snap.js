/* scarica la previsione vera (Open-Meteo, altrimenti MET Norway) e la salva come dato iniziale */
const fs=require('fs'),{execFileSync}=require('child_process');const P=__dirname+'/../src/';
const WX=new Function(fs.readFileSync(P+'data.js','utf8')+fs.readFileSync(P+'meteo.js','utf8')+';return WX')();
const get=(u,n)=>{const s=execFileSync('curl',['-sS','-m','20','-H','Origin: null','-A','trip-page-test/1.0','-D',require('os').tmpdir()+'/snap_h.txt','-w','\n%{http_code}',u],{encoding:'utf8'}),i=s.lastIndexOf('\n');console.log(u.slice(8,30),s.slice(i+1),(fs.readFileSync(require('os').tmpdir()+'/snap_h.txt','utf8').match(/access-control-allow-origin.*/i)||['senza CORS'])[0].trim());if(s.slice(i+1)!='200')throw Error(s.slice(0,200));if(n)fs.writeFileSync(__dirname+'/../prove/'+n,s.slice(0,i));return JSON.parse(s.slice(0,i))};
let o;try{o=WX.parse(get(WX.URL),Date.now())}catch(e){console.log(e.message);o=WX.parse2(WX.URL2.map((u,i)=>get(u,'met'+i+'.json')),Date.now(),null)}
fs.writeFileSync(P+'meteo0.json',JSON.stringify(o));
for(const c of['BA','W']){console.log(c,'adesso',JSON.stringify(o[c].n),'ore',Object.keys(o[c].h).length);for(const d in o[c].d)console.log(' ',d,JSON.stringify(o[c].d[d].map(x=>x==null?x:Math.round(x*10)/10)))}
