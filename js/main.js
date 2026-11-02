/**
 * Main Application Bootstrap
 * Inizializza il modello 3D, la scena Three.js e il controller della UI.
 */
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('canvas-wrapper');

  // Inizializza il modello della scrivania
  const deskModel = new DeskModel();

  // Inizializza il gestore della scena 3D
  const sceneManager = new SceneManager(container, (selectedMesh) => {
    uiController.showPartDetails(selectedMesh);
  });

  // Aggiunge la scrivania alla scena Three.js
  sceneManager.scene.add(deskModel.root);

  // Inizializza il controller dell'interfaccia utente
  const uiController = new UIController(deskModel, sceneManager);

  // Avvia il loop di rendering 3D
  sceneManager.startAnimationLoop();

  console.log('Visualizzatore 3D Scrivania avviato con successo.');
});
