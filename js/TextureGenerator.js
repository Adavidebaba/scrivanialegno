/**
 * TextureGenerator: Genera texture procedurali in stile Paulonia / legno chiaro
 * senza dipendere da risorse esterne o incorrere in blocchi CORS.
 */
class TextureGenerator {
  /**
   * Crea una texture di legno procedurale con venature realistiche.
   * @param {number} width - Larghezza canvas
   * @param {number} height - Altezza canvas
   * @returns {THREE.CanvasTexture}
   */
  static createWoodTexture(width = 1024, height = 1024) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    // Tonalità base legno Paulonia (miele chiaro naturale / rovere chiaro)
    const baseGrad = ctx.createLinearGradient(0, 0, width, 0);
    baseGrad.addColorStop(0, '#e2cbaf');
    baseGrad.addColorStop(0.5, '#deb887');
    baseGrad.addColorStop(1, '#d8b17d');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, width, height);

    // Venature fini longitudinali
    ctx.fillStyle = 'rgba(120, 80, 40, 0.05)';
    for (let x = 0; x < width; x += 2) {
      const wobble = Math.sin(x * 0.05) * 4;
      ctx.fillRect(x + wobble, 0, 1 + Math.random() * 2, height);
    }

    // Fiammature più larghe e nodi discreti
    for (let i = 0; i < 8; i++) {
      const centerX = Math.random() * width;
      const grad = ctx.createRadialGradient(centerX, height / 2, 20, centerX, height / 2, 400);
      grad.addColorStop(0, 'rgba(160, 110, 60, 0.07)');
      grad.addColorStop(1, 'rgba(240, 210, 175, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }

    // Rumore per grana del legno
    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (Math.random() - 0.5) * 12;
      data[i] = Math.min(255, Math.max(0, data[i] + noise));
      data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
      data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
    }
    ctx.putImageData(imgData, 0, 0);

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    return texture;
  }
}
