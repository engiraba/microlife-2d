// POC: mini-game 'Travail' - timing bar
// Exports an object with init(context) and start(params)

export default {
  scene: null,
  gm: null,
  init(ctx) {
    this.scene = ctx.scene;
    this.gm = ctx.gm;
    return Promise.resolve();
  },

  start(params = {}) {
    return new Promise((resolve) => {
      const scene = this.scene;
      const { width, height } = scene.scale;

      // Simple UI elements
      const bg = scene.add.rectangle(width/2, height/2, 400, 120, 0x222244, 0.95).setDepth(1000);
      const title = scene.add.text(width/2, height/2 - 40, 'Mini-jeu : Travail (Timing)', { font: '18px Arial', fill: '#fff' }).setOrigin(0.5).setDepth(1001);

      const barX = width/2 - 160;
      const barY = height/2 + 10;
      const barW = 320;
      const barH = 18;

      const barBg = scene.add.rectangle(barX, barY, barW, barH, 0x333333).setOrigin(0,0.5).setDepth(1001);
      const targetZone = { start: 0.45, end: 0.6 }; // normalized
      const tz = scene.add.rectangle(barX + barW * targetZone.start, barY, barW * (targetZone.end - targetZone.start), barH, 0x66cc66).setOrigin(0,0.5).setDepth(1002);
      const pointer = scene.add.rectangle(barX, barY, 6, barH+6, 0xffcc00).setOrigin(0.5,0.5).setDepth(1003);

      let t = 0;
      const speed = 1.0; // cycles per 3 seconds
      let running = true;

      const key = scene.input.keyboard.addKey('SPACE');

      function cleanup() {
        bg.destroy(); title.destroy(); barBg.destroy(); tz.destroy(); pointer.destroy();
        key.destroy();
      }

      function finish(success, score) {
        running = false;
        cleanup();
        resolve({ deltaStats: { Motivation: success ? 6 : -4, Argent: success ? 8 : 0 }, events: [ success ? 'Travail réussi' : 'Travail raté'], score: score });
      }

      // Update loop
      const updateFn = () => {
        if (!running) return;
        t += scene.game.loop.delta / 1000 * speed;
        const norm = (Math.sin(t * Math.PI * 2) * 0.5 + 0.5); // oscillates 0..1
        const px = barX + barW * norm;
        pointer.x = px;
      };

      scene.events.on('update', updateFn);

      key.on('down', () => {
        if (!running) return;
        // determine if pointer is inside target
        const normPos = (pointer.x - barX) / barW;
        let success = normPos >= targetZone.start && normPos <= targetZone.end;
        // anomaly: invert success
        const inverted = scene.anomalies?.current?.type === 'invert';
        if (inverted) success = !success;
        const score = Math.round((1 - Math.abs((targetZone.start + targetZone.end)/2 - normPos)) * 100);
        scene.events.off('update', updateFn);
        finish(success, score);
      });

      // timeout after 15s
      scene.time.delayedCall(15000, () => {
        if (!running) return;
        scene.events.off('update', updateFn);
        finish(false, 0);
      });
    });
  }
};
