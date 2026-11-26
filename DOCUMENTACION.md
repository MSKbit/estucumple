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
| 2 | Memoria | 16 cartas (8 pares): Punki, Loki, Strokes, Coldplay, Zoé, skincare, Friends, B99. |
| 3 | Puzzle deslizante 6x6 | 35 fichas + hueco, con imagen. Tap o flechas. Siempre resoluble. Opciones: ver números y ver imagen guía. |
| 4 | Trivia Friends | 5 preguntas de dificultad creciente. Si fallas, reintentas la pregunta. |
| 5 | Tetris progresivo | Sin selector de dificultad. Pantalla de explicación sencilla (objetivo y controles) → 3 niveles seguidos: Fácil (5 líneas) → Medio (8, 4 filas ya insertadas) → Difícil (10, 7 filas ya insertadas). Cada nivel es un juego NUEVO (tablero limpio + filas insertadas, más velocidad). Game over → "Reintentar" repite el mismo nivel. Botón ⏸ de pausa (o tecla P/Esc; se pausa solo al salir de la pestaña) con "Continuar" y "Reiniciar nivel". Teclado + botones táctiles. |
| 6 | Sorpresa (extra) | **Oculto en el mapa** hasta completar los niveles 1–5 (el admin lo ve siempre). Al terminar el tetris solo aparece "Volver al mapa" (no manda directo a la sorpresa); el nodo aparece en el mapa. Cuenta regresiva hasta la hora exacta de nacimiento; luego muestra la sorpresa. Se enciende/apaga por config. |

Ideas alternativas consideradas para el nivel 3 (se eligió el puzzle): adivina la canción (emojis), rutina de skincare (ordenar pasos), sopa de letras de sitcoms.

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
  progress.js            Reglas de desbloqueo (isUnlocked / complete / reset)
  version.js             Detecta versión nueva y recarga/avisa
  storage/
    ProgressRepository.js  Contrato + createRepo() (selector de driver)
    LocalStorageRepo.js    Implementación actual (localStorage)
  ui/ map.js, modal.js, confetti.js
  levels/ level1-gift … level6-surprise.js   Contrato: { id, mount(el,{onComplete,isAdmin}), unmount() }
assets/img/puzzle.svg    Imagen de relleno del puzzle
tools/serve.py           Servidor local sin caché
tools/hash.html          Generador de hashes de contraseñas
README.md                Resumen rápido
```

## 5. Configuración (`js/config.js`)
- `FORCE_RESET`: `true` → borra todo el progreso en cada carga.
- `USERS`: usuarios, roles y `passHash`.
- `BONUS_LEVEL`: `enabled` (activar nivel extra), `unlockAt` (ISO 8601 con zona, ej. `2026-12-31T08:30:00-06:00`), `title`, `message`, `image`.
- `STORAGE`: `driver` (`'local'` hoy; `'api'` en el futuro) y `apiUrl`.
- `LEVEL_1.message`, `MEMORY_CARDS` (con `img` opcional), `PUZZLE` (`image`, `size`, `shuffleMoves`), `TRIVIA` (preguntas/opciones/`correct`), `TETRIS.stages` (etapas `{label, lines, speed, garbage}`: líneas a limpiar, ms por caída y filas ya insertadas al empezar; se gana al terminar la última), `LEVELS` (nodos del mapa).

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
5. Nivel extra: Ana no lo ve en el mapa hasta completar 1–5; `enabled:false` lo oculta; `unlockAt` futuro muestra cuenta regresiva, pasado muestra la sorpresa.
6. Probar en DevTools modo móvil (iPhone SE, Pixel, iPad) y desktop: puzzle 6x6 y tetris con botones táctiles.

## 7. Versiones y caché
- Al publicar, **cambiar `version.json`**.
- El bootstrap lee `version.json` con `no-store` y carga CSS/JS con `?v=<versión>`.
- Cada 60 s y al volver a la pestaña se revisa la versión: si cambió, recarga sola; si Ana está en un nivel, muestra un aviso "Hay una versión nueva" para no perder la partida.
- `_headers`, `vercel.json` y `serve.py` envían `Cache-Control: no-cache, no-store, must-revalidate`. No se usa service worker (evita caché pegada).

## 8. Progreso y migración a base de datos
Formato por usuario: `{ schemaVersion, completed:[ids], data:{[nivel]:...}, updatedAt }`, guardado en `localStorage` con clave `tesoro:progress:<usuario>`.

Todo acceso pasa por `ProgressRepository` (métodos async):
`load(username)`, `save(username, data)`, `reset(username)`, `resetAll()`.

Para usar un backend: crear `js/storage/ApiRepo.js` (o Supabase/Firebase) con esos 4 métodos, añadir el caso en `createRepo()` y poner `STORAGE.driver`. `schemaVersion` + `migrate()` permiten cambiar el formato sin perder progreso. Los niveles son módulos independientes, fáciles de portar a componentes de un framework.

## 9. Pendiente antes de publicar
- [ ] Fecha y hora exacta de nacimiento + zona horaria (`BONUS_LEVEL.unlockAt`).
- [ ] Mensaje (y foto opcional) de la sorpresa final.
- [ ] Fotos de Punki y Loki; reemplazar `assets/img/puzzle.svg` por una foto (y `img` en `MEMORY_CARDS`).
- [ ] Cambiar contraseñas de `ana` y `admin`.
- [ ] Revisar/ajustar preguntas de trivia y mensaje del nivel 1.
- [ ] Poner `FORCE_RESET = false` y subir `version.json`.

## 10. Deploy
1. Subir la carpeta a Netlify, Cloudflare Pages o Vercel (sitio estático, sin comando de build).
2. Conectar el dominio propio (HTTPS lo da el hosting; es necesario para `crypto.subtle`).
3. Verificar en el celular de prueba antes de entregarlo.
4. Nuevas versiones: editar archivos → cambiar `version.json` → redeploy.
