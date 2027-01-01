/* ---------- come arrivare da casa o dall'hotel: tempi calcolati da mappa/vie.py ---------- */
const VIE=/*VIE*/;
const daDove=p=>p.ci=="W"?"Dall'hotel":"Da casa";
/* di base i mezzi solo se fanno risparmiare almeno 5 minuti */
const viaBase=p=>{const v=VIE[p.id];return !v?null:v.t&&(!v.w||v.w[1]-v.t.m>=5)?"t":"w"};
const viaMin=(p,k)=>k=="t"?VIE[p.id].t.m:VIE[p.id].w[1];
const viaDur=(p,k)=>k=="t"?`circa ${viaMin(p,k)} min`:`${viaMin(p,k)} min a piedi`;
const metri=m=>m<950?`${Math.max(10,Math.round(m/10)*10)} m`:`${(m/1000).toFixed(1).replace(".",",")} km`;
const viaPassi=(p,k)=>{const v=VIE[p.id],min=n=>n==1?"1 minuto":n+" minuti";
 if(k=="w")return[["walk","A piedi",`${metri(v.w[0])}, circa ${min(v.w[1])}${{slavin:", in salita",castle:", con l'ultimo tratto in salita"}[p.id]||""}.`]];
 const{s,a,z}=v.t;
 return[["walk",`Fino a ${p.ci=="W"?"U2 ":""}${s[0][1]}`,`${metri(a[0])}, ${min(a[1])}.`],
 ...s.map(([l,da,al,v,t,n],i)=>[l,`${{t9:"Tram 9",b29:"Bus 29",t61:"Filobus 61"}[l]||l.toUpperCase()} verso ${v}`,`${n?`${n} ${n==1?"fermata":"fermate"}, `:""}circa ${min(t)}. ${i<s.length-1?`Cambiate a ${al}.`:v==al?`Scendete al capolinea, ${al}.`:`Scendete a ${al}.`}`]),
 ...(z?[["walk","A piedi fino all'arrivo",`${metri(z[0])}, ${min(z[1])}.`]]:[])]};
const viaNota=p=>{const v=VIE[p.id];return p.id=="nye"?"La sera del 31 la stazione Stephansplatz è chiusa dalle 21 circa: per questo si scende a Schwedenplatz.":v&&v.t&&p.d.includes("31")&&v.t.s.some(s=>s[2]=="Stephansplatz")?"La sera del 31, dalle 21 circa, Stephansplatz è chiusa: scendete a Schwedenplatz, una fermata prima.":""};
/* tratte del programma che partono da un altro punto o hanno orari precisi */
const viaTratta={bts:["dep","Orari di tram e filobus"],devin:["devin","Orari del bus 29"],schon:["sch","Il 2 gennaio partite dal Naschmarkt"],mk_sch:["sch","Il 2 gennaio partite dal Naschmarkt"],nasch:["naschd","Il 2 gennaio arrivate dalla Hofburg"],sisi:["hofb","Il 2 gennaio partite da Wien Hbf"],belv:["belvd","Il 1° gennaio partite da Rathausplatz"],genesis:["gen","Il 1° gennaio partite dal Belvedere"]};
