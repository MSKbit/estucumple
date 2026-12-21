import { MINESWEEPER } from '../config.js';
import { neighbors, placeMines, countAround, nextHint } from '../minesweeper-guide.js';

let timerId;

export default {
  id: 2,
  mount(el, { onComplete }) {
    const { rows, cols, mines: MINES } = MINESWEEPER;
    const T = rows * cols;
    let mines, revealed, flagged, started, over, flagMode, secs;

    el.innerHTML = `
      <div class="ms-wrap">
        <p class="hint">Descubre todas las casillas sin mina 💣 · toca para abrir, 🚩 para marcar</p>
        <div class="ms-hud"><span>🚩 <b id="ms-left"></b></span><span>⏱ <b id="ms-time">0</b>s</span></div>
        <div class="ms-board-box">
          <div class="ms-board" id="ms-board" style="--cols:${cols}"></div>
          <div class="tetris-over" id="ms-over" hidden><p id="ms-over-msg"></p><button class="btn" id="ms-retry">Reintentar</button></div>
        </div>
        <div class="puzzle-tools">
          <label class="check-label"><input type="checkbox" id="ms-hint"> 💡 Pista</label>
          <label class="check-label"><input type="checkbox" id="ms-flag"> 🚩 Modo bandera</label>
        </div>
        <p class="hint guide-msg" id="ms-msg" hidden></p>
      </div>`;
    const $ = (s) => el.querySelector(s);
    const board = $('#ms-board'), hintBox = $('#ms-hint'), msg = $('#ms-msg');
    const cells = [];
    for (let i = 0; i < T; i++) {
      const b = document.createElement('button');
      b.className = 'ms-cell'; b.type = 'button';
      let pressTimer = null, longPressed = false;
      b.onpointerdown = () => { longPressed = false; clearTimeout(pressTimer); pressTimer = setTimeout(() => { longPressed = true; toggleFlag(i); }, 450); };
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, () => clearTimeout(pressTimer)));
      b.onclick = () => { if (longPressed) { longPressed = false; return; } flagMode ? toggleFlag(i) : open(i); };
      b.oncontextmenu = (e) => { e.preventDefault(); toggleFlag(i); };
      board.appendChild(b); cells[i] = b;
    }

    function reset() {
      mines = null; revealed = Array(T).fill(false); flagged = Array(T).fill(false);
      started = false; over = false; secs = 0;
      clearInterval(timerId);
      $('#ms-over').hidden = true;
      $('#ms-time').textContent = 0;
      render();
    }

    function toggleFlag(i) {
      if (over || revealed[i]) return;
      flagged[i] = !flagged[i];
      render();
    }

    function open(i) {
      if (over || flagged[i]) return;
      if (!started) {
        started = true; mines = placeMines(rows, cols, MINES, i);
        timerId = setInterval(() => { secs++; $('#ms-time').textContent = secs; }, 1000);
      }
      if (revealed[i]) { chord(i); return; }
      if (mines[i]) return lose(i);
      flood(i);
      checkWin();
      render();
    }
    // abre vecinas de un número cuando ya tiene sus banderas
    function chord(i) {
      const n = countAround(mines, i, rows, cols), nb = neighbors(i, rows, cols);
      if (!n || nb.filter(x => flagged[x]).length !== n) return;
      for (const x of nb) {
        if (flagged[x] || revealed[x]) continue;
        if (mines[x]) return lose(x);
        flood(x);
      }
      checkWin(); render();
    }
    function flood(start) {
      const stack = [start];
      while (stack.length) {
        const i = stack.pop();
        if (revealed[i] || flagged[i]) continue;
        revealed[i] = true;
        if (countAround(mines, i, rows, cols) === 0) stack.push(...neighbors(i, rows, cols));
      }
    }
    function lose(hit) {
      over = true; clearInterval(timerId);
      render(hit);
      $('#ms-over-msg').textContent = '¡Boom! 💥 Pisaste una mina';
      $('#ms-over').hidden = false;
    }
    function checkWin() {
      if (revealed.filter(Boolean).length !== T - MINES) return;
      over = true; clearInterval(timerId);
      mines.forEach((m, i) => { if (m) flagged[i] = true; });
      setTimeout(() => onComplete({ time: secs }), 700);
    }

    function render(hit = -1) {
      for (let i = 0; i < T; i++) {
        const b = cells[i];
        let cls = 'ms-cell', txt = '';
        if (revealed[i]) {
          const n = countAround(mines, i, rows, cols);
          cls += ' open' + (n ? ' n' + n : ''); txt = n || '';
        } else if (over && mines && mines[i] && !flagged[i]) {
          cls += ' open mine' + (i === hit ? ' hit' : ''); txt = '💣';
        } else if (flagged[i]) {
          cls += ' flag'; txt = '🚩';
          if (over && mines && !mines[i]) { cls += ' wrong'; }
        }
        b.className = cls; b.textContent = txt;
      }
      $('#ms-left').textContent = MINES - flagged.filter(Boolean).length;
      updateHint();
    }

    function updateHint() {
      cells.forEach(c => c.classList.remove('guide-tap', 'guide-mine'));
      msg.hidden = true;
      if (!hintBox.checked || over) return;
      const h = nextHint({ rows, cols, mines, revealed }, started);
      if (!h) return;
      if (h.cell >= 0) cells[h.cell].classList.add('guide-tap');
      h.mines.forEach(m => { if (!revealed[m]) cells[m].classList.add('guide-mine'); });
      msg.textContent = h.reason + (h.cell >= 0 ? ' · toca la casilla que brilla ✨' : '') + (h.mines.length ? ' · las punteadas rojas son minas seguras.' : '');
      msg.hidden = false;
    }

    hintBox.onchange = updateHint;
    $('#ms-flag').onchange = (e) => { flagMode = e.target.checked; board.classList.toggle('flag-mode', flagMode); };
    $('#ms-retry').onclick = reset;
    flagMode = false;
    reset();
  },
  unmount() { clearInterval(timerId); },
};
