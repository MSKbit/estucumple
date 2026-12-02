// Guía del puzzle deslizante: método por etapas (como lo resuelve una persona).
// arr[pos] = valor de ficha; el hueco es el valor N*N-1 y su lugar final es la última celda.

// Grupos en orden: fichas que se acomodan juntas (par = las dos últimas de una fila/columna).
export function groups(N) {
  const g = [];
  for (let r = 0; r <= N - 3; r++) {
    for (let c = 0; c <= N - 3; c++) g.push([r * N + c]);
    g.push([r * N + N - 2, r * N + N - 1]);
  }
  for (let c = 0; c <= N - 3; c++) g.push([(N - 2) * N + c, (N - 1) * N + c]);
  g.push([(N - 2) * N + N - 2, (N - 2) * N + N - 1, (N - 1) * N + N - 2]);
  return g;
}

// Camino más corto del hueco (BFS) que deja las fichas del grupo en su lugar sin tocar las fijadas.
// Devuelve la celda vecina del hueco que hay que mover primero.
function firstStep(arr, N, group, locked) {
  const T = N * N, BLANK = T - 1;
  const nb = (p) => {
    const r = (p / N) | 0, c = p % N, o = [];
    if (r > 0) o.push(p - N); if (r < N - 1) o.push(p + N);
    if (c > 0) o.push(p - 1); if (c < N - 1) o.push(p + 1);
    return o;
  };
  const key = (s) => s.reduce((k, x) => k * T + x, 0);
  const start = [arr.indexOf(BLANK), ...group.map(v => arr.indexOf(v))];
  const done = (s) => group.every((v, i) => s[i + 1] === v);
  const seen = new Map([[key(start), true]]);
  let frontier = [{ s: start, first: -1 }];
  while (frontier.length) {
    const next = [];
    for (const { s, first } of frontier) {
      if (done(s)) return first;
      for (const n of nb(s[0])) {
        if (locked.has(n)) continue;
        const t = s.map((x, i) => (i === 0 ? n : x === n ? s[0] : x));
        const k = key(t);
        if (seen.has(k)) continue;
        seen.set(k, true);
        next.push({ s: t, first: first < 0 ? n : first });
      }
    }
    frontier = next;
  }
  return -1;
}

// Pista para el estado actual: { group, tapCell } o null si está resuelto.
// group = valores de ficha que toca acomodar; tapCell = celda de la ficha a mover ahora.
export function nextHint(arr, N) {
  const locked = new Set();
  for (const group of groups(N)) {
    if (group.every(v => arr[v] === v)) { group.forEach(v => locked.add(v)); continue; }
    const tapCell = firstStep(arr, N, group, locked);
    return tapCell < 0 ? null : { group, tapCell };
  }
  return null;
}
