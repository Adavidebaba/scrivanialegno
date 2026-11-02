# Documento di Progetto: Scrivania Sospesa in Nicchia

> **Stato Progetto**: Fase 1 - Definizione Requisiti e Progettazione Dettagliata (Intervista Tecnica)  
> **Ultimo Aggiornamento**: 2026-10-08  
> **Autore**: Antigravity Assistant & Utente

---

## 1. Obiettivo del Progetto
Realizzazione fai-da-te di una scrivania sospesa a sbalzo senza gambe, incassata all'interno di una nicchia muraria, con 4 cassetti orizzontali affiancati a scomparsa.

---

## 2. Specifiche Dimensionali Esterne
- **Larghezza Totale**: `1885 mm` (188,5 cm) — *Confermata con tolleranza di 5 mm per inserimento agevole nella nicchia da 189 cm*
- **Profondità Totale**: `385 mm` (38,5 cm) — *Definitiva*
- **Altezza Totale**: `120 mm` (12,0 cm) — *Confermata (luce interna utile 84 mm, cassetto utile ~55-60 mm)*

---

## 3. Materiali e Finiture
- **Materiale Scelto**: Tavola lamellare di **Paulonia**, spessore fisso **18 mm**.
- **Formati commerciali disponibili a magazzino (18 mm)**:
  - 800 × 200 mm, 800 × 300 mm, 800 × 400 mm
  - 1000 × 200 mm, 1000 × 300 mm, 1000 × 400 mm, 1000 × 600 mm
  - 1500 × 200 mm, 1500 × 300 mm, 1500 × 400 mm
  - 2000 × 200 mm, 2000 × 300 mm, 2000 × 400 mm, 2000 × 600 mm

---

## 4. Decisioni Costruttive e Funzionali
- **Configurazione Cassetti**: 4 cassetti orizzontali affiancati, divisi da setti verticali.
- **Sistema di Apertura**: Push-to-open (a pressione, senza maniglie o pomelli a vista).
- **Tipologia Frontali**: A toppa (i frontali coprono frontalmente il bordo dei pannelli superiore, inferiore e divisori).
- **Tipologia Pareti della Nicchia**:
  - Parete posteriore: muratura in foratini (laterizio forato).
  - Pareti laterali: contropareti in cartongesso con montanti/traverse metalliche.
- **Sistema di Ancoraggio**: Ancoraggio interno a scomparsa totale mediante fasce posteriori strutturali e fianchi forati internamente con tasselli ad espansione per foratini (retro) e viti per montanti cartongesso (lati). Nessun supporto o staffa visibile all'esterno.
- **Tecnica di Giunzione**: 
  - Il fondo viene avvitato dal basso verso i divisori e i fianchi (viti nascoste sotto il mobile).
  - Il top superiore viene fissato dall'interno dei vani (tramite viti angolate/pocket hole o squadrette interne metalliche a scomparsa con viti da 15 mm). Nessun foro o vite visibile sul piano superiore.
- **Fondo dei Cassetti**: Compensato/multistrato sottile da 4-6 mm montato a battuta o sotto la scatoletta del cassetto per massimizzare la luce interna (~60 mm utili).
- **Finitura Superficiale**: Tinta / impregnante colorato o smalto (es. noce, rovere scuro o laccato coprente) per valorizzare l'estetica e proteggere il legno di Paulonia.
- **Configurazione Prese Elettriche Esistenti a Muro**:
  - `1 Presa Centrale Inferiore`: quota 54 cm dal pavimento (sotto la quota inferiore della scrivania a 63 cm).
  - `2 Prese Laterali Superiori`: quota 83 cm dal pavimento (sopra il piano di lavoro a 75 cm).
