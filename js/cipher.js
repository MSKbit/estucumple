// Vigenère sobre alfabeto de 36 símbolos: A-Z = 0-25, 0-9 = 26-35.
// Acentos/tilde se conservan (NFD) y espacios, puntuación y emoji pasan sin cambio.
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const N = ABC.length;

export const normalizeKey = (k) => [...String(k).toUpperCase()].filter(c => ABC.includes(c)).join('');

// dir = +1 cifra, -1 descifra
export function vigenere(text, key, dir = 1) {
  const k = normalizeKey(key);
  if (!k) return text;
  let i = 0;
  const out = [...text.toUpperCase().normalize('NFD')].map(c => {
    const p = ABC.indexOf(c);
    if (p < 0) return c;
    const s = ABC.indexOf(k[i++ % k.length]);
    return ABC[(((p + dir * s) % N) + N) % N];
  });
  return out.join('').normalize('NFC');
}
