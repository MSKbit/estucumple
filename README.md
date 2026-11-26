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
- Cambia `version.json` al publicar. El navegador lo lee sin caché; si cambia, recarga solo (o avisa si está jugando).
- `_headers` (Netlify/Cloudflare Pages) y `vercel.json` fuerzan no-cache en todo.

## Nivel sorpresa
`BONUS_LEVEL` en `js/config.js`: `enabled` (on/off), `unlockAt` (hora exacta de nacimiento con zona horaria), textos e imagen.

## Contenido
Todo en `js/config.js`: cartas de memoria, imagen del puzzle (`assets/img/puzzle.svg` → cambiar por foto), trivia, dificultades de tetris.

## Base de datos futura
Todo el progreso pasa por `js/storage/ProgressRepository.js` (métodos async). Crea `ApiRepo.js` con `load/save/reset/resetAll` y actívalo con `STORAGE.driver`.

## Deploy
Sube la carpeta a Netlify / Cloudflare Pages / Vercel y conecta el dominio. Requiere HTTPS (los hosts lo dan gratis).

> El login es del lado del cliente: suficiente para un regalo, no es seguridad real.
