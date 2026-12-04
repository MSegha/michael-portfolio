(() => {
  'use strict';
  const menu = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-site-nav]');
  if (menu && nav) {
    const closeMenu = () => {nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false');};
    menu.addEventListener('click', () => {
      const opened = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(opened));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {if (event.key === 'Escape') closeMenu();});
    document.addEventListener('click', event => {if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu();});
  }
  document.querySelectorAll('[data-current-year]').forEach(node => node.textContent = String(new Date().getFullYear()));
})();
