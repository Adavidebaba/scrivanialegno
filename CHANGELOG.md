# Changelog & Architettura di Progetto

Tutte le modifiche e la logica fondamentale del progetto sono riassunte in questo documento per guidare lo sviluppo futuro senza errori concettuali.

---

## [2.3.0] - 2026-12-18

- **Ferramenta e cassetti**: unificate le viti per legno a 2 soli tipi (`4×35` e `3,5×16`); nastro PTFE (Teflon) al posto della paraffina e 4 fermacassetti anti-caduta (`50×16×2 mm`); nota caricatore GaN basso per cassetti.
- **Documentazione e schemi**: aggiornati `PROGETTO.md`, `GUIDA_MONTAGGIO.md`, `guida_montaggio.html`, `lista_acquisti.html`, `scheda_taglio.html` (conteggio corretto: 28 pezzi paulonia + 4 fondi = 32 totali), `js/DeskModel.js` e diagrammi SVG (`d0`, `d1b`, `d1…d6`).

## [2.2.0] - 2026-11-18

- **Piano tagli**: tutti i 30 pezzi in paulonia da **1 pannello 1220 × 2440** (8 strisce per lungo, lama 4 mm, rifilo 5 mm); il secondo fianco a muro dallo sfrido del top. Fondi cassetti da compensato 5 mm ≥ 1000 × 700.
- `scheda_taglio.html`: schema in scala del pannello e del compensato con sequenza per la sezionatrice. `lista_acquisti.html`: quantità del legno.

## [2.1.0] - 2026-11-18

- **Canale cavi 35 mm** su tutta la larghezza dietro i cassetti (prima: 85 mm dietro i soli centrali). Tutti i cassetti profondi 315 (utile 275), divisori tutti 315.
- **Passacavi Ø25 ovunque** (tripolare 16 A + UTP): top, fondo, **fianchi a muro** (verso cartongesso e traversa) e **asole aperte** nel retro di tutti e 4 i cassetti. Rimossi Ø60 e Ø35.
- Fianchi a muro allungati a 370 (fino al muro), fascia retro tra i due. Squadrette solo provvisorie.
- Legno in pannelli 1220 × 2440: piano tagli rimandato a progetto chiuso; schemi di taglio rimossi dalla scheda.
- Linea 16 A dell'impianto: terminazione da definire con l'elettricista (nota nella guida).

## [2.0.0] - 2026-11-17

### Misure corrette
- Nicchia `1895 × 390 mm` → mobile `1890 × 390 × 105 mm`, a filo nicchia. Paulonia `20 mm`, fondi cassetti `5 mm`. Luce interna `65 mm`.

### Costruzione ripensata (sostituisce quella della 1.0.0 qui sotto)
- **Telaio a U a muro nascosto** (fascia retro 1850×64 + 2 fianchi 350×64) e **manicotto** top+3 divisori+fondo che ci si infila sopra, bloccato con 12 viti da sotto senza colla.
- **Cassetti senza guide** (legno su legno), niente push-to-open. Presa tramite **incavo a mezzaluna nel fondo**; frontali interi.
- Divisorio centrale e cassetti centrali accorciati per il tunnel cavi sotto la ghiera centrale.
- Top senza viti: incollato ai divisori, squadrette a L usate come morsetti provvisori.
- Motivo: la procedura 1.0.0 chiedeva di forare il muro e avvitare il top lavorando dentro vani alti pochi centimetri, e i fori Ø60 centrali cadevano sul divisorio centrale.

### File
- `js/DeskModel.js`: nuova geometria (gruppo `frame`, due misure di cassetto, incavi). `index.html`: testi e cache-bust `v=3`.
- `GUIDA_MONTAGGIO.md`, `guida_montaggio.html`: riscritte, 8 fasi + capitolo verifiche + tabella viti.
- `scheda_taglio.html`, `lista_acquisti.html`: rigenerate (chiave localStorage `desk_shopping_list_state_v2`).
- `img/diagrammi/`: 6 nuovi diagrammi `d1…d6`, rimossi i vecchi `fase*`.
- `PROGETTO.md`: riscritto.

---

## [1.0.0] - 2026-11-02 (superata)

### Stato Iniziale e Logica del Progetto
- **Tipologia**: Scrivania a sbalzo sospesa a scomparsa per nicchia muraria (senza gambe).
- **Dimensioni Esterne Finite**:
  - Larghezza: `1885 mm` (luce nicchia 1890 mm con tolleranza d'inserimento di 5 mm).
  - Profondità: `385 mm` (scocca 367 mm + frontali a toppa da 18 mm).
  - Altezza: `120 mm` (luce interna utile 84 mm; spessore top e fondo 18 mm).

### Struttura e Materiali
- **Materiale Primario**: Tavola lamellare di Paulonia spessore fisso **18 mm** (fondi cassetti in compensato 4-5 mm).
- **Scocca**: Top (1885x367), Fondo (1885x367), 2 Fianchi (367x84), 3 Divisori verticali (367x84) che formano 4 vani uguali da ~449 mm.
- **Ancoraggio a Scomparsa**: 4 fasce strutturali posteriori (449x60) tassellate alla muratura in foratini; fianchi ancorati ai montanti metallici del cartongesso. Nessuna staffa a vista.
- **Fissaggi Nascosti**: Fondo avvitato dal basso verso i divisori; top fissato dall'interno vani (tasche/squadrette). Nessuna vite a vista sul piano superiore.
- **Cassetti (4 push-to-open)**:
  - 4 frontali a toppa da 469x118 mm tagliati in sequenza continua da una sola tavola per mantenere la venatura orizzontale coerente.
  - Scatole cassetti (387x300x60 mm) su guide push-to-open da 300 mm.
  - Spazio tecnico posteriore libero di ~49 mm per canalizzazione cavi.
- **Impianto Cavi Tri-direzionale**:
  - Ingresso dal basso con foro Ø60 mm (in asse con presa a 54 cm dal pavimento).
  - Uscita centrale sul piano superiore con asola passacavi Ø60 mm.
  - Passaggi laterali nei cassetti centrali (foro Ø35 mm sul divisorio e asole retro cassetti) per ricarica interna a scomparsa.
- **Piano di Taglio**: Ottimizzato su sole 5 tavole commerciali standard di Paulonia 18 mm.

### Componenti Web e Visualizzatore 3D
- `index.html`: Dashboard con visualizzatore 3D WebGL (Three.js) modulare e interattivo:
  - `DeskModel.js`: Costruzione procedurale accurata di scocca, setti, fasce, scatole cassetti e frontali.
  - `SceneManager.js`: Gestione scena, camera isometrica/prospettica, luci e rendering.
  - `TextureGenerator.js`: Generatore procedurale di venature legno su canvas HTML5.
  - `UIController.js`: Gestione interazioni utente (apertura/chiusura cassetti, esploso 3D, quote, trasparenza).
- `scheda_taglio.html`: Distinta di taglio dettagliata e schemi interattivi di sezionamento tavole.
- `lista_acquisti.html`: Elenco completo materiali lignei, ferramenta, guide push-to-open e finiture con costi stimati.
- `guida_montaggio.html`: Manuale operativo passo-passo diviso in 4 fasi operative illustrate.

