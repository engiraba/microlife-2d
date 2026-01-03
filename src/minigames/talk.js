// Mini-jeu: Parler — choix rapides + jauge sociale (POC)
export default {
  scene: null,
  gm: null,
  init(ctx) { this.scene = ctx.scene; this.gm = ctx.gm; return Promise.resolve(); },

  start(params = {}) {
    return new Promise((resolve) => {
      const scene = this.scene;
      const { width, height } = scene.scale;
      const bg = scene.add.rectangle(width/2, height/2, 420, 160, 0x331122).setDepth(1000);
      const title = scene.add.text(width/2, height/2 - 50, 'Mini-jeu : Parler', { font: '18px Arial', fill: '#fff' }).setOrigin(0.5).setDepth(1001);

      const question = 'Répondez vite : comment réagissez-vous ?';
      const qText = scene.add.text(width/2 - 160, height/2 - 10, question, {font:'14px Arial', fill:'#fff'}).setDepth(1001);
      const opts = [
        { text: '1) Enthousiaste', delta: { Social: +6, Motivation: +3 } },
        { text: '2) Mesuré', delta: { Social: +3 } },
        { text: '3) Brutal honnête', delta: { Social: -4, Motivation: -2 } }
      ];
      const list = scene.add.group();
      opts.forEach((o,i) => list.add(scene.add.text(width/2 -160, height/2 + 20 + i*22, o.text, {font:'14px Arial', fill:'#ddd'}).setDepth(1001)));

      const k1 = scene.input.keyboard.addKey('ONE');
      const k2 = scene.input.keyboard.addKey('TWO');
      const k3 = scene.input.keyboard.addKey('THREE');

      function cleanup() { bg.destroy(); title.destroy(); qText.destroy(); list.getChildren().forEach(c=>c.destroy()); k1.destroy(); k2.destroy(); k3.destroy(); }

      const choose = (i) => { cleanup(); const delta = opts[i].delta; resolve({ deltaStats: delta, events: ['Conversation: '+opts[i].text], score: 50 }); };

      k1.on('down', ()=> choose(0)); k2.on('down', ()=> choose(1)); k3.on('down', ()=> choose(2));

      scene.time.delayedCall(12000, () => { cleanup(); resolve({ deltaStats: { Social: -1 }, events: ['Conversation ratée'], score:0 }); });
    });
  }
};