# viaggio-bratislava-e-vienna

Bratislava e Vienna, 29 dicembre 2026 – 4 gennaio 2027: tutto il viaggio in un solo file HTML con mappa interattiva, spostamenti, meteo e una versione da leggere senza connessione.

**Sito: https://freddieita91.github.io/viaggio-bratislava-e-vienna/**

- **Con il link:** dopo la prima apertura la pagina resta salvata sul dispositivo e si apre anche senza connessione. Quando esce una versione nuova compare «Aggiorna».
- **Come app:** su Android «Installa»; su iPhone, da Safari, Condividi e poi «Aggiungi alla schermata Home».
- **Come file:** [`index.html`](index.html) contiene tutto e si può anche scaricare e aprire da solo.

Il meteo si aggiorna quando c'è connessione. Le caselle «Da prenotare» e le tappe segnate come fatte restano sul dispositivo di chi le spunta.

Il sito usa GitHub Pages: **Settings → Pages → Deploy from a branch → `main`, `/ (root)` → Save**.

Le schede sono quattro: **Programma** giorno per giorno, **Punti di interesse** (98 posti, tutti insieme o filtrati: da vedere, mostre, colazione, pranzo, cena, da bere, mercatini, pattinaggio, eventi), **Nei dintorni** e **Mezzi**. Ogni posto mostra il percorso da casa (Bratislava) o dall'hotel (Vienna), con linee, cambi e minuti. Il tema segue il telefono e si cambia con il pulsante sole/luna.

**Nei dintorni** ordina i posti dal più vicino, con quelli aperti in quel momento per primi. La posizione si legge solo dopo averla attivata: una volta all'apertura, una quando si torna sulla pagina dopo più di 10 minuti e quando si tocca «Aggiorna». Non viene seguita, salvata o inviata. Serve il sito in un browser: nell'anteprima di WhatsApp può non funzionare.

## Cartelle

- `src/`: i sorgenti. Programma, posti, orari, prezzi e tratte sono in `data.js`; gli orari del giorno in `ore.js`; il meteo in `meteo.js`; il salvataggio e la condivisione in `sito.js` e `sw.js`; la previsione iniziale in `meteo0.json`.
- `src/blocchi.js`: il lucchetto delle cose prenotate. È già chiuso per i posti con `b:["ok","Prenotato…"]` (o «presi», «pagato») in `data.js`; gli altri si segnano dalla scheda o dall'elenco «Da prenotare» e restano sul dispositivo.
- `dati/`: mappa e percorsi già pronti.
- `index.html`, `sw.js`: la pagina e il suo salvataggio sul dispositivo, generati da `npm run build`. Non vanno modificati a mano.
- `manifest.webmanifest`, `icone/`: installazione come app e anteprima del link.
- `foto/`: mappe dei giorni come immagini, per la versione da leggere.
- `strumenti/`: script che costruiscono la pagina.
- `mappa/`: script usati per ricavare `dati/`. Servono solo per rifare la mappa.
- `src/biglietti.js`: screenshot e PDF dei biglietti, salvati solo nel browser di chi li aggiunge (IndexedDB). Il sito è pubblico: biglietti veri, nomi e codici non vanno mai messi nel repository.
- `prove/`: controlli automatici con Playwright.

## Modificare la pagina

Servono Node e Python 3.

```bash
npm install
```

```bash
npm run build
```

- Un posto nuovo va aggiunto in `src/data.js` a `POI`; se è da vedere anche a un gruppo di `SUB`, se è da mangiare con le etichette dei pasti in `m` (`col`, `pra`, `cen`, `ber`). `node prove/ore.js tabella` mostra come vengono letti gli orari. Poi va ricalcolato il percorso con `mappa/vie.py` (`BA`, `W`, `unisci`), che scrive `dati/vie.json` e `dati/vie_geo.json`; senza, la scheda funziona ma non mostra come arrivare.
- `npm run meteo` scarica una nuova previsione iniziale; poi rifare `npm run build`.
- `npm run foto` rifà le immagini delle mappe quando cambiano tappe o percorsi; poi rifare `npm run build`. Serve anche Pillow.
- `npm run icone` rifà icone e anteprima del link.
- `npm test` esegue le prove. Playwright con Chromium va installato a parte. I risultati vanno in `out/`.

Alcune prove (`vivo.js`, `gm.js`, `online.js`) usano la rete e si lanciano a mano.

### Rifare la mappa

Dalla cartella `mappa/`: `run.sh` scarica da Overture Maps i dati principali, `build_map.py` li riduce in `dati/map.json`, `routes.py` calcola i percorsi. Gli altri script sono passaggi singoli fatti a mano, conservati come traccia. Servono `pyarrow`, `shapely`, `networkx` e `scipy`. I file `.parquet` scaricati non sono nel repository.

## Fonti

Mappa © OpenStreetMap contributors (ODbL) e Overture Maps Foundation. Meteo: Open-Meteo (CC BY 4.0) e MET Norway. Librerie: Leaflet, fflate, Hanken Grotesk.

Orari e prezzi sono stati controllati a fine dicembre 2026 e possono cambiare.
