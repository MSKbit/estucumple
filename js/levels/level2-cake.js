import { CAKE } from '../config.js';

const shuffle = (a) => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);

const dogHtml = (i) => {
  const d = CAKE.dogs[i];
  return `<div class="dog" id="dog${i}"><span class="dog-pic">${d.img ? `<img src="${d.img}" alt="${d.name}">` : ''}<span class="emo"${d.img ? ' hidden' : ''}>${d.emoji}</span></span><small>${d.name}</small></div>`;
};

export default {
  id: 2,
  mount(el, { onComplete }) {
    const steps = CAKE.steps;
    let step = 0, busy = false, speaker = 0;
    el.innerHTML = `
      <div class="kitchen">
        <div class="progress-dots" id="k-dots"></div>
        <p class="question" id="k-prompt"></p>
        <div class="dogs">
          ${dogHtml(0)}
          <div class="dog-say" id="k-bubble">${CAKE.intro}</div>
          ${dogHtml(1)}
        </div>
        <div class="plate" id="k-plate"><div class="cake" id="k-cake"><div class="toppers" id="k-top"></div><div class="layers" id="k-layers"></div></div><div class="plate-base"></div></div>
        <div class="tray" id="k-tray"></div>
        <button class="btn" id="k-blow" hidden>Soplar la vela 🎂</button>
      </div>`;
    const $ = (s) => el.querySelector(s);
    // si una foto no carga, se muestra el emoji
    el.querySelectorAll('.dog-pic img').forEach(img => img.addEventListener('error', () => { img.hidden = true; img.nextElementSibling.hidden = false; }));
    const plate = $('#k-plate'), cake = $('#k-cake'), tray = $('#k-tray'), bubble = $('#k-bubble');

    const say = (text, mood) => {
      bubble.textContent = text;
      const d = $('#dog' + speaker); speaker = 1 - speaker;
      if (mood) { d.classList.remove('happy', 'no'); void d.offsetWidth; d.classList.add(mood); }
    };

    function render() {
      $('#k-dots').innerHTML = steps.map((_, i) => `<span class="${i < step ? 'done' : i === step ? 'now' : ''}"></span>`).join('');
      $('#k-prompt').textContent = steps[step].prompt;
      tray.innerHTML = shuffle(steps[step].options).map((o, i) => `<button class="ing" data-k="${steps[step].options.indexOf(o)}"><span>${o.emoji}</span><small>${o.label}</small></button>`).join('');
      tray.querySelectorAll('.ing').forEach(bindDrag);
    }

    function addLayer(o) {
      if (o.topper) $('#k-top').insertAdjacentHTML('beforeend', `<span class="topper">${o.emoji}</span>`);
      else $('#k-layers').insertAdjacentHTML('beforeend', `<span class="layer" style="background:${o.color};width:${100 - step * 8}%">${o.emoji}</span>`);
    }

    function drop(btn) {
      if (busy) return;
      const o = steps[step].options[+btn.dataset.k];
      if (!o.ok) {
        btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake');
        say(o.reply, 'no'); return;
      }
      busy = true;
      addLayer(o);
      say(o.reply, 'happy');
      step++;
      if (step >= steps.length) {
        tray.innerHTML = ''; $('#k-prompt').textContent = '¡El pastel está listo! 🎉';
        $('#k-dots').innerHTML = steps.map(() => '<span class="done"></span>').join('');
        setTimeout(() => { say(CAKE.finale, 'happy'); $('#k-blow').hidden = false; busy = false; }, 900);
      } else setTimeout(() => { render(); busy = false; }, 700);
    }

    function bindDrag(btn) {
      let ghost = null, sx = 0, sy = 0, moved = false;
      const over = (e) => { const r = plate.getBoundingClientRect(); return e.clientX > r.left - 24 && e.clientX < r.right + 24 && e.clientY > r.top - 24 && e.clientY < r.bottom + 24; };
      btn.onpointerdown = (e) => {
        if (busy) return;
        e.preventDefault(); btn.setPointerCapture(e.pointerId);
        sx = e.clientX; sy = e.clientY; moved = false;
        ghost = document.createElement('div'); ghost.className = 'ing-ghost'; ghost.textContent = btn.querySelector('span').textContent;
        ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px'; ghost.hidden = true;
        document.body.appendChild(ghost);
      };
      btn.onpointermove = (e) => {
        if (!ghost) return;
        if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) > 6) { moved = true; ghost.hidden = false; btn.classList.add('dragging'); }
        ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px';
        plate.classList.toggle('hot', moved && over(e));
      };
      const end = (e) => {
        if (!ghost) return;
        ghost.remove(); ghost = null; btn.classList.remove('dragging'); plate.classList.remove('hot');
        if (!moved || over(e)) drop(btn); // un toque simple también suelta el ingrediente
      };
      btn.onpointerup = end;
      btn.onpointercancel = () => { ghost?.remove(); ghost = null; btn.classList.remove('dragging'); plate.classList.remove('hot'); };
    }

    $('#k-blow').onclick = () => { $('#k-blow').disabled = true; $('#k-cake').classList.add('blown'); setTimeout(() => onComplete({}), 500); };
    render();
  },
  unmount() { document.querySelectorAll('.ing-ghost').forEach(g => g.remove()); },
};
