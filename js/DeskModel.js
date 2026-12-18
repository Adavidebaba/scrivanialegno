/**
 * DeskModel: Modello parametrico 3D della scrivania sospesa in nicchia.
 * Gestisce la creazione delle geometrie, i materiali, l'animazione dei cassetti e l'esploso.
 */
class DeskModel {
  constructor() {
    this.root = new THREE.Group();
    this.parts = [];
    this.drawers = [];
    this.explodeGroups = {
      top: new THREE.Group(),
      bottom: new THREE.Group(),
      sides: new THREE.Group(),
      frame: new THREE.Group(),
      dividers: new THREE.Group(),
      drawers: new THREE.Group()
    };

    // Dimensioni in metri (nicchia 1895 × 390 mm, legno 20 mm)
    this.dims = {
      nicheWidth: 1.895,
      width: 1.890,          // manicotto: 5 mm di gioco totale nella nicchia
      depth: 0.390,          // a filo nicchia, frontali inclusi
      height: 0.105,
      thick: 0.020,
      carcassDepth: 0.370,   // 390 - 20 mm di frontale
      internalHeight: 0.065, // 105 - (2 × 20)
      frameHeight: 0.064,    // telaio a muro: 1 mm di gioco per infilare il manicotto
      plyThick: 0.005,
      tunnel: 0.035,         // canale cavi dietro i cassetti
      rearT: 0.020,          // spessore fascia retro a muro
      hole: 0.025            // tutti i passacavi Ø25
    };

    this.woodTexture = TextureGenerator.createWoodTexture(1024, 1024);
    this.initMaterials();
    this.buildModel();
  }

