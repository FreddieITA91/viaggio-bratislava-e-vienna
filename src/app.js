{
const IC={
bed:'<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>',
plane:'<path d="M10.5 13.5 3 11l1.5-1.5 7 .5L16 5.5c1-1 2.6-1.4 3.2-.7s.3 2.200-.7 3.200L14 12.500l.500 7L13 21l-2.500-7.500zM8 16l-3 .5 2.500 2.500z"/>',
bus:'<rect x="5" y="3.500" width="14" height="14" rx="2.500"/><path d="M5 11.500h14M8 17.500V20M16 17.500V20"/><path d="M8.500 14.500h.01M15.500 14.500h.01" stroke-width="2.600"/>',
metro:'<path d="M4 18 8 6l4 8 4-8 4 12"/>',
tower:'<path d="M8 21V9h8v12M6.500 9h11L12 3zM12 21v-4M12 12v1.500M5 21h14"/>',
castle:'<path d="M3 21V8h3v2h3V8h6v2h3V8h3v13zM10 21v-4a2 2 0 0 1 4 0v4M12 8V4l3 1-3 1"/>',
church:'<path d="M12 2v5M10 4h4M8 21V11l4-4 4 4v10M4 21v-6l4-2M20 21v-6l-4-2M3 21h18M12 21v-4"/>',
museum:'<path d="M3 9l9-5 9 5zM5 20h14M6 12v5M10 12v5M14 12v5M18 12v5"/>',
eye:'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',
tree:'<path d="M12 3 7 9h2.500L5 15h14l-4.500-6H17zM12 15v6"/>',
mug:'<path d="M5 9h11v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM16 11h2a2 2 0 0 1 2 2v1a3 3 0 0 1-3 3h-1M8.500 6c0-1.500 1.200-1.500 1.200-3M12.500 6c0-1.500 1.200-1.500 1.200-3"/>',
fork:'<path d="M7 3v18M4 3v4a3 3 0 0 0 6 0V3M17 21v-7M17 14c-2 0-3-2-3-5s1.300-6 3-6z"/>',
cup:'<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.500a2.500 2.500 0 0 1 0 5H17M4 22h13M8.500 6V3.500M12.500 6V3.500"/>',
skate:'<path d="M6 3v11h12v-1.500c0-2-1.500-3-3.500-3.200L12 9V3zM4 20h14a3 3 0 0 0 3-2.500M8 14v6M15 14v6"/>',
wheel:'<circle cx="12" cy="10.500" r="7.500"/><circle cx="12" cy="10.500" r="1.200"/><path d="M12 3v15M4.500 10.500h15M6.700 5.200l10.600 10.600M17.300 5.200 6.700 15.800M12 12l-4 9M12 12l4 9"/>',
star:'<path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.500 3.500M15.500 15.500 19 19M19 5l-3.500 3.500M8.500 15.500 5 19"/>',
note:'<path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300 7 7M17 17l1.700 1.700M18.700 5.300 17 7M7 17l-1.700 1.700"/>',moon:'<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/>',walk:'<circle cx="13" cy="4" r="1.700"/><path d="M9 21l2.500-6L9.500 12.500 11 8l3.500 1.500L16 12l3 1M11 8 7.500 9.500 6.500 13M12 14.500l3 2.500 1 4"/>',
pin:'<path d="M12 21.5s7-6.300 7-11.800a7 7 0 0 0-14 0c0 5.500 7 11.800 7 11.800z"/><circle cx="12" cy="9.700" r="2.500"/>',
frame:'<rect x="3.500" y="4" width="17" height="16" rx="1.500"/><path d="M7 16.500l3.500-4.500 2.500 3 1.500-2 2.500 3.500z"/><circle cx="15.500" cy="8.500" r="1.300"/>',
cloche:'<path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 11V8.500"/><circle cx="12" cy="7" r="1.500"/>',glass:'<path d="M7 3h10l-.7 6a4.300 4.300 0 0 1-8.600 0zM12 13.500V21M8.500 21h7"/>',ok:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',
back:'<path d="M15 5l-7 7 7 7"/>',plus:'<path d="M12 5v14M5 12h14"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',ticket:'<path d="M3 8a1.500 1.500 0 0 1 1.500-1.500h15A1.500 1.500 0 0 1 21 8v2a2 2 0 0 0 0 4v2a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 16v-2a2 2 0 0 0 0-4zM14.500 7v2.500M14.500 11v2M14.500 14.500V17"/>',minus:'<path d="M5 12h14"/>',cart:'<path d="M3 4h2.500l2.200 11h10l2-8H6.300"/><circle cx="9" cy="19" r="1.500"/><circle cx="16.500" cy="19" r="1.500"/>',clip:'<path d="M20 11.500l-8 8a5 5 0 0 1-7-7l8.500-8.500a3.300 3.300 0 0 1 4.700 4.700l-8.500 8.500a1.600 1.600 0 0 1-2.300-2.300l7.600-7.600"/>',lock:'<rect x="5" y="10.500" width="14" height="10" rx="2"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3M12 14.500v2.500"/>',unlock:'<rect x="5" y="10.500" width="14" height="10" rx="2"/><path d="M8 10.500V7a4 4 0 0 1 7.700-1.500M12 14.500v2.500"/>'};
const $=s=>document.querySelector(s),svg=k=>`<svg class="icn" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const by=Object.fromEntries(POI.map(p=>[p.id,p])),tb=Object.fromEntries(TRIP.filter(t=>t.id).map(t=>[t.id,t]));
const S={tab:"poi",day:"all",cat:"all",city:"BA",sel:null,trip:"arr",nc:"all",hid:false};
let cerca="",via=null,zona=false,passi=null;/* testo cercato; modo scelto (a piedi o mezzi); mappa sul posto invece che sul percorso; passaggi aperti */
const body=$("#body"),panel=$("#panel"),mob=matchMedia("(max-width:820px)"),calm=matchMedia("(prefers-reduced-motion:reduce)");
let map=null,ready=false,R={},VG={p:{},l:{}};
const mem={get(){try{return JSON.parse(localStorage.getItem("viaggio-todo")||"{}")}catch{return{}}},set(v){try{localStorage.setItem("viaggio-todo",JSON.stringify(v))}catch{}}};
/* ---------- fatto o visto: chiave = posto, oppure posto@giorno-ora se nel programma torna più volte ---------- */
const FT=(()=>{let f={};try{f=JSON.parse(localStorage.getItem("viaggio-fatti")||"{}")||{}}catch{}
 const occ={};for(const d of GG)for(const s of DAY[d].s)occ[s[3]]=(occ[s[3]]||0)+1;
 const di=k=>k.slice(0,k.lastIndexOf("@")),parti=id=>Object.keys(f).filter(k=>k.lastIndexOf("@")>0&&di(k)==id),passo=k=>k.lastIndexOf("@")>0;
 const ok=k=>passo(k)?!!f[k]||(occ[di(k)]==1&&!!f[di(k)]):!!f[k]||parti(k).length>0;
 return{ok,key:(d,h,k)=>k+"@"+d+"-"+h,n:()=>POI.filter(p=>p.c!="base"&&ok(p.id)).length,
 cambia(k){const id=passo(k)?di(k):k;if(ok(k)){delete f[k];if(!passo(k))parti(k).forEach(x=>delete f[x]);else if(occ[id]==1)delete f[id]}else f[k]=Date.now();try{localStorage.setItem("viaggio-fatti",JSON.stringify(f))}catch{}}}})();
const ck=(k,n,i,c)=>{const on=FT.ok(k);return `<button class="ck" role="checkbox" aria-checked="${on}" data-f="${k}" aria-label="Fatto: ${n}" title="${on?"Fatto":"Segna come fatto"}"><span class="ic" style="--c:${c}">${svg(on?"ok":i)}</span></button>`};

/*BIGL*/
/*BLOCCHI*/
/* ---------- pannello ---------- */
const dl=(d)=>`${DAY[d].w} ${d} ${DAY[d].m}`;
const col=p=>CAT[p.c].c;
const btag=p=>LK.ok(p.id)?"":`<span class="tag ${p.b[0]}">${{si:p.b[2]||"Da prenotare",cons:"Consigliato",no:"",ok:""}[p.b[0]]}</span>`;
const tele=u=>u.slice(4).replace(/^\+421(\d{3})(\d{3})(\d+)$/,"+421 $1 $2 $3").replace(/^\+421 2(\d\d) (\d{3}) (\d+)$/,(m,a,b,c)=>"+421 2 "+(a+b+c).replace(/^(\d{4})(\d{4})$/,"$1 $2")).replace(/^\+431(\d{3})(\d\d)(\d\d)$/,"+43 1 $1 $2 $3");
const mlink=p=>p.x?"":`<a class="gm" href="${gmap(p)}" data-q="${gq(p)}" ${tgt} aria-label="${p.n} su Google Maps" title="Google Maps">${svg("pin")}</a>`;
const quanto=p=>{const k=viaBase(p);return k?`<span class="qt" title="${daDove(p)}">${svg(k=="w"?"walk":p.ci=="W"?"metro":"bus")}${viaMin(p,k)} min</span>`:""};
const etich=p=>pasti(p).filter(k=>S.tab!="list"||S.cat!=k).map(k=>`<span class="et">${S.tab=="list"&&PASTI.includes(S.cat)&&!S.sel?"Anche "+CAT[k].n.toLowerCase():CAT[k].n}</span>`).join("");
/* riga di elenco; q = distanza al posto del tempo da casa, s = stato di adesso */
const row=(p,q,s)=>`<li class="lr${FT.ok(p.id)?" fatto":""}">${p.c=="base"?`<span class="ck"><span class="ic" style="--c:${col(p)}">${svg(p.i)}</span></span>`:ck(p.id,p.n,p.i,col(p))}<button class="row" data-p="${p.id}"><span><b>${p.n}${lkIc(p.id)}</b><small>${typeof q=="string"?q:quanto(p)}${p.e?p.e.split(";")[0]:p.b[1]}</small>${p.mo?`<small class="mo">In mostra: ${p.mo.split(",")[0]}</small>`:""}${s&&s[1]?`<small class="st ${s[0]}">${s[1]}</small>`:""}${etich(p)}${p.b[0]=="si"||p.b[0]=="cons"?btag(p):""}</span></button>${mlink(p)}</li>`;
/* nome locale da cercare su Google Maps: quelli italiani spesso non danno risultati */
const GQ={funki:"Funki Punki, Klariská 12, Bratislava",slavin:"Vojenský cintorín Slavín, Bratislava",kapit:"Kapitulská, Bratislava",mirbach:"Mirbachov palác, Bratislava",palffy:"Pálffyho palác, Panská 19, Bratislava",albertina:"Albertina, Albertinaplatz 1, 1010 Wien",sisi:"Sisi Museum, Wien",schatz:"Kaiserliche Schatzkammer, Wien",onb:"Prunksaal der Österreichischen Nationalbibliothek, Wien",leopold:"Leopold Museum, Wien",hdm:"Haus der Musik, Wien",karlsk:"Karlskirche, Wien",hundert:"Hundertwasserhaus, Wien",vino:"Slovak National Collection of Wines, Radničná 1, Bratislava",leber:"Leberfinger, Bratislava",roland:"Roland restaurant, Hlavné námestie 5, Bratislava",palats:"Heindl's Schmarren & Palatschinkenkuchl, Grashofgasse 4, Wien",bitz:"Bitzinger Würstelstand Albertina, Wien",lamee:"Lamée Rooftop, Wien",karl:"U Karlsplatz, Wien",sbu:"U Schönbrunn, Wien",lock:"CityLocker Stephansplatz, Goldschmiedgasse 3, 1010 Wien",sopherl:"Sopherl am Naschmarkt, Linke Wienzeile 34, 1060 Wien",belv:"Oberes Belvedere, Wien",nasch:"Naschmarkt, Wien",home:"Suché mýto, Bratislava",hotel:"Courtyard by Marriott Vienna Prater/Messe, Trabrennstraße 4, Wien",bts:"Letisko M. R. Štefánika, Bratislava",trn:"Trnavské mýto, Bratislava",kap:"Kapucínska, Bratislava",mostsnp:"48.14035,17.10425",hbf:"Südtiroler Platz 3, 1040 Wien",u1hbf:"U Südtiroler Platz-Hauptbahnhof, Wien",pstern:"Praterstern, Wien",krieau:"U Krieau, Wien",michael:"Michalská brána, Bratislava",radnica:"Stará radnica, Bratislava",primate:"Primaciálny palác, Bratislava",cumil:"Čumil, Bratislava",castle:"Bratislavský hrad, Bratislava",martin:"Katedrála svätého Martina, Bratislava",blue:"Modrý kostolík, Bezručova 2, Bratislava",ufo:"UFO watch.taste.groove., Bratislava",sng:"Slovenská národná galéria, Bratislava",nedbalka:"Galéria Nedbalka, Bratislava",devin:"Hrad Devín, Bratislava",janko:"Sad Janka Kráľa, Bratislava",mk_hl:"Hlavné námestie, Bratislava",mk_hv:"Hviezdoslavovo námestie, Bratislava",prater:"Riesenradplatz, 1020 Wien",mk_sch:"Schloss Schönbrunn, Wien",mk_bel:"Schloss Belvedere, Wien",stephan:"Stephansdom, Wien",graben:"Graben, 1010 Wien",riesenrad:"Wiener Riesenrad, Wien",khm:"Kunsthistorisches Museum, Wien",schon:"Schloss Schönbrunn, Wien",eistraum:"Rathausplatz, 1010 Wien",tipos:"Zimný štadión Ondreja Nepelu, Bratislava",xtram:"48.14506,17.11190",pivovar:"Meštiansky pivovar Drevená, Bratislava",nye:"Stephansplatz, 1010 Wien",nye2:"Rathausplatz, 1010 Wien",nye3:"Riesenradplatz, 1020 Wien",concert:"Stephansplatz, 1010 Wien",banksy:"Podhradie Vydrica, Žižkova, Bratislava",sudek:"Stredoeurópsky dom fotografie, Prepoštská 4, Bratislava",bernini:"Theatermuseum, Lobkowitzplatz 2, 1010 Wien",efeso:"Weltmuseum Wien, Heldenplatz, 1010 Wien",mak:"MAK, Stubenring 5, 1010 Wien",addio:"Hviezdoslavovo námestie, Bratislava",trio:"Františkánske námestie, Bratislava",genesis:"Sankt-Elisabeth-Platz 9, 1040 Wien",fleder:"Wiener Staatsoper, Opernring 2, 1010 Wien"};
const gq=p=>GQ[p.id]||p.n+", "+(/Bratislava|Wien/.test(p.a)?p.a:p.a+", "+(p.ci=="BA"?"Bratislava":"Wien"));
const gmap=p=>`https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(gq(p))}`;
const gtrip=t=>{const a=by[t.pt[0][0]],z=by[t.pt[t.pt.length-1][0]],c=p=>encodeURIComponent(p.p[1]+","+p.p[0]),w=t.seg.every(s=>s[1]=="walk"),v=t.seg.some(s=>s[1]=="car");return `https://www.google.com/maps/dir/?api=1&amp;origin=${c(a)}&amp;destination=${c(z)}&amp;travelmode=${w?"walking":v?"driving":"transit"}`};
/* nuova scheda solo dove funziona di sicuro: i browser dentro le app ignorano target=_blank */
const tgt=self===top&&matchMedia("(hover:hover) and (pointer:fine)").matches?'target="_blank" rel="noopener"':"";
const gdir=p=>`https://www.google.com/maps/dir/?api=1&amp;destination=${p.p[1]}%2C${p.p[0]}`;
const piano=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const trova=p=>!cerca||piano([p.n,p.a,p.t,p.mo,CAT[p.c].n,...pasti(p).map(k=>CAT[k].n)].join(" ")).includes(piano(cerca));
const tieni=p=>!S.hid||!FT.ok(p.id);
const shown=()=>S.tab=="near"?vicini().si.map(x=>x[0]):POI.filter(p=>S.tab=="list"?inCat(p,S.cat)&&trova(p)&&tieni(p):S.day=="all"||p.d.includes(S.day));
function chips(){
 $("#days").innerHTML=`<button class="day" data-d="all" aria-pressed="${S.day=="all"}"><b>Tutto</b></button>`+GG.map(d=>`<button class="day" data-d="${d}" aria-pressed="${S.day==d}">${DAY[d].w}<b>${d}</b>${WX.slot("chip:"+d,"span","wk")}</button>`).join("");
}
const CI={base:"bed",see:"castle",exp:"frame",col:"cup",pra:"fork",cen:"cloche",ber:"glass",mkt:"mug",ice:"skate",eve:"star"};
function catBar(){
 const v=S.tab=="near",on=v?S.nc:S.cat,L=v?POI.filter(p=>p.ci==S.city&&p.c!="base"&&!p.x):POI,F=FIL.filter(k=>!v||(k!="base"&&L.some(p=>inCat(p,k)))),f=FT.n();
 const n=k=>v?"":` <em>${L.filter(p=>inCat(p,k)).length}</em>`;
 $("#cats .find").hidden=v;
 $("#catb").innerHTML=`<button class="cat" data-c="all" aria-pressed="${on=="all"}">Tutti${n("all")}</button>`+(f||S.hid?`<button class="cat hid" data-hid aria-pressed="${S.hid}">Nascondi fatti <em>${f}</em></button>`:"")+F.map(k=>`<button class="cat" data-c="${k}" style="--c:${CAT[k].c}" aria-pressed="${on==k}"><i>${svg(CI[k])}</i>${CAT[k].n}${n(k)}</button>`).join("");
}
const minuti=p=>{const k=viaBase(p);return k?viaMin(p,k):p.id=="home"||p.id=="hotel"?0:999};
function listView(){
 const c=[["BA","Bratislava"],["W","Vienna"]].map(([k,n])=>{const g=gruppi(k,S.cat).map(([t,l])=>[t,(S.cat=="all"||SUB[S.cat]?l:[...l].sort((a,b)=>minuti(a)-minuti(b))).filter(p=>trova(p)&&tieni(p))]).filter(x=>x[1].length),q=g.reduce((s,x)=>s+x[1].length,0);return q?`<h2 id="l-${k}">${n} <em>${q}</em></h2><p class="lead">I tempi sono ${k=="BA"?"da casa, a Suché mýto":"dall'hotel"}. Toccate il cerchio colorato per segnare un posto come fatto.</p>`+g.map(([t,l])=>(g.length>1||SUB[S.cat]?`<h3>${t}</h3>`:"")+`<ul>${l.map(p=>row(p)).join("")}</ul>`).join(""):""}).join("");
 return (c||`<p class="lead" role="status">${cerca?`Nessun posto con «${cerca.replace(/[&<]/g,"")}»${S.cat=="all"?"":" in "+CAT[S.cat].n}`:"Qui avete già fatto tutto: togliete «Nascondi fatti» per rivedere i posti"}.</p>`)+SRC;
}
const SRC=`<p class="src">Orari festivi controllati tra il 27 e il 30 dicembre 2026 su fonti ufficiali: <a href="https://www.visitbratislava.com/highlights/christmas-and-new-year-in-bratislava-whats-open-and-what-to-do/">Visit Bratislava</a>, <a href="https://imhd.sk/ba">imhd.sk</a>, <a href="https://international.slovaklines.sk/">Slovak Lines</a>, <a href="https://www.christkindlmarkt.at/">Christkindlmarkt Wien</a>, <a href="https://www.wintermarkt.at/en/">Wintermarkt</a>. Musei di Vienna: <a href="https://www.wien.info/resource/blob/379886/a24fc9e158542e287159d42d98ea90a8/museen-oeffnungszeiten-zu-den-feiertagen-en-1--data.pdf">orari di Capodanno dell'ente turistico</a>. Mostre: <a href="https://www.visitbratislava.com/events/">Visit Bratislava</a> e <a href="https://www.wien.info/en/art-culture/museums-exhibitions/art-on-display-in-vienna-339648">wien.info</a>. Per i ristoranti di Vienna: <a href="https://bestinvienna.at/en/christmas-dinner-vienna/">bestinvienna.at</a>. I simboli €, €€ e €€€ sono una stima mia. Dove manca una conferma, la scheda lo dice. I posti liberi nei locali non si possono vedere da qui: vanno prenotati.</p>`;
function dayView(){
 const D=DAY[S.day],used=new Set(D.s.map(s=>s[3]));
 const nf=D.s.filter(s=>FT.ok(FT.key(S.day,s[0],s[3]))).length;
 const rest=FIL.filter(k=>k!="base").map(k=>[k,shown().filter(p=>inCat(p,k)&&!used.has(p.id)&&p.ci==D.ci)]).filter(g=>g[1].length);
 return `<h2>${D.t}</h2><p class="lead">${D.x}</p>${WX.slot("card:"+S.day)}<p class="pg"><progress max="${D.s.length}" value="${nf}"></progress><span>${nf?`${nf} di ${D.s.length} fatte`:"Toccate il cerchio di una tappa quando l'avete fatta"}</span></p><ol class="tl">`+D.s.map(([h,t,n,k])=>{
  const trip=k[0]=="@",p=trip?null:by[k],c=trip?"#444c5c":col(p);
  const f=FT.key(S.day,h,k);
  return `<li class="lr${FT.ok(f)?" fatto":""}"><time>${h}${p&&p.id!="bts"?WX.slot(`step:${p.ci},${S.day},${parseInt(h)}`,"span","wk"):""}</time>${ck(f,t,trip?"bus":p.i,c)}<button class="row" ${trip?`data-t="${k.slice(1)}"`:`data-p="${k}"`}><span><b>${t}${lkTappa(k)}</b>${lkNota(k,n)?`<small>${lkNota(k,n)}</small>`:""}${p&&p.b[0]=="si"&&!LK.ok(k)?`<span class="tag si">${p.b[2]||"Da prenotare"}</span>`:""}</span></button>${tkIc(k)}${bgTappa(k)}${bgHa(bgDi(k))||!p?"":mlink(p)}</li>`}).join("")+`</ol>`+
  (rest.length?`<h2>Alternative per oggi</h2>`+rest.map(([k,l])=>`<details class="alt" data-k="${k}"><summary><span class="ic" style="--c:${CAT[k].c}">${svg(CI[k])}</span>${CAT[k].n} <em>${l.length}</em></summary><ul>${l.map(p=>row(p)).join("")}</ul></details>`).join(""):"");
}
function allView(){
 const f=POI.filter(p=>p.c!="base"&&FT.ok(p.id));
 return `<h2>Meteo del viaggio</h2>${WX.slot("week")}<h2>Portatela con voi</h2><div data-s></div>${bgLista()}<details class="todo" open><summary>Da prenotare, in ordine di urgenza</summary><ul>${TODO.map(([k,t])=>`<li><input type="checkbox" id="td-${k}" ${LK.ok(k)?"checked":""} aria-label="Prenotato: ${t}"><button data-p="${k}">${t}</button><span class="lks">${lkIc(k)}</span></li>`).join("")}</ul></details>${f.length?`<details class="todo fatti"><summary>Già fatto o visto: ${f.length}</summary><ul>${f.map(p=>row(p)).join("")}</ul></details>`:""}<div class="acts"><button class="go" data-tab="list">Tutti i punti di interesse</button><button class="go" data-tab="near">Nei dintorni</button><button class="go alt3" data-read>Leggi tutto in una pagina</button><button class="go alt3" data-tema="1"></button></div>`;
}
/* riquadro del percorso da casa o dall'hotel */
function viaView(p){
 const v=VIE[p.id],k=via||viaBase(p);if(!v||!k)return"";
 const P=viaPassi(p,k),nota=viaNota(p),tr=viaTratta[p.id],o=by[p.ci=="W"?"hotel":"home"].p;
 const str=k=="w"?`<span class="vp">${svg("walk")}${metri(v.w[0])}</span>`:[`<span class="vp">${svg("walk")}${v.t.a[1]} min</span>`,...v.t.s.map(s=>`<span class="vp"><i class="mode" style="--c:${MODE[s[0]][1]}">${s[0][0]=="u"?s[0].toUpperCase():MODE[s[0]][0]}</i>${s[2]}</span>`),...(v.t.z?[`<span class="vp">${svg("walk")}${v.t.z[1]} min</span>`]:[])].join('<span class="vf" aria-hidden="true">›</span>');
 return `<section class="via" aria-label="Come arrivare"><div class="vh"><span>${daDove(p)}</span><b>${viaDur(p,k)}</b></div>
 ${v.w&&v.t?`<div class="vm" role="group" aria-label="Scegli come andare"><button data-via="t" aria-pressed="${k=="t"}">${p.ci=="W"?"Metro":"Mezzi"}, ${v.t.m} min</button><button data-via="w" aria-pressed="${k=="w"}">A piedi, ${v.w[1]} min</button></div>`:""}
 <div class="vs">${str}</div>${k=="t"?`<details class="vd" ${(passi??!mob.matches)?"open":""}><summary>Passaggi</summary><ol class="steps">${P.map(([m,a,b])=>`<li class="${m}" style="--c:${MODE[m][1]}"><b>${a}</b><span>${b}</span></li>`).join("")}</ol></details>`:/salita/.test(P[0][2])?`<p>${P[0][2].replace(/.*(in salita|l'ultimo)/,(m,a)=>a=="in salita"?"In salita":"L'ultimo")}</p>`:""}
 ${nota?`<p class="vn">${nota}</p>`:""}<div class="acts"><button data-zona>${zona?"Vedi il percorso":"Vedi la zona"}</button><a href="https://www.google.com/maps/dir/?api=1&amp;origin=${o[1]}%2C${o[0]}&amp;destination=${p.p[1]}%2C${p.p[0]}&amp;travelmode=${k=="w"?"walking":"transit"}" data-q="${gq(p)}" ${tgt}>Apri in Google Maps</a>${tr?`<button data-t="${tr[0]}">${tr[1]}</button>`:""}</div></section>`;
}
function poiView(p){
 return `<button class="back" data-back>${svg("back")}${S.tab=="near"?"Nei dintorni":S.tab=="list"?S.cat=="all"?"Tutti i punti":CAT[S.cat].n:S.day=="all"?"Panoramica del viaggio":"Programma di "+dl(S.day)}</button>
 <div class="dt"><span class="ic" style="--c:${col(p)}">${svg(p.i)}</span><div><h2>${p.n}</h2><small>${p.a}</small></div></div>
 ${p.c=="base"?lkBtn(p)&&`<div class="fr">${lkBtn(p)}</div>`:`<div class="fr">${lkBtn(p)}<button class="fb" role="checkbox" aria-checked="${FT.ok(p.id)}" data-f="${p.id}">${svg(FT.ok(p.id)?"ok":"plus")}${FT.ok(p.id)?"Fatto":"Segna come fatto"}</button>${etich(p)}${adesso(p)}</div>`}${bgScheda(p)}${daVoi(p)}${viaView(p)}${p.mo?`<p class="tip"><b>In mostra.</b> ${p.mo}.</p>`:""}<p>${p.t}</p>${p.k?`<p class="tip">${p.k}</p>`:""}${p.w?`<p class="wn">${p.w}</p>`:""}
 <dl>${p.h.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join("")}${p.e?`<dt>Prezzo</dt><dd>${p.e}</dd>`:""}${p.b[1]!="Metro"&&p.b[1]!="Fermata"?`<dt>Prenotazione</dt><dd>${LK.ok(p.id)&&!LK.gia(p)?"Prenotato, segnato da voi":p.b[1]}</dd>`:""}</dl>
 <div class="acts">${p.l.map(([n,u],i)=>`<a href="${u}" ${u[0]=="h"?tgt:""} ${i==0&&p.b[0]!="ok"&&!LK.ok(p.id)?'class="pri"':""}>${u[0]=="t"?"Tel. "+tele(u):n}</a>`).join("")}${p.x?"":`<a href="${gmap(p)}" data-q="${gq(p)}" ${tgt}>Google Maps</a><a href="${gdir(p)}" data-q="${gq(p)}" ${tgt}>Percorso da dove siete</a>`}</div>`;
}
/* ---------- nei dintorni: una sola lettura della posizione, mai un tracciamento ---------- */
const GP={p:null,acc:0,t:0,busy:false,err:""};
const gpsPref={get on(){try{return localStorage.getItem("viaggio-gps")=="1"}catch{return false}},set on(v){try{v?localStorage.setItem("viaggio-gps","1"):localStorage.removeItem("viaggio-gps")}catch{}}};
const metriTra=(a,b)=>Math.hypot((a[0]-b[0])*74230,(a[1]-b[1])*111200),centro={BA:[17.1077,48.1440],W:[16.3738,48.2083]};
/* città in cui siete, o null se siete a più di 25 km da entrambe */
const cittaDi=p=>["BA","W"].find(c=>metriTra(p,centro[c])<25000)||null;
const qui=()=>GP.p&&cittaDi(GP.p)==S.city?GP.p:null;
const cammino=m=>{const t=Math.max(1,Math.ceil(m*1.3/76));return t<=45?`circa ${t} min a piedi`:""};
const adessoOra=()=>{const t=new Date();return[oggi,t.getHours()*60+t.getMinutes()]};
const stato=p=>{if(!oggi)return["",""];const[d,m]=adessoOra(),x=ORE.ora(p,d,m);return x};
const adesso=p=>{const s=stato(p);return s[1]?`<span class="st ${s[0]}">${s[1]}</span>`:""};
const daVoi=p=>{if(!GP.p||p.x||cittaDi(GP.p)!=p.ci)return"";const m=metriTra(GP.p,p.p),c=cammino(m);return `<p class="dv">${svg("pin")}<span><b>A ${metri(m)} da voi</b> in linea d'aria${c?", "+c:""}</span></p>`};
/* posti della città per distanza: si = visitabili, no = oggi chiusi, finiti o in un altro giorno */
function vicini(){
 const o=qui()||by[S.city=="W"?"hotel":"home"].p,l=POI.filter(p=>p.ci==S.city&&p.c!="base"&&!p.x&&inCat(p,S.nc)&&tieni(p)).map(p=>[p,metriTra(o,p.p),stato(p)]).sort((a,b)=>a[1]-b[1]);
 return{si:l.filter(x=>x[2][0]!="no"),no:l.filter(x=>x[2][0]=="no")}}
let tutti=false;
function nearView(){
 const g=qui(),{si,no}=vicini(),r=([p,m,s])=>row(p,`<span class="qt" title="In linea d'aria">${svg("walk")}${metri(m)}</span>`,s),N=12,altra=GP.p&&!g&&cittaDi(GP.p);
 const ora=()=>{const t=new Date(GP.t);return t.getHours()+":"+String(t.getMinutes()).padStart(2,"0")},base=S.city=="W"?"dall'hotel":"da casa";
 const box=GP.busy?`<p role="status"><b>Cerco la posizione…</b> Se il telefono lo chiede, consentite l'accesso.</p>`
  :GP.p?`<p><b>${g?`Posizione delle ${ora()}`:altra?`Siete a ${altra=="W"?"Vienna":"Bratislava"}`:"Siete lontani da Bratislava e Vienna"}</b>${g?GP.acc>80?`, precisa a circa ${metri(GP.acc)}`:"":`: qui le distanze sono ${base}`}.</p><div><button data-gps="1">Aggiorna</button>${altra?`<button data-city="${altra}">Dove siete</button>`:""}<button data-gps="0">Disattiva</button></div>`
  :`<p>${GP.err?`<b>${GP.err}</b>`:"<b>Vedete cosa c'è intorno a voi.</b> La posizione si legge una volta quando aprite la pagina, resta sul telefono e non viene seguita."} Intanto le distanze sono ${base}.</p><div><button class="pri" data-gps="1">${GP.err?"Riprova":"Usa la mia posizione"}</button></div>`;
 return `<h2 class="solo">Nei dintorni</h2><div class="gps${g&&!GP.busy?" on":""}">${box}</div>${si.length?`<ul>${si.slice(0,tutti?999:N).map(r).join("")}</ul>`:`<p class="lead">${oggi?"Per oggi non c'è altro aperto in questa categoria.":"Nessun posto in questa categoria."}</p>`}${!tutti&&si.length>N?`<button class="go alt3 piu" data-piu>Mostra altri ${si.length-N}</button>`:""}${no.length?`<details class="alt" data-k="no"><summary>Chiusi o non oggi <em>${no.length}</em></summary><ul>${no.map(r).join("")}</ul></details>`:""}<p class="src">Le distanze sono in linea d'aria: a piedi la strada è più lunga di circa un terzo. L'apertura segue gli orari delle schede e l'ora del telefono.</p>`;
}
function gps(chiesto){
 if(GP.busy)return;const fine=e=>{GP.busy=false;GP.err=e||"";if(!e&&chiesto)gpsPref.on=true;
  if(!e&&S.tab=="near"&&!S.sel&&(chiesto||!GP.gia)){const c=cittaDi(GP.p);if(c)S.city=c}if(!e)GP.gia=true;
  gpsIcona();if(S.tab=="near"||S.sel){rifai();if(S.tab=="near"&&!S.sel)fit()}else paint()};
 if(!navigator.geolocation)return fine("Questo visualizzatore non dà la posizione: aprite il sito in Chrome o Safari.");
 GP.busy=true;gpsIcona();if(S.tab=="near"&&!S.sel)rifai();
 navigator.geolocation.getCurrentPosition(o=>{GP.p=[o.coords.longitude,o.coords.latitude];GP.acc=o.coords.accuracy||0;GP.t=Date.now();fine()},
  e=>{if(e.code==1)gpsPref.on=false;fine(e.code==1?"Posizione non consentita. Attivatela per questo sito nelle impostazioni del browser; da WhatsApp, aprite prima il sito in Chrome o Safari.":"Non trovo la posizione. Controllate che sia attiva sul telefono e riprovate, meglio all'aperto.")},
  {enableHighAccuracy:true,timeout:15000,maximumAge:30000});
}
const gpsIcona=()=>{const b=$("#gps"),t=GP.busy?"Cerco la posizione":"Nei dintorni: usa la mia posizione";b.setAttribute("aria-label",t);b.title=t;b.classList.toggle("on",!!GP.p);b.classList.toggle("busy",GP.busy)};
/* ridisegna senza perdere scorrimento e riquadri aperti */
function rifai(){const y=body.scrollTop,k=[...body.querySelectorAll("details[open]")].map(e=>e.dataset.k||e.className);render(true);for(const e of body.querySelectorAll("details"))if(!e.matches(".vd"))e.open=k.includes(e.dataset.k||e.className);body.scrollTop=y}
const CMP=`<table class="cmp"><thead><tr><th></th><th>61 + tram 9</th><th>Bolt o Uber</th></tr></thead><tbody><tr><th>In due</th><td>3,20 €, più i bagagli</td><td>12–15 €</td></tr><tr><th>Tempo</th><td>40–45 min</td><td>15–20 min</td></tr><tr><th>Cambi</th><td>1</td><td>nessuno</td></tr></tbody></table><p>Con bagaglio leggero prendete il 61. Con le valigie, o se il volo è in ritardo, Bolt costa circa 5 € in più a testa e vi lascia al portone.</p>`;
/* biglietto della metro: carrello accanto alla tappa, riquadro nella tratta */
const tkIc=k=>{const x=k[0]=="@"&&TKM[k.slice(1)];return x?`<a class="gm tkc${x[0]?"":" ha"}" href="${x[3]}" ${tgt} aria-label="${x[2]}: metro di Vienna" title="${x[1]}">${svg("cart")}</a>`:""};
const tkBox=id=>{const x=TKM[id];return x?`<div class="bg1 tkm">${svg("cart")}<span><b>${["Biglietto già coperto","Biglietto da comprare","Biglietto da controllare"][x[0]]}</b><small>${x[1]}</small></span><a href="${x[3]}" ${tgt}>${x[2]}</a></div>`:""};
function tripView(){
 return `<h2>Come vi spostate</h2><p class="lead">Toccate una tratta per vederla sulla mappa con cambi e orari.</p>`+TRIP.map(t=>{
  if(t.g)return `<h3>${t.g}</h3>`;
  const on=S.trip==t.id;
  return `<div class="trip ${on?"on":""}" id="tr-${t.id}"><button data-t="${t.id}" aria-expanded="${on}"><span class="bar">${t.seg.map(s=>`<i style="background:${MODE[s[1]][1]}"></i>`).join("")}</span><span><b>${t.n}</b><small>${t.q}</small></span></button>${on?`<ol class="steps">${t.s.map(([m,a,b])=>`<li class="${m}" style="--c:${MODE[m][1]}"><span class="mode" style="--c:${MODE[m][1]};color:#fff">${MODE[m][0]}</span><b>${a}</b><span>${b}</span></li>`).join("")}</ol>${tkBox(t.id)}<div class="acts"><a href="${gtrip(t)}" ${tgt}>Apri in Google Maps</a></div>${t.f?`<p class="tip">${t.f}</p>`:""}${t.cmp||t.id=="arr"||t.id=="dep"?CMP:""}<p style="height:12px"></p>`:""}</div>`}).join("")+
 `<h2>Biglietti in breve</h2><dl><dt>Bratislava 30 min</dt><dd>1,09 € app o carta; 1,20 € di carta</dd><dt>Bratislava 60 min</dt><dd>1,60 € app o carta; 1,80 € di carta</dd><dt>Bratislava 24 ore</dt><dd>4,85 € app; 5,40 € di carta</dd><dt>Vienna 24 ore, 2026</dt><dd>9,70 € digitale; 10,20 € di carta</dd><dt>Vienna 24 ore, 2027</dt><dd>10,10 € digitale; 10,60 € di carta</dd><dt>Vienna singolo, 2027</dt><dd>3,10 € digitale; 3,30 € di carta</dd></dl>
 <p class="src">Orari da <a href="https://imhd.sk/ba/linka/61">imhd.sk</a> e <a href="https://international.slovaklines.sk/">Slovak Lines</a>, validi per le vostre date. I tempi in metro e i prezzi di Bolt e Uber sono stime.</p>`;
}
function render(keep){
 for(const k of["poi","list","near","trip"])$("#t-"+k).setAttribute("aria-selected",S.tab==k);
 $("#cats").hidden=!["list","near"].includes(S.tab)||!!S.sel;
 $("#days").hidden=S.tab!="poi"||!!S.sel;
 if(S.tab=="poi")chips();if(S.tab=="list"||S.tab=="near")catBar();
 body.innerHTML=S.tab=="trip"?tripView():S.sel?poiView(by[S.sel]):S.tab=="list"?listView():S.tab=="near"?nearView():S.day=="all"?allView():dayView();
 if(!keep)body.scrollTop=0;if(WX.sito)WX.sito();temaIcona();
 document.querySelectorAll("#city button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.city==S.city));
 paint();
}
/* ---------- foglio mobile ---------- */
const H={lo:"34%",mid:"50%",hi:"92%"};let hs="mid";
const sheet=k=>{hs=k;$("#app").style.setProperty("--h",H[k])};
const pad=()=>mob.matches?{top:112,left:S.tab=="trip"?56:34,right:S.tab=="trip"?84:62,bottom:Math.round(innerHeight*(hs=="hi"?.54:parseFloat(H[hs])/100))+(S.tab=="trip"?48:24)}:{top:80,left:60,right:80,bottom:50};
{let y0,h0,mv;const g=[$("#grip"),$(".head")];
 for(const e of g){e.addEventListener("pointerdown",v=>{if(!mob.matches)return;y0=v.clientY;h0=panel.offsetHeight;mv=0});
 e.addEventListener("pointermove",v=>{if(y0==null)return;const d=y0-v.clientY;if(Math.abs(d)>6&&!mv){mv=1;panel.classList.add("drag");e.setPointerCapture(v.pointerId)}if(mv)$("#app").style.setProperty("--h",Math.max(110,Math.min(innerHeight*.94,h0+d))+"px")});
 const up=()=>{if(y0==null)return;y0=null;panel.classList.remove("drag");if(mv){const f=panel.offsetHeight/innerHeight;sheet(f<.44?"lo":f<.73?"mid":"hi")}};
 e.addEventListener("pointerup",up);e.addEventListener("pointercancel",up)}
 $("#grip").addEventListener("click",()=>{if(!mv)sheet(hs=="lo"?"mid":hs=="mid"?"hi":"lo")});}
/* ---------- eventi ---------- */
document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.p)pick(d.p);
 else if(d.lk){LK.metti(d.lk,!LK.ok(d.lk));rifai();const n=$(`[data-lk="${d.lk}"]`);if(n)n.focus({preventScroll:true})}
 else if(d.f){FT.cambia(d.f);const near=[...body.querySelectorAll("[data-f]")].indexOf(b),cl=b.className;rifai();const n=[...body.querySelectorAll(`[data-f="${d.f}"]`)].find(e=>e.className==cl)||body.querySelectorAll("[data-f]")[near];if(n)n.focus({preventScroll:true})}
 else if("hid" in d){S.hid=!S.hid;const x=$("#cats").scrollLeft;rifai();$("#cats").scrollLeft=x;const e=$("[data-hid]");if(e)e.focus({preventScroll:true});fit()}
 else if("piu" in d){tutti=true;rifai()}
 else if(d.gps=="0"){gpsPref.on=false;GP.p=null;gpsIcona();rifai();fit()}
 else if(d.gps){if(d.gps=="tab"&&(S.tab!="near"||S.sel)){S.tab="near";S.sel=was=null;tutti=false;$("#cats").scrollLeft=0;if(GP.p&&cittaDi(GP.p))S.city=cittaDi(GP.p);if(mob.matches&&hs=="hi")sheet("mid");render();fit();if(GP.p&&Date.now()-GP.t<6e4)return}gps(true)}
 else if("read" in d)leggi();
 else if("tema" in d)tema(dark()?"light":"dark");
 else if(d.via){via=d.via;zona=false;render(true);fit();$(`[data-via="${via}"]`).focus({preventScroll:true})}
 else if("zona" in d){zona=!zona;render(true);const p=by[S.sel];zona&&S.tab!="near"?go(p.p,Math.max(map?map.getZoom():16,S.sel=="devin"?14.5:16)):fit();$("[data-zona]").focus({preventScroll:true})}
 else if(d.t){S.tab="trip";S.sel=null;S.trip=d.t==S.trip&&b.closest(".trip.on")?null:d.t;if(S.trip)S.city=tb[S.trip].ci=="W"?"W":"BA";render(true);if(S.trip){const el=$("#tr-"+S.trip);body.scrollTop=el.offsetTop-body.offsetTop-8;if(mob.matches&&hs=="hi")sheet("mid")}fit()}
 else if(d.d&&b.closest("#read"))$("#g-"+d.d).scrollIntoView();
 else if(d.d){S.day=d.d;S.sel=null;if(d.d!="all")S.city=DAY[d.d].ci;render();fit()}
 else if(d.c&&S.tab=="near"){S.nc=d.c;tutti=false;const x=$("#cats").scrollLeft;render();$("#cats").scrollLeft=x;$(`#cats [data-c="${d.c}"]`).focus({preventScroll:true});fit()}
 else if(d.c){S.cat=d.c;if(!shown().some(p=>p.ci==S.city))S.city=S.city=="W"?"BA":"W";const x=$("#cats").scrollLeft;render();toCity();$("#cats").scrollLeft=x;b.isConnected||$(`#cats [data-c="${d.c}"]`).focus({preventScroll:true});fit()}
 else if("back" in d)back();
 else if(d.city){S.city=d.city;if(S.tab=="poi"&&S.day!="all"&&DAY[S.day].ci!=d.city)S.day="all";if(S.tab=="trip")S.trip=d.city=="W"?"hbf":"arr";S.sel=null;render();toCity();if(S.trip&&S.tab=="trip")body.scrollTop=$("#tr-"+S.trip).offsetTop-body.offsetTop-8;fit()}
 else if(d.tab){if(d.tab!="list")cerca=$("#cerca").value="";S.tab=d.tab;S.sel=was=null;tutti=false;$("#cats").scrollLeft=0;if(d.tab=="near"&&GP.p&&cittaDi(GP.p))S.city=cittaDi(GP.p);if(d.tab=="trip"&&(!S.trip||(tb[S.trip].ci=="W")!=(S.city=="W")))S.trip=S.city=="W"?"hbf":"arr";render();toCity();fit()}
 else if(d.z&&map)map[d.z=="+"?"zoomIn":"zoomOut"]();
});
document.addEventListener("change",e=>{if(e.target.id.startsWith("td-")){const k=e.target.id.slice(3);LK.metti(k,e.target.checked);rifai();const n=$("#td-"+k);if(n)n.focus({preventScroll:true})}});
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&S.sel&&!bgK)back()});
document.addEventListener("toggle",e=>{if(e.target.matches&&e.target.matches(".vd"))passi=e.target.open},true);
{const q=$("#cerca");let t=0;q.addEventListener("focus",()=>{if(mob.matches&&hs!="hi")sheet("hi")});q.addEventListener("keydown",e=>{if(e.key=="Enter"){q.blur();if(mob.matches)sheet("mid")}});
 q.addEventListener("input",()=>{cerca=q.value.trim();const l=shown();if(l.length&&!l.some(p=>p.ci==S.city))S.city=S.city=="W"?"BA":"W";render();clearTimeout(t);t=setTimeout(fit,250)})}