- **Canalizzazione Cavi Intelligente (Tri-direzionale)**:
  - *Ingresso dal basso*: Foro passacavi diametro 60 mm sul fondo posteriore in asse con la presa a 54 cm.
  - *Tunnel Tecnico Posteriore*: Spazio libero di ~49 mm dietro le scatole dei cassetti lungo tutta la parete.
  - *Uscita sul Top*: Asola/ghiera passacavi centrale posteriore da 60 mm per alimentare computer e lampade.
  - *Alimentazione Cassetti Centrali*: Foro di comunicazione da 35 mm sul divisorio centrale e asole da 25 mm sul retro delle scatole dei due cassetti centrali per far entrare i cavetti di ricarica smartphone/tablet direttamente dentro i cassetti.

---

## 5. Distinta di Taglio Millimetrica (Cut List)

Tutti i pezzi hanno spessore fisso **18 mm** (eccetto i fondi cassetti in compensato da 4 mm).

### A. Scocca Principale (Carcass)
| ID | Pezzo | Quantità | Lunghezza (mm) | Larghezza (mm) | Spessore (mm) | Note di lavorazione |
|---|---|:---:|:---:|:---:|:---:|---|
| **S1** | **Piano Superiore (Top)** | 1 | **1885** | **367** | 18 | Asola passacavi posteriore |
| **S2** | **Pannello Inferiore (Fondo)** | 1 | **1885** | **367** | 18 | Fori svasati dal basso per divisori |
| **S3** | **Fianchi Esterni (SX / DX)** | 2 | **367** | **84** | 18 | Fori interni per ancoraggio cartongesso |
| **S4** | **Divisori Verticali Interni** | 3 | **367** | **84** | 18 | Interassi vani a ~449 mm |
| **S5** | **Fasce Ancoraggio Muro Retro** | 4 | **449** | **60** | 18 | Viti passanti nei foratini posteriori |

### B. Frontali Cassetti (Effetto Vena Continua)
| ID | Pezzo | Quantità | Lunghezza (mm) | Larghezza (mm) | Spessore (mm) | Note |
|---|---|:---:|:---:|:---:|:---:|---|
| **F1** | **Frontali Cassetti** | 4 | **469** | **118** | 18 | Tagliati in sequenza continua da tavola 2000x200 |

### C. Scatole dei 4 Cassetti
| ID | Pezzo | Quantità | Lunghezza (mm) | Larghezza (mm) | Spessore (mm) | Note |
|---|---|:---:|:---:|:---:|:---:|---|
| **C1** | **Sponde Laterali Cassetti** | 8 | **300** | **60** | 18 | 2 per ciascun cassetto (DX/SX) |
| **C2** | **Traversi Cassetto (Fronte/Retro)** | 8 | **387** | **60** | 18 | 2 per cassetto (chiusura scatola) |
| **C3** | **Fondi Cassetti (Compensato)** | 4 | **423** | **300** | 4-5 mm | Compensato o multistrato pioppo |

---

## 6. Piano Acquisti Ottimizzato (Solo 5 Tavole Paulonia 18mm)

Acquistando queste 5 tavole specifiche dall'elenco del negozio si ricavano tutti i pezzi con sfrido minimo:

1. **Tavola #1 (2000 × 400 mm)**:
   - `1 pz` Top `1885 × 367 mm` (residuo: listello 33 mm + scarto testa 115 mm per prove).
2. **Tavola #2 (2000 × 400 mm)**:
   - `1 pz` Fondo `1885 × 367 mm`.
3. **Tavola #3 (1000 × 400 mm)**:
   - `2 pz` Fianchi `367 × 84 mm`
   - `3 pz` Divisori interni `367 × 84 mm`
   - `4 pz` Fasce ancoraggio retro `449 × 60 mm`
