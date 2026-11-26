import { LEVEL_1 } from '../config.js';

export default {
  id: 1,
  mount(el, { onComplete }) {
    el.innerHTML = `
      <div class="gift-wrap">
        <button class="gift" id="gift" aria-label="Abrir regalo">🎁</button>
        <p class="hint" id="hint">Toca el regalo ✨</p>
        <div class="gift-msg" id="msg" hidden>
          <p>${LEVEL_1.message}</p>
          <button class="btn" id="go">¡Vamos! 💖</button>
        </div>
      </div>`;
    const gift = el.querySelector('#gift');
    gift.onclick = () => {
      gift.classList.add('open');
      gift.textContent = '💝';
      el.querySelector('#hint').hidden = true;
      el.querySelector('#msg').hidden = false;
    };
    el.querySelector('#go').onclick = () => onComplete();
  },
  unmount() {},
};
