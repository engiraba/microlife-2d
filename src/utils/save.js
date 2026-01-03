const Save = {
  save(key, obj) {
    try { localStorage.setItem(key, JSON.stringify(obj)); } catch (e) { console.warn('Save failed', e); }
  },
  load(key) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch (e) { console.warn('Load failed', e); return null; }
  }
};

export default Save;