/* elenco: si parte dalla città che la mappa sta mostrando */
const toCity=()=>{const h=S.tab=="list"&&$("#l-"+S.city);if(h)body.scrollTop=h.previousElementSibling?h.offsetTop-body.offsetTop-8:0};
/* tornando dalla scheda si ritrova l'elenco dov'era */
let was=null;
function back(){S.sel=null;render();if(!was)return;for(const k of was.k){const e=$(`.alt[data-k="${k}"]`);if(e)e.open=true}body.scrollTop=was.y;was=null}
function pick(id){const p=by[id];if(!p)return;via=null;zona=S.tab=="near"&&!!GP.p&&cittaDi(GP.p)==p.ci;if(S.tab=="trip"){S.tab="list";S.cat="all";was=null}else if(!S.sel)was={y:body.scrollTop,k:[...document.querySelectorAll(".alt[open]")].map(e=>e.dataset.k)};S.sel=id;S.city=p.ci;if(mob.matches&&hs!="mid")sheet("mid");render();
 if(map&&VG.p[id])fit();else if(map&&!p.x)go(p.p,Math.max(map.getZoom(),id=="devin"?14.5:16))}
/* ---------- mappa: Leaflet + strade disegnate su canvas, senza WebGL ne' worker ---------- */
const mk={};let flags=[],lines=[],G=null,tiles=null,names=null;
const HOMEV={BA:[[17.0985,48.1368],[17.1172,48.1492]],W:[[16.3545,48.1995],[16.4150,48.2195]]};
/* fuori dal centro: non contano quando si inquadra una categoria */
const FAR=["bts","devin","schon","mk_sch","sbu"];
const ll=c=>[c[1],c[0]],anim=()=>!calm.matches;
function bounds(c){let a=180,b=90,x=-180,y=-90;for(const[u,v]of c){a=Math.min(a,u);b=Math.min(b,v);x=Math.max(x,u);y=Math.max(y,v)}return[[a,b],[x,y]]}
/* percorso da disegnare: [linea, mezzo, prima fermata, ultima fermata] */
function tratto(id){
 const g=VG.p[id];if(!g)return[];const k=via||viaBase(by[id]);if(k=="w")return[[g.w,"walk"]];
 const s=VIE[id].t.s,o=[[g.a,"walk"]];
 s.forEach((x,i)=>{let c;if(g.s){const[l,a,b]=g.s[i],q=VG.l[l].c.slice(Math.min(a,b),Math.max(a,b)).flat();c=a<b?q:q.reverse()}else c=R[{t9:"tram9_out",t61:"t61_out",b29:"b29"}[x[0]]].c;o.push([c,x[0],x[1],x[2]])});
 if(g.z)o.push([g.z,"walk"]);return o}
