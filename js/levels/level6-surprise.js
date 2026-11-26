import { BONUS_LEVEL } from '../config.js';
import { confetti } from '../ui/confetti.js';

let tick;

export default {
  id: 6,
  mount(el, { isAdmin }) {
    const target = new Date(BONUS_LEVEL.unlockAt).getTime();

    function surprise() {
      el.innerHTML = `
        <div class="surprise">
          <div class="big">🎉💖🎂</div>
          <h2 class="title">${BONUS_LEVEL.title}</h2>
          ${BONUS_LEVEL.image ? `<img class="surprise-img" src="${BONUS_LEVEL.image}" alt="Sorpresa">` : ''}
          <p class="surprise-msg">${BONUS_LEVEL.message}</p>
        </div>`;
      confetti(5000);
    }
    function countdown() {
      const diff = target - Date.now();
      if (diff <= 0 || isAdmin) { clearInterval(tick); return surprise(); }
      const s = Math.floor(diff / 1000);
      const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
      el.innerHTML = `
        <div class="countdown">
          <div class="big">🔮</div>
          <p class="hint">Esta sorpresa se abre a una hora muy especial...</p>
          <div class="cd">
            <div><b>${d}</b><small>días</small></div><div><b>${h}</b><small>horas</small></div>
            <div><b>${m}</b><small>min</small></div><div><b>${sec}</b><small>seg</small></div>
          </div>
        </div>`;
    }
    countdown();
    tick = setInterval(countdown, 1000);
  },
  unmount() { clearInterval(tick); },
};
