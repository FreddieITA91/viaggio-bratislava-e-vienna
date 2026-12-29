/* genera la versione da leggere (HTML puro, funziona anche senza JavaScript) dagli stessi dati della mappa */
const fs=require("fs"),P=__dirname+"/../src/",a=fs.readFileSync(P+"app.js","utf8"),cut=(s,e)=>a.slice(a.indexOf(s),a.indexOf(e,a.indexOf(s)));
const X=new Function(fs.readFileSync(P+"data.js","utf8")+fs.readFileSync(P+"meteo.js","utf8")+cut("const GQ=","const gtrip")+cut("const tele=","\n")+cut("const CMP=","\n")+";return{CAT,GG,DAY,POI,MODE,TRIP,TODO,gmap,tele,CMP,WX}")(),{CAT,GG,DAY,POI,MODE,TRIP,TODO,gmap,tele,CMP,WX}=X;
WX.still=true;try{WX.data=JSON.parse(fs.readFileSync(P+"meteo0.json","utf8"))}catch{}
const by=Object.fromEntries(POI.map(p=>[p.id,p])),tb=Object.fromEntries(TRIP.filter(t=>t.id).map(t=>[t.id,t]));
const W={mar:"Martedì",mer:"Mercoledì",gio:"Giovedì",ven:"Venerdì",sab:"Sabato",dom:"Domenica",lun:"Lunedì"},M={dic:"dicembre",gen:"gennaio"};
const far=(d,p)=>p.x||["bts","devin"].includes(p.id)||(d=="2"&&p.id=="hotel"),dist=(p,q)=>Math.hypot((p[0]-q[0])*74e3,(p[1]-q[1])*111e3);
const nums={};for(const d of GG){const n=nums[d]={};let k=0;for(const s of DAY[d].s){const p=by[s[3]];if(!p||far(d,p)||n[p.id])continue;const v=Object.keys(n).find(i=>dist(by[i].p,p.p)<30);n[p.id]=v?n[v]:++k}}
if(process.argv[2]=="num"){console.log(JSON.stringify(nums));process.exit()}
const tel=p=>p.l.filter(l=>l[1].startsWith("tel:")).map(l=>`<a href="${l[1]}">${tele(l[1])}</a>`),site=u=>u.replace(/^https?:\/\/(www\.)?/,"").split(/[/?]/)[0],join=l=>l.filter(Boolean).join(" · ");
const img=(k,t)=>`<img src="/*IMG:${k}*/" alt="${t}" width="1200" height="1200" loading="lazy">`;
const steps=t=>`<ol class="rs">${t.s.map(([m,x,y])=>`<li><b class="mode" style="--c:${MODE[m][1]}">${MODE[m][0]}</b> <b>${x}.</b> ${y}</li>`).join("")}</ol>${t.f?`<p class="rn">${t.f}</p>`:""}`;
const MAP={"29":[["d29","Centro storico"]],"30":[["d30","Castello, centro e Danubio"]],"31":[["d31a","Hotel e Prater"],["d31b","Centro di Vienna"]],"1":[["d1a","Centro di Vienna"],["d1b","Prater e hotel"]],"2":[["d2a","Schönbrunn"],["d2b","Naschmarkt, Belvedere e stazione"]],"3":[["d3","Centro storico. Devín è fuori mappa, a ovest della città"]]};
const seen=new Set(),TI={"29":["arr"],"31":["hbf"],"2":["sch"]};
const day=d=>{const D=DAY[d];return `<section id="g-${d}"><h2><span>${W[D.w]} ${d} ${M[D.m]}</span>${D.t}</h2><p>${D.x}</p>${WX.slot("card:"+d)}${(MAP[d]||[]).map(([k,t],i)=>`<figure>${img(k,"Mappa con le tappe numerate: "+t)}<figcaption>${t}.${i?"":" I numeri sono quelli delle tappe qui sotto, la linea tratteggiata è il percorso a piedi."}</figcaption></figure>`).join("")}<ol class="rt">${D.s.map(([h,t,n,k])=>{
 if(k[0]=="@"){const T=tb[k.slice(1)],old=seen.has(T.id);seen.add(T.id);return `<li><time>${h}</time><div><h3>${t}</h3><p>${join([n,T.q])}</p>${old?"":steps(T)+((TI[d]||[]).includes(T.id)?`<figure>${img("t-"+T.id,"Mappa: "+T.n)}<figcaption>${T.n}</figcaption></figure>`:"")}</div></li>`}
 const p=by[k],v=nums[d][k],q=p.c=="base"&&p.id!="lock"?[p.a]:[p.a,p.e.split(";")[0],...tel(p)];
 return `<li><time>${h}</time><div><h3>${v?`<i style="--c:${CAT[p.c].c}">${v}</i>`:""}${t}</h3>${n&&n!="Da prenotare"?`<p>${n}</p>`:""}<p class="rm">${join(q)}</p>${p.b[0]=="si"?`<p class="rb">Da prenotare${p.b[1]=="Da prenotare"?"":": "+p.b[1].toLowerCase()}</p>`:""}<p class="rl">${p.x?"":`<a href="#c-${k}">Dettagli</a><a href="${gmap(p)}">Google Maps</a>`}</p></div></li>`}).join("")}</ol></section>`};