/* Leaflet ignora i cambi di vista mentre anima uno zoom: l'ultimo richiesto aspetta la fine */
let wait=null;
const later=f=>{if(!map._animatingZoom)return false;if(!wait)map.once("zoomend",()=>setTimeout(()=>{const g=wait;wait=null;g()}));wait=f;return true};
function fit(still){
 if(!map||later(fit))return;let b;
 if(S.sel&&zona&&S.tab=="near"&&GP.p)b=bounds([GP.p,by[S.sel].p]);
 else if(S.tab=="near"){const o=qui();b=bounds([o||by[S.city=="W"?"hotel":"home"].p,...vicini().si.slice(0,8).map(x=>x[0].p)])}
 else if(S.sel&&VG.p[S.sel]&&!zona)b=bounds([...tratto(S.sel).flatMap(t=>t[0]),by[S.sel].p]);
 else if(S.tab=="trip"&&S.trip)b=bounds(tb[S.trip].seg.flatMap(s=>R[s[0]].c));
 else if(S.tab=="poi"&&S.day!="all"){const D=DAY[S.day];b=bounds([...D.r.flatMap(r=>R[r].c),...D.s.filter(s=>s[3][0]!="@"&&!by[s[3]].x&&by[s[3]].ci==D.ci&&!["bts","devin",...(S.day=="2"?["hotel"]:[])].includes(s[3])).map(s=>by[s[3]].p)])}
 else if(S.tab=="list"&&(S.cat!="all"||cerca)){const l=shown().filter(p=>p.ci==S.city&&!p.x&&!FAR.includes(p.id));b=l.length?bounds(l.map(p=>p.p)):HOMEV[S.city]}
 else b=HOMEV[S.city];
 const q=pad();map.fitBounds([ll(b[0]),ll(b[1])],{paddingTopLeft:[q.left,q.top],paddingBottomRight:[q.right,q.bottom],maxZoom:16.5,animate:still!==true&&anim()});
}
function go(p,z){if(!map||later(()=>go(p,z)))return;const q=pad(),c=map.project(ll(p),z).subtract([(q.left-q.right)/2,(q.top-q.bottom)/2]);map.setView(map.unproject(c,z),z,{animate:anim()})}
const piccoli=()=>$("#mapc").classList.toggle("small",map.getZoom()<14.6||!!(S.sel&&VG.p[S.sel]&&!zona));
function paint(){
 if(!ready)return;
 const trip=S.tab=="trip"?tb[S.trip]:null,D=S.tab=="poi"&&S.day!="all"?DAY[S.day]:null;
 const keyset=new Set(trip?trip.pt.map(p=>p[0]):D?D.s.map(s=>s[3]):[]);
 const vis=new Set(S.tab=="trip"?[...POI.filter(p=>p.c=="base").map(p=>p.id),...keyset]:shown().map(p=>p.id));
 if(S.sel)vis.add(S.sel);if(D)for(const k of keyset)if(by[k])vis.add(k);
 const foc=!!(S.sel&&VG.p[S.sel]&&!zona);piccoli();
 names.list=[];
 for(const p of POI){const m=mk[p.id],e=m.getElement();e.classList.toggle("fatto",p.c!="base"&&FT.ok(p.id));const on=!p.x&&(foc?p.id==S.sel||p.id==(by[S.sel].ci=="W"?"hotel":"home"):vis.has(p.id));e.style.display=on?"":"none";e.classList.toggle("sel",S.sel==p.id);e.classList.toggle("key",keyset.has(p.id)||p.id=="home"||p.id=="hotel");m.setZIndexOffset(S.sel==p.id?90000:keyset.has(p.id)?50000:p.c=="base"?30000:20000);if(on&&!(trip&&keyset.has(p.id))&&(!foc||p.id==S.sel))names.list.push(p)}
 lines.forEach(l=>l.remove());lines=[];flags.forEach(f=>f.remove());flags=[];
 const k=dark(),add=(id,c,w)=>{const g=(Array.isArray(id)?[id]:R[id].m||[R[id].c]).map(a=>a.map(ll)),o={interactive:false,lineCap:"round",lineJoin:"round"};
  lines.push(L.polyline(g,{...o,color:k?"#0d1116":"#fff",weight:9,opacity:.9}).addTo(map));
  const top=L.polyline(g,{...o,color:c,weight:w?4:5.5,dashArray:w?"7 7":null,lineCap:w?"butt":"round"}).addTo(map);lines.push(top)};
 if(foc){const T=tratto(S.sel),q=[],fl=(c,t,a)=>flags.push(L.marker(ll(c),{interactive:false,keyboard:false,zIndexOffset:80000,icon:L.divIcon({className:"fl "+a,html:`<span class="flag">${t}</span>`,iconSize:[0,0]})}).addTo(map));
  for(const[c,m]of T){add(c,m=="walk"?(k?"#eef1f6":"#171b24"):MODE[m][1],m=="walk")}
  const C=T.filter(t=>t[2]);C.forEach((t,i)=>{const c=t[0],z=c[c.length-1];q.push([c[0],t[1]],[z,t[1]]);if(!i)fl(c[0],t[2],"f0");fl(z,(i<C.length-1?"Cambio: ":"")+t[3],"f0")});
  for(const[c,m]of q)lines.push(L.circleMarker(ll(c),{radius:6,color:MODE[m][1],weight:3,fillColor:"#fff",fillOpacity:1,interactive:false}).addTo(map))}
 else if(trip)for(const[id,m]of trip.seg)add(id,m=="walk"?(k?"#d5dbe5":"#444c5c"):MODE[m][1],m=="walk");
 else if(D)for(const id of D.r)add(id,k?"#ff8b98":"#a3162e",true);
 if(trip)for(const[id,t,a]of trip.pt)flags.push(L.marker(ll(by[id].p),{interactive:false,keyboard:false,zIndexOffset:80000,icon:L.divIcon({className:"fl "+(a||"t"),html:`<span class="flag">${t}</span>`,iconSize:[0,0]})}).addTo(map));
 if(io){io.forEach(l=>l.remove());io=null}
 if(GP.p){const l=ll(GP.p);io=[L.marker(l,{interactive:false,keyboard:false,zIndexOffset:70000,icon:L.divIcon({className:"io",html:"<i></i>",iconSize:[0,0]})}).addTo(map)];if(GP.acc>25&&GP.acc<3000)io.unshift(L.circle(l,{radius:GP.acc,interactive:false,color:"#2b7de9",weight:1,fillOpacity:.1}).addTo(map))}
 names.draw();posa();
}
let io=null;/* puntino «siete qui» */
const dark=()=>{const t=document.documentElement.dataset.theme;return t?t=="dark":matchMedia("(prefers-color-scheme:dark)").matches};
/* etichette delle fermate: sul primo lato libero da segnaposti e altre etichette */
function posa(){
 const F=S.sel?flags.filter(f=>f.getElement().classList.contains("f0")):[];if(!F.length)return;
 const sz=map.getSize(),pt=l=>map.latLngToContainerPoint(l),used=[],m=mob.matches;
 for(const id of[S.sel,by[S.sel].ci=="W"?"hotel":"home"]){const a=pt(ll(by[id].p));used.push([a.x-21,a.y-47,a.x+21,a.y+3])}
 const P=F.map(f=>pt(f.getLatLng()));P.forEach(a=>used.push([a.x-8,a.y-8,a.x+8,a.y+8]));
 used.push([sz.x-(m?58:64),0,sz.x,m?246:210]);
 const view=[4,m?64:4,sz.x-4,m?innerHeight*(1-parseFloat(H[hs])/100)-4:sz.y-24],hit=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));
 F.map((f,i)=>i).reverse().forEach(i=>{const s=F[i].getElement().firstChild,w=s.offsetWidth+4,h=s.offsetHeight+4,{x,y}=P[i];let best=null;
  [[-w/2,10],[-w/2,-10-h],[11,-h/2],[-11-w,-h/2],[6,9],[-6-w,9],[6,-9-h],[-6-w,-9-h],[24,-14-h],[-24-w,-14-h],[24,14],[-24-w,14],[-w/2,-52-h],[-w/2,34],[24,-h/2],[-24-w,-h/2],[-w/2,-72-h],[-w/2,56],[30,-46-h],[-30-w,-46-h],[30,40],[-30-w,40]].forEach(([dx,dy],k)=>{const b=[x+dx,y+dy,x+dx+w,y+dy+h],v=used.reduce((t,u,j)=>t+hit(b,u)*(j<2?4:1),0)+(w*h-hit(b,view))*3+k*.01;if(!best||v<best[0])best=[v,b,dx,dy]});
  used.push(best[1]);s.style.transform=`translate(${Math.round(best[2]+2)}px,${Math.round(best[3]+2)}px)`});
}
/* chiaro o scuro: segue il telefono finché non si sceglie; tornando alla scelta del telefono lo segue di nuovo */
const temaIcona=()=>document.querySelectorAll("[data-tema]").forEach(b=>{const k=dark(),t=k?"Modalità chiara":"Modalità scura";b.innerHTML=svg(k?"sun":"moon")+(b.dataset.tema?`<span>${t}</span>`:"");b.setAttribute("aria-label",t);b.title=t});
const tema=t=>{const e=document.documentElement,s=matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light";if(t==s)delete e.dataset.theme;else e.dataset.theme=t;try{t==s?localStorage.removeItem("viaggio-tema"):localStorage.setItem("viaggio-tema",t)}catch{}temaIcona()};
const PAL=k=>k?{bg:"#1a1f27",wa:"#17394d",gr:"#1f3029",wo:"#1c2f26",pl:"#262c36",bl:"#2a313c",blo:"#363f4c",r0:"#6b5a3a",r1:"#4d5666",r2:"#454d5b",r3:"#3c4451",r4:"#353c48",r5:"#3d4350",r8:"#454d5b",r9:"#3a424f",pt:"#4a5261",cs:"#12161c",tx:"#d5dbe5",hl:"#1a1f27",ra:"#4a5261",wt:"#7fb4cf",ap:"#343b48",nm:"#ffffff"}
 :{bg:"#f2f1ed",wa:"#a9d3e6",gr:"#d3e8c8",wo:"#c3dfb8",pl:"#fbf6ea",bl:"#e2ded6",blo:"#d0cac0",r0:"#f6c77d",r1:"#ffe3a6",r2:"#fff3cf",r3:"#ffffff",r4:"#ffffff",r5:"#fdf8ee",r8:"#e6d6ae",r9:"#dedbd3",pt:"#c9b9a4",cs:"#cfcabf",tx:"#3a3f49",hl:"#ffffff",ra:"#b9b7b4",wt:"#2f6f8f",ap:"#d3d0dc",nm:"#14181f"};
/* larghezza strade: [zoom minimo, zoom:larghezza ...] */
const WD={0:[7,8,1.2,12,3,16,12,18,26],1:[9,8,.5,12,2,16,11,18,26],2:[11,11,.6,13,2,16,9,18,22],3:[12,12,.6,14,2,16,8,18,20],4:[13,13,.5,15,3,16,6.5,18,18],5:[14,14,1,16,5,18,14],6:[15,15,.8,16,2.5,18,8],7:[15,15,.6,18,2.5],8:[8,8,.6,12,2],9:[10,9,.4,13,1.8]};
const wid=(k,z)=>{const a=WD[k];if(z<a[0])return 0;let i=1;if(z<=a[1])return a[2];while(i+2<a.length&&z>a[i+2])i+=2;if(i+2>=a.length)return a[i+1];const t=(z-a[i])/(a[i+2]-a[i]);return a[i+1]+(a[i+3]-a[i+1])*t*(1+t)/2};
const N=8192;/* celle dell'indice, in frazioni di mondo */
const mx=X=>(X/1e5+180)/360,my=Y=>{const s=Math.sin(Y/1e5*Math.PI/180);return .5-Math.log((1+s)/(1-s))/(4*Math.PI)};
function geom(parts){const o=[];let a=9,b=9,c=-9,d=-9;for(const q of parts){const f=new Float64Array(q.length);let x=0,y=0;for(let i=0;i<q.length;i+=2){x+=q[i];y+=q[i+1];const u=mx(x),v=my(y);f[i]=u;f[i+1]=v;if(u<a)a=u;if(v<b)b=v;if(u>c)c=u;if(v>d)d=v}o.push(f)}return{g:o,b:[a,b,c,d]}}
function layer(feats){const ix=new Map(),big=[];feats.forEach((f,n)=>{f.n=n;const[a,b,c,d]=f.b,x0=Math.floor(a*N),x1=Math.floor(c*N),y0=Math.floor(b*N),y1=Math.floor(d*N);if((x1-x0+1)*(y1-y0+1)>60){big.push(f);return}for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){const k=x*N+y;let l=ix.get(k);l?l.push(f):ix.set(k,[f])}});
 return{q(a,b,c,d){const x0=Math.floor(a*N),x1=Math.floor(c*N),y0=Math.floor(b*N),y1=Math.floor(d*N),hit=f=>f.b[0]<=c&&f.b[2]>=a&&f.b[1]<=d&&f.b[3]>=b;if((x1-x0+1)*(y1-y0+1)>200)return feats.filter(hit);const s=new Set(big.filter(hit));for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){const l=ix.get(x*N+y);if(l)for(const f of l)if(hit(f))s.add(f)}return[...s].sort((p,q)=>p.n-q.n)}}}
