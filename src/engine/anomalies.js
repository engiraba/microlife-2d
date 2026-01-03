// Simple anomalies manager (prototype)
export default class Anomalies {
  constructor(scene, gm) {
    this.scene = scene;
    this.gm = gm;
    this.current = null;
    this._timer = null;
  }

  start() {
    // start periodic checks
    this._scheduleNext();
  }

  stop() {
    if (this._timer) this.scene.time.removeEvent(this._timer);
    this._timer = null;
  }

  _scheduleNext() {
    const delay = 10000 + Math.random() * 30000; // 10-40s
    this._timer = this.scene.time.delayedCall(delay, () => this._triggerRandom());
  }

  _triggerRandom() {
    const pool = [
      { type: 'invert', name: 'Contrôle inversé', duration: 8000 },
      { type: 'chaos', name: 'Temps chaotique', duration: 10000 }
    ];
    const pick = pool[Math.floor(Math.random() * pool.length)];
    this._activate(pick);
    this._scheduleNext();
  }

  _activate(anom) {
    this.current = anom;
    this.scene.game.events.emit('anomalyStart', anom);
    // schedule end
    this.scene.time.delayedCall(anom.duration, () => this._deactivate());
    this.gm.addJournal(`Anomalie: ${anom.name} active`);
  }

  _deactivate() {
    if (!this.current) return;
    const name = this.current.name;
    this.current = null;
    this.scene.game.events.emit('anomalyStop', { name });
    this.gm.addJournal(`Anomalie: ${name} terminée`);
  }

  triggerManual() {
    this._triggerRandom();
  }
}
