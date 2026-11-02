# Changelog & Architettura di Progetto

Tutte le modifiche e la logica fondamentale del progetto sono riassunte in questo documento per guidare lo sviluppo futuro senza errori concettuali.

---

## [1.0.0] - 2026-11-02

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
