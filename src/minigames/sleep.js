// Mini-jeu: Dormir — alignement / relaxation (POC)
export default {
  scene: null,
  gm: null,
  init(ctx) { this.scene = ctx.scene; this.gm = ctx.gm; return Promise.resolve(); },

  start(params = {}) {
    return new Promise((resolve) => {
      const scene = this.scene;
      const { width, height } = scene.scale;
      const bg = scene.add.rectangle(width/2, height/2, 420, 160, 0x112233).setDepth(1000);
      const title = scene.add.text(width/2, height/2 - 50, 'Mini-jeu : Dormir', { font: '18px Arial', fill: '#fff' }).setOrigin(0.5).setDepth(1001);

      // a calm pointer that slowly moves; stop it near center
      const barX = width/2 - 160;
      const barY = height/2 + 10;
      const barW = 320; const barH = 20;
      const bar = scene.add.rectangle(barX, barY, barW, barH, 0x333344).setOrigin(0,0.5).setDepth(1001);
      const target = scene.add.rectangle(barX + barW/2 - 30, barY, 60, barH, 0x66eeaa).setOrigin(0,0.5).setDepth(1002);
      const pointer = scene.add.rectangle(barX, barY, 8, barH+4, 0xffffff).setOrigin(0.5,0.5).setDepth(1003);

      let t = 0; const speed = 0.25; let running = true;
      const key = scene.input.keyboard.addKey('SPACE');

      const updateFn = () => { if (!running) return; t += scene.game.loop.delta/1000 * speed; const norm = (Math.sin(t*Math.PI*2)*0.5 + 0.5); pointer.x = barX + norm*barW; };
      scene.events.on('update', updateFn);

      function cleanup() { bg.destroy(); title.destroy(); bar.destroy(); target.destroy(); pointer.destroy(); key.destroy(); }

      key.on('down', () => {
        if (!running) return;
        const normPos = (pointer.x - barX) / barW;
        const center = 0.5; const dist = Math.abs(normPos - center);
        const success = dist < 0.12; // fairly wide
        const score = Math.round((1 - Math.min(1, dist/0.5)) * 100);
        scene.events.off('update', updateFn);
        running = false; cleanup(); resolve({ deltaStats: { Energie: success ? 8 : 2, 'Stabilité mentale': success ? 6 : -2 }, events: [success ? 'Sommeil réparateur' : 'Sommeil agité'], score });
      });

      scene.time.delayedCall(20000, () => { if (!running) { return; } scene.events.off('update', updateFn); running = false; cleanup(); resolve({ deltaStats: { Energie: 2 }, events: ['Sommeil interrompu'], score: 0 }); });
    });
  }
};