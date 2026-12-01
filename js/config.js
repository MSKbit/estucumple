// ============================================================
//  CONFIG — único archivo a editar para personalizar el regalo
// ============================================================

// true => borra TODO el progreso guardado en cada carga (para probar desde cero).
// Tip: también funciona abriendo la página con ?reset=1 (una sola vez).
export const FORCE_RESET = false;

// Usuarios. Contraseñas guardadas como SHA-256 (genera nuevas con tools/hash.html).
// Contraseñas de prueba:  ana -> punkiyloki   |   admin -> admin123   (¡cámbialas!)
export const USERS = [
  { username: 'ana',   displayName: 'Ana',   role: 'player', passHash: '2655d13053f7d2a7120d3b9bf9475b3c84a46852e256f47d03e1e89deb9b7c66' },
  { username: 'admin', displayName: 'Admin', role: 'admin',  passHash: '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9' },
];

// Nivel extra sorpresa. enabled:false => no existe en el mapa.
// unlockAt: hora EXACTA de nacimiento (ISO 8601 con zona horaria).
export const BONUS_LEVEL = {
  enabled: true,
  unlockAt: '2026-12-31T08:30:00-06:00', // TODO: poner fecha/hora real de nacimiento
  title: '¡Feliz cumpleaños, Ana! 🎉',
  // Mensaje cifrado con Vigenère (alfabeto A-Z + 0-9). Llave: ANA2912 (no está en el código, solo su hash).
  // Para cambiar texto/llave usa tools/vigenere.html y pega aquí cipherText y keyHash.
  cipherText: 'FRLAY 3MM2L69ẼGS, NN2. FI2CVAK OFJ LYEF9I EI 8I59 46 RVS2R, 32NPIGM5K Y PAJHẼG. H1Y Q R96M2R6, S5 IUVEJN DMCUÍKHDG. 💖',
  keyHash: 'd0a124b2792af5e5e424aad5136232916758dd0520603f48faa6551de68f75fe',
  image: null, // ej. 'assets/img/sorpresa.jpg'
};

// Backend futuro: cambiar a 'api' cuando exista ApiRepo (ver js/storage/).
export const STORAGE = { driver: 'local', apiUrl: null };

export const LEVEL_1 = {
  message: 'Ana, este es el comienzo de tu camino al tesoro. Cada nivel esconde un pedacito de cariño. ¿Lista para jugar? 💖',
};

// Nivel 2: pastel de helado Cookies & Cream con Punki y Loki. Arrastra (o toca) el ingrediente correcto de cada paso.
// ok:true = el bueno; reply = lo que dicen los perritos. color = color de la capa; topper:true = va encima.
// Los incorrectos son opciones realistas (suenan bien pero no van en esta receta).
export const CAKE = {
  // Fotos de los perritos (cuadradas, ~300px). Si falta una foto se muestra el emoji.
  dogs: [
    { name: 'Punki', emoji: '🐶', img: 'assets/img/perritos/punki.jpg' },
    { name: 'Loki',  emoji: '🐕', img: 'assets/img/perritos/loki.jpg' },
  ],
  intro: '¡Guau! Ayúdanos a armar el pastel de helado Cookies & Cream de Ana 🍦🍪',
  finale: '¡Feliz cumpleaños, Ana! 🎶 ¡Sopla la vela!',
  steps: [
    { prompt: '1. Elige la base', options: [
      { emoji: '🍪', label: 'Galleta Oreo con mantequilla', ok: true, color: '#5a4540', reply: '¡Base crujiente de galleta! Así va 😍' },
      { emoji: '🥕', label: 'Bizcocho de zanahoria', reply: 'Es rico, pero con helado se empapa y no combina 🤨' },
      { emoji: '🥧', label: 'Masa de tarta sin azúcar', reply: 'Esa masa es para tartas saladas 😅' } ] },
    { prompt: '2. El helado', options: [
      { emoji: '🍨', label: 'Vainilla con trozos de galleta', ok: true, color: '#f7f1e3', reply: '¡Cookies & cream de verdad! 🤤' },
      { emoji: '🍦', label: 'Vainilla sola', reply: 'Le faltan las galletas, es muy simple 🤔' },
      { emoji: '🍃', label: 'Menta con chocolate', reply: 'Esa es otra receta; a Ana le gusta distinto 😬' } ] },
    { prompt: '3. Una capa crujiente', options: [
      { emoji: '🍪', label: 'Galletas trituradas', ok: true, color: '#8a7068', reply: '¡Crunch crunch! Perfecto 🐾' },
      { emoji: '🍮', label: 'Dulce de leche', reply: 'Rico, pero no es de cookies & cream 😋' },
      { emoji: '🌰', label: 'Nueces picadas', reply: 'Ana no pidió nueces; además las galletas faltan 🙅' } ] },
    { prompt: '4. La cobertura', options: [
      { emoji: '☁️', label: 'Crema batida', ok: true, color: '#fffdf7', reply: '¡Suave y fría, como debe ser! ☁️' },
      { emoji: '🍫', label: 'Ganache caliente', reply: '¡Se derretiría el helado! 🫠' },
      { emoji: '🧈', label: 'Betún de mantequilla', reply: 'Es muy pesado para un pastel helado 😖' } ] },
    { prompt: '5. La decoración', options: [
      { emoji: '🍪', label: 'Galleta Oreo entera', ok: true, topper: true, reply: '¡Queda perfecto! ✨' },
      { emoji: '🍓', label: 'Fresas', reply: 'Se ven lindas, pero ese no es el sabor 🍓' },
      { emoji: '🥥', label: 'Coco rallado', reply: 'No combina con cookies & cream 🤷' } ] },
    { prompt: '6. ¡Falta la vela!', options: [
      { emoji: '🕯️', label: 'Vela de cumpleaños', ok: true, topper: true, reply: '¡Ya casi! 🥳' },
      { emoji: '🪔', label: 'Vela aromática', reply: 'Huele a lavanda, no a pastel 🌸' },
      { emoji: '🎇', label: 'Bengala', reply: '¡Demasiado fuego para un helado! 🔥' } ] },
  ],
};

