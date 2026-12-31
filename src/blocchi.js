/* ---------- prenotato: lucchetto. Già chiuso se la scheda dice prenotato, preso o pagato; il resto si segna a mano e resta su questo dispositivo ---------- */
const LK={gia:p=>p.b[0]=="ok"&&/prenotat|pres[oi]|pagat/i.test(p.b[1]),
 ok(id){const p=by[id],m=mem.get();return !!p&&(id in m?!!m[id]:LK.gia(p))},
 metti(id,v){const m=mem.get();if(v==LK.gia(by[id]))delete m[id];else m[id]=v;mem.set(m)}};
const lkIc=id=>LK.ok(id)?`<i class="lk" role="img" aria-label="Prenotato" title="Prenotato">${svg("lock")}</i>`:"";
/* tappa del programma: k è un posto o la tratta in pullman; hotel e fermate tornano più volte e restano senza */
const lkTappa=k=>{const id=k=="@coachb"?"hbf":k;return by[id]&&(id=="hbf"||by[id].c!="base")?lkIc(id):""};
const lkBtn=p=>{if(p.c=="base"&&!LK.gia(p)&&!LK.ok(p.id))return"";const on=LK.ok(p.id);return `<button class="fb lb" role="checkbox" aria-checked="${on}" data-lk="${p.id}">${svg(on?"lock":"unlock")}${on?"Prenotato":"Segna come prenotato"}</button>`};
/* la nota della tappa perde «Da prenotare» quando il lucchetto è chiuso */
const lkNota=(k,n)=>{if(!by[k]||!LK.ok(k))return n;const t=n.replace(/^Da prenotare(: )?/,"");return t&&t[0].toUpperCase()+t.slice(1)};
