# Camino al Tesoro de Ana 💖 — Documentación

Regalo de cumpleaños web para Ana. Mapa del tesoro con niveles que se desbloquean en orden. 100% responsivo (móvil y desktop). Sitio estático: HTML + CSS + JS vanilla (ES modules), sin build.

## 1. Requisitos del cliente
- Accesible en móvil y desktop (responsivo).
- Camino al tesoro por niveles: el 1 desbloqueado, los demás bloqueados; al completar uno se desbloquea el siguiente.
- Progreso guardado localmente, con la posibilidad de migrar a una DB.
- Publicable con dominio propio.
- Diseño "girly" con guiños a: The Strokes, Coldplay, Zoé, Punki y Loki (perritos), skincare, Friends, Modern Family, Brooklyn 99, The Big Bang Theory.
- Usuarios: Ana y un admin con todo desbloqueado.
- Pruebas fáciles: bandera para borrar el progreso y siempre la versión más reciente de los recursos.

## 2. Niveles
| # | Nivel | Descripción |
|---|-------|-------------|
| 1 | Regalo | "Gratis": un clic abre el regalo y completa el nivel. |
| 2 | Buscaminas | 10x10 con 24 minas (dificultad alta, `MINESWEEPER` en `config.js`). La primera casilla siempre es segura. Toque = abrir; bandera con «Modo bandera», clic derecho o pulsación larga; tocar un número con sus banderas completas abre las vecinas. Perder → «Reintentar» (tablero nuevo). Checkbox «💡 Pista» (activable/desactivable): deduce con lógica (`js/minesweeper-guide.js`) una casilla segura que brilla y marca en rojo punteado las minas deducidas; si no hay jugada lógica, señala una casilla libre de mina. |
| 3 | Puzzle deslizante 5x5 | 24 fichas + hueco, con imagen (`assets/img/puzzle2.jpeg`). Tamaño en `PUZZLE.size`. Tap o flechas. Siempre resoluble. Opciones: ver números, ver imagen y checkbox «Guía» (resalta la pieza a acomodar, su destino y la ficha a tocar; se recalcula tras cada movimiento con `js/puzzle-guide.js`). |
| 4 | Trivia Friends | 5 preguntas de dificultad creciente. Si fallas, reintentas la pregunta. |
| 5 | Tetris progresivo | Sin selector de dificultad. Pantalla de explicación sencilla (objetivo y controles) → 3 niveles seguidos: Fácil (5 líneas) → Medio (8, 4 filas ya insertadas) → Difícil (10, 7 filas ya insertadas). Cada nivel es un juego NUEVO (tablero limpio + filas insertadas, más velocidad). Game over → "Reintentar" repite el mismo nivel. Botón ⏸ de pausa (o tecla P/Esc; se pausa solo al salir de la pestaña) con "Continuar" y "Reiniciar nivel". Teclado + botones táctiles. |
| 6 | Sorpresa (extra) | **Oculto en el mapa** hasta completar los niveles 1–5 (el admin lo ve siempre). Al terminar el tetris solo aparece "Volver al mapa" (no manda directo a la sorpresa); el nodo aparece en el mapa. Cuenta regresiva hasta la hora exacta de nacimiento; luego muestra un mensaje de cumpleaños **cifrado con Vigenère** y un campo para la llave; con la llave correcta se descifra (escritura letra por letra + confeti). Se enciende/apaga por config. Ver sección 2.1. |

Ideas alternativas consideradas para el nivel 3 (se eligió el puzzle): adivina la canción (emojis), rutina de skincare (ordenar pasos), sopa de letras de sitcoms.

### 2.1 Nivel sorpresa: cifrado Vigenère
**Mecánica**
1. Ana completa los niveles 1–5. Cada uno, al terminar, muestra en el modal `🔑 Fragmento de la llave: X` (también al repetir el nivel). El mapa acumula los fragmentos de los niveles completados (`🔑 Fragmentos: …`), sin huecos ni pistas de la longitud.
2. La llave tiene 7 caracteres: los 2 primeros se entregan por otro medio (fuera del juego) y los 5 últimos salen de los niveles, en orden (1→3.er carácter … 5→7.º). Los fragmentos están en `LEVELS[i].keyPart`.
3. En el bonus, tras la cuenta regresiva (el admin la salta), se ve el texto cifrado y un campo vacío para la llave. Sin pistas.
4. Llave incorrecta → sacudida + "Clave incorrecta 🥺". Correcta → se descifra el mensaje.

