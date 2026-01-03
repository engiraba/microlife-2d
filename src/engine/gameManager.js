// Minimal game manager: holds stats, events, and persistence hooks
import Save from '../utils/save.js';

const DEFAULT_STATS = {
  Energie: 50,
  Motivation: 50,
  Intelligence: 50,
  Social: 50,
  Santé: 50,
  'Stabilité mentale': 50,
  Argent: 0
};

class GameManager {
  constructor(game) {
    this.game = game;
    this.stats = Save.load('microlife_stats') || DEFAULT_STATS;
    this.journal = Save.load('microlife_journal') || [];
  }

  modifyStats(delta) {
    Object.entries(delta).forEach(([k, v]) => {
      if (!(k in this.stats)) this.stats[k] = 0;
      this.stats[k] = Math.max(0, Math.min(100, this.stats[k] + v));
    });
    Save.save('microlife_stats', this.stats);
    this.emit('statsChanged', this.stats);
  }

  addJournal(message) {
    this.journal.unshift({t: Date.now(), text: message});
    Save.save('microlife_journal', this.journal);
    this.emit('journal', message);
  }

  exportSave() {
    const data = { stats: this.stats, journal: this.journal };
    return JSON.stringify(data);
  }

  importSave(jsonString) {
    try {
      const data = typeof jsonString === 'string' ? JSON.parse(jsonString) : jsonString;
      if (data.stats) { this.stats = data.stats; Save.save('microlife_stats', this.stats); this.emit('statsChanged', this.stats); }
      if (data.journal) { this.journal = data.journal; Save.save('microlife_journal', this.journal); this.emit('journalImport', this.journal); }
      return true;
    } catch (e) { console.warn('Import failed', e); return false; }
  }

  emit(event, payload) {
    if (this.game && this.game.events) this.game.events.emit(event, payload);
  }
}

export default GameManager;
