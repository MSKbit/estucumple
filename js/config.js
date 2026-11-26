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
  message: 'A esta misma hora, hace unos años, el mundo se hizo más bonito porque llegaste tú. Te quiero muchísimo. Tu sorpresa te espera... 💖',
  image: null, // ej. 'assets/img/sorpresa.jpg'
};

// Backend futuro: cambiar a 'api' cuando exista ApiRepo (ver js/storage/).
export const STORAGE = { driver: 'local', apiUrl: null };

export const LEVEL_1 = {
  message: 'Ana, este es el comienzo de tu camino al tesoro. Cada nivel esconde un pedacito de cariño. ¿Lista para jugar? 💖',
};

// Nivel 2: cartas de memoria (img opcional: ruta a foto de Punki/Loki)
export const MEMORY_CARDS = [
  { id: 'punki',   emoji: '🐶', label: 'Punki' },
  { id: 'loki',    emoji: '🐕', label: 'Loki' },
  { id: 'strokes', emoji: '🎸', label: 'The Strokes' },
  { id: 'coldplay',emoji: '🪩', label: 'Coldplay' },
  { id: 'zoe',     emoji: '🎤', label: 'Zoé' },
  { id: 'skincare',emoji: '🧴', label: 'Skincare' },
  { id: 'friends', emoji: '☕', label: 'Friends' },
  { id: 'b99',     emoji: '🚔', label: 'Brooklyn 99' },
];

// Nivel 3: puzzle
export const PUZZLE = { image: 'assets/img/puzzle.svg', size: 6, shuffleMoves: 250 };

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
    { label: 'Difícil', lines: 10, speed: 250, garbage: 7 },
  ],
};

// Nodos del mapa
export const LEVELS = [
  { id: 1, title: 'Tu primer regalo',  icon: '🎁' },
  { id: 2, title: 'Memoria',           icon: '🧠' },
  { id: 3, title: 'Puzzle',            icon: '🧩' },
  { id: 4, title: 'Trivia Friends',    icon: '☕' },
  { id: 5, title: 'Tetris',            icon: '🎮' },
];
export const BONUS_ID = 6;
