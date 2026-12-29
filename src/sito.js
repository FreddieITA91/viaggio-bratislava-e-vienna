/* ---------- sito: salvataggio per l'uso senza connessione, installazione, condivisione ---------- */
const SITO="https://freddieita91.github.io/viaggio-bratislava-e-vienna/";
{const qui=self===top?(/^https?:$/.test(location.protocol)?"web":"file"):"";/* dentro un riquadro di un altro sito non si mostra niente */
 const app=matchMedia("(display-mode:standalone)").matches||navigator.standalone===true,ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform=="MacIntel"&&navigator.maxTouchPoints>1);
 let stato=qui=="web"&&"serviceWorker"in navigator&&self.isSecureContext?"salvo":"no",invito=null,nuova=null;
 const T=$("#avviso"),TX=$("#avviso-t"),TB=$("#avviso-b");
 const mostra=(t,b,f)=>{TX.textContent=t;TB.hidden=!b;TB.textContent=b||"";TB.onclick=f||null;T.hidden=false};
 $("#avviso-x").onclick=()=>{T.hidden=true};
 const html=()=>{if(!qui)return"";
  const s=qui=="file"?"Questa è la copia scaricata: si apre anche senza connessione. Per averla sempre aggiornata, usate il link.":stato=="pronta"?"Salvata su questo dispositivo: si apre anche senza connessione.":stato=="salvo"?"La sto salvando per l'uso senza connessione…":"Questo browser non può salvarla da solo: scaricate il file.";
  return `<div class="sito"><p>${s}</p>${qui=="web"&&ios&&!app?"<p>Su iPhone: in Safari toccate Condividi, poi «Aggiungi alla schermata Home». Aprite l'icona una volta con la connessione.</p>":""}<div>${invito&&!app?'<button data-sito="installa">Installa</button>':""}<button data-sito="condividi">Condividi il link</button>${qui=="web"?'<a href="index.html" download="viaggio-bratislava-vienna.html">Scarica il file</a>':""}</div></div>`};
 WX.sito=()=>document.querySelectorAll("[data-s]").forEach(e=>{e.innerHTML=html();e.hidden=!qui});
 async function condividi(){
  const u=SITO;if(navigator.share)try{await navigator.share({title:"Bratislava e Vienna",text:"Il nostro viaggio: mappa, programma e meteo. Si apre anche senza connessione.",url:u});return}catch(e){if(e.name=="AbortError")return}
  try{await navigator.clipboard.writeText(u);mostra("Link copiato.")}catch{mostra("Copiate questo link: "+u)}}
 document.addEventListener("click",async e=>{const b=e.target.closest("[data-sito]");if(!b)return;if(b.dataset.sito=="condividi")condividi();else if(invito){const i=invito;invito=null;i.prompt();await i.userChoice.catch(()=>{});WX.sito()}});
 addEventListener("beforeinstallprompt",e=>{e.preventDefault();invito=e;WX.sito()});addEventListener("appinstalled",()=>{invito=null;WX.sito()});
 if(stato=="salvo"){
  const avanti=!!navigator.serviceWorker.controller;let ricarico=false;
  const pronta=w=>{nuova=w;mostra("È uscita una versione aggiornata.","Aggiorna",()=>{ricarico=true;nuova.postMessage("aggiorna")})};
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(ricarico)location.reload()});
  const fatto=()=>{stato="pronta";WX.sito();let v=0;try{v=localStorage.getItem("viaggio-salvata");localStorage.setItem("viaggio-salvata","1")}catch{}if(!avanti&&!v)mostra("Salvata: da ora si apre anche senza connessione.")};
  navigator.serviceWorker.register("sw.js").then(r=>{
   if(r.active)fatto();if(r.waiting&&r.active)pronta(r.waiting);
   const segui=w=>w&&w.addEventListener("statechange",()=>{if(w.state=="installed"&&r.active&&r.active!=w)pronta(w);else if(w.state=="activated"&&stato!="pronta")fatto();else if(w.state=="redundant"&&stato!="pronta"){stato="no";WX.sito()}});
   segui(r.installing);r.addEventListener("updatefound",()=>segui(r.installing));
   document.addEventListener("visibilitychange",()=>{if(!document.hidden)r.update().catch(()=>{})});
  }).catch(()=>{stato="no";WX.sito()})}
 WX.sito();}
