/**
 * SceneManager: Gestisce il rendering 3D, luci da studio, telecamera, ombre
 * e l'interazione raycasting con il puntatore.
 */
class SceneManager {
  constructor(containerElement, onPartSelectedCallback) {
    this.container = containerElement;
    this.onPartSelected = onPartSelectedCallback;
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();

    this.initScene();
    this.initCamera();
    this.initRenderer();
    this.initControls();
    this.initLights();
    this.initRaycasting();
    this.initResizeListener();
  }

  initScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b0f17);
    this.scene.fog = new THREE.FogExp2(0x0b0f17, 0.25);
  }

  initCamera() {
    const aspect = this.container.clientWidth / this.container.clientHeight;
    this.camera = new THREE.PerspectiveCamera(40, aspect, 0.05, 50);
    this.defaultCameraPos = new THREE.Vector3(0, 0.85, 2.6);
    this.camera.position.copy(this.defaultCameraPos);
  }

  initRenderer() {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.container.appendChild(this.renderer.domElement);
  }

  initControls() {
    const Controls = (window.THREE && window.THREE.OrbitControls) || window.OrbitControls;
    if (Controls) {
      this.controls = new Controls(this.camera, this.renderer.domElement);
      this.controls.enableDamping = true;
      this.controls.dampingFactor = 0.05;
      this.controls.maxPolarAngle = Math.PI / 2 + 0.1;
      this.controls.minDistance = 0.5;
      this.controls.maxDistance = 5.0;
      this.controls.target.set(0, 0, 0);
    } else {
      console.warn('OrbitControls non disponibile');
    }
  }

  initLights() {
    // Luce d'ambiente bilanciata per valorizzare la Paulonia
    const ambientLight = new THREE.AmbientLight(0xffeedd, 0.7);
    this.scene.add(ambientLight);

    // Key Light calda e morbida
    const keyLight = new THREE.DirectionalLight(0xfff5ea, 1.2);
    keyLight.position.set(2.5, 3.5, 2.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.bias = -0.0005;
    this.scene.add(keyLight);

    // Fill Light azzurrata di contrasto
    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.6);
    fillLight.position.set(-2.5, 1.5, -1.5);
    this.scene.add(fillLight);

    // Rim light radente
    const rimLight = new THREE.DirectionalLight(0xfef3c7, 0.5);
    rimLight.position.set(0, 2.0, -2.5);
    this.scene.add(rimLight);

    // Pavimento d'ombra
    const floorGeo = new THREE.PlaneGeometry(10, 10);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.3 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.6;
    floor.receiveShadow = true;
    this.scene.add(floor);
  }

  initRaycasting() {
    this.renderer.domElement.addEventListener('pointerdown', (e) => {
      const rect = this.renderer.domElement.getBoundingClientRect();
      this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.mouse, this.camera);
      const intersects = this.raycaster.intersectObjects(this.scene.children, true);

      const hit = intersects.find(item => item.object.userData && item.object.userData.partData);
      if (hit && this.onPartSelected) {
        this.onPartSelected(hit.object);
      }
    });
  }

  initResizeListener() {
    window.addEventListener('resize', () => {
      const width = this.container.clientWidth;
      const height = this.container.clientHeight;
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(width, height);
    });
  }

  resetCamera() {
    this.camera.position.copy(this.defaultCameraPos);
    this.controls.target.set(0, 0, 0);
    this.controls.update();
  }

  startAnimationLoop() {
    const loop = () => {
      requestAnimationFrame(loop);
      this.controls.update();
      this.renderer.render(this.scene, this.camera);
    };
    loop();
  }
}
