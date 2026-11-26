// Detecta si se publicó una versión nueva (version.json cambió) y recarga.
// Si Ana está en medio de un juego, muestra un aviso en vez de recargar de golpe.
export function startVersionWatch(canReloadNow) {
  const current = window.__APP_VERSION__;
  let banner = null;

  async function check() {
    try {
      const r = await fetch('version.json?_=' + Date.now(), { cache: 'no-store' });
      const { version } = await r.json();
      if (version && version !== current) {
        if (canReloadNow()) return location.reload();
        showBanner();
      }
    } catch {}
  }
  function showBanner() {
    if (banner) return;
    banner = document.createElement('div');
    banner.className = 'update-banner';
    banner.innerHTML = '✨ Hay una versión nueva <button>Actualizar</button>';
    banner.querySelector('button').onclick = () => location.reload();
    document.body.appendChild(banner);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  window.addEventListener('hashchange', () => { if (banner && canReloadNow()) location.reload(); });
  setInterval(check, 60000);
}