function trace(c,f,s,ox,oy){for(const g of f.g){c.moveTo(g[0]*s-ox,g[1]*s-oy);for(let i=2;i<g.length;i+=2)c.lineTo(g[i]*s-ox,g[i+1]*s-oy)}}
function drawTile(cv,X,Y,z,T){
 const dpr=Math.min(2,window.devicePixelRatio||1);cv.width=cv.height=T*dpr;const c=cv.getContext("2d"),C=PAL(dark()),s=256*2**z,ox=X*T,oy=Y*T,m=16;c.scale(dpr,dpr);
 c.fillStyle=C.bg;c.fillRect(0,0,T,T);const q=[(ox-m)/s,(oy-m)/s,(ox+T+m)/s,(oy+T+m)/s];
 const fill=(l,col,f)=>{c.fillStyle=col;c.beginPath();for(const x of G[l].q(...q))if(!f||f(x))trace(c,x,s,ox,oy);c.fill("evenodd")};
 const each=(l,col,f)=>{c.fillStyle=col;for(const x of G[l].q(...q))if(f(x)){c.beginPath();trace(c,x,s,ox,oy);c.fill("evenodd")}};
 each("green",C.gr,x=>x.k!=1);each("green",C.wo,x=>x.k==1);if(z>=11)each("airport",C.ap,()=>1);if(z>=14)each("plaza",C.pl,()=>1);each("water",C.wa,()=>1);
 if(z>=14){c.lineWidth=.7;c.strokeStyle=C.blo;c.fillStyle=C.bl;for(const x of G.bld.q(...q)){c.beginPath();trace(c,x,s,ox,oy);c.fill("evenodd");c.stroke()}}
 c.lineCap="round";c.lineJoin="round";const by2={};for(const x of G.road.q(...q))(by2[x.k]=by2[x.k]||[]).push(x);
 const str=(k,col,add,t)=>{const w=wid(k,z),l=by2[k];if(!w||!l)return;c.strokeStyle=col;c.lineWidth=w+add;for(const u of t?[0,1]:[0]){c.globalAlpha=u?.38:1;c.beginPath();for(const x of l)if(!t||x.t==u)trace(c,x,s,ox,oy);c.stroke()}c.globalAlpha=1};
 if(z>=15){c.setLineDash([3,2.5]);str(7,C.pt,0);c.setLineDash([])}
 const rail=(k,w)=>{c.strokeStyle=C.ra;c.lineWidth=w;c.beginPath();for(const x of G.rail.q(...q))if(x.k==k)trace(c,x,s,ox,oy);c.stroke()};
 if(z>=11)rail(1,z>14?1.8:1);
 for(const k of[6,5,4,3,2,1,0])if(z>=WD[k][0]+(k>3?1:0))str(k,C.cs,wid(k,z)>2?1.8:.8,1);
 for(const k of[9,8,6,5,4,3,2,1,0])str(k,C["r"+(k==6?4:k)],0,1);
 if(z>=14)rail(0,z>15?1.3:.8);
}
/* nomi: un solo canvas sopra la mappa, ridisegnato a fine movimento */
function makeNames(){
 const cv=L.DomUtil.create("canvas","leaflet-zoom-hide");cv.style.pointerEvents="none";map.createPane("nomi").style.zIndex=350;map.getPane("nomi").style.pointerEvents="none";map.getPane("nomi").appendChild(cv);
 const F='"Hanken Grotesk Variable",system-ui,sans-serif',o={list:[],draw(){
  const z=map.getZoom(),sz=map.getSize(),M=Math.round(Math.min(160,sz.x*.25)),w=sz.x+2*M,h=sz.y+2*M,dpr=Math.min(2,window.devicePixelRatio||1),C=PAL(dark());
  const tl=map.containerPointToLayerPoint([-M,-M]),o0=map.getPixelOrigin().add(tl);L.DomUtil.setPosition(cv,tl);cv.width=w*dpr;cv.height=h*dpr;cv.style.width=w+"px";cv.style.height=h+"px";
  const c=cv.getContext("2d"),s=256*2**z,ox=o0.x,oy=o0.y;c.scale(dpr,dpr);c.textAlign="center";c.textBaseline="middle";c.lineJoin="round";
  const used=[],free=b=>{for(const u of used)if(b[0]<u[2]&&b[2]>u[0]&&b[1]<u[3]&&b[3]>u[1])return false;used.push(b);return true};
  const put=(t,x,y,a,col,hl,lw)=>{c.save();c.translate(x,y);c.rotate(a);c.strokeStyle=hl;c.lineWidth=lw;c.strokeText(t,0,0);c.fillStyle=col;c.fillText(t,0,0);c.restore()};
  const pin=z<14.6;for(const p of o.list){const x=mx(p.p[0]*1e5)*s-ox,y=my(p.p[1]*1e5)*s-oy;used.push(pin?[x-9,y-9,x+9,y+9]:[x-19,y-45,x+19,y+2])}
  if(z>=15.4){c.font="600 13.5px "+F;for(const p of o.list){const x=mx(p.p[0]*1e5)*s-ox,y=my(p.p[1]*1e5)*s-oy,W=[];let l="";for(const t of p.n.replace(/ \(.*\)/,"").split(" ")){if(l&&c.measureText(l+" "+t).width>120){W.push(l);l=t}else l=l?l+" "+t:t}W.push(l);const mw=Math.max(...W.map(t=>c.measureText(t).width));if(free([x-mw/2-2,y+3,x+mw/2+2,y+5+W.length*16]))W.forEach((t,i)=>put(t,x,y+12+i*16,0,C.nm,C.hl,4))}}
  for(const[n,X,Y,t]of LB){const x=mx(X*1e5)*s-ox,y=my(Y*1e5)*s-oy;if(x<0||y<0||x>w||y>h)continue;if(t=="c"?z>11.6:z<12.5)continue;c.font=(t=="c"?"700 20px ":"500 15px ")+F;const m=c.measureText(n).width/2;if(free([x-m,y-11,x+m,y+11]))put(n,x,y,0,t=="c"?C.tx:C.wt,t=="c"?C.hl:C.wa,t=="c"?5:2.5)}
  const lab=[];for(const x of G.road.q(ox/s,oy/s,(ox+w)/s,(oy+h)/s))if(x.nm&&z>=[13,13,13,14,15,15][x.k])lab.push(x);lab.sort((a,b)=>a.k-b.k);const seen={};
  for(const f of lab){const fs=Math.min(16,11.5+Math.max(0,z-14)*1.1)+(f.k<3?1:0);c.font="500 "+fs.toFixed(1)+"px "+F;const tw=c.measureText(f.nm).width;
   for(const g of f.g){let best=null,i=0;const n=g.length/2,px=k=>g[2*k]*s-ox,py=k=>g[2*k+1]*s-oy;
    while(i<n-1){let j=i+1,L0=Math.hypot(px(j)-px(i),py(j)-py(i)),a=Math.atan2(py(j)-py(i),px(j)-px(i));while(j<n-1){const b=Math.atan2(py(j+1)-py(j),px(j+1)-px(j)),l=Math.hypot(px(j+1)-px(j),py(j+1)-py(j));let d=Math.abs(b-a);if(d>Math.PI)d=2*Math.PI-d;if(d>.32&&l>3)break;L0+=l;j++}
     /* parte del tratto visibile */let x0=px(i),y0=py(i),x1=px(j),y1=py(j);const D=Math.hypot(x1-x0,y1-y0);if(D>tw+8){const cx=[],K=Math.ceil(D/(tw*.6));for(let k=1;k<K;k++){const X=x0+(x1-x0)*k/K,Y=y0+(y1-y0)*k/K;if(X>tw/3&&X<w-tw/3&&Y>8&&Y<h-8)cx.push([X,Y,Math.atan2(y1-y0,x1-x0),D,Math.abs(X-w/2)+Math.abs(Y-h/2)])}for(const q of cx)if(!best||q[4]<best[4])best=q}i=j}
    if(!best)continue;let[X,Y,a]=best;if(a>Math.PI/2)a-=Math.PI;if(a<=-Math.PI/2)a+=Math.PI;const pv=seen[f.nm]||(seen[f.nm]=[]);if(pv.some(p=>Math.hypot(p[0]-X,p[1]-Y)<340))continue;
    const bw=Math.abs(Math.cos(a))*tw/2+Math.abs(Math.sin(a))*fs/2,bh=Math.abs(Math.sin(a))*tw/2+Math.abs(Math.cos(a))*fs/2,K=Math.max(1,Math.round(tw/22)),bx=[];for(let k=0;k<=K;k++){const t=(k/K-.5)*tw,u=X+Math.cos(a)*t,v=Y+Math.sin(a)*t;bx.push([u-fs*.6,v-fs*.6,u+fs*.6,v+fs*.6])}
    if(bx.some(b=>used.some(u=>b[0]<u[2]&&b[2]>u[0]&&b[1]<u[3]&&b[3]>u[1])))continue;used.push(...bx);pv.push([X,Y]);put(f.nm,X,Y,a,C.tx,C.hl,3.2)}}
 }};return o}
