import { TETRIS } from '../config.js';

const COLS = 10, ROWS = 20;
const STAGES = TETRIS.stages;
const KINDS = 'IOTSZJL';
const SHAPES = {
  I: [[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]],
  O: [[1,1],[1,1]],
  T: [[0,1,0],[1,1,1],[0,0,0]],
  S: [[0,1,1],[1,1,0],[0,0,0]],
  Z: [[1,1,0],[0,1,1],[0,0,0]],
  J: [[1,0,0],[1,1,1],[0,0,0]],
  L: [[0,0,1],[1,1,1],[0,0,0]],
};
const COLORS = { I: '#a8e6ff', O: '#ffe28a', T: '#d4a8ff', S: '#b8f0c0', Z: '#ff9ab8', J: '#9db8ff', L: '#ffc08a' };
const rotate = m => m[0].map((_, i) => m.map(r => r[i]).reverse());

let cleanup = () => {};

export default {
  id: 5,
  mount(el, { onComplete }) {
    el.innerHTML = `
      <div class="tetris-intro" id="sel">
        <h3>¿Cómo se juega? 🎮</h3>
        <p>Las piezas caen solas. Acomódalas para formar <b>líneas completas</b> y desaparecerán.</p>
        <p>Son <b>${STAGES.length} niveles</b>: ${STAGES.map(s => s.label).join(' → ')}. Cada uno es un juego nuevo, más rápido y con piezas ya acomodadas. ¡Limpia las líneas de cada nivel para avanzar!</p>
        <ul class="controls-list">
          <li><span>◀ ▶</span> Mover</li>
          <li><span>⟳</span> Girar</li>
          <li class="wide"><span>⤓</span> Caer de golpe</li>
        </ul>
        <p class="hint">En computadora: flechas ← → ↑ y barra espaciadora.</p>
        <button class="btn" id="play">¡A jugar! 🎮</button>
      </div>
      <div class="tetris" id="game" hidden>
        <div class="tetris-hud"><span id="hud-lines"></span><span id="hud-diff"></span><button class="btn btn-small btn-secondary" id="pause-btn" aria-label="Pausa">⏸</button></div>
        <canvas id="cv"></canvas>
        <div class="tetris-pad">
          <button data-a="left">◀</button><button data-a="rotate">⟳</button><button data-a="right">▶</button>
          <button data-a="drop">⤓</button>
        </div>
        <div class="stage-toast" id="toast" hidden></div>
        <div class="tetris-over" id="over" hidden><p id="over-msg"></p><button class="btn" id="retry">Reintentar</button></div>
        <div class="tetris-over" id="next" hidden><p id="next-msg"></p><button class="btn" id="next-btn">Iniciar</button></div>
        <div class="tetris-over" id="pause" hidden><p>⏸ Pausa</p><button class="btn" id="resume">Continuar</button><button class="btn btn-secondary" id="restart">Reiniciar nivel</button></div>
      </div>`;
    const sel = el.querySelector('#sel'), game = el.querySelector('#game'), cv = el.querySelector('#cv');
    const ctx = cv.getContext('2d');
    let cell = 24, stageIdx = 0, board, cur, lines, running, paused = false, last, acc, raf, repeat, toastTimer, stageTimer;

    el.querySelector('#play').onclick = () => startStage(0);
    el.querySelector('#retry').onclick = () => startStage(stageIdx); // misma etapa donde perdió
    el.querySelector('#pause-btn').onclick = () => pause();
    el.querySelector('#resume').onclick = () => resume();
    el.querySelector('#restart').onclick = () => startStage(stageIdx);

    function size() {
      const w = Math.min(el.clientWidth - 8, 360), h = innerHeight * 0.58;
      cell = Math.max(14, Math.floor(Math.min(w / COLS, h / ROWS)));
      cv.width = cell * COLS; cv.height = cell * ROWS;
      draw();
    }
    window.addEventListener('resize', size);

    function newPiece() {
      const k = KINDS[(Math.random() * 7) | 0];
      const m = SHAPES[k].map(r => [...r]);
      return { k, m, x: ((COLS - m[0].length) / 2) | 0, y: 0 };
    }
    function collide(m, x, y) {
      return m.some((row, r) => row.some((v, c) => v && (x + c < 0 || x + c >= COLS || y + r >= ROWS || (y + r >= 0 && board[y + r][x + c]))));
    }
    function lock() {
      cur.m.forEach((row, r) => row.forEach((v, c) => { if (v && cur.y + r >= 0) board[cur.y + r][cur.x + c] = cur.k; }));
      let cleared = 0;
      for (let r = ROWS - 1; r >= 0; r--) {
        if (board[r].every(Boolean)) { board.splice(r, 1); board.unshift(Array(COLS).fill(null)); cleared++; r++; }
      }
      lines += cleared;
      hud();
      if (lines >= STAGES[stageIdx].lines) return finishStage();
      cur = newPiece();
      if (collide(cur.m, cur.x, cur.y)) end(false);
    }
    const speed = () => STAGES[stageIdx].speed;
    function toast(msg, ms = 1500) {
      const t = el.querySelector('#toast');
      t.textContent = msg; t.hidden = false;
      t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => (t.hidden = true), ms);
    }
    // termina la etapa: espera a que el jugador pulse el botón para iniciar la siguiente
    function finishStage() {
      stop();
      draw();
      if (stageIdx >= STAGES.length - 1) return end(true);
      const next = stageIdx + 1;
      el.querySelector('#next-msg').textContent = `¡Nivel completado! 🎉 Siguiente: ${STAGES[next].label} 🔥`;
      el.querySelector('#next-btn').onclick = () => startStage(next);
      el.querySelector('#next').hidden = false;
    }
    // filas ya insertadas (con huecos al azar, nunca completas)
    function fillGarbage(n) {
      for (let i = 0; i < n; i++) {
        const row = ROWS - 1 - i;
        const holes = new Set();
        while (holes.size < 2) holes.add((Math.random() * COLS) | 0);
        board[row] = board[row].map((_, c) => holes.has(c) ? null : KINDS[(Math.random() * 7) | 0]);
      }
    }

    const actions = {
      left()   { if (!collide(cur.m, cur.x - 1, cur.y)) cur.x--; },
      right()  { if (!collide(cur.m, cur.x + 1, cur.y)) cur.x++; },
      down()   { if (!collide(cur.m, cur.x, cur.y + 1)) cur.y++; else lock(); acc = 0; },
      rotate() {
        const m = rotate(cur.m);
        for (const dx of [0, -1, 1, -2, 2]) if (!collide(m, cur.x + dx, cur.y)) { cur.m = m; cur.x += dx; return; }
      },
      drop()   { while (!collide(cur.m, cur.x, cur.y + 1)) cur.y++; lock(); acc = 0; },
    };
    function act(a) { if (!running) return; actions[a](); draw(); }

    function hud() {
      const s = STAGES[stageIdx];
      el.querySelector('#hud-lines').textContent = `Líneas: ${Math.min(lines, s.lines)} / ${s.lines}`;
      el.querySelector('#hud-diff').textContent = `Nivel ${stageIdx + 1}/${STAGES.length} · ${s.label}`;
    }
    // juego nuevo en la etapa idx (tablero limpio + filas insertadas de esa etapa)
    function startStage(idx) {
      stop();
      clearTimeout(stageTimer);
      stageIdx = idx;
      el.querySelector('#toast').hidden = true;
      board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
      fillGarbage(STAGES[idx].garbage || 0);
      lines = 0; acc = 0; last = performance.now(); running = true; paused = false;
      cur = newPiece();
      sel.hidden = true; game.hidden = false;
      el.querySelector('#over').hidden = true; el.querySelector('#pause').hidden = true; el.querySelector('#next').hidden = true;
      hud(); size();
      raf = requestAnimationFrame(loop);
    }
    function pause() {
      if (!running) return;
      paused = true; stop();
      el.querySelector('#pause').hidden = false;
    }
    function resume() {
      if (!paused) return;
      paused = false; running = true; last = performance.now();
      el.querySelector('#pause').hidden = true;
      raf = requestAnimationFrame(loop);
    }
    function loop(t) {
      if (!running) return;
      acc += t - last; last = t;
      if (acc >= speed()) { acc = 0; actions.down(); }
      draw();
      raf = requestAnimationFrame(loop);
    }
    function end(won) {
      running = false; cancelAnimationFrame(raf); draw();
      if (won) return setTimeout(() => onComplete(), 400);
      el.querySelector('#over-msg').textContent = `¡Ups! Se llenó 🥺 Reintenta el nivel ${STAGES[stageIdx].label}`;
      el.querySelector('#over').hidden = false;
    }
    function stop() { running = false; cancelAnimationFrame(raf); }

    function block(x, y, k, a = 1) {
      ctx.globalAlpha = a;
      ctx.fillStyle = COLORS[k];
      ctx.beginPath(); ctx.roundRect(x * cell + 1, y * cell + 1, cell - 2, cell - 2, cell * 0.25); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.45)';
      ctx.fillRect(x * cell + cell * 0.2, y * cell + cell * 0.18, cell * 0.35, cell * 0.12);
      ctx.globalAlpha = 1;
    }
    function draw() {
      if (!board) return;
      ctx.fillStyle = '#fff7fb'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.strokeStyle = 'rgba(255,143,184,.15)';
      for (let x = 1; x < COLS; x++) { ctx.beginPath(); ctx.moveTo(x * cell, 0); ctx.lineTo(x * cell, cv.height); ctx.stroke(); }
      for (let y = 1; y < ROWS; y++) { ctx.beginPath(); ctx.moveTo(0, y * cell); ctx.lineTo(cv.width, y * cell); ctx.stroke(); }
      board.forEach((row, y) => row.forEach((k, x) => k && block(x, y, k)));
      if (cur && running) {
        let gy = cur.y; while (!collide(cur.m, cur.x, gy + 1)) gy++;
        cur.m.forEach((row, r) => row.forEach((v, c) => v && block(cur.x + c, gy + r, cur.k, 0.2)));
        cur.m.forEach((row, r) => row.forEach((v, c) => v && block(cur.x + c, cur.y + r, cur.k)));
      }
    }

    // teclado
    const onKey = (e) => {
      if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
        if (running) pause(); else if (paused) resume();
        return;
      }
      const m = { ArrowLeft: 'left', ArrowRight: 'right', ArrowDown: 'down', ArrowUp: 'rotate', ' ': 'drop' }[e.key];
      if (m && running) { e.preventDefault(); act(m); }
    };
    document.addEventListener('keydown', onKey);
    // pausa automática al salir de la pestaña
    const onVis = () => { if (document.hidden) pause(); };
    document.addEventListener('visibilitychange', onVis);

    // botones táctiles (con repetición al mantener)
    el.querySelectorAll('.tetris-pad button').forEach(b => {
      const a = b.dataset.a, rep = a === 'left' || a === 'right' || a === 'down';
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault(); act(a);
        if (rep) { clearInterval(repeat); repeat = setTimeout(() => { repeat = setInterval(() => act(a), 70); }, 220); }
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, () => { clearTimeout(repeat); clearInterval(repeat); }));
    });

    cleanup = () => {
      stop(); clearTimeout(repeat); clearInterval(repeat); clearTimeout(toastTimer); clearTimeout(stageTimer);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', size);
    };
  },
  unmount() { cleanup(); cleanup = () => {}; },
};
