/* ---------- orari del giorno, letti dalle etichette di h in data.js ---------- */
const ORE=(()=>{
 const SG=["lun","mar","mer","gio","ven","sab","dom"],sg=t=>SG.indexOf(t.slice(0,3)),num=(n,m)=>m=="dic"?+n:31+ +n,gg=d=>+d>20?+d:31+ +d;
 /* quanto l'etichetta riguarda il giorno: 3 data, 2 giorno della settimana, 1 sempre, 0 non si sa, -1 altro giorno */
 const vale=(lab,d)=>{const l=lab.toLowerCase(),q=gg(d),w=sg(DAY[d].w);let dt=false,wk=false,m;
  if(m=l.match(/dal (\d+) (dic|gen)\w* al (\d+) (dic|gen)/))return q>=num(m[1],m[2])&&q<=num(m[3],m[4])?3:-1;
  if(m=l.match(/fino al (\d+) (dic|gen)/))return q<=num(m[1],m[2])?3:-1;
  const T=[...l.matchAll(/(\d+)(?:–(\d+))?|\b(dic|gen)/g)];
  for(let i=0;i<T.length;i++){if(T[i][3])continue;const k=T.slice(i).find(t=>t[3]);if(!k)continue;dt=true;const a=num(T[i][1],k[3]),b=T[i][2]?num(T[i][2],k[3]):a;if(q>=a&&q<=b)return 3}
  if(!dt||/ e lun/.test(l)){if(m=l.match(/\b(lun|mar|mer|gio|ven|sab|dom)–(lun|mar|mer|gio|ven|sab|dom)/)){wk=true;const a=sg(m[1]),b=sg(m[2]);if(a<=b?w>=a&&w<=b:w>=a||w<=b)return 2}
   else for(const x of l.matchAll(/\b(lunedì|martedì|mercoledì|giovedì|venerdì|sabato|domenica|lun|mar|mer|gio|ven|sab|dom)(?![a-zì])/g)){wk=true;if(sg(x[1])==w)return 2}}
  return dt||wk?-1:/ogni giorno|tutti i giorni|sempre|altri giorni|^esterno|^palazzo$|^duomo$|in inverno/.test(l)?1:0};
 const min=(h,m)=>+h*60+ +(m||0);
 const fasce=t=>{const x=t.replace(/ultim[oi] [^,;]*|cucina [^,;]*/g,""),o=[];let m;
  for(const r of x.matchAll(/(\d+)(?::(\d\d))?–(\d+)(?::(\d\d))?/g)){const a=min(r[1],r[2]);let b=min(r[3],r[4]);if(b<=a)b+=1440;o.push([a,b])}
  if(!o.length&&(m=x.match(/dalle (\d+)(?::(\d\d))?(?: alle (\d+)(?::(\d\d))?)?/)))o.push([min(m[1],m[2]),m[3]?min(m[3],m[4]):null]);
  else if(!o.length&&(m=x.match(/fino alle (\d+)(?::(\d\d))?/)))o.push([null,min(m[1],m[2])]);
  return o};
 /* {t: testo, f: fasce in minuti, no: chiuso} oppure null se non si sa */
 const di=(p,d)=>{if(p.c=="eve"&&!p.d.includes(d))return{t:"non oggi",f:[],no:1};
  const V=p.h.map(h=>[vale(h[0],d),h]).filter(v=>v[0]>0);if(!V.length)return p.h.some(h=>/fino al \d/i.test(h[0])&&vale(h[0],d)<0)?{t:"chiuso",f:[],no:1}:null;const k=Math.max(...V.map(v=>v[0])),l=V.filter(v=>v[0]==k).map(v=>v[1]);
  const t=l.map(x=>x[1]).join("; "),f=l.flatMap(x=>fasce(x[1]));
  if(!f.length&&/chius|nessuna vendita/i.test(t))return{t,f,no:1};if(k==1&&!f.length&&/sempre/i.test(l.map(x=>x.join(" ")).join()))return{t:"sempre aperto",f:[[0,1440]],sempre:1};return{t,f}};
 const hh=m=>{m%=1440;const r=m%60;return Math.floor(m/60)+(r?":"+String(r).padStart(2,"0"):"")},alle=m=>m%1440==0?"a mezzanotte":Math.floor(m%1440/60)==1?"all'"+hh(m):"alle "+hh(m);
 /* stato adesso: [ok|poi|no|"", testo] */
 const ora=(p,d,m)=>{const i=GG.indexOf(d),ieri=i>0?di(p,GG[i-1]):null,o=di(p,d);
  if(ieri&&m<360){const x=ieri.f.find(f=>f[1]>1440&&f[1]-1440>m);if(x&&!ieri.sempre)return["ok","Aperto, chiude "+alle(x[1])]}
  if(!o)return["",""];if(o.no)return["no",/^chius/i.test(o.t)?"Oggi chiuso":o.t=="non oggi"?"Non oggi":"Oggi: "+o.t];if(o.sempre)return["ok","Sempre aperto"];
  if(!o.f.length)return["","Oggi: "+o.t];
  for(const[a,b]of o.f){if((a==null||m>=a)&&(b==null||m<b))return a==null?["ok","Oggi fino "+alle(b)]:b==null?["ok","Oggi dalle "+hh(a)]:["ok",(p.c=="eve"?"In corso, finisce ":"Aperto, chiude ")+alle(b)]}
  const n=o.f.filter(f=>f[0]!=null&&f[0]>m).sort((x,y)=>x[0]-y[0])[0];
  return n?["poi",(p.c=="eve"?"Inizia ":"Apre ")+alle(n[0])]:["no",p.c=="eve"?"Finito per oggi":"Per oggi ha chiuso"]};
 return{di,ora}})();