const LB=[["Bratislava",17.1077,48.1486,"c"],["Vienna",16.3738,48.2083,"c"],["Danubio",17.0960,48.1383,"w"],["Danubio",17.1240,48.1375,"w"],["Danubio",16.4180,48.2250,"w"],["Canale del Danubio",16.3835,48.2125,"w"]];
function boot(){
 const raw=atob($("#mapdata").textContent.trim()),bin=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bin[i]=raw.charCodeAt(i);
 const M=JSON.parse(fflate.strFromU8(fflate.gunzipSync(bin)));
 VG=M.vie;R=M.routes;for(const k in R)R[k].c=R[k].c||R[k].m.flat();
 const f=(p,o)=>Object.assign(geom(p),o);
 G={road:layer(M.roads.map(([k,n,t,c])=>f([c],{k,t,nm:M.names[n]}))),rail:layer(M.rail.map(([k,c])=>f([c],{k}))),water:layer(M.water.map(r=>f(r))),green:layer(M.green.map(([k,r])=>f(r,{k}))),plaza:layer(M.plaza.map(r=>f(r))),airport:layer(M.airport.map(r=>f(r))),bld:layer(M.bld.map(r=>f(r)))};
 map=L.map("mapc",{zoomControl:false,minZoom:7,maxZoom:18,zoomSnap:.5,zoomDelta:1,wheelPxPerZoomLevel:90,maxBounds:[[46.8,14.4],[49.5,19.2]],maxBoundsViscosity:.6,bounceAtZoomLimits:false,fadeAnimation:false,zoomAnimation:anim(),renderer:L.svg({padding:.6})});
 map.attributionControl.setPrefix(false).addAttribution("© OpenStreetMap, Overture Maps");
 const Q=L.GridLayer.extend({createTile(c){const e=document.createElement("canvas");drawTile(e,c.x,c.y,c.z,256);return e}});
 map.setView([48.143,17.108],14,{animate:false});
 tiles=new Q({tileSize:256,minZoom:7,maxZoom:18,keepBuffer:3,updateWhenIdle:false,updateWhenZooming:false}).addTo(map);names=makeNames();
 const zc=piccoli;map.on("zoomend",zc);
 for(const p of POI){const m=mk[p.id]=L.marker(ll(p.p),{title:p.n,alt:p.n,riseOnHover:true,icon:L.divIcon({className:"pin "+p.c,html:`<span class="bd"></span>${svg(p.i)}`,iconSize:null})}).addTo(map);const e=m.getElement();e.style.setProperty("--c",col(p));e.dataset.pin=p.id;e.setAttribute("aria-label",p.n);m.on("click",()=>pick(p.id))}
 ready=true;$("#load").hidden=true;zc();paint();fit(true);if(S.sel&&!by[S.sel].x&&!VG.p[S.sel])go(by[S.sel].p,16);map.on("moveend",()=>{names.draw();posa()});names.draw();document.documentElement.dataset.map="ok";
 if(document.fonts&&document.fonts.load)document.fonts.load('500 14px "Hanken Grotesk Variable"',"Suché mýto").then(()=>names.draw(),()=>{});
 const re=()=>{tiles.redraw();paint();temaIcona()},dq=matchMedia("(prefers-color-scheme:dark)");dq.addEventListener?dq.addEventListener("change",re):dq.addListener(re);
 const th=new MutationObserver(re);th.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
 addEventListener("resize",()=>map.invalidateSize({animate:false}));
}
/* l'anteprima di WhatsApp blocca i link: se dopo il tocco siamo ancora qui, si offre la copia */
{const H=$("#help"),I=$("#help-u"),M=$("#help-m");let T=0,q="";
 const copy=async(t,ok)=>{let done=false;try{await navigator.clipboard.writeText(t);done=true}catch{I.value=t;I.focus();I.select();I.setSelectionRange(0,t.length);try{done=document.execCommand("copy")}catch{}}M.textContent=done?ok:"Copia bloccata: tenete premuto sul testo qui sotto e copiatelo.";I.value=t};
 document.addEventListener("click",e=>{const a=e.target.closest("a[href]");if(!a||a.target||a.closest("#help")||a.hasAttribute("download")||a.getAttribute("href")[0]=="#")return;clearTimeout(T);
  T=setTimeout(()=>{if(document.hidden)return;const tel=a.protocol=="tel:";q=a.dataset.q||"";I.value=I.dataset.u=tel?a.href.slice(4):a.href;$("#help-q").hidden=!q;$("#help-l").textContent=tel?"Copia numero":"Copia link";M.textContent=tel?"Se la chiamata non parte, copiate il numero.":q?"Copiate il nome e incollatelo nell'app Google Maps, oppure aprite il link in Chrome o Safari.":"Copiate il link e apritelo in Chrome o Safari.";H.hidden=false},1200)});
 $("#help-q").onclick=()=>copy(q,"Nome copiato. Incollatelo nella ricerca di Google Maps.");
 $("#help-l").onclick=()=>copy(I.dataset.u,"Copiato.");
 $("#help-x").onclick=()=>{H.hidden=true};
 document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(T);H.hidden=true}});addEventListener("pagehide",()=>{clearTimeout(T);H.hidden=true});}
