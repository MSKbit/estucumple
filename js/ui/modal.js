export function showModal({ title, html = '', buttons = [] }) {
  const ov = document.createElement('div');
  ov.className = 'modal-overlay';
  ov.innerHTML = `<div class="modal" role="dialog"><h2>${title}</h2><div class="modal-body">${html}</div><div class="modal-actions"></div></div>`;
  const actions = ov.querySelector('.modal-actions');
  const close = () => ov.remove();
  buttons.forEach(b => {
    const el = document.createElement('button');
    el.className = 'btn' + (b.secondary ? ' btn-secondary' : '');
    el.textContent = b.label;
    el.onclick = () => { close(); b.onClick?.(); };
    actions.appendChild(el);
  });
  document.body.appendChild(ov);
  return close;
}
