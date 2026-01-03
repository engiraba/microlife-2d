// Mini-jeu: Manger — puzzle nutrition (POC)
export default {
  scene: null,
  gm: null,
  init(ctx) { this.scene = ctx.scene; this.gm = ctx.gm; return Promise.resolve(); },

  start(params = {}) {
    return new Promise((resolve) => {
      const scene = this.scene;
      const { width, height } = scene.scale;

      const bg = scene.add.rectangle(width/2, height/2, 420, 200, 0x223322).setDepth(1000);
      const title = scene.add.text(width/2, height/2 - 70, 'Mini-jeu : Manger', { font: '18px Arial', fill: '#fff' }).setOrigin(0.5).setDepth(1001);

      const target = 50 + Math.round(Math.random() * 30 - 15); // target nutrition
      const foods = [ {name: 'Salade', v: 18}, {name: 'Pizza', v: 35}, {name: 'Soda', v: 10}, {name: 'Poulet', v: 30} ];

      const info = scene.add.text(width/2 - 160, height/2 - 20, `But: atteindre ~${target} nutrition` , {font:'14px Arial', fill:'#fff'}).setDepth(1001);

      let selection = [];
      const list = scene.add.group();
      foods.forEach((f, i) => {
        const t = scene.add.text(width/2 - 160, height/2 + 10 + i*22, `${i+1}. ${f.name} (${f.v}) — appuyez ${i+1}`, {font:'14px Arial', fill:'#ddd'}).setDepth(1001);
        list.add(t);
      });

      const key1 = scene.input.keyboard.addKey('ONE');
      const key2 = scene.input.keyboard.addKey('TWO');
      const key3 = scene.input.keyboard.addKey('THREE');
      const key4 = scene.input.keyboard.addKey('FOUR');
      const enter = scene.input.keyboard.addKey('ENTER');

      function cleanup() { bg.destroy(); title.destroy(); info.destroy(); list.getChildren().forEach(c=>c.destroy()); key1.destroy(); key2.destroy(); key3.destroy(); key4.destroy(); enter.destroy(); }

      function finish() {
        const total = selection.reduce((s,i) => s + foods[i].v, 0);
        const diff = Math.abs(total - target);
        const success = diff <= 10;
        const healthDelta = success ? 6 : -3;
        const energyDelta = success ? 4 : -2;
        cleanup();
        resolve({ deltaStats: { Santé: healthDelta, Energie: energyDelta }, events: [ `Repas: ${success ? 'bon équilibre' : 'déséquilibre'} (${total}/${target})` ], score: Math.max(0, 100 - diff) });
      }

      key1.on('down', () => { selection.push(0); scene.add.text(width/2 + 40, height/2 + 10, '+Salade', {font:'12px Arial', fill:'#9f9'}).setDepth(1002); });
      key2.on('down', () => { selection.push(1); scene.add.text(width/2 + 40, height/2 + 32, '+Pizza', {font:'12px Arial', fill:'#f99'}).setDepth(1002); });
      key3.on('down', () => { selection.push(2); scene.add.text(width/2 + 40, height/2 + 54, '+Soda', {font:'12px Arial', fill:'#99f'}).setDepth(1002); });
      key4.on('down', () => { selection.push(3); scene.add.text(width/2 + 40, height/2 + 76, '+Poulet', {font:'12px Arial', fill:'#ff9'}).setDepth(1002); });

      enter.on('down', () => { finish(); });

      // timeout fallback
      scene.time.delayedCall(20000, () => { if (selection.length===0) resolve({ deltaStats: { Santé: -2 }, events: ['Repas sauté'], score:0 }); });
    });
  }
};