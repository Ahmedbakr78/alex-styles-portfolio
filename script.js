// Project detail modal + keyboard support
(() => {
  const modal = document.getElementById('projectModal');
  const title = document.getElementById('modalTitle');
  const desc = document.getElementById('modalDesc');
  const closeBtn = modal.querySelector('.modal-close');
  let lastFocus = null;

  const open = (thumb) => {
    lastFocus = document.activeElement;
    title.textContent = thumb.dataset.title || '';
    desc.textContent = thumb.dataset.desc || '';
    modal.hidden = false;
    closeBtn.focus();
  };
  const close = () => {
    modal.hidden = true;
    if (lastFocus) lastFocus.focus();
  };

  document.querySelectorAll('.thumb').forEach((thumb) => {
    thumb.tabIndex = 0;
    thumb.setAttribute('role', 'button');
    thumb.setAttribute('aria-haspopup', 'dialog');
    thumb.addEventListener('click', () => open(thumb));
    thumb.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(thumb);
      }
    });
  });

  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) close();
  });
})();
