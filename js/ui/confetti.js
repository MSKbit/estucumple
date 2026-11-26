const COLORS = ['#ff8fb8', '#ffc2d9', '#c9a7ff', '#ffd9a8', '#a8e6ff', '#fff'];

export function confetti(duration = 3000) {
  const c = document.createElement('canvas');
  c.className = 'confetti';
  document.body.appendChild(c);
  const ctx = c.getContext('2d');
  const resize = () => { c.width = innerWidth; c.height = innerHeight; };
  resize();
  const items = Array.from({ length: 140 }, () => ({
    x: Math.random() * c.width, y: -Math.random() * c.height,
    s: 6 + Math.random() * 8, vy: 2 + Math.random() * 3, vx: -1 + Math.random() * 2,
    r: Math.random() * 6, vr: -0.1 + Math.random() * 0.2,
    col: COLORS[(Math.random() * COLORS.length) | 0], heart: Math.random() < 0.3,
  }));
  const end = performance.now() + duration;
  (function frame(t) {
    ctx.clearRect(0, 0, c.width, c.height);
    items.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.col;
      if (p.heart) { ctx.font = p.s * 2 + 'px serif'; ctx.fillText('💖', 0, 0); }
      else ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6);
      ctx.restore();
    });
    if (t < end) requestAnimationFrame(frame); else c.remove();
  })(performance.now());
}
