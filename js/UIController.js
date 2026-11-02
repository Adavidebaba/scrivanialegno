/**
 * UIController: Coordina gli input dell'interfaccia utente (slider, pulsanti)
 * e aggiorna lo stato visivo del modello 3D e il pannello delle specifiche tecniche.
 */
class UIController {
  constructor(deskModel, sceneManager) {
    this.deskModel = deskModel;
    this.sceneManager = sceneManager;

    this.isDrawersOpen = false;
    this.isXRayActive = false;
    this.selectedMesh = null;

    this.cacheDOMElements();
    this.bindEvents();
  }

  cacheDOMElements() {
    this.btnToggleDrawers = document.getElementById('btn-toggle-drawers');
    this.btnToggleXray = document.getElementById('btn-toggle-xray');
    this.btnResetView = document.getElementById('btn-reset-view');

    this.sliderExplode = document.getElementById('slider-explode');
    this.labelExplodeVal = document.getElementById('label-explode-val');

    this.sliderDrawers = document.getElementById('slider-drawers');
    this.labelDrawersVal = document.getElementById('label-drawers-val');

    this.detailPanel = document.getElementById('part-detail-panel');
    this.btnClosePanel = document.getElementById('btn-close-panel');

    this.partCategory = document.getElementById('part-category');
    this.partName = document.getElementById('part-name');
    this.partDimensions = document.getElementById('part-dimensions');
    this.partQuantity = document.getElementById('part-quantity');
    this.partFunction = document.getElementById('part-function');
    this.partAssemblyHint = document.getElementById('part-assembly-hint');
  }

  bindEvents() {
    // Bottone toggle cassetti
    this.btnToggleDrawers.addEventListener('click', () => {
      this.isDrawersOpen = !this.isDrawersOpen;
      const targetVal = this.isDrawersOpen ? 100 : 0;
      this.sliderDrawers.value = targetVal;
      this.labelDrawersVal.textContent = `${targetVal}%`;
      this.deskModel.setDrawerOpenFactor(targetVal / 100);
      this.btnToggleDrawers.classList.toggle('active', this.isDrawersOpen);
      this.btnToggleDrawers.querySelector('.btn-text').textContent =
        this.isDrawersOpen ? 'Chiudi Cassetti' : 'Estrai Cassetti';
    });

    // Slider cassetti
    this.sliderDrawers.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      this.labelDrawersVal.textContent = `${val}%`;
      this.deskModel.setDrawerOpenFactor(val / 100);
      this.isDrawersOpen = val > 50;
      this.btnToggleDrawers.classList.toggle('active', this.isDrawersOpen);
    });

    // Slider esploso
    this.sliderExplode.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      this.labelExplodeVal.textContent = `${val}%`;
      this.deskModel.setExplodeFactor(val / 100);
    });

    // Bottone X-Ray / Trasparenza
    this.btnToggleXray.addEventListener('click', () => {
      this.isXRayActive = !this.isXRayActive;
      this.btnToggleXray.classList.toggle('active', this.isXRayActive);
      this.deskModel.setXRay(this.isXRayActive);
    });

    // Reset Camera
    this.btnResetView.addEventListener('click', () => {
      this.sceneManager.resetCamera();
    });

    // Chiusura pannello
    this.btnClosePanel.addEventListener('click', () => {
      this.hidePartDetails();
    });
  }

  showPartDetails(mesh) {
    if (!mesh || !mesh.userData || !mesh.userData.partData) return;

    // Ripristina mesh precedente
    if (this.selectedMesh && this.selectedMesh.material && this.selectedMesh.material.emissive) {
      this.selectedMesh.material.emissive.setHex(0x000000);
    }

    this.selectedMesh = mesh;
    if (this.selectedMesh.material && this.selectedMesh.material.emissive) {
      this.selectedMesh.material.emissive.setHex(0x223344);
    }

    const d = mesh.userData.partData;
    this.partCategory.textContent = d.category || 'Elemento';
    this.partName.textContent = d.name;
    this.partDimensions.textContent = d.dimensions;
    this.partQuantity.textContent = `${d.quantity} pz`;
    this.partFunction.textContent = d.function;
    this.partAssemblyHint.querySelector('span').textContent = d.hint;

    this.detailPanel.classList.remove('hidden');
  }

  hidePartDetails() {
    if (this.selectedMesh && this.selectedMesh.material && this.selectedMesh.material.emissive) {
      this.selectedMesh.material.emissive.setHex(0x000000);
    }
    this.selectedMesh = null;
    this.detailPanel.classList.add('hidden');
  }
}
