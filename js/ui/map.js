import { LEVELS, BONUS_ID, BONUS_LEVEL } from '../config.js';

// posiciones (x%, y%) de los nodos sobre el camino serpenteante
const POS = [[24, 7], [72, 24], [28, 41], [72, 58], [28, 75], [50, 93]];

export function renderMap(app, { progress, onOpen, onLogout, onAdminReset }) {
  const user = progress.user;
  const nodes = LEVELS.map(l => ({ ...l }));
  // el nivel final solo aparece cuando se completaron los 5 niveles (admin lo ve siempre)
  if (BONUS_LEVEL.enabled && (progress.isAdmin || progress.allMainDone())) nodes.push({ id: BONUS_ID, title: 'Sorpresa', icon: '🎁', bonus: true });

  // curva suave entre nodos
  let d = `M${POS[0][0]},${POS[0][1]}`;
  for (let i = 1; i < nodes.length; i++) {
    const [x0, y0] = POS[i - 1], [x1, y1] = POS[i];
    const my = (y0 + y1) / 2;
    d += ` C${x0},${my} ${x1},${my} ${x1},${y1}`;
  }

  const nodeHtml = nodes.map((n, i) => {
    const unlocked = progress.isUnlocked(n.id);
    const done = progress.isCompleted(n.id);
    const cls = ['node', unlocked ? 'unlocked' : 'locked', done ? 'done' : '', n.bonus ? 'bonus' : '',
      unlocked && !done ? 'current' : ''].join(' ');
    const icon = unlocked ? n.icon : '🔒';
    return `<button class="${cls}" style="left:${POS[i][0]}%;top:${POS[i][1]}%" data-id="${n.id}" ${unlocked ? '' : 'disabled'} aria-label="${n.title}">
      <span class="bubble">${icon}${done ? '<span class="check">✓</span>' : ''}</span>
      <span class="label">${n.title}</span>
    </button>`;
  }).join('');

  const parts = LEVELS.filter(l => l.keyPart && progress.isCompleted(l.id)).map(l => l.keyPart);
  const keysHtml = parts.length ? `<p class="key-strip">🔑 Fragmentos: <b>${parts.join(' · ')}</b></p>` : '';

  app.innerHTML = `
    <main class="screen map-screen">
      <header class="map-head">
        <div>
          <h1 class="title">Hola, ${user.displayName} 💖</h1>
          <p class="subtitle">${progress.isAdmin ? 'Modo admin: todo desbloqueado' : 'Sigue el camino hasta el tesoro'}</p>
        </div>
        <button class="btn btn-small btn-secondary" id="logout">Salir</button>
      </header>
      ${keysHtml}
      ${progress.isAdmin ? adminPanel() : ''}
      <div class="map" style="--n:${nodes.length}">
        <svg class="path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="${d}" vector-effect="non-scaling-stroke"/>
        </svg>
        <span class="deco d1">⭐</span><span class="deco d2">🎸</span><span class="deco d3">🐾</span>
        <span class="deco d4">☕</span><span class="deco d5">💄</span><span class="deco d6">🎤</span>
        ${nodeHtml}
      </div>
    </main>`;

  app.querySelector('#logout').onclick = onLogout;
  app.querySelectorAll('.node.unlocked').forEach(b => b.onclick = () => onOpen(+b.dataset.id));
  app.querySelector('#reset-me')?.addEventListener('click', () => confirm('¿Borrar progreso de admin?') && onAdminReset(user.username));
  app.querySelector('#reset-ana')?.addEventListener('click', () => confirm('¿Borrar progreso de Ana?') && onAdminReset('ana'));
  app.querySelector('#reset-all')?.addEventListener('click', () => confirm('¿Borrar progreso de TODOS?') && onAdminReset('ana').then(() => onAdminReset(user.username)));
}

function adminPanel() {
  return `<details class="admin"><summary>🛠 Panel admin</summary>
    <p>Todos los niveles están abiertos (incluida la sorpresa, sin esperar la hora).</p>
    <div class="admin-actions">
      <button class="btn btn-small" id="reset-ana">Reset Ana</button>
      <button class="btn btn-small" id="reset-me">Reset admin</button>
      <button class="btn btn-small" id="reset-all">Reset todo</button>
    </div>
    <p class="hint">Flags en js/config.js: FORCE_RESET, BONUS_LEVEL.enabled. URL: ?reset=1</p>
  </details>`;
}