/* tornando da un link si ritrova la scheda che si stava leggendo */
try{const o=JSON.parse(sessionStorage.getItem("viaggio-vista")||"null");if(o&&(o.day=="all"||DAY[o.day])&&(!o.sel||by[o.sel])&&(!o.trip||tb[o.trip])&&["BA","W"].includes(o.city)&&["poi","list","near","trip"].includes(o.tab)&&[o.cat||"all",o.nc||"all"].every(k=>k=="all"||FIL.includes(k)))Object.assign(S,o)}catch{}
addEventListener("pagehide",()=>{try{sessionStorage.setItem("viaggio-vista",JSON.stringify(S))}catch{}});
/* durante il viaggio si apre sul giorno di oggi */
const oggi=(()=>{const t=new Date(),d=String(t.getDate()),m=t.getMonth(),y=t.getFullYear();return DAY[d]&&((y==2026&&m==11&&+d>28)||(y==2027&&m==0&&+d<5))?d:null})();
try{if(oggi&&!sessionStorage.getItem("viaggio-vista")){S.day=oggi;S.city=DAY[oggi].ci}}catch{}
const root=document.documentElement;
const leggi=()=>{root.classList.add("read");const g=oggi&&$("#g-"+oggi);g?g.scrollIntoView():scrollTo(0,0)};
$("#read-off").onclick=()=>{root.classList.remove("read");scrollTo(0,0);if(map){map.invalidateSize({animate:false});fit(true)}};
/* meteo: dati salvati subito, poi aggiornamento all'apertura, al ritorno sulla pagina e ogni 15 minuti */
const wxFill=()=>document.querySelectorAll("[data-w]").forEach(e=>{e.innerHTML=WX.html(e.dataset.w)});
{const rd=f=>{try{const o=JSON.parse(f());return WX.ok(o)?o:null}catch{return null}},a=rd(()=>$("#wx0").textContent),b=rd(()=>localStorage.getItem("viaggio-meteo"));WX.data=a&&b?(a.t>b.t?a:b):a||b;WX.day=oggi}
async function wxLoad(){
 if(WX.busy)return;WX.busy=true;wxFill();
 const get=async u=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),10000);try{const r=await fetch(u,{signal:c.signal,referrerPolicy:"no-referrer",credentials:"omit"});if(!r.ok)throw Error(r.status);return await r.json()}finally{clearTimeout(t)}};
 try{let o;try{o=WX.parse(await get(WX.URL),Date.now())}catch{o=WX.parse2(await Promise.all(WX.URL2.map(get)),Date.now(),WX.data)}
  WX.data=o;WX.fail=false;try{localStorage.setItem("viaggio-meteo",JSON.stringify(o))}catch{}}
 catch{WX.fail=true}
 WX.busy=false;wxFill()}
const wxOld=()=>{if(!document.hidden&&(!WX.data||WX.fail||Date.now()-WX.data.t>8e5))wxLoad()};
document.addEventListener("click",e=>{if(e.target.closest("[data-wx]"))wxLoad()});
document.addEventListener("visibilitychange",wxOld);addEventListener("online",wxOld);setInterval(wxOld,9e5);
render();wxFill();temaIcona();gpsIcona();root.dataset.app="ok";wxLoad();
/* posizione: solo se già attivata, una lettura all'apertura e una quando si riapre la pagina dopo più di 10 minuti */
if(gpsPref.on)gps();
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&gpsPref.on&&!GP.busy&&Date.now()-GP.t>6e5)gps()});
/*SITO*/
setTimeout(()=>{try{boot()}catch(e){console.error(e);const l=$("#load");l.hidden=false;l.classList.add("err");l.textContent="La mappa non si carica in questo visualizzatore. Le schede funzionano lo stesso; con «Leggi tutto» trovate anche le mappe come immagini."}},30)
}