const days=GG.map(day).join("");
const card=p=>`<li id="c-${p.id}"><h4>${p.n}</h4><p class="rm">${p.a}</p><p>${p.t}</p>${p.h.length||p.e?`<dl>${p.h.map(([x,y])=>`<dt>${x}</dt><dd>${y}</dd>`).join("")}${p.e?`<dt>Prezzo</dt><dd>${p.e}</dd>`:""}${["Metro","Fermata"].includes(p.b[1])?"":`<dt>Prenotazione</dt><dd>${p.b[1]}</dd>`}</dl>`:""}${p.k?`<p class="rn">${p.k}</p>`:""}${p.w?`<p class="rw">${p.w}</p>`:""}<p class="rl">${[...tel(p),...p.l.filter(l=>l[1][0]=="h").map(l=>`<a href="${l[1]}">${l[0]}: ${site(l[1])}</a>`),p.x?"":`<a href="${gmap(p)}">Google Maps</a>`].filter(Boolean).join("")}</p></li>`;
const cards=[["BA","Bratislava"],["W","Vienna"]].map(([c,n])=>`<h3 class="rc">${n}</h3>`+Object.entries(CAT).map(([k,C])=>{const l=POI.filter(p=>p.ci==c&&p.c==k);return l.length?`<h3>${C.n}</h3><ul class="rk">${l.map(card).join("")}</ul>`:""}).join("")).join("");
const rest=TRIP.filter(t=>t.id&&!seen.has(t.id));
process.stdout.write(`<header><h1>Bratislava e Vienna</h1><p>29 dicembre 2026 – 4 gennaio 2027. Tutto il viaggio in una pagina, con le mappe: si legge anche senza connessione. Internet serve solo per aprire i siti e Google Maps.</p><div data-s hidden></div><button id="read-off">Apri la mappa interattiva</button></header>
<nav aria-label="Vai a"><a href="#r-meteo">Meteo</a>${GG.map(d=>`<a href="#g-${d}">${DAY[d].w} ${d}</a>`).join("")}<a href="#r-pren">Prenotazioni</a><a href="#r-mezzi">Mezzi</a><a href="#r-posti">Posti</a></nav>
<section id="r-meteo"><h2>Meteo del viaggio</h2>${WX.slot("week")}</section>
${days}
<section id="r-pren"><h2>Da prenotare, in ordine di urgenza</h2><ol class="rp">${TODO.map(([k,t])=>{const p=by[k];return `<li><b>${t}</b><span>${join([...tel(p),...p.l.filter(l=>l[1][0]=="h").slice(0,1).map(l=>`<a href="${l[1]}">${site(l[1])}</a>`)])}</span></li>`}).join("")}</ol></section>
<section id="r-mezzi"><h2>Mezzi e biglietti</h2>${cut("<dl><dt>Bratislava 30 min","</dl>")}</dl><h3>Bus o Bolt per l'aeroporto</h3>${CMP.replace("const CMP=","")}${rest.map(t=>`<h3>${t.n}</h3><p class="rm">${t.q}</p>${steps(t)}`).join("")}</section>
<section id="r-posti"><h2>Tutti i posti</h2>${cards}</section>`);
