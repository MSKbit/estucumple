import { PUZZLE } from '../config.js';
import { nextHint } from '../puzzle-guide.js';

let keyHandler;

export default {
  id: 3,
  mount(el, { onComplete }) {
    const N = PUZZLE.size, T = N * N, BLANK = T - 1;
    let arr = Array.from({ length: T }, (_, i) => i); // arr[pos] = valor de ficha
    let moves = 0, solved = false;

    // mezcla con movimientos válidos desde el estado resuelto => siempre resoluble
    let b = BLANK, prev = -1;
    for (let k = 0; k < PUZZLE.shuffleMoves || isSolved(); k++) {
      const nb = neighbors(b).filter(x => x !== prev);
      const t = nb[(Math.random() * nb.length) | 0];
      [arr[b], arr[t]] = [arr[t], arr[b]]; prev = b; b = t;
    }

    function neighbors(p) {
      const r = (p / N) | 0, c = p % N, o = [];
      if (r > 0) o.push(p - N); if (r < N - 1) o.push(p + N);
      if (c > 0) o.push(p - 1); if (c < N - 1) o.push(p + 1);
      return o;
    }
    function isSolved() { return arr.every((v, i) => v === i); }

    el.innerHTML = `
      <div class="puzzle-wrap">
        <p class="hint">Ordena la imagen 🧩 · Movimientos: <b id="mv">0</b></p>
        <div class="puzzle" id="board" style="--n:${N}"></div>
        <div class="puzzle-tools">
          <label class="check-label"><input type="checkbox" id="nums"> Números</label>
          <label class="check-label"><input type="checkbox" id="guide"> Guía</label>
          <button class="btn btn-small btn-secondary" id="peek">👀 Ver imagen</button>
        </div>
        <p class="hint guide-msg" id="guidemsg" hidden></p>
        <img class="peek-img" id="peekimg" src="${PUZZLE.image}" alt="Imagen guía" hidden>
      </div>`;
    const board = el.querySelector('#board');
    const tiles = [];
    for (let v = 0; v < T; v++) {
      const t = document.createElement('div');
      t.className = 'tile' + (v === BLANK ? ' blank' : '');
      const row = (v / N) | 0, col = v % N;
      t.style.backgroundImage = `url(${PUZZLE.image})`;
      t.style.backgroundSize = `${N * 100}% ${N * 100}%`;
      t.style.backgroundPosition = `${(col / (N - 1)) * 100}% ${(row / (N - 1)) * 100}%`;
      t.innerHTML = `<span class="num">${v + 1}</span>`;
      t.dataset.v = v;
      t.onclick = () => tap(v);
      board.appendChild(t); tiles[v] = t;
    }
    function place() {
      arr.forEach((v, pos) => {
        tiles[v].style.left = (pos % N) * (100 / N) + '%';
        tiles[v].style.top = ((pos / N) | 0) * (100 / N) + '%';
      });
    }
    // guía: recalcula según el tablero actual (grupo en curso, destino y ficha a tocar)
    const guideBox = el.querySelector('#guide'), guideMsg = el.querySelector('#guidemsg');
    function clearGuide() {
      board.querySelectorAll('.guide-target').forEach(d => d.remove());
      tiles.forEach(t => t.classList.remove('guide-piece', 'guide-tap'));
      guideMsg.hidden = true;
    }
    function updateGuide() {
      clearGuide();
      if (!guideBox.checked || solved) return;
      const h = nextHint(arr, N);
      if (!h) return;
      h.group.forEach(v => {
        tiles[v].classList.add('guide-piece');
        if (arr[v] === v) return;
        const d = document.createElement('div');
        d.className = 'guide-target';
        d.textContent = v + 1;
        d.style.left = (v % N) * (100 / N) + '%';
        d.style.top = ((v / N) | 0) * (100 / N) + '%';
        board.appendChild(d);
      });
      tiles[arr[h.tapCell]].classList.add('guide-tap');
      const nums = h.group.map(v => '#' + (v + 1)).join(' y ');
      guideMsg.textContent = `Acomoda ${h.group.length > 1 ? 'las piezas' : 'la pieza'} ${nums} · toca la ficha que brilla ✨`;
      guideMsg.hidden = false;
    }
    guideBox.onchange = updateGuide;
    function tap(v) {
      if (solved) return;
      const p = arr.indexOf(v), bp = arr.indexOf(BLANK);
      const pr = (p / N) | 0, pc = p % N, br = (bp / N) | 0, bc = bp % N;
      if (pr !== br && pc !== bc) return;
      shift(p, bp);
    }
    // desliza la fila/columna completa hacia el hueco
    function shift(p, bp) {
      const step = p === bp ? 0 : (((p / N) | 0) === ((bp / N) | 0) ? (p < bp ? 1 : -1) : (p < bp ? N : -N));
      if (!step) return;
      let cur = bp;
      while (cur !== p) { const nxt = cur - step; [arr[cur], arr[nxt]] = [arr[nxt], arr[cur]]; cur = nxt; }
      moves++; el.querySelector('#mv').textContent = moves;
      place();
      if (isSolved()) finish(); else updateGuide();
    }
    function arrow(dx, dy) { // mueve una ficha vecina hacia el hueco
      const bp = arr.indexOf(BLANK), r = (bp / N) | 0, c = bp % N;
      const rr = r + dy, cc = c + dx;
      if (rr < 0 || rr >= N || cc < 0 || cc >= N) return;
      shift(rr * N + cc, bp);
    }
    function finish() {
      solved = true; clearGuide();
      tiles[BLANK].classList.remove('blank');
      board.classList.add('solved');
      setTimeout(() => onComplete({ moves }), 900);
    }

    keyHandler = (e) => {
      const m = { ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowLeft: [1, 0], ArrowRight: [-1, 0] }[e.key];
      if (m) { e.preventDefault(); arrow(...m); }
    };
    document.addEventListener('keydown', keyHandler);

    el.querySelector('#nums').onchange = (e) => board.classList.toggle('show-nums', e.target.checked);
    const peek = el.querySelector('#peek'), img = el.querySelector('#peekimg');
    peek.onclick = () => (img.hidden = !img.hidden);
    place(); updateGuide();
  },
  unmount() { document.removeEventListener('keydown', keyHandler); },
};
