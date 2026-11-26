const PREFIX = 'tesoro:progress:';

export class LocalStorageRepo {
  async load(username) {
    try {
      const raw = localStorage.getItem(PREFIX + username);
      return raw ? this.migrate(JSON.parse(raw)) : null;
    } catch { return null; }
  }
  async save(username, data) {
    try { localStorage.setItem(PREFIX + username, JSON.stringify({ ...data, updatedAt: Date.now() })); } catch {}
  }
  async reset(username) {
    try { localStorage.removeItem(PREFIX + username); } catch {}
  }
  async resetAll() {
    try {
      Object.keys(localStorage).filter(k => k.startsWith(PREFIX)).forEach(k => localStorage.removeItem(k));
    } catch {}
  }
  // Aquí se migran datos viejos cuando cambie schemaVersion (sin perder progreso).
  migrate(d) { return d; }
}
