# Camino al Tesoro de Ana 💖

Sitio estático (HTML + CSS + JS vanilla con ES modules). Sin build.

## Probar local (sin caché)
```
python tools/serve.py 8080      # http://localhost:8080  (también desde el celular por IP de tu PC)
```
Usuarios de prueba: `ana` / `punkiyloki` · `admin` / `admin123` (cámbialos en `js/config.js`; hash con `tools/hash.html`).

## Pruebas desde cero
- `FORCE_RESET = true` en `js/config.js` → borra el progreso en cada carga.
- `?reset=1` en la URL → borra el progreso una vez.
- Admin: panel "🛠" en el mapa → Reset Ana / admin / todo.

## Versiones / caché
- Cambia `version.json` al publicar (y su lista `modules` si agregas o quitas un `.js`). El navegador lo lee sin caché; si cambia, recarga solo (o avisa si está jugando).
- `_headers` (Netlify/Cloudflare Pages) y `vercel.json` fuerzan no-cache en todo.

## Nivel sorpresa (cifrado Vigenère)
`BONUS_LEVEL` en `js/config.js`: `enabled` (on/off), `unlockAt` (hora exacta de nacimiento con zona horaria), `title`, `image`, `cipherText` (mensaje cifrado) y `keyHash` (SHA-256 de la llave).
- Flujo: cuenta regresiva → texto cifrado + campo para la llave (sin pistas) → llave correcta = mensaje descifrado.
- Llave de 7 caracteres. Los niveles 1–5 entregan los últimos 5 como fragmentos (`keyPart` en `LEVELS`), visibles en el modal de "Nivel completado" y en el mapa. Los 2 primeros se entregan aparte (fuera del juego).
- Alfabeto A–Z + 0–9 (el descifrado sale en mayúsculas). Espacios, puntuación, emoji, acentos y ñ no se cifran.
- Cambiar texto o llave: `python tools/serve.py 8080` → abrir `/tools/vigenere.html` → pegar `cipherText` y `keyHash` en `config.js`. Si cambias la llave, actualiza también los `keyPart`.
- Lógica en `js/cipher.js`. No escribas la llave completa en el repo (el sitio es público).

## Contenido
Todo en `js/config.js`: buscaminas (`MINESWEEPER`), puzzle 5x5 (`PUZZLE.image` / `size`; hoy `assets/img/puzzle2.jpeg`), trivia, dificultades de tetris.

## Base de datos futura
Todo el progreso pasa por `js/storage/ProgressRepository.js` (métodos async). Crea `ApiRepo.js` con `load/save/reset/resetAll` y actívalo con `STORAGE.driver`.

## Deploy
Sube la carpeta a Netlify / Cloudflare Pages / Vercel y conecta el dominio. Requiere HTTPS (los hosts lo dan gratis).

> El login es del lado del cliente: suficiente para un regalo, no es seguridad real.
