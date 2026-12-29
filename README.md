# viaggio-bratislava-e-vienna

Bratislava e Vienna, 29 dicembre 2026 – 4 gennaio 2027: tutto il viaggio in un solo file HTML con mappa interattiva, spostamenti, meteo e una versione da leggere senza connessione.

**La pagina è [`viaggio-bratislava-vienna.html`](viaggio-bratislava-vienna.html).** Scaricatela e apritela in Chrome o Safari.

## Cartelle

- `src/`: i sorgenti. Programma, posti, orari, prezzi e tratte sono in `data.js`; il meteo in `meteo.js`; la previsione iniziale in `meteo0.json`.
- `dati/`: mappa e percorsi già pronti.
- `foto/`: mappe dei giorni come immagini, per la versione da leggere.
- `strumenti/`: script che costruiscono la pagina.
- `mappa/`: script usati per ricavare `dati/`. Servono solo per rifare la mappa.
- `prove/`: controlli automatici con Playwright.

## Modificare la pagina

Servono Node e Python 3.

```bash
npm install
```

```bash
npm run build
```

- `npm run meteo` scarica una nuova previsione iniziale; poi rifare `npm run build`.
- `npm run foto` rifà le immagini delle mappe quando cambiano tappe o percorsi; poi rifare `npm run build`. Serve anche Pillow.
- `npm test` esegue le prove. Playwright con Chromium va installato a parte. I risultati vanno in `out/`.

Alcune prove (`vivo.js`, `gm.js`) usano la rete e si lanciano a mano.

### Rifare la mappa

Dalla cartella `mappa/`: `run.sh` scarica da Overture Maps i dati principali, `build_map.py` li riduce in `dati/map.json`, `routes.py` calcola i percorsi. Gli altri script sono passaggi singoli fatti a mano, conservati come traccia. Servono `pyarrow`, `shapely`, `networkx` e `scipy`. I file `.parquet` scaricati non sono nel repository.

## Fonti

Mappa © OpenStreetMap contributors (ODbL) e Overture Maps Foundation. Meteo: Open-Meteo (CC BY 4.0) e MET Norway. Librerie: Leaflet, fflate, Hanken Grotesk.

Orari e prezzi sono stati controllati a fine dicembre 2026 e possono cambiare.
