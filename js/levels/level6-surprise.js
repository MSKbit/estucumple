import { BONUS_LEVEL } from '../config.js';
import { confetti } from '../ui/confetti.js';
import { sha256 } from '../auth.js';
import { vigenere, normalizeKey } from '../cipher.js';

let tick, typer;

export default {
  id: 6,
  mount(el, { isAdmin }) {
    const target = new Date(BONUS_LEVEL.unlockAt).getTime();

    function surprise() {
      el.innerHTML = `
        <div class="surprise">
          <div class="big">🔐</div>
          <h2 class="title">${BONUS_LEVEL.title}</h2>
          <p class="hint">Tu mensaje está cifrado. Escribe la llave completa para leerlo.</p>
          <pre class="cipher-box"></pre>
          <form class="key-form" autocomplete="off">
            <input name="k" placeholder="Llave" autocapitalize="characters" autocorrect="off" spellcheck="false" required>
            <button class="btn" type="submit">Descifrar 🔓</button>
          </form>
          <p class="error" id="kerr" hidden>Clave incorrecta 🥺</p>
        </div>`;
      el.querySelector('.cipher-box').textContent = BONUS_LEVEL.cipherText;
      const form = el.querySelector('.key-form');
      form.onsubmit = async (e) => {
        e.preventDefault();
        const key = normalizeKey(form.k.value);
        const err = el.querySelector('#kerr');
        if (!key || (await sha256(key)) !== BONUS_LEVEL.keyHash) {
          err.hidden = false;
          form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake');
          return;
        }
        reveal(vigenere(BONUS_LEVEL.cipherText, key, -1));
      };
    }
    function reveal(plain) {
      el.innerHTML = `
        <div class="surprise">
          <div class="big">🎉💖🎂</div>
          <h2 class="title">${BONUS_LEVEL.title}</h2>
          ${BONUS_LEVEL.image ? `<img class="surprise-img" src="${BONUS_LEVEL.image}" alt="Sorpresa">` : ''}
          <p class="surprise-msg plain-msg"></p>
          <button class="coupon" type="button" hidden>
            <span class="coupon-stub">CUPÓN</span>
            <span class="coupon-body"><span class="coupon-text">🎁 Un regalo para ti</span><span class="coupon-tip">Tócame 👆</span></span>
          </button>
        </div>`;
      const out = el.querySelector('.plain-msg');
      const coupon = el.querySelector('.coupon');
      coupon.onclick = () => { coupon.classList.add('used'); coupon.querySelector('.coupon-text').textContent = 'Válido por una cena romántica 🍽️💖'; confetti(2000); };
      const chars = [...plain];
      let i = 0;
      typer = setInterval(() => {
        out.textContent += chars[i++];
        if (i >= chars.length) { clearInterval(typer); coupon.hidden = false; }
      }, 35);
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
  unmount() { clearInterval(tick); clearInterval(typer); },
};
