/* ---------- biglietti: immagini o PDF salvati solo su questo dispositivo (IndexedDB), mai inviati ---------- */
const BG={m:{},err:"",ok:false};
const bgDb=()=>new Promise((s,n)=>{let r;try{r=indexedDB.open("viaggio-biglietti",1)}catch(e){return n(e)}if(!r)return n(Error("no"));r.onupgradeneeded=()=>r.result.createObjectStore("b",{keyPath:"id",autoIncrement:true});r.onsuccess=()=>s(r.result);r.onerror=()=>n(r.error);r.onblocked=()=>n(Error("no"))});
const bgOp=async(modo,f)=>{const d=await bgDb();try{return await new Promise((s,n)=>{const t=d.transaction("b",modo),q=f(t.objectStore("b"));t.oncomplete=()=>s(q&&q.result);t.onerror=t.onabort=()=>n(t.error)})}finally{d.close()}};
const bgHa=k=>!!(BG.m[k]&&BG.m[k].length);
const bgMetti=x=>{(BG.m[x.k]=BG.m[x.k]||[]).push({id:x.id,pdf:x.t=="application/pdf",u:URL.createObjectURL(new Blob([x.d],{type:x.t}))})};
async function bgLeggi(){try{const l=await bgOp("readonly",o=>o.getAll());for(const a of Object.values(BG.m))for(const x of a)URL.revokeObjectURL(x.u);BG.m={};l.forEach(bgMetti);BG.ok=true}catch{BG.err="Questo visualizzatore non può salvare i biglietti: aprite il sito in Chrome o Safari."}}
const bgNome=k=>(BIGL.find(b=>b[0]==k)||[0,by[k].n])[1];
const bgPiu=(k,t,c)=>BG.err?"":`<label class="${c||""}">${t}<input type="file" accept="image/*,application/pdf" multiple data-bk="${k}" aria-label="${t}: ${bgNome(k)}"></label>`;
/* tappa del programma: k può essere un posto o la tratta in pullman */
const bgDi=k=>k=="@coachb"?"hbf":k=="riesenrad"?"belv":k;/* la ruota usa lo stesso Flexi Pass del Belvedere */
const bgVuole=k=>BIGL.some(b=>b[0]==k);
const bgTappa=k=>{const p=bgDi(k);return bgHa(p)?`<button class="gm bgt" data-bv="${p}" aria-label="Mostra il biglietto: ${bgNome(p)}" title="Mostra il biglietto">${svg("ticket")}</button>`:bgVuole(p)&&!BG.err?`<label class="gm bga" title="Allega il biglietto">${svg("clip")}<input type="file" accept="image/*,application/pdf" multiple data-bk="${p}" aria-label="Allega il biglietto: ${bgNome(p)}"></label>`:""};
const bgScheda=q=>{const p=by[bgDi(q.id)];return !bgVuole(p.id)&&!bgHa(p.id)?"":`<div class="bg1">${svg("ticket")}<span><b>${bgHa(p.id)?"Biglietto salvato":"Il vostro biglietto"}</b><small>${BG.err||(bgHa(p.id)?"Si apre anche senza connessione.":"Aggiungete lo screenshot o il PDF: resta solo su questo telefono.")}</small></span>${bgHa(p.id)?`<button data-bv="${p.id}">Mostra</button>`:bgPiu(p.id,"Aggiungi")}</div>`};
const bgLista=()=>`<h2>I vostri biglietti</h2><p class="lead">${BG.err||"Aggiungete screenshot o PDF. Restano solo su questo telefono e si aprono anche senza connessione: il sito è pubblico e non li riceve."}</p><ul class="bgl">${BIGL.map(([k,t])=>`<li>${svg("ticket")}<span>${t}</span>${bgHa(k)?`<button data-bv="${k}">Mostra</button>`:bgPiu(k,"Aggiungi")}</li>`).join("")}</ul>`;
let bgK=null,bgDa=null;
function bgApri(k,m){const v=$("#tk");if(!bgK)bgDa=document.activeElement;bgK=k;const l=BG.m[k]||[];
 v.innerHTML=`<div class="tkh"><b>${bgNome(k)}</b><button data-bx aria-label="Chiudi">${svg("x")}</button></div>${m?`<p role="status">${m}</p>`:""}<div class="tki">${l.map((x,i)=>`<figure>${x.pdf?`<a href="${x.u}" download="biglietto-${k}.pdf">Apri il PDF</a>`:`<img src="${x.u}" alt="Biglietto ${i+1}: ${bgNome(k)}">`}<button data-bd="${x.id}">Elimina</button></figure>`).join("")}</div><div class="tkf">${bgPiu(k,"Aggiungi un altro")}</div>`;
 v.hidden=false;$("[data-bx]").focus()}
function bgChiudi(){$("#tk").hidden=true;$("#tk").innerHTML="";const k=bgK;bgK=null;rifai();const e=bgDa&&bgDa.isConnected?bgDa:$(`[data-bv="${k}"]`);if(e)e.focus({preventScroll:true})}
document.addEventListener("click",async e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.bv)bgApri(d.bv);else if("bx" in d)bgChiudi();
 else if(d.bd){if(!b.classList.contains("si")){b.classList.add("si");b.textContent="Toccate ancora per eliminare";return}
  try{await bgOp("readwrite",o=>{o.delete(+d.bd)});await bgLeggi();bgHa(bgK)?bgApri(bgK):bgChiudi()}catch{bgApri(bgK,"Non sono riuscito a eliminarlo.")}}});
document.addEventListener("change",async e=>{const k=e.target.dataset&&e.target.dataset.bk;if(!k)return;let m="Salvato su questo telefono.";
 const fs=[...e.target.files];if(!fs.length)return;
 try{for(const f of fs){if(!/^image\/|^application\/pdf$/.test(f.type)){m="Si possono aggiungere solo immagini o PDF.";continue}const x={k,t:f.type,d:await f.arrayBuffer()};await bgOp("readwrite",o=>{o.add(x)})}await bgLeggi();if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}
 catch{m="Non sono riuscito a salvarlo: controllate lo spazio libero, o aprite il sito in Chrome o Safari."}
 bgApri(k,m)});
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&bgK){e.stopImmediatePropagation();bgChiudi()}},true);
bgLeggi().then(()=>{if(!bgK)rifai()});
