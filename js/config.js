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
  unlockAt: '2026-12-29T17:19:00-06:00', // TODO: poner fecha/hora real de nacimiento
  title: '¡Feliz cumpleaños, Ana! 🎉',
  // Mensaje cifrado con Vigenère (alfabeto A-Z + 0-9). La llave no se escribe en el código, solo su hash.
  // Para cambiar texto/llave usa tools/vigenere.html y pega aquí cipherText y keyHash.
  cipherText: "H1L2 A13E,\n\n5É IT5 9A5 SACF 6X6R6L15AZEFS5 HAPI6MK6 Y RS 5H7FO QE 2CDARNRKD... F7IPI2KD6N6E LH5FE5 3T 9ẼGS (ZU2I1BA). 5ODN HME4Í2 C54I4T6 PL6 N1 S2A5K L1 F6K9R Q7E 7T9 6S6OK C9́2S N TM K15O B EF R5JI1 EKO5JO 3U6 SĹ LAZBAD́E DA UAQ9J HA5A5N 2GNVTG. NA2LŃ EKS5́K TRNADE5O 7N 5H́1 LA0 EKO54INL Q PL6 L1 EKS5́K DVS7QLLA0DG LL4H1.\n\nEKO5JO 3U6 BLEPYAK LL4H1S 2M̃FK MŃS Q PL6 CND2 TEG SRA EDAGR NL 2MK6RVOJ. MF KAOEK KF DI0DG PL6 E5 V6QK6 C4E4DI Q C1́MG G1K AYC2MQ2D1 MMB8GS YO8QFK (A7NIT5 LÚ PR69J GT4AK BFKA5 J2I1). 6RRS MM1 HE4SGM1 EA4ANHCDO5A 6 HE4RRÍ3K5 3AOE Q L5 KIRNLN 9FC4EÁAC6MRNLD 8GN4A5N 46 Q7E ED 46JRS NHMAR N TM K15O B EKO5JO 2O5DI 9APEJKF 5U4AFS5 EUPHG S96M2O E9́J.\n\nKITU6 BI6CVEFCF Q SVEFCF LA0 CGNC 4OZO 99J KIQO KH5EP4E, LD HMIRRG, S5 2DZIJN P LE NMG BFEO 0O LH5FE5 I5D1.\n\n7EYIR BLEPYE 4NI2Z1́N, KH7ME 6EFH5FD1 UF C9́2 B1NASF, IUR LG C9KF4ULDJ Q SRA L9E 6S2E4H1D C1MG KF 6RRS LT́.\n\nK6 AZO ET39Í5IEN,DQ FNVGQ9LE 2EJRFF OS HML1FKVN5 <2",
  keyHash: 'd0a124b2792af5e5e424aad5136232916758dd0520603f48faa6551de68f75fe',
  image: null, // ej. 'assets/img/sorpresa.jpg'
};

// Backend futuro: cambiar a 'api' cuando exista ApiRepo (ver js/storage/).
export const STORAGE = { driver: 'local', apiUrl: null };

export const LEVEL_1 = {
  message: 'Ana, este es el comienzo de tu camino al tesoro. Cada nivel esconde un pedacito de cariño. ¿Lista para jugar? 💖',
};

// Nivel 2: buscaminas de dificultad alta (10x10 con 24 minas). La primera casilla que se toca siempre es segura.
export const MINESWEEPER = { rows: 10, cols: 10, mines: 24 };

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
    { label: 'Difícil', lines: 10, speed: 400, garbage: 6 },
  ],
};

// Nodos del mapa
export const LEVELS = [
// keyPart = fragmento de la llave del bonus que se muestra al completar el nivel
// (los dos primeros caracteres, "AN", se entregan por otro medio).
  { id: 1, title: 'Tu primer regalo',  icon: '🎁', keyPart: 'A' },
  { id: 2, title: 'Buscaminas',         icon: '💣', keyPart: '2' },
  { id: 3, title: 'Puzzle',            icon: '🧩', keyPart: '9' },
  { id: 4, title: 'Trivia Friends',    icon: '☕', keyPart: '1' },
  { id: 5, title: 'Tetris',            icon: '🎮', keyPart: '2' },
];
export const BONUS_ID = 6;
