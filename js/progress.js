import { LEVELS, BONUS_ID, BONUS_LEVEL } from './config.js';
import { emptyProgress } from './storage/ProgressRepository.js';

export class Progress {
  constructor(repo, user) { this.repo = repo; this.user = user; this.state = emptyProgress(); }

  async init() {
    this.state = (await this.repo.load(this.user.username)) || emptyProgress();
    return this;
  }
  get isAdmin() { return this.user.role === 'admin'; }
  isCompleted(id) { return this.state.completed.includes(id); }
  allMainDone() { return LEVELS.every(l => this.isCompleted(l.id)); }

  isUnlocked(id) {
    if (this.isAdmin) return true;
    if (id === BONUS_ID) return BONUS_LEVEL.enabled && this.allMainDone();
    if (id === 1) return true;
    return this.isCompleted(id - 1);
  }

  async complete(id, extra) {
    if (!this.isCompleted(id)) this.state.completed.push(id);
    if (extra !== undefined) this.state.data[id] = { ...(this.state.data[id] || {}), ...extra };
    await this.repo.save(this.user.username, this.state);
  }
  async reset() {
    this.state = emptyProgress();
    await this.repo.reset(this.user.username);
  }
}
