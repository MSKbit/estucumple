import { MEMORY_CARDS } from '../config.js';

let timer;

export default {
  id: 2,
  mount(el, { onComplete }) {
    const deck = [...MEMORY_CARDS, ...MEMORY_CARDS]
      .map(c => ({ ...c, k: Math.random() }))
      .sort((a, b) => a.k - b.k);
    el.innerHTML = `
      <p class="hint">Encuentra las parejas de las cosas que más quieres 💕 — Movimientos: <b id="mv">0</b></p>
      <div class="memory">${deck.map((c, i) => `
        <button class="mcard" data-i="${i}" aria-label="carta">
          <span class="face back">💖</span>
          <span class="face front">${c.img ? `<img src="${c.img}" alt="${c.label}">` : `<span class="emo">${c.emoji}</span>`}<small>${c.label}</small></span>
        </button>`).join('')}
      </div>`;
    let open = [], locked = false, moves = 0, matched = 0;
    const cards = [...el.querySelectorAll('.mcard')];
    cards.forEach(btn => btn.onclick = () => {
      const i = +btn.dataset.i;
      if (locked || btn.classList.contains('flipped') || btn.classList.contains('matched')) return;
      btn.classList.add('flipped');
      open.push(i);
      if (open.length < 2) return;
      moves++; el.querySelector('#mv').textContent = moves;
      const [a, b] = open; open = [];
      if (deck[a].id === deck[b].id) {
        [a, b].forEach(x => cards[x].classList.add('matched'));
        if (++matched === MEMORY_CARDS.length) timer = setTimeout(() => onComplete({ moves }), 700);
      } else {
        locked = true;
        timer = setTimeout(() => { [a, b].forEach(x => cards[x].classList.remove('flipped')); locked = false; }, 800);
      }
    });
  },
  unmount() { clearTimeout(timer); },
};
