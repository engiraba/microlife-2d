// Minimal HUD: stat bars and journal
export default class HUD {
  constructor(scene, gm) {
    this.scene = scene;
    this.gm = gm;

    this.text = scene.add.text(10, 10, '', { font: '14px Arial', fill: '#fff' }).setDepth(1000);
    this.anomalyText = scene.add.text(600, 10, 'Anomaly: None', { font: '14px Arial', fill: '#ffdd66' }).setDepth(1000);
    this.journal = scene.add.text(10, 440, 'Journal:', { font: '12px Arial', fill: '#ddd', wordWrap: { width: 380 }}).setDepth(1000);

    // listen to anomaly events
    scene.game.events.on('anomalyStart', (a) => { this.anomalyText.setText('Anomaly: ' + a.name); this.pushJournal(`Anomalie démarrée: ${a.name}`); });
    scene.game.events.on('anomalyStop', (a) => { this.anomalyText.setText('Anomaly: None'); this.pushJournal(`Anomalie terminée: ${a.name}`); });

    this.update();
  }

  update() {
    const s = this.gm.stats;
    const lines = Object.keys(s).slice(0,6).map(k => `${k}: ${s[k]}`);
    lines.push(`Argent: ${s.Argent ?? 0}`);
    this.text.setText(lines.join('\n'));
  }

  pushJournal(msg) {
    const now = new Date().toLocaleTimeString();
    const j = `${now} — ${msg}\n` + this.journal.text;
    this.journal.setText(j);
  }
}