4. **Tavola #4 (2000 × 200 mm)**:
   - `4 pz` Frontali `469 × 118 mm` (tagliati uno dopo l'altro: venatura orizzontale continua!).
5. **Tavola #5 (2000 × 300 mm)**:
   - Rifilata in 4 strisce da 60 mm di larghezza da cui ricavare:
     - `8 pz` Sponde `300 × 60 mm`
     - `8 pz` Traversi `387 × 60 mm`
6. **Pannello Compensato 4-5 mm** (extra):
   - `1 pz` Pannello ~1000 × 600 mm da tagliare in `4 pz` da `423 × 300 mm`.

---

## 7. Lista Ferramenta, Guide Push-to-Open e Attrezzi

### A. Ferramenta Specifica da Acquistare
1. **Guide Telescopiche a Sfera Push-to-Open (4 Coppie)**:
   - Lunghezza: **300 mm** (estrazione totale, profilo H=45 mm, portata 25-35 kg).
   - Quantità: 4 coppie (8 binari in totale).
2. **Viti per Legno (confezioni con impronta Torx o Pozi consigliate)**:
   - **4 × 45 mm (testa svasata)**: ~40 pz (avvitatura dal basso del fondo ai divisori e montaggio scatole cassetto).
   - **3.5 × 16 mm o 4 × 16 mm (corte svasate)**: ~60 pz (fissaggio guide telescopiche su fianchi/sponde e fissaggio squadrette top senza bucare il legno da 18 mm).
   - **4 × 30 mm (svasate)**: ~20 pz (fissaggio frontali a toppa dall'interno della scatola cassetto).
   - **3 × 15 mm**: ~40 pz (fissaggio del compensato 4 mm sul fondo dei cassetti).
3. **Squadrette Angolari a L in Acciaio (per fissaggio invisibile del Top)**:
   - Dimensioni: 20 × 20 mm o 25 × 25 mm zincate da mobile.
   - Quantità: 10-12 pz (2 per ciascun divisorio/fianco, montate dall'interno per tirare il piano superiore).
4. **Colla Vinilica per Legno**:
   - 1 flacone da 250 g (Vinavil Legno o Pattex Legno D2/D3).
5. **Tasselli e Fissaggio a Muro**:
   - *Retro (Foratini)*: 8 tasselli ad espansione **Fischer DUOPOWER 8 × 65** con viti svasate 5 × 80 mm.
   - *Lati (Cartongesso con traverse)*: 4-6 viti autofilettanti per metallo da 4.8 × 55 mm (o tasselli Fischer DuoBlade se non si centra il montante).
6. **Accessori Opzionali**:
   - 1 ghiera passacavi circolare da 60 mm in metallo/plastica per il top.

---

### B. Attrezzi Necessari per Principianti (Shopping List Utensili)
1. **Trapano / Avvitatore a batteria** con mandrino autoserrante e frizione regolabile.
2. **Set Punte per Legno** (3, 4, 5 mm con centrino) + **Punta Muro Widia 8 mm**.
3. **Livella a bolla d'aria** (60 o 100 cm) e **Squadra a 90°**.
4. **Metro a nastro** e **Matita fine da falegname**.
5. **Carta abrasiva**: grana 120 e grana 240.
6. **Pennello piatto o rullino** per stesura tinta/smalto protettivo.

### C. Strumenti Smart "Salva-Tempo" (Consigliatissimi)
1. **4 Morsetti Angolari a 90° (Tenditori a squadra per cassetti)**: bloccano a 90° i 4 angoli del cassetto con entrambe le mani libere.
2. **2 Morsetti rapidi a una mano (Quick-Grip)**: serraggio istantaneo a pompa.
3. **Punte con svasatore conico integrato**: foro pilota da 3 mm + alloggio testa vite in un unico gesto.
4. **Nastro Biadesivo ad alta tenuta (Power Tape)**: trucco per agganciare i frontali a filo prima di avvitarli da dietro.
5. **Spessori distanziatori da 2 mm**: per calibrare le fughe uniformi tra i cassetti.
6. **Magnete al neodimio**: individua istantaneamente i montanti metallici nel cartongesso.
7. **Nastro carta per mascheratura**: per finecorsa visivo sulle punte ed evitare scheggiature.

---

## 8. Stato di Avanzamento Lavori

- [x] **Sotto-compito 1: Modello e Visualizzatore 3D Interattivo**
  - Implementata applicazione 3D in Three.js consultabile su [index.html](file:///Users/adavide/scrivania/index.html) e `http://localhost:8088`.
- [x] **Sotto-compito 2: Distinta di Taglio (Cut List) e Mappa Tavole Commerciali**
  - Calcolati al millimetro tutti i pezzi; ottimizzato l'acquisto su 5 tavole Paulonia.
  - Creata la **Scheda Grafica di Taglio Stampabile**: [scheda_taglio.html](file:///Users/adavide/scrivania/scheda_taglio.html) in proporzione 1:1 e singoli pezzi quotati.
- [x] **Sotto-compito 3: Ferramenta, Guide Telescopiche e Attrezzi Necessari**
  - Compilata la shopping list analitica di ferramenta, viti per Paulonia, tasselli per foratini/cartongesso e utensili essenziali per principianti.
  - Creata la **Lista Acquisti Interattiva & Stampabile**: [lista_acquisti.html](file:///Users/adavide/scrivania/lista_acquisti.html) (con checkbox interattive, barra di avanzamento percentuale e **salvataggio automatico locale nel browser via localStorage**, senza bisogno di database o server esterni).
- [x] **Sotto-compito 4: Guida Operativa di Montaggio Passo-Passo**
  - Creata la guida completa per principianti: sia in formato Markdown [`GUIDA_MONTAGGIO.md`](file:///Users/adavide/scrivania/GUIDA_MONTAGGIO.md) che in pagina web stampabile [`guida_montaggio.html`](file:///Users/adavide/scrivania/guida_montaggio.html) (consultabile su `http://localhost:8088/guida_montaggio.html`).
  - Include: Capitolo 0 con avvertenze e verifiche preliminari assolute (diagonale d'inserimento, frizione per Paulonia, corsa push-to-open, canalizzazione prese a 54 cm e 83 cm), le 9 fasi operative illustrate, trucco del biadesivo per i frontali a vena continua, e fissaggio a scomparsa senza viti sul top.

---

## 9. Registro Decisioni Tecniche (Log)
- *2026-10-08*: Scelto legno Paulonia 18 mm. Legno leggero, ecologico, dritto e facile da lavorare.
- *2026-10-08*: Struttura ad alveare scatolare (Top + Fondo + 2 Fianchi + 3 Divisori verticali) per conferire estrema rigidità su 1885 mm di campata.
- *2026-10-08*: Altezza definita a 120 mm per permettere guide push-to-open agevoli e capienza cassetto utile di ~60 mm.
- *2026-10-08*: Tolleranza di inserimento: larghezza finita 1885 mm (5 mm di agio totale rispetto ai 1890 mm della nicchia).
- *2026-10-08*: Creato visualizzatore 3D locale con Three.js e texture procedurale per funzionamento offline immediato.
- *2026-10-08*: Metodo di montaggio: pre-assemblaggio completo a terra/banco di lavoro della scocca e guide; inserimento a scorrimento nella nicchia (peso scocca vuota ~12 kg); sfilamento cassetti e fissaggio definitivo dall'interno dei vani a parete/cartongesso.
- *2026-10-08*: Ottimizzato taglio frontali da singola asse 2000x200 per garantire venatura ininterrotta lungo tutti e 4 i cassetti.
- *2026-10-08*: Dettagliata ferramenta specifica: viti svasate a passo legno con preforo obbligatorio per Paulonia e tasselli specifici Fischer Duopower per foratini.
- *2026-10-08*: Aggiunti diagrammi tecnici vettoriali SVG a colori per ogni fase critica di montaggio (Mappa Passacavi Fase 1, Scocca e Ancoraggio Parete Fasi 3/6, Morsetti Angolari Fase 4, Trucco dello Spessore e Guide Fase 5, Squadrette a L Top Fase 7, Biadesivo e Frontali Fase 8).