**Cifrado (`js/cipher.js`)**
- `vigenere(text, key, dir)`: `dir = 1` cifra, `-1` descifra. `normalizeKey(k)` pasa a mayúsculas y quita lo que no sea A–Z/0–9.
- Alfabeto de 36 símbolos: A–Z = 0–25, 0–9 = 26–35. `salida = (texto + dir·llave) mod 36`.
- El texto se pasa a mayúsculas (por eso el descifrado sale en mayúsculas). Espacios, puntuación y emoji no se cifran ni avanzan la llave. Acentos y ñ se separan (NFD): la letra base se cifra y la marca (tilde/acento) se conserva, así que se ven en el texto cifrado. Para evitarlo, escribir el mensaje sin acentos.
- Ejemplo (alfabeto de 26 letras, solo ilustrativo): llave `LOKI`, `FELIZ CUMPLE` → `QSVQK QEUAZO`.

**Validación**: no hay texto plano ni llave en el código; `keyHash` es el SHA-256 de la llave normalizada (`sha256` de `js/auth.js`). Si coincide, se descifra `cipherText` con esa llave. Es ofuscación para un regalo, no seguridad real.

**Cambiar mensaje o llave**
1. `python tools/serve.py 8080` y abrir `http://localhost:8080/tools/vigenere.html` (necesita servidor: usa módulos ES).
2. Escribir mensaje y llave → "Cifrar" → copiar `cipherText` y `keyHash` a `BONUS_LEVEL` en `js/config.js`.
3. Si cambia la llave, actualizar los `keyPart` de `LEVELS`.
4. Subir `version.json`.

> No escribir la llave completa en README/documentación ni en el repo: la carpeta se publica y cualquiera podría leerla.

## 3. Usuarios
| Usuario | Contraseña (prueba) | Rol |
|---------|---------------------|-----|
| `ana` | `punkiyloki` | player: nivel 1 abierto, el resto en secuencia |
| `admin` | `admin123` | admin: todo desbloqueado (incluida la sorpresa sin esperar la hora) + panel de reset |

- **Cambiar contraseñas antes de publicar:** abrir `tools/hash.html`, escribir la contraseña, copiar el SHA-256 al campo `passHash` en `js/config.js`.
- El login es del lado del cliente (hash SHA-256). Es suficiente para un regalo, **no es seguridad real**.

## 4. Estructura del proyecto
```
index.html               Shell + bootstrap (lee version.json y carga css/js con ?v=)
version.json             {"version":"x.y.z"} — cambiar en cada publicación
_headers                 No-cache (Netlify / Cloudflare Pages)
vercel.json              No-cache (Vercel)
css/                     base.css (tokens, login, modal), map.css, games.css
js/
  config.js              ÚNICO archivo de personalización
  main.js                Router por hash (#/map, #/level/n), login, pantallas
  auth.js                Login, sesión, SHA-256 (con fallback si no hay crypto.subtle)
  cipher.js              Vigenère A-Z + 0-9 (vigenere, normalizeKey) para el nivel bonus
  progress.js            Reglas de desbloqueo (isUnlocked / complete / reset)
  version.js             Detecta versión nueva y recarga/avisa
  storage/
    ProgressRepository.js  Contrato + createRepo() (selector de driver)
    LocalStorageRepo.js    Implementación actual (localStorage)
  ui/ map.js, modal.js, confetti.js
  levels/ level1-gift, level2-minesweeper … level6-surprise.js   Contrato: { id, mount(el,{onComplete,isAdmin}), unmount() }
assets/img/puzzle.svg    Imagen de relleno del puzzle
tools/serve.py           Servidor local sin caché
tools/hash.html          Generador de hashes de contraseñas
tools/vigenere.html      Cifra el mensaje bonus y genera keyHash (abrir vía serve.py)
README.md                Resumen rápido
```

## 5. Configuración (`js/config.js`)
- `FORCE_RESET`: `true` → borra todo el progreso en cada carga.
- `USERS`: usuarios, roles y `passHash`.
- `BONUS_LEVEL`: `enabled` (activar nivel extra), `unlockAt` (ISO 8601 con zona, ej. `2026-12-31T08:30:00-06:00`), `title`, `image`, `cipherText` (mensaje cifrado) y `keyHash` (SHA-256 de la llave). Ya no existe `message`.
- `LEVELS[i].keyPart`: fragmento de la llave que muestra cada nivel 1–5 al completarse.
- `STORAGE`: `driver` (`'local'` hoy; `'api'` en el futuro) y `apiUrl`.
- `LEVEL_1.message`, `MINESWEEPER` (`rows`, `cols`, `mines`), `PUZZLE` (`image`, `size`, `shuffleMoves`), `TRIVIA` (preguntas/opciones/`correct`), `TETRIS.stages` (etapas `{label, lines, speed, garbage}`: líneas a limpiar, ms por caída y filas ya insertadas al empezar; se gana al terminar la última), `LEVELS` (nodos del mapa).

