import { TRIVIA } from '../config.js';

let timer;

export default {
  id: 4,
  mount(el, { onComplete }) {
    let i = 0;
    function render() {
      const q = TRIVIA[i];
      el.innerHTML = `
        <div class="trivia">
          <div class="progress-dots">${TRIVIA.map((_, k) => `<span class="${k < i ? 'done' : k === i ? 'now' : ''}"></span>`).join('')}</div>
          <p class="hint">Pregunta ${i + 1} de ${TRIVIA.length} · Dificultad ${'⭐'.repeat(i + 1)}</p>
          <h3 class="question">${q.q}</h3>
          <div class="options">${q.options.map((o, k) => `<button class="btn option" data-k="${k}">${o}</button>`).join('')}</div>
          <p class="feedback" id="fb"></p>
        </div>`;
      el.querySelectorAll('.option').forEach(b => b.onclick = () => answer(b));
    }
    function answer(btn) {
      const k = +btn.dataset.k, fb = el.querySelector('#fb');
      if (k === TRIVIA[i].correct) {
        btn.classList.add('correct');
        el.querySelectorAll('.option').forEach(b => b.disabled = true);
        fb.textContent = '¡Correcto! 🎉';
        timer = setTimeout(() => { i++; i >= TRIVIA.length ? onComplete() : render(); }, 900);
      } else {
        btn.classList.add('wrong'); btn.disabled = true;
        fb.textContent = '¡Casi! Inténtalo otra vez 💭';
      }
    }
    render();
  },
  unmount() { clearTimeout(timer); },
};
