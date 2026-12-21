import { FORCE_RESET, LEVELS, BONUS_ID, BONUS_LEVEL } from './config.js';
import { createRepo } from './storage/ProgressRepository.js';
import { Progress } from './progress.js';
import { login, currentUser, logout } from './auth.js';
import { startVersionWatch } from './version.js';
import { renderMap } from './ui/map.js';
import { showModal } from './ui/modal.js';
import { confetti } from './ui/confetti.js';

const app = document.getElementById('app');
const repo = createRepo();
let progress = null;
let activeLevel = null;

// ---------- reset de pruebas ----------
const params = new URLSearchParams(location.search);
if (FORCE_RESET || params.get('reset') === '1') {
  await repo.resetAll();
  if (params.get('reset')) { params.delete('reset'); history.replaceState(null, '', location.pathname + (params.toString() ? '?' + params : '') + location.hash); }
}

// ---------- niveles (carga perezosa) ----------
const LOADERS = {
  1: () => import('./levels/level1-gift.js'),
  2: () => import('./levels/level2-minesweeper.js'),
  3: () => import('./levels/level3-puzzle.js'),
  4: () => import('./levels/level4-trivia.js'),
  5: () => import('./levels/level5-tetris.js'),
  [BONUS_ID]: () => import('./levels/level6-surprise.js'),
};

// ---------- router por hash ----------
const go = (h) => { if (location.hash === h) route(); else location.hash = h; };
window.addEventListener('hashchange', route);
startVersionWatch(() => !activeLevel);
route();

async function route() {
  teardownLevel();
  const user = currentUser();
  const hash = location.hash || '#/map';
  if (!user) return renderLogin();
  if (!progress || progress.user.username !== user.username) progress = await new Progress(repo, user).init();

  const m = hash.match(/^#\/level\/(\d+)/);
  if (m) return openLevel(+m[1]);
  renderMapScreen();
}

function teardownLevel() {
  try { activeLevel?.unmount?.(); } catch {}
  activeLevel = null;
  document.querySelectorAll('.modal-overlay,.confetti').forEach(e => e.remove());
}

// ---------- pantallas ----------
function renderLogin() {
  app.innerHTML = `
    <main class="screen login">
      <div class="login-card">
        <div class="stickers">🎸 ☕ 🐶 🧴 🐕 🎤</div>
        <h1 class="title">Camino al Tesoro</h1>
        <p class="subtitle">Un regalo hecho solo para ti 💖</p>
        <form id="f">
          <label>Usuario<input name="u" autocomplete="username" autocapitalize="none" required></label>
          <label>Contraseña<input name="p" type="password" autocomplete="current-password" required></label>
          <p class="error" id="err" hidden>Usuario o contraseña incorrectos 🥺</p>
          <button class="btn" type="submit">Entrar ✨</button>
        </form>
      </div>
    </main>`;
  app.querySelector('#f').onsubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const u = await login(fd.get('u'), fd.get('p'));
    if (!u) return (app.querySelector('#err').hidden = false);
    progress = null;
    go('#/map');
  };
}

function renderMapScreen() {
  const user = progress.user;
  renderMap(app, {
    progress,
    onOpen: (id) => go('#/level/' + id),
    onLogout: () => { logout(); progress = null; go('#/login'); },
    onAdminReset: async (who) => {
      await repo.reset(who);
      if (who === user.username) progress = await new Progress(repo, user).init();
      renderMapScreen();
    },
    repo,
  });
}

async function openLevel(id) {
  const meta = id === BONUS_ID ? { id, title: BONUS_LEVEL.title, icon: '🎉' } : LEVELS.find(l => l.id === id);
  if (!meta || !progress.isUnlocked(id)) return go('#/map');
  app.innerHTML = `
    <main class="screen level">
      <header class="level-head">
        <button class="btn btn-small btn-secondary" id="back">← Mapa</button>
        <h2 class="title">${meta.icon} ${meta.title}</h2>
        <span></span>
      </header>
      <section id="level-body" class="level-body"></section>
    </main>`;
  app.querySelector('#back').onclick = () => go('#/map');
  const mod = await LOADERS[id]();
  activeLevel = mod.default;
  const body = app.querySelector('#level-body');

  activeLevel.mount(body, {
    isAdmin: progress.isAdmin,
    previous: progress.state.data[id],
    onComplete: async (extra) => {
      const first = !progress.isCompleted(id);
      await progress.complete(id, extra);
      confetti();
      const nextId = id + 1;
      // tras el último nivel principal solo se ofrece volver al mapa (ahí aparece la sorpresa)
      const hasNext = LEVELS.some(l => l.id === nextId);
      const keyPart = LEVELS.find(l => l.id === id)?.keyPart;
      const keyHtml = keyPart ? `<p class="key-part">🔑 Fragmento de la llave: <b>${keyPart}</b></p>` : '';
      showModal({
        title: id === BONUS_ID ? '💖' : '¡Nivel completado! 🎉',
        html: id === BONUS_ID ? '' : keyHtml + (hasNext && first ? 'Se desbloqueó el siguiente nivel ✨' : (!hasNext ? '¡Completaste todos los niveles! Regresa al mapa 💖' : '¡Lo lograste!')),
        buttons: [
          ...(hasNext && id !== BONUS_ID ? [{ label: 'Siguiente nivel →', onClick: () => go('#/level/' + nextId) }] : []),
          { label: 'Volver al mapa', secondary: hasNext && id !== BONUS_ID, onClick: () => go('#/map') },
        ],
      });
    },
  });
}
