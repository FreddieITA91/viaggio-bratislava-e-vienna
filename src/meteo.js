/* ---------- meteo: dati Open-Meteo o MET Norway, disegnati allo stesso modo nella mappa e nella versione da leggere ---------- */
const WX=(()=>{
 const URL="https://api.open-meteo.com/v1/forecast?latitude=48.1436,48.2085&longitude=17.1077,16.3721&timezone=Europe%2FVienna&start_date=2026-12-29&end_date=2027-01-04&current=temperature_2m,apparent_temperature,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_min,precipitation_probability_max,snowfall_sum,wind_gusts_10m_max&hourly=temperature_2m,weather_code,precipitation_probability,is_day";
 const URL2=["lat=48.1436&lon=17.1077","lat=48.2085&lon=16.3721"].map(x=>"https://api.met.no/weatherapi/locationforecast/2.0/complete?"+x);
 const NAME={BA:"Bratislava",W:"Vienna"},WD={mar:"martedì",mer:"mercoledì",gio:"giovedì",ven:"venerdì",sab:"sabato",dom:"domenica",lun:"lunedì"};
 const C={0:["Sereno","sun"],1:["Quasi sereno","sun"],2:["Poco nuvoloso","part"],3:["Coperto","cloud"],45:["Nebbia","fog"],48:["Nebbia gelata","fog"],51:["Pioviggine","rain"],53:["Pioviggine","rain"],55:["Pioviggine fitta","rain"],56:["Pioviggine gelata","ice"],57:["Pioviggine gelata","ice"],61:["Pioggia debole","rain"],63:["Pioggia","rain"],65:["Pioggia forte","rain"],66:["Pioggia gelata","ice"],67:["Pioggia gelata","ice"],68:["Pioggia mista a neve","ice"],71:["Neve debole","snow"],73:["Neve","snow"],75:["Neve forte","snow"],77:["Nevischio","snow"],80:["Rovesci deboli","rain"],81:["Rovesci","rain"],82:["Rovesci forti","rain"],85:["Rovesci di neve","snow"],86:["Rovesci di neve","snow"],95:["Temporale","storm"],96:["Temporale con grandine","storm"],99:["Temporale con grandine","storm"]};
 const cl=y=>`<path class="wc" d="M7 ${y}a4 4 0 0 1-.4-7.98A5.5 5.5 0 0 1 17 ${y-6.6}a3.4 3.4 0 0 1 .6 6.6z"/>`,sun=(x,y,r)=>`<circle class="wy" cx="${x}" cy="${y}" r="${r}"/>`,ray='<path class="wl" d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/>',moon='<path class="wm" d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',dr='<path class="wr" d="M8 18l-1 3M12.5 18l-1 3M17 18l-1 3"/>',fl='<path class="wr" d="M8 18.5v.01M12 20.8v.01M16 18.5v.01M8 22.3v.01M16 22.3v.01"/>';
 const I={sun:n=>n?moon:sun(12,12,5)+ray,part:n=>(n?'<path class="wm" d="M21 9.5A5.5 5.5 0 0 1 14.2 2.8 5.6 5.6 0 1 0 21 9.5z"/>':sun(16,8,4.6))+cl(20),cloud:()=>cl(18.5),fog:()=>cl(14.5)+'<path class="wf" d="M5 18h14M8 21.3h8"/>',rain:()=>cl(15.5)+dr,ice:()=>cl(15.5)+'<path class="wr" d="M8 18l-1 3M16 18l-1 3M11.8 21v.01"/>',snow:()=>cl(15.5)+fl,storm:()=>cl(15.5)+'<path class="wb" d="M13 14.5l-3 4h3.5L11 22.5"/>'};
 const icon=(k,n)=>`<svg class="wi" viewBox="0 0 24 24" role="img" aria-label="${(C[k]||C[3])[0]}">${I[(C[k]||C[3])[1]](n)}</svg>`;
 const deg=v=>(Math.round(v)||0).toString().replace("-","−")+"°",iso=d=>+d>28?`2026-12-${d}`:`2027-01-0${d}`,num=v=>typeof v=="number"&&isFinite(v);
 /* si tengono solo numeri: una risposta strana non puo' rompere la pagina */
 function parse(r,t){
  if(!Array.isArray(r)||r.length!=2)throw Error("risposta meteo");const o={t};
  ["BA","W"].forEach((c,i)=>{const x=r[i],D=x.daily,H=x.hourly,N=x.current,q=o[c]={d:{},h:{}};
   D.time.forEach((k,j)=>{const v=[D.weather_code,D.temperature_2m_max,D.temperature_2m_min,D.apparent_temperature_min,D.precipitation_probability_max,D.snowfall_sum,D.wind_gusts_10m_max].map(a=>a&&num(a[j])?a[j]:null);if(/^\d{4}-\d\d-\d\d$/.test(k)&&v[0]!=null&&v[1]!=null&&v[2]!=null)q.d[k]=v});
   H.time.forEach((k,j)=>{const v=[H.temperature_2m[j],H.weather_code[j],H.precipitation_probability[j],H.is_day[j]];if(/^\d{4}-\d\d-\d\dT\d\d/.test(k)&&num(v[0])&&num(v[1]))q.h[k.slice(0,13)]=v.map(z=>num(z)?z:0)});
   if(N&&num(N.temperature_2m)&&num(N.weather_code))q.n=[N.temperature_2m,N.weather_code,num(N.apparent_temperature)?N.apparent_temperature:N.temperature_2m,N.is_day?1:0]});
  if(!Object.keys(o.BA.d).length||!Object.keys(o.W.d).length)throw Error("meteo vuoto");return o}
 /* fonte di riserva (MET Norway): ore in UTC, a tratti di 1 o 6 ore; Vienna e Bratislava d'inverno sono a UTC+1 */
 const sym=s=>{s=String(s).replace(/_.*/,"");const l=/^light/.test(s)?0:/^heavy/.test(s)?2:1,w=/showers/.test(s);return/thunder/.test(s)?95:/sleet/.test(s)?68:/snow/.test(s)?(w?85:71+l*2):/rain/.test(s)?(w?80+l:61+l*2):{clearsky:0,fair:1,partlycloudy:2,cloudy:3,fog:45}[s]??3};
 const chill=(t,ms)=>{const v=ms*3.6;return t<=10&&v>4.8?13.12+.6215*t-11.37*v**.16+.3965*t*v**.16:t};
 function parse2(r,t,old){
  const o={t,s:2};["BA","W"].forEach((c,i)=>{const q=o[c]={d:{},h:{}},T=r[i].properties.timeseries,A={};
   T.forEach((e,j)=>{const D=e.data,a=D.instant.details,b=T[j+1]&&T[j+1].data.instant.details,x=D.next_1_hours||D.next_6_hours,z=+new Date(e.time),n=T[j+1]?Math.min(6,Math.round((+new Date(T[j+1].time)-z)/36e5)):1;if(!x||!num(a.air_temperature)||!(n>0))return;
    const span=D.next_1_hours?1:6,felt=num(a.apparent_air_temperature)?a.apparent_air_temperature:chill(a.air_temperature,num(a.wind_speed)?a.wind_speed:0),fd=felt-a.air_temperature,k=sym(x.summary.symbol_code),pp=x.details&&num(x.details.probability_of_precipitation)?x.details.probability_of_precipitation:null,mm=x.details&&num(x.details.precipitation_amount)?x.details.precipitation_amount:0;
    for(let g=0;g<n;g++){const u=new Date(z+(g+1)*36e5).toISOString(),te=b&&num(b.air_temperature)?a.air_temperature+(b.air_temperature-a.air_temperature)*g/n:a.air_temperature,H=+u.slice(11,13),d=u.slice(0,10);
     q.h[u.slice(0,13)]=[te,k,pp,H>7&&H<16?1:0,mm/span];const y=A[d]||(A[d]={k:[],t:[],f:[],p:[],s:0,m:0,g:[],n:0});y.n++;y.t.push(te);y.f.push(te+fd);if(pp!=null)y.p.push(pp);y.m+=mm/span;if(k>70&&k<87&&!(k>79&&k<85))y.s+=mm/span;if(num(a.wind_speed_of_gust))y.g.push(a.wind_speed_of_gust*3.6);if(H>6)y.k.push(k)}
    if(!q.n)q.n=[a.air_temperature,k,felt,q.h[new Date(z+36e5).toISOString().slice(0,13)][3]]});
   for(const d in A){if(!GG.some(g=>iso(g)==d))continue;const y=A[d],m=old&&old[c].d[d];if(y.k.length<2&&m)continue;const w=y.k.length?y.k:[3],cnt=w.filter(k=>k>50),of=k=>w.filter(z=>z==k).length,/* il tempo piu' frequente tra le ore bagnate, se sono almeno due */v=[[...(cnt.length>1?cnt:w)].sort((a,b)=>of(b)-of(a)||a-b).filter((k,i,l)=>of(k)==of(l[0])).filter((k,i,l)=>i==l.length>>1)[0],Math.max(...y.t),Math.min(...y.t),Math.min(...y.f),y.p.length?Math.max(...y.p):null,y.s,y.g.length?Math.max(...y.g):null,y.m];
    if(m&&y.n<24){v[1]=Math.max(v[1],m[1]);v[2]=Math.min(v[2],m[2]);if(num(m[7]))v[7]=Math.max(v[7],m[7])}if(y.n>5||m)q.d[d]=v}
   if(old){q.d={...old[c].d,...q.d};q.h={...old[c].h,...q.h}}for(const h in q.h)if(!GG.some(g=>iso(g)==h.slice(0,10)))delete q.h[h]});
  if(!Object.keys(o.BA.d).length||!Object.keys(o.W.d).length)throw Error("meteo vuoto");return o}
 const ok=o=>!!(o&&num(o.t)&&o.BA&&o.W&&o.BA.d&&o.W.d&&o.BA.h&&o.W.h);
 const W={data:null,busy:false,fail:false,URL,URL2,parse,parse2,ok};
 const at=(d,h)=>{const g=GG.indexOf(d);if(h>=24||h<5){h%=24;d=GG[g+1]}return d?iso(d)+"T"+String(h).padStart(2,"0"):""};
 const hour=(c,d,h)=>W.data&&W.data[c].h[at(d,h)];
 const local=(t,o)=>new Intl.DateTimeFormat("it-IT",{timeZone:"Europe/Vienna",...o}).format(t);
 const now=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Vienna",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",hourCycle:"h23"}).formatToParts(Date.now()).map(x=>[x.type,x.value]));return[`${p.year}-${p.month}-${p.day}`,p.hour]};
 /* adesso: valore misurato se fresco, altrimenti l'ora corrispondente della previsione salvata */
 const cur=c=>{if(!W.data)return null;const q=W.data[c],[g,h]=now();if(q.n&&Date.now()-W.data.t<36e5)return q.n;const v=q.h[g+"T"+h];return v?[v[0],v[1],null,v[3]]:null};
 function when(){const t=W.data.t,h=local(t,{hour:"2-digit",minute:"2-digit"}),same=local(t,{day:"numeric",month:"numeric"})==local(Date.now(),{day:"numeric",month:"numeric"});
  return Date.now()-t<36e5&&!W.still?`Aggiornato alle ${h}`:`Previsione salvata ${same&&!W.still?"alle":local(t,{weekday:"short",day:"numeric",month:"short"})+","} ${h}`}
 const foot=c=>`<p class="ws"><span>${W.busy?"Aggiorno il meteo…":when()}${W.fail&&!W.busy?". Ora non riesco ad aggiornare":""}</span>${W.still?"":`<button data-wx ${W.busy?"disabled":""}>Aggiorna</button>`}${W.fail||W.still?`<a href="https://www.google.com/search?q=meteo+${NAME[c]}">Meteo su Google</a>`:""}${W.data.s==2?'<a href="https://www.yr.no/">MET Norway</a>':'<a href="https://open-meteo.com/">Open-Meteo</a>'}</p>`;
 const none=()=>`<p class="ws"><span>${W.busy?"Scarico il meteo…":"Meteo non disponibile ora: controllate la connessione."}</span><button data-wx ${W.busy?"disabled":""}>Riprova</button></p>`;
 function tips(c,d,v){const o=[],[k,,min,felt,pp,snow,gust]=v,hs=[];for(let h=8;h<24;h++){const x=hour(c,d,h);if(x&&(x[2]!=null?x[2]>=50:x[4]>=.15))hs.push(h)}
  const ice=[48,56,57,66,67].includes(k)||((pp!=null?pp>=40:v[7]>=.5)&&min<=0&&!snow),span=hs.length?(hs.length>11?" per gran parte del giorno":hs.length==1?` verso le ${hs[0]}`:` tra le ${hs[0]} e le ${hs[hs.length-1]+1}`):"";
  if(snow>=.3)o.push(`Neve possibile${span}: scarpe impermeabili.`);else if(hs.length)o.push(`Pioggia probabile${span}: portate l'ombrello.`);
  if(ice)o.push("Possibile ghiaccio sui marciapiedi.");
  if(gust>=60)o.push("Vento forte: prima di piste, ruota e torri controllate che siano aperte.");
  if(felt!=null&&felt<=-5)o.push(`Freddo percepito fino a ${deg(felt)}: guanti e cappello.`);
  return o.join(" ")}
 const mmf=x=>(x<10?Math.max(.1,Math.round(x*10)/10):Math.round(x)).toString().replace(".",","),wet=v=>v[4]!=null?Math.round(v[4])+"%":num(v[7])&&v[7]>=.05?mmf(v[7])+" mm":"0 mm";
 const V={
  city:c=>{const n=cur(c);return n?`${icon(n[1],!n[3])}<b>${deg(n[0])}</b>`:""},
  chip:d=>{const v=W.data&&W.data[DAY[d].ci].d[iso(d)];return v?`${icon(v[0])}${deg(v[1])}`:""},
  step:a=>{const[c,d,h]=a.split(","),v=hour(c,d,+h);return v?`${icon(v[1],!v[3])}${deg(v[0])}`:""},
  card:d=>{const c=DAY[d].ci,v=W.data&&W.data[c].d[iso(d)];if(!v)return`<div class="wx">${none()}</div>`;
   const n=now()[0]==iso(d)&&!W.still?cur(c):null,t=tips(c,d,v),s=d=="31"?10:8;
   const hs=[0,1,2,3,4,5,6,7].map(i=>{const h=s+i*2,a=hour(c,d,h),b=hour(c,d,h+1),/* la casella copre due ore: vale la piu' bagnata */x=a&&[...a];if(x&&b){if((b[2]??b[4])>(a[2]??a[4])){x[1]=b[1];x[2]=b[2];x[4]=b[4]}}return x?`<li><span>${h%24}</span>${icon(x[1],!x[3])}<b>${deg(x[0])}</b><small>${x[2]!=null?(x[2]>=10?Math.round(x[2]/5)*5+"%":""):x[4]>=.05?mmf(x[4]):""}</small></li>`:""}).join("");
   return `<div class="wx"><div class="wt">${icon(v[0])}<div><b>${deg(v[1])}<i>${deg(v[2])}</i></b><span>${(C[v[0]]||C[3])[0]} a ${NAME[c]}</span></div>${n?`<p><b>${deg(n[0])}</b>adesso${n[2]!=null?`, percepiti ${deg(n[2])}`:""}</p>`:`<p><b>${wet(v)}</b>pioggia o neve</p>`}</div>${hs?`<ol class="wh" aria-label="Meteo ora per ora">${hs}</ol>`:""}${/<small>[^<]/.test(hs)&&W.data.s==2?`<p class="wu">Pioggia in mm all'ora.</p>`:""}${t?`<p class="wa">${t}</p>`:""}${foot(c)}</div>`},
  week:()=>W.data?`<div class="wx"><ul class="ww">${GG.map(d=>{const c=DAY[d].ci,v=W.data[c].d[iso(d)];return v?`<li><button data-d="${d}" ${W.still?"disabled":""}><span><b>${DAY[d].w} ${d}</b><small>${NAME[c]}</small></span>${icon(v[0])}<span class="wd">${(C[v[0]]||C[3])[0]}<small>${wet(v)=="0 mm"?"asciutto":"pioggia o neve "+wet(v)}</small></span><span class="wq"><b>${deg(v[1])}</b> ${deg(v[2])}</span></button></li>`:""}).join("")}</ul>${foot(GG.includes(W.day)?DAY[W.day].ci:"BA")}</div>`:`<div class="wx">${none()}</div>`};
 W.html=k=>{const[a,b]=k.split(":");return V[a](b)};
 W.slot=(k,tag="div",cls="")=>`<${tag} data-w="${k}"${cls?` class="${cls}"`:""}>${W.html(k)}</${tag}>`;
 return W})();
