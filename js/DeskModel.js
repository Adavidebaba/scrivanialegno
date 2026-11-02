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
      dividers: new THREE.Group(),
      drawers: new THREE.Group()
    };

    // Dimensioni in metri
    this.dims = {
      width: 1.885,
      depth: 0.385,
      height: 0.120,
      thick: 0.018,
      carcassDepth: 0.367, // 385mm - 18mm frontale
      internalHeight: 0.084 // 120mm - (2 * 18mm)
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

  buildCarcass() {
    const { width, carcassDepth, height, thick, internalHeight } = this.dims;

    // Top
    const topMesh = this.createPartMesh(width, thick, carcassDepth, this.woodMaterial, {
      name: 'Piano Superiore (Top)',
      category: 'Scocca Esterna',
      dimensions: '1885 × 367 × 18 mm',
      quantity: 1,
      function: 'Piano di lavoro principale. Superficie a vista continua con ghiera passacavi centrale.',
      hint: 'Fissato dall\'interno dei vani con viti corte da 15mm e squadrette per lasciare il top integro.'
    });
    topMesh.position.set(0, (height / 2) - (thick / 2), 0);
    this.explodeGroups.top.add(topMesh);

    // Passacavi Top (Centrale posteriore)
    this.createCableGrommet(0, (height / 2) - (thick / 2) + 0.001, -(carcassDepth / 2) + 0.055, 0.060, 'none', {
      name: 'Ghiera Passacavi Top (Ø 60 mm)',
      category: 'Canalizzazione Cavi',
      dimensions: 'Ø 60 mm (Circolare)',
      quantity: 1,
      function: 'Uscita superiore per alimentare PC, monitor e lampada dal tunnel posteriore.',
      hint: 'Eseguire con sega a tazza da 60 mm a circa 5-6 cm dal bordo posteriore.'
    }, this.explodeGroups.top);

    // Fondo
    const bottomMesh = this.createPartMesh(width, thick, carcassDepth, this.woodMaterial, {
      name: 'Pannello Inferiore (Fondo)',
      category: 'Scocca Esterna',
      dimensions: '1885 × 367 × 18 mm',
      quantity: 1,
      function: 'Base portante della scrivania con foro di ingresso cavi dalla presa a 54 cm.',
      hint: 'Avvitato dal basso con viti 4×45mm svasate direttamente nei divisori verticali.'
    });
    bottomMesh.position.set(0, -(height / 2) + (thick / 2), 0);
    this.explodeGroups.bottom.add(bottomMesh);

    // Passacavi Fondo (Centrale posteriore in asse con la presa)
    this.createCableGrommet(0, -(height / 2) + (thick / 2) - 0.001, -(carcassDepth / 2) + 0.055, 0.060, 'none', {
      name: 'Foro Ingresso Cavi Fondo (Ø 60 mm)',
      category: 'Canalizzazione Cavi',
      dimensions: 'Ø 60 mm (Circolare)',
      quantity: 1,
      function: 'Ingresso cavi dalla presa a muro posta a quota 54 cm verso il tunnel tecnico posteriore.',
      hint: 'Foro con sega a tazza da 60 mm posizionato sopra la presa a muro.'
    }, this.explodeGroups.bottom);

    // Fianchi
    this.buildSides(width, internalHeight, carcassDepth, thick);
    // Divisori interni
    this.buildDividers(width, internalHeight, carcassDepth, thick);
  }

  buildSides(width, internalHeight, carcassDepth, thick) {
    const halfW = width / 2;
    [-1, 1].forEach(side => {
      const mesh = this.createPartMesh(thick, internalHeight, carcassDepth, this.woodMaterial, {
        name: side === -1 ? 'Fianco Sinistro' : 'Fianco Destro',
        category: 'Struttura Laterale',
        dimensions: '367 × 84 × 18 mm',
        quantity: 2,
        function: 'Chiusura laterale e punto di ancoraggio alle traverse in cartongesso della nicchia.',
        hint: 'Predisporre 2 fori svasati interni per avvitare direttamente ai montanti metallici della nicchia.'
      });
      mesh.position.set(side * (halfW - thick / 2), 0, 0);
      this.explodeGroups.sides.add(mesh);
    });
  }

  buildDividers(width, internalHeight, carcassDepth, thick) {
    const bayWidth = (width - (2 * thick) - (3 * thick)) / 4; // ~0.4487m
    const leftStart = -(width / 2) + thick;

    for (let i = 1; i <= 3; i++) {
      const x = leftStart + i * (bayWidth + thick) - (thick / 2);
      const mesh = this.createPartMesh(thick, internalHeight, carcassDepth, this.woodMaterial, {
        name: `Divisorio Interno #${i}`,
        category: 'Setto Strutturale',
        dimensions: '367 × 84 × 18 mm',
        quantity: 3,
        function: i === 2 
          ? 'Setto centrale dotato di foro passacavi per collegare i due cassetti centrali e irrigidire la campata.'
          : 'Crea i 4 vani per i cassetti e fornisce irrigidimento continuo anti-flessione alla campata.',
        hint: 'Fissare con 2 viti da sotto e 1 squadretta invisibile a L sul top per ciascun lato.'
      });
      mesh.position.set(x, 0, 0);
      this.explodeGroups.dividers.add(mesh);

      // Sul divisorio centrale (#2), aggiungi il foro di comunicazione cavi 35 mm
      if (i === 2) {
        this.createCableGrommet(x, 0, -(carcassDepth / 2) + 0.055, 0.035, 'z', {
          name: 'Foro Passacavi Divisorio Centrale (Ø 35 mm)',
          category: 'Canalizzazione Cavi',
          dimensions: 'Ø 35 mm (Circolare)',
          quantity: 1,
          function: 'Collega i due vani centrali per far passare i cavetti USB di ricarica per telefoni/tablet.',
          hint: 'Eseguire con punta a mecchia da 35 mm a metà altezza del divisorio verso il fondo.'
        }, this.explodeGroups.dividers);
      }
    }
  }

  buildDrawers() {
    const { width, thick, internalHeight, carcassDepth } = this.dims;
    const bayWidth = (width - (2 * thick) - (3 * thick)) / 4;
    const leftStart = -(width / 2) + thick + bayWidth / 2;

    for (let i = 0; i < 4; i++) {
      const xCenter = leftStart + i * (bayWidth + thick);
      const drawerGroup = new THREE.Group();
      drawerGroup.position.set(xCenter, 0, 0);

      this.buildSingleDrawer(drawerGroup, i, bayWidth, internalHeight, carcassDepth);
      this.drawers.push(drawerGroup);
      this.explodeGroups.drawers.add(drawerGroup);
    }
  }

  buildSingleDrawer(group, index, bayWidth, internalHeight, carcassDepth) {
    const frontW = 0.469; // 1885 / 4 con micro-giochi
    const frontH = 0.118;
    const boxW = bayWidth - 0.026; // 26mm per guide telescopiche
    const boxDepth = 0.300; // guide da 300mm standard
    const boxH = 0.060;

    // Frontale a toppa
    const frontMesh = this.createPartMesh(frontW, frontH, 0.018, this.woodMaterial, {
      name: `Frontale Cassetto #${index + 1}`,
      category: 'Frontale Esterno',
      dimensions: '469 × 118 × 18 mm',
      quantity: 4,
      function: 'Frontale a toppa pulito con meccanismo push-to-open (senza maniglie esterne).',
      hint: 'Fissato dall\'interno della scatola cassetto con viti 4×30mm per nascondere le teste.'
    });
    frontMesh.position.set(0, 0, (carcassDepth / 2) + 0.009);
    group.add(frontMesh);

    // Scatola cassetto (sponde, retro, fondo)
    this.buildDrawerBox(group, index, boxW, boxH, boxDepth);
  }

  buildDrawerBox(group, index, boxW, boxH, boxDepth) {
    const thick = 0.018;
    // Sponde laterali (2)
    [-1, 1].forEach(side => {
      const sideMesh = this.createPartMesh(thick, boxH, boxDepth, this.woodMaterial, {
        name: `Sponda Cassetto #${index + 1} (${side === -1 ? 'SX' : 'DX'})`,
        category: 'Cassetti',
        dimensions: '300 × 60 × 18 mm',
        quantity: 8,
        function: 'Sponda laterale su cui viene avvitata la guida telescopica push-to-open.',
        hint: 'Avvitare a filo inferiore la porzione mobile della guida push-to-open da 300mm.'
      });
      sideMesh.position.set(side * (boxW / 2 - thick / 2), -0.01, 0);
      group.add(sideMesh);
    });

    // Testata e Retro
    const innerW = boxW - 2 * thick;
    [-1, 1].forEach(pos => {
      const crossMesh = this.createPartMesh(innerW, boxH, thick, this.woodMaterial, {
        name: `Traverso ${pos === -1 ? 'Posteriore' : 'Anteriore'} Cassetto #${index + 1}`,
        category: 'Cassetti',
        dimensions: `${Math.round(innerW * 1000)} × 60 × 18 mm`,
        quantity: 8,
        function: (pos === -1 && (index === 1 || index === 2))
          ? `Traverso posteriore con asola passacavi per ricaricare smartphone nel cassetto #${index + 1}.`
          : 'Testata/retro di chiusura della scatola cassetto.',
        hint: 'Unire alle sponde con viti 4×40mm o fori a tasca prima dell\'applicazione del fondo.'
      });
      crossMesh.position.set(0, -0.01, pos * (boxDepth / 2 - thick / 2));
      group.add(crossMesh);

      // Sui 2 cassetti centrali (index === 1 || index === 2), aggiungi l'asola passacavi sul traverso posteriore
      if (pos === -1 && (index === 1 || index === 2)) {
        this.createCableGrommet(0, -0.01, -(boxDepth / 2 - thick / 2), 0.025, 'x', {
          name: `Asola Ricarica Dispositivi Cassetto #${index + 1}`,
          category: 'Canalizzazione Cavi',
          dimensions: 'Ø 25 mm',
          quantity: 2,
          function: `Consente l'ingresso dei cavetti USB nel cassetto #${index + 1} per caricare dispositivi a cassetto chiuso.`,
          hint: 'Praticare con punta da 25 mm sul traverso posteriore.'
        }, group);
      }
    });

    // Fondo in compensato
    const bottomPlywood = this.createPartMesh(innerW, 0.005, boxDepth, this.plywoodMaterial, {
      name: `Fondo Compensato Cassetto #${index + 1}`,
      category: 'Cassetti',
      dimensions: `${Math.round(innerW * 1000)} × 300 × 5 mm`,
      quantity: 4,
      function: 'Fondo leggero e resistente in multistrato/compensato sottile.',
      hint: 'Incollato e avvitato da sotto la scatola cassetto con viti piccole 3×15mm.'
    });
    bottomPlywood.position.set(0, -0.01 - (boxH / 2) - 0.0025, 0);
    group.add(bottomPlywood);
  }

  setExplodeFactor(factor) {
    const f = factor; // 0..1
    this.explodeGroups.top.position.y = f * 0.15;
    this.explodeGroups.bottom.position.y = -f * 0.15;
    this.explodeGroups.sides.children[0].position.x = -(this.dims.width / 2 - this.dims.thick / 2) - (f * 0.12);
    this.explodeGroups.sides.children[1].position.x = (this.dims.width / 2 - this.dims.thick / 2) + (f * 0.12);
    this.explodeGroups.drawers.position.z = f * 0.22;
  }

  setDrawerOpenFactor(factor) {
    const travelDistance = 0.26; // estrazione 26cm
    this.drawers.forEach((drawer, i) => {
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