  initMaterials() {
    this.woodMaterial = new THREE.MeshStandardMaterial({
      map: this.woodTexture,
      roughness: 0.65,
      metalness: 0.05,
      bumpMap: this.woodTexture,
      bumpScale: 0.0008
    });

    this.edgeMaterial = new THREE.MeshStandardMaterial({
      color: 0xc89d6c,
      roughness: 0.7
    });

    this.plywoodMaterial = new THREE.MeshStandardMaterial({
      color: 0xd9c2a7,
      roughness: 0.8
    });

    this.metalSlideMaterial = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.85,
      roughness: 0.25
    });

    this.xrayMaterial = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.35,
      wireframe: true
    });

    this.grommetMaterial = new THREE.MeshStandardMaterial({
      color: 0x94a3b8, // Alluminio satinato lucido a contrasto con il legno chiaro
      metalness: 0.85,
      roughness: 0.25
    });

    this.holeCavityMaterial = new THREE.MeshBasicMaterial({
      color: 0x0f172a // Cavità interna profonda
    });
  }

  buildModel() {
    Object.values(this.explodeGroups).forEach(g => this.root.add(g));
    this.buildCarcass();
    this.buildDrawers();
  }

  createPartMesh(w, h, d, material, metadata) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = {
      partData: metadata,
      originalMaterial: material,
      initialPos: new THREE.Vector3()
    };
    this.parts.push(mesh);
    return mesh;
  }

  createCableGrommet(x, y, z, diameter, rotationAxis, metadata, parentGroup) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    if (rotationAxis === 'x') group.rotation.x = Math.PI / 2;
    if (rotationAxis === 'z') group.rotation.z = Math.PI / 2;

    // Ghiera metallica esterna da incasso
    const ringGeo = new THREE.CylinderGeometry(diameter / 2, diameter / 2, 0.022, 32);
    const ringMesh = new THREE.Mesh(ringGeo, this.grommetMaterial);
    ringMesh.castShadow = true;
    group.add(ringMesh);

    // Cavità interna nera del foro
    const holeGeo = new THREE.CylinderGeometry((diameter / 2) * 0.76, (diameter / 2) * 0.76, 0.024, 32);
    const holeMesh = new THREE.Mesh(holeGeo, this.holeCavityMaterial);
    group.add(holeMesh);

    ringMesh.userData = {
      partData: metadata,
      originalMaterial: this.grommetMaterial
    };
    holeMesh.userData = {
      partData: metadata,
      originalMaterial: this.holeCavityMaterial
    };
    this.parts.push(ringMesh);
    this.parts.push(holeMesh);

    parentGroup.add(group);
    return group;
  }

  /** z (in metri, origine al centro della scocca) del centro del canale cavi */
  tunnelZ() {
    const { carcassDepth, rearT, tunnel } = this.dims;
    return -(carcassDepth / 2) + rearT + tunnel / 2; // 37,5 mm dal muro
  }

  buildCarcass() {
    const { width, height, thick, hole } = this.dims;
    const holeZ = this.tunnelZ();

    const topMesh = this.createPartMesh(width, thick, this.dims.carcassDepth, this.woodMaterial, {
      name: 'Piano Superiore (Top)',
      category: 'Manicotto (montato al banco)',
      dimensions: '1890 × 370 × 20 mm',
      quantity: 1,
      function: 'Piano di lavoro. Nessuna vite a vista: è incollato ai 3 divisori e appoggia sul telaio a muro.',
      hint: 'Si lavora capovolto: divisori incollati sulla faccia inferiore, tenuti in squadra da squadrette a L provvisorie finché la colla tira.'
    });
    topMesh.position.set(0, (height / 2) - (thick / 2), 0);
    this.explodeGroups.top.add(topMesh);

    this.createCableGrommet(0, (height / 2) - (thick / 2) + 0.001, holeZ, hole, 'none', {
      name: 'Passacavi Top (Ø 25 mm)',
      category: 'Canalizzazione Cavi',
      dimensions: 'Ø 25 mm – centro a 945 mm dal lato e 37,5 mm dal bordo posteriore',
      quantity: 1,
      function: 'Fa salire sul piano LAN e cavetti (USB, alimentatori senza spina). Le spine non passano.',
      hint: 'Sega a tazza Ø25 dalla faccia buona finché spunta il pilota, poi finisci dal retro.'
    }, this.explodeGroups.top);

    const bottomMesh = this.createPartMesh(width, thick, this.dims.carcassDepth, this.woodMaterial, {
      name: 'Pannello Inferiore (Fondo)',
      category: 'Manicotto (montato al banco)',
      dimensions: '1890 × 370 × 20 mm',
      quantity: 1,
      function: 'Chiude il manicotto da sotto, fa da pista di scorrimento ai cassetti e si avvita al telaio a muro.',
      hint: 'Viti 4×35 dal basso: 9 nei divisori (con colla) e 12 nel telaio a muro (senza colla, così resta smontabile).'
    });
    bottomMesh.position.set(0, -(height / 2) + (thick / 2), 0);
    this.explodeGroups.bottom.add(bottomMesh);

    this.createCableGrommet(0, -(height / 2) + (thick / 2) - 0.001, holeZ, hole, 'none', {
      name: 'Passacavi Fondo (Ø 25 mm)',
      category: 'Canalizzazione Cavi',
      dimensions: 'Ø 25 mm – stessa posizione del foro sul top',
      quantity: 1,
      function: 'Ingresso cavi dalla presa a muro a 54 cm. Un cavo con spina passa solo con spina smontabile.',
      hint: 'Stessa tracciatura del top: 945 mm dal lato, 37,5 mm dal bordo posteriore.'
    }, this.explodeGroups.bottom);

    this.frontCenters().forEach((x, i) => {
      this.createCableGrommet(x, -(height / 2) + (thick / 2) - 0.001, (this.dims.carcassDepth / 2) - 0.012, 0.056, 'none', {
        name: `Incavo Presa Dita Cassetto #${i + 1}`,
        category: 'Canalizzazione Cavi',
        dimensions: 'Mezzaluna ~59 × 25 mm sul bordo anteriore del fondo',
        quantity: 4,
        function: 'Si infilano le dita da sotto e si tira il frontale da dietro: presa invisibile, frontale intatto.',
        hint: 'Sega a tazza Ø60 con un martire stretto contro il bordo: punta pilota 5 mm dentro il martire.'
      }, this.explodeGroups.bottom);
    });

    this.buildWallFrame();
    this.buildDividers();
  }

  /** Centri (x) dei 4 frontali da 471 mm con fughe da 2 mm */
  frontCenters() {
    const w = 0.471, gap = 0.002, start = -(this.dims.width / 2);
    return [0, 1, 2, 3].map(i => start + i * (w + gap) + w / 2);
  }

  buildWallFrame() {
    const { nicheWidth, carcassDepth, thick, frameHeight, internalHeight, rearT, hole } = this.dims;
    const y = (internalHeight - frameHeight) / 2;
    const rear = -(carcassDepth / 2);

    const back = this.createPartMesh(1.850, frameHeight, rearT, this.woodMaterial, {
      name: 'Fascia Retro a Muro',
      category: 'Telaio a U (fissato al muro)',
      dimensions: '1850 × 64 × 20 mm',
      quantity: 1,
      function: 'Regge il bordo posteriore del mobile; sta tra i due fianchi a muro. Resta nascosta dentro il manicotto.',
      hint: '7 tasselli Ø8 nei foratini (foratura SENZA percussione) con viti 5×90, bordo superiore sulla linea a 73 cm.'
    });
    back.position.set(0, y, rear + rearT / 2);
    this.explodeGroups.frame.add(back);

    [-1, 1].forEach(side => {
      const x = side * (nicheWidth / 2 - thick / 2);
      const mesh = this.createPartMesh(thick, frameHeight, carcassDepth, this.woodMaterial, {
        name: side === -1 ? 'Fianco a Muro Sinistro' : 'Fianco a Muro Destro',
        category: 'Telaio a U (fissato al muro)',
        dimensions: '370 × 64 × 20 mm – foro Ø25',
        quantity: 2,
        function: 'Regge il mobile su tutta la profondità, fa da sponda al cassetto esterno e porta il foro Ø25 per i cavi che arrivano dal cartongesso.',
        hint: '4 viti autoperforanti 4,2×50 nella traversa (a 90/170/250/330 mm dal muro). Foro Ø25 a 37,5 mm dal muro, a metà altezza.'
      });
      mesh.position.set(x, y, 0);
      this.explodeGroups.sides.add(mesh);

      this.createCableGrommet(x, y, this.tunnelZ(), hole, 'z', {
        name: `Foro Cavi Laterale ${side === -1 ? 'SX' : 'DX'} (Ø 25 mm)`,
        category: 'Canalizzazione Cavi',
        dimensions: 'Ø 25 mm – centro a 37,5 mm dal muro di fondo, ~69,8 cm da terra',
        quantity: 2,
        function: 'Fa entrare nel canale cavi la linea 16 A e la LAN che arrivano dentro la parete in cartongesso.',
        hint: 'Prima il fianco, poi si fora cartongesso e traversa usando il foro del fianco come dima (tazza bimetallica). Passacavo in gomma sul metallo.'
      }, this.explodeGroups.sides);
    });
  }

  buildDividers() {
    const { carcassDepth, thick, internalHeight, rearT, tunnel } = this.dims;
    const len = carcassDepth - rearT - tunnel; // 315
    const front = carcassDepth / 2;
    [-0.4725, 0, 0.4725].forEach((x, i) => {
      const mesh = this.createPartMesh(thick, internalHeight, len, this.woodMaterial, {
        name: `Divisorio #${i + 1}`,
        category: 'Manicotto (montato al banco)',
        dimensions: '315 × 65 × 20 mm',
        quantity: 3,
        function: 'Unisce top e fondo in un unico scatolato rigido e guida i cassetti. Finisce dove inizia il canale cavi.',
        hint: 'A filo del bordo anteriore. Colla sul top (squadrette provvisorie), poi colla + 3 viti 4×35 dal fondo.'
      });
      mesh.position.set(x, 0, front - len / 2);
      this.explodeGroups.dividers.add(mesh);
    });
  }

  buildDrawers() {
    const { carcassDepth } = this.dims;
    const centers = this.frontCenters();
    const bayCenters = [-0.705, -0.23625, 0.23625, 0.705];
    centers.forEach((xCenter, i) => {
      const outer = (i === 0 || i === 3);
      const drawerGroup = new THREE.Group();
      drawerGroup.position.set(xCenter, 0, 0);
      this.buildSingleDrawer(drawerGroup, i, {
        boxW: outer ? 0.441 : 0.448,
        boxDepth: 0.315,
        offsetX: bayCenters[i] - xCenter,
        outer
      }, carcassDepth);
      this.drawers.push(drawerGroup);
      this.explodeGroups.drawers.add(drawerGroup);
    });
  }

  buildSingleDrawer(group, index, spec, carcassDepth) {
    const { thick, height } = this.dims;
    const frontMesh = this.createPartMesh(0.471, 0.103, thick, this.woodMaterial, {
      name: `Frontale Cassetto #${index + 1}`,
      category: 'Frontale Esterno',
      dimensions: '471 × 103 × 20 mm',
      quantity: 4,
      function: 'Frontale a toppa a filo nicchia, senza maniglie: si apre dall\'incavo sotto il fondo. Fa anche da battuta di chiusura.',
      hint: 'Posizionato con biadesivo e spessori da 2 mm, poi 4 viti 4×35 dall\'interno del cassetto.'
    });
    frontMesh.position.set(0, 0, (carcassDepth / 2) + thick / 2);
    group.add(frontMesh);
    this.buildDrawerBox(group, index, spec, carcassDepth, height);
  }

  buildDrawerBox(group, index, spec, carcassDepth, height) {
    const { thick, plyThick, hole } = this.dims;
    const { boxW, boxDepth, offsetX, outer } = spec;
    const sideH = 0.057;
    const floorY = -(height / 2) + thick;
    const sideY = floorY + plyThick + sideH / 2;
    const zCenter = carcassDepth / 2 - boxDepth / 2;
    const mm = v => Math.round(v * 1000);
    const kind = outer ? 'esterno' : 'centrale';

    [-1, 1].forEach(side => {
      const sideMesh = this.createPartMesh(thick, sideH, boxDepth, this.woodMaterial, {
        name: `Sponda Cassetto #${index + 1} (${side === -1 ? 'SX' : 'DX'})`,
        category: `Cassetto ${kind}`,
        dimensions: '315 × 57 × 20 mm',
        quantity: 8,
        function: 'Sponda laterale: scorre legno su legno contro divisorio/fianco (2 mm di gioco per lato).',
        hint: 'Sponde esterne ai traversi: 2 viti 4×35 per angolo + colla. Nastro PTFE (Teflon) sui fianchi e sotto il fondo.'
      });
      sideMesh.position.set(offsetX + side * (boxW / 2 - thick / 2), sideY, zCenter);
      group.add(sideMesh);
    });

    const innerW = boxW - 2 * thick;
    [-1, 1].forEach(pos => {
      const isBack = pos === -1;
      const crossMesh = this.createPartMesh(innerW, sideH, thick, this.woodMaterial, {
        name: `Traverso ${isBack ? 'Posteriore' : 'Anteriore'} Cassetto #${index + 1}`,
        category: `Cassetto ${kind}`,
        dimensions: `${mm(innerW)} × 57 × 20 mm`,
        quantity: 4,
        function: isBack
          ? 'Retro del cassetto con asola aperta Ø25 sul bordo superiore: il cavo della ciabattina/caricatore ci si appoggia dentro.'
          : 'Testata anteriore: da qui partono le 4 viti che reggono il frontale.',
        hint: isBack
          ? 'Asola: sega a tazza Ø25 con il centro sul bordo superiore, traverso stretto contro un martire.'
          : 'Pre-forare 4 fori passanti Ø4 PRIMA di montare la scatola.'
      });
      crossMesh.position.set(offsetX, sideY, zCenter + pos * (boxDepth / 2 - thick / 2));
      group.add(crossMesh);

      if (isBack) {
        this.createCableGrommet(offsetX, sideY + sideH / 2, zCenter - (boxDepth / 2 - thick / 2), hole, 'x', {
          name: `Asola Cavi Cassetto #${index + 1} (Ø 25 mm)`,
          category: 'Canalizzazione Cavi',
          dimensions: 'Mezzaluna aperta 25 × 12,5 mm sul bordo superiore del retro',
          quantity: 4,
          function: `Fa entrare il cavo di una ciabattina o di un caricatore nel cassetto #${index + 1}; ~25 cm di ricchezza restano nel canale.`,
          hint: 'Ci passano affiancati un cavo da 10 mm e una LAN da 6,5 mm.'
        }, group);
      }
    });

    const bottomPlywood = this.createPartMesh(boxW, plyThick, boxDepth, this.plywoodMaterial, {
      name: `Fondo Compensato Cassetto #${index + 1}`,
      category: `Cassetto ${kind}`,
      dimensions: `${mm(boxW)} × 315 × 5 mm`,
      quantity: 2,
      function: 'Fondo in compensato da 5 mm applicato sotto la scatola: la tiene in squadra e scorre sul fondo del mobile.',
      hint: 'Colla + viti 3,5×16 ogni 10 cm con teste a filo; 2 strisce di nastro PTFE (Teflon) sotto per farlo scorrere.'
    });
    bottomPlywood.position.set(offsetX, floorY + plyThick / 2, zCenter);
    group.add(bottomPlywood);
  }

  setExplodeFactor(factor) {
    const f = factor; // 0..1
    this.explodeGroups.top.position.y = f * 0.15;
    this.explodeGroups.bottom.position.y = -f * 0.15;
    // il telaio a U resta "a muro": arretra rispetto al manicotto
    this.explodeGroups.frame.position.z = -f * 0.30;
    this.explodeGroups.sides.position.z = -f * 0.30;
    this.explodeGroups.drawers.position.z = f * 0.22;
  }

  setDrawerOpenFactor(factor) {
    const travelDistance = 0.22; // estrazione 22 cm (senza guide: non sfilare del tutto)
    this.drawers.forEach(drawer => {
      drawer.position.z = factor * travelDistance;
    });
  }

  setXRay(enabled) {
    this.parts.forEach(mesh => {
      if (mesh.userData.partData && mesh.userData.partData.category === 'Canalizzazione Cavi') {
        mesh.material = mesh.userData.originalMaterial;
      } else {
        mesh.material = enabled ? this.xrayMaterial : mesh.userData.originalMaterial;
      }
    });
  }
}
