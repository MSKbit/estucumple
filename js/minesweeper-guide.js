// Lógica pura del buscaminas: colocación de minas y pistas por deducción.
// Celdas indexadas i = fila * cols + col.

export function neighbors(i, rows, cols) {
  const r = (i / cols) | 0, c = i % cols, o = [];
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
    if (!dr && !dc) continue;
    const rr = r + dr, cc = c + dc;
    if (rr >= 0 && rr < rows && cc >= 0 && cc < cols) o.push(rr * cols + cc);
  }
  return o;
}

// Coloca `count` minas al azar sin tocar la celda `safe` ni sus vecinas (primer toque seguro).
export function placeMines(rows, cols, count, safe) {
  const banned = new Set([safe, ...neighbors(safe, rows, cols)]);
  const pool = [];
  for (let i = 0; i < rows * cols; i++) if (!banned.has(i)) pool.push(i);
  for (let i = pool.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const mines = Array(rows * cols).fill(false);
  pool.slice(0, count).forEach(i => (mines[i] = true));
  return mines;
}

export function countAround(mines, i, rows, cols) {
  return neighbors(i, rows, cols).filter(n => mines[n]).length;
}

// Pista para el estado actual. state = { rows, cols, mines[], revealed[] }.
// Devuelve { type:'safe'|'guess'|'start', cell, mines:[deducidas], reason } o null si ya no hay nada por hacer.
// 'safe'  = casilla segura deducida con lógica (solo con lo que se ve).
// 'guess' = no hay deducción posible; se señala una casilla realmente segura.
export function nextHint({ rows, cols, mines, revealed }, started) {
  if (!started) return { type: 'start', cell: -1, mines: [], reason: 'Toca cualquier casilla: la primera siempre es segura 🍀' };

  const total = rows * cols;
  const num = (i) => countAround(mines, i, rows, cols);
  const knownMine = new Set(), knownSafe = new Map(); // safe: celda -> motivo
  const frontier = [];
  for (let i = 0; i < total; i++) {
    if (revealed[i] && num(i) > 0 && neighbors(i, rows, cols).some(n => !revealed[n])) frontier.push(i);
  }
  const label = (i) => `fila ${((i / cols) | 0) + 1}, columna ${(i % cols) + 1}`;

  let changed = true;
  while (changed) {
    changed = false;
    const info = frontier.map(i => {
      const hidden = neighbors(i, rows, cols).filter(n => !revealed[n] && !knownSafe.has(n));
      const left = num(i) - hidden.filter(n => knownMine.has(n)).length; // minas por encontrar
      return { i, unk: hidden.filter(n => !knownMine.has(n)), left };
    }).filter(x => x.unk.length);

    for (const { i, unk, left } of info) {
      if (left === 0) unk.forEach(n => { if (!knownSafe.has(n)) { knownSafe.set(n, `El ${num(i)} de la ${label(i)} ya tiene todas sus minas, así que las demás casillas a su alrededor son seguras.`); changed = true; } });
      else if (left === unk.length) unk.forEach(n => { if (!knownMine.has(n)) { knownMine.add(n); changed = true; } });
    }
    // regla de subconjuntos: si las incógnitas de A están dentro de las de B
    for (const a of info) for (const b of info) {
      if (a === b || a.unk.length >= b.unk.length || !a.unk.every(n => b.unk.includes(n))) continue;
      const diff = b.unk.filter(n => !a.unk.includes(n)), dm = b.left - a.left;
      if (dm === 0) diff.forEach(n => { if (!knownSafe.has(n)) { knownSafe.set(n, `Comparando el ${num(a.i)} de la ${label(a.i)} con el ${num(b.i)} de la ${label(b.i)}: estas casillas no pueden tener mina.`); changed = true; } });
      else if (dm === diff.length) diff.forEach(n => { if (!knownMine.has(n)) { knownMine.add(n); changed = true; } });
    }
  }

  const deduced = [...knownSafe.keys()].filter(n => !revealed[n]);
  if (deduced.length) {
    const cell = deduced[0];
    return { type: 'safe', cell, mines: [...knownMine], reason: knownSafe.get(cell) };
  }
  // sin deducción: señala una casilla realmente segura pegada a lo ya descubierto
  const safeHidden = [];
  for (let i = 0; i < total; i++) if (!revealed[i] && !mines[i]) safeHidden.push(i);
  if (!safeHidden.length) return null;
  const near = safeHidden.filter(i => neighbors(i, rows, cols).some(n => revealed[n]));
  const pick = (near.length ? near : safeHidden)[0];
  return { type: 'guess', cell: pick, mines: [...knownMine], reason: 'Aquí ya no hay jugada segura por lógica. Esta casilla sí está libre de mina 🍀' };
}