## 6. Pruebas
**Servidor local sin caché** (requerido: los ES modules no funcionan con `file://`):
```
python tools/serve.py 8080
```
Abrir `http://localhost:8080`. Desde el celular (misma wifi): `http://<IP-de-tu-PC>:8080`.

**Empezar desde cero:**
- `FORCE_RESET = true` en `config.js`, o
- abrir con `?reset=1` (una sola vez), o
- como admin: panel 🛠 en el mapa → Reset Ana / Reset admin / Reset todo.

**Checklist de verificación:**
1. Ana: solo nivel 1 abierto; completar cada nivel desbloquea el siguiente; recargar mantiene el progreso.
2. Admin: todo abierto; los resets funcionan.
3. `FORCE_RESET` y `?reset=1` dejan el progreso en cero.
4. Cambiar `version.json` → la página recarga con la versión nueva.
5. Nivel extra: Ana no lo ve en el mapa hasta completar 1–5; `enabled:false` lo oculta; `unlockAt` futuro muestra cuenta regresiva, pasado muestra el texto cifrado.
6. Fragmentos: cada modal de nivel 1–5 muestra su fragmento y el mapa los acumula; en el bonus, llave incorrecta sacude el campo y la correcta (sin distinguir mayúsculas) descifra el mensaje.
7. Probar en DevTools modo móvil (iPhone SE, Pixel, iPad) y desktop: puzzle 5x5 y tetris con botones táctiles.

## 7. Versiones y caché
- Al publicar, **cambiar `version.json`**.
- El bootstrap lee `version.json` con `no-store` y carga CSS/JS con `?v=<versión>`; un import map aplica `?v=` también a los `import` internos.
- **Al agregar, renombrar o borrar un `.js`, actualizar `modules` en `version.json`.**
- GitHub Pages ignora `_headers` y `vercel.json` (cachea 10 min); por eso todo depende de `?v=`.
- Cada 60 s y al volver a la pestaña se revisa la versión: si cambió, recarga sola; si Ana está en un nivel, muestra un aviso "Hay una versión nueva" para no perder la partida.
- `_headers`, `vercel.json` y `serve.py` envían `Cache-Control: no-cache, no-store, must-revalidate`. No se usa service worker (evita caché pegada).

## 8. Progreso y migración a base de datos
Formato por usuario: `{ schemaVersion, completed:[ids], data:{[nivel]:...}, updatedAt }`, guardado en `localStorage` con clave `tesoro:progress:<usuario>`.

Todo acceso pasa por `ProgressRepository` (métodos async):
`load(username)`, `save(username, data)`, `reset(username)`, `resetAll()`.

Para usar un backend: crear `js/storage/ApiRepo.js` (o Supabase/Firebase) con esos 4 métodos, añadir el caso en `createRepo()` y poner `STORAGE.driver`. `schemaVersion` + `migrate()` permiten cambiar el formato sin perder progreso. Los niveles son módulos independientes, fáciles de portar a componentes de un framework.

## 9. Pendiente antes de publicar
- [ ] Fecha y hora exacta de nacimiento + zona horaria (`BONUS_LEVEL.unlockAt`).
- [ ] Mensaje final: revisar/cambiar el texto cifrado con `tools/vigenere.html` (foto opcional en `BONUS_LEVEL.image`).
- [ ] Entregar a Ana por otro medio los 2 primeros caracteres de la llave.
- [ ] Fotos de Punki y Loki; confirmar la foto del puzzle (`assets/img/puzzle2.jpeg`, ya configurada).
- [ ] Cambiar contraseñas de `ana` y `admin`.
- [ ] Revisar/ajustar preguntas de trivia y mensaje del nivel 1.
- [ ] Poner `FORCE_RESET = false` y subir `version.json`.

## 10. Deploy
1. Subir la carpeta a Netlify, Cloudflare Pages o Vercel (sitio estático, sin comando de build).
2. Conectar el dominio propio (HTTPS lo da el hosting; es necesario para `crypto.subtle`).
3. Verificar en el celular de prueba antes de entregarlo.
4. Nuevas versiones: editar archivos → cambiar `version.json` → redeploy.