// Nivel 3: puzzle
export const PUZZLE = { image: 'assets/img/puzzle2.jpeg', size: 5, shuffleMoves: 250 };
// export const PUZZLE = { image: 'assets/img/puzzle.svg', size: 5, shuffleMoves: 250 };


// Nivel 4: trivia Friends (dificultad creciente). correct = índice en options
export const TRIVIA = [
  { q: '¿Cómo se llama el café donde se reúnen los amigos?', options: ['Central Perk', 'Monk\'s Café', 'MacLaren\'s', 'Java Joe\'s'], correct: 0 },
  { q: '¿Cómo se llama la canción más famosa de Phoebe?', options: ['Happy Cat', 'Smelly Cat', 'Lazy Cat', 'Fluffy Cat'], correct: 1 },
  { q: '¿Qué grita Ross mientras intenta subir el sofá por la escalera?', options: ['¡Push!', '¡Lift!', '¡Pivot!', '¡Turn!'], correct: 2 },
  { q: '¿Cómo se llama el personaje de Joey en "Days of Our Lives"?', options: ['Dr. Mark Sloan', 'Dr. Drake Ramoray', 'Dr. Doug Ross', 'Dr. Ray Gunn'], correct: 1 },
  { q: '¿Cuál es el número del departamento de Monica?', options: ['5', '19', '22', '20'], correct: 3 },
];

// Nivel 5: tetris progresivo (sin selector). Cada etapa es un juego NUEVO.
// lines = líneas a limpiar en esa etapa; speed = ms por caída (menos = más rápido);
// garbage = filas ya insertadas al empezar la etapa. Se gana al terminar la última etapa.
// Si pierde, "Reintentar" repite la misma etapa.
export const TETRIS = {
  stages: [
    { label: 'Fácil',   lines: 5,  speed: 800, garbage: 0 },
    { label: 'Medio',   lines: 8,  speed: 500, garbage: 4 },
    { label: 'Difícil', lines: 10, speed: 350, garbage: 7 },
  ],
};

// Nodos del mapa
export const LEVELS = [
// keyPart = fragmento de la llave del bonus que se muestra al completar el nivel
// (los dos primeros caracteres, "AN", se entregan por otro medio).
  { id: 1, title: 'Tu primer regalo',  icon: '🎁', keyPart: 'A' },
  { id: 2, title: 'Pastel de Ana',       icon: '🎂', keyPart: '2' },
  { id: 3, title: 'Puzzle',            icon: '🧩', keyPart: '9' },
  { id: 4, title: 'Trivia Friends',    icon: '☕', keyPart: '1' },
  { id: 5, title: 'Tetris',            icon: '🎮', keyPart: '2' },
];
export const BONUS_ID = 6;
