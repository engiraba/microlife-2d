import Phaser from 'phaser';
import GameManager from '../engine/gameManager.js';
import HUD from '../ui/HUD.js';
import Anomalies from '../engine/anomalies.js';

export default class WorldScene extends Phaser.Scene {
  constructor() {
    super({ key: 'WorldScene' });
  }

  preload() {
    // placeholder; later load sprites/audio
  }

  create() {
    this.gameManager = new GameManager(this.game);
    this.hud = new HUD(this, this.gameManager);
    this.anomalies = new Anomalies(this, this.gameManager);
    this.anomalies.start();

    // simple player rectangle
    this.player = this.add.rectangle(400, 300, 28, 36, 0x88ccff);

    // Audio helper (simple beep) — avoids bundling assets for POC
    this.audioCtx = null;
    this.playBeep = (type='success') => {
      try {
        if (!this.audioCtx) this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const o = this.audioCtx.createOscillator();
        const g = this.audioCtx.createGain();
        o.connect(g); g.connect(this.audioCtx.destination);
        o.type = type === 'success' ? 'sine' : 'square';
        o.frequency.value = type === 'success' ? 880 : 220;
        g.gain.value = 0.0001;
        const now = this.audioCtx.currentTime;
        g.gain.exponentialRampToValueAtTime(0.1, now + 0.01);
        o.start(now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
        o.stop(now + 0.16);
      } catch (e) { /* ignore */ }
    };

    // Touch controls (simple on-screen buttons for mobile)
    this.touchControls = null;
    this._touchDir = null;
    const showTouchControls = () => {
      if (this.touchControls) return;
      const container = document.createElement('div');
      container.id = 'touch-controls';
      container.style.position = 'fixed';
      container.style.left = '10px';
      container.style.bottom = '10px';
      container.style.zIndex = 1000;

      const makeBtn = (label, w=50) => { const b=document.createElement('button'); b.innerText=label; b.style.width = w+'px'; b.style.height = '50px'; b.style.margin='2px'; return b; };
      const left = makeBtn('◀'); const right = makeBtn('▶'); const up = makeBtn('▲'); const down = makeBtn('▼'); const interact = makeBtn('E', 60);

      left.onpointerdown = ()=> this._touchDir = 'left'; left.onpointerup = ()=> this._touchDir = null;
      right.onpointerdown = ()=> this._touchDir = 'right'; right.onpointerup = ()=> this._touchDir = null;
      up.onpointerdown = ()=> this._touchDir = 'up'; up.onpointerup = ()=> this._touchDir = null;
      down.onpointerdown = ()=> this._touchDir = 'down'; down.onpointerup = ()=> this._touchDir = null;
      interact.onpointerdown = ()=> { this.performAction('Travail'); };

      container.appendChild(up); container.appendChild(left); container.appendChild(down); container.appendChild(right); container.appendChild(interact);
      document.body.appendChild(container);
      this.touchControls = container;
    };

    if ('ontouchstart' in window || window.innerWidth < 600) showTouchControls();

    // Export / Import Save UI
    const exportBtn = document.createElement('button');
    exportBtn.innerText = 'Export Save';
    exportBtn.style.position = 'fixed';
    exportBtn.style.left = '20px';
    exportBtn.style.bottom = '20px';
    exportBtn.onclick = () => {
      const data = this.gameManager.exportSave();
      const blob = new Blob([data], {type:'application/json'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'microlife_save.json'; a.click(); URL.revokeObjectURL(url);
    };
    const importBtn = document.createElement('button');
    importBtn.innerText = 'Import Save';
    importBtn.style.position = 'fixed';
    importBtn.style.left = '120px';
    importBtn.style.bottom = '20px';
    const fileInput = document.createElement('input'); fileInput.type='file'; fileInput.accept='application/json'; fileInput.style.display='none';
    importBtn.onclick = () => fileInput.click();
    fileInput.onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader(); r.onload = (ev) => { try { this.gameManager.importSave(ev.target.result); this.hud.update(); this.playBeep('success'); } catch(e) { console.warn(e); this.playBeep('fail'); } }; r.readAsText(f);
    };
    document.body.appendChild(exportBtn); document.body.appendChild(importBtn); document.body.appendChild(fileInput);

    // debug anomaly trigger
    const toggle = document.createElement('button');
    toggle.id = 'toggle-anomaly';
    toggle.innerText = 'Trigger Anomaly';
    toggle.style.position = 'fixed';
    toggle.style.right = '20px';
    toggle.style.bottom = '60px';
    toggle.onclick = () => this.anomalies.triggerManual();
    document.body.appendChild(toggle);

    // Cleanup DOM on scene shutdown
    this.sys.events.on('shutdown', () => {
      if (this.touchControls) this.touchControls.remove();
      if (exportBtn) exportBtn.remove();
      if (importBtn) importBtn.remove();
      if (fileInput) fileInput.remove();
      if (toggle) toggle.remove();
    });
    this.physics.add.existing(this.player);
    this.player.body.setCollideWorldBounds(true);

    // Controls
    this.keys = this.input.keyboard.addKeys('W,A,S,D,UP,LEFT,DOWN,RIGHT,E,SPACE');

    // Actions menu (Phaser Text simple)
    this.actionsOpen = false;
    this.actionsText = this.add.text(10, 500, 'Press E to interact', { font: '16px Arial', fill: '#fff' });

    // Hook events
    this.game.events.on('statsChanged', () => this.hud.update());
    this.game.events.on('journal', (m) => this.hud.pushJournal(m));

    this.lastAction = null;
  }

  update(time, dt) {
    const speed = 160;
    const body = this.player.body;
    body.setVelocity(0);

    if (this.keys.A.isDown || this.keys.LEFT.isDown) body.setVelocityX(-speed);
    if (this.keys.D.isDown || this.keys.RIGHT.isDown) body.setVelocityX(speed);
    if (this.keys.W.isDown || this.keys.UP.isDown) body.setVelocityY(-speed);
    if (this.keys.S.isDown || this.keys.DOWN.isDown) body.setVelocityY(speed);

    // Touch directional input (from on-screen buttons)
    if (this._touchDir) {
      if (this._touchDir === 'left') body.setVelocityX(-speed);
      if (this._touchDir === 'right') body.setVelocityX(speed);
      if (this._touchDir === 'up') body.setVelocityY(-speed);
      if (this._touchDir === 'down') body.setVelocityY(speed);
    }

    // Interact
    if (Phaser.Input.Keyboard.JustDown(this.keys.E)) {
      if (!this.actionsOpen) this.openActionsMenu(); else this.closeActionsMenu();
    }
  }

  openActionsMenu() {
    this.actionsOpen = true;
    const menu = ['Travail', 'Manger', 'Dormir', 'Parler'];
    // Simple menu as DOM to make quick prototyping easier
    const container = document.createElement('div');
    container.id = 'actions-menu';
    container.style.position = 'fixed';
    container.style.right = '20px';
    container.style.top = '80px';
    container.style.background = 'rgba(0,0,0,0.7)';
    container.style.color = 'white';
    container.style.padding = '10px';
    container.style.borderRadius = '6px';
    menu.forEach((m) => {
      const b = document.createElement('button');
      b.innerText = m;
      b.style.display = 'block';
      b.style.width = '120px';
      b.style.margin = '6px 0';
      b.onclick = () => { this.performAction(m); this.closeActionsMenu(); };
      container.appendChild(b);
    });
    document.body.appendChild(container);
    this.domMenu = container;
  }

  closeActionsMenu() {
    this.actionsOpen = false;
    if (this.domMenu) { this.domMenu.remove(); this.domMenu = null; }
  }

  async performAction(action) {
    this.gameManager.addJournal(`Action: ${action}`);
    if (action === 'Travail') {
      // Lazy-load the minigame module
      const mod = await import('../minigames/work.js');
      const mg = mod.default;
      await mg.init({ scene: this, game: this.game, gm: this.gameManager, anomaly: this.anomalies?.current });
      const result = await mg.start({ difficulty: 'normal', anomaly: this.anomalies?.current });
      // Apply result
      if (result && result.deltaStats) {
        this.gameManager.modifyStats(result.deltaStats);
        this.playBeep(result.score > 0 ? 'success' : 'fail');
      }
      if (result && result.events) result.events.forEach(e => this.gameManager.addJournal(e));
      this.gameManager.addJournal(`Travail terminé (score: ${result?.score ?? 0})`);
    } else {
      this.gameManager.addJournal(`Action '${action}' n'est pas encore implémentée (POC)`);
    }
  }
}
