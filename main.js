import './site.js';

// Imagem de fundo do hero: montada com o BASE_URL do build, para servir tanto na
// raiz (Cloudflare) quanto numa subpasta (GitHub Pages: /medeiros-cabral/).
const hero = document.querySelector('.hero');
if (hero) {
  const base = import.meta.env.BASE_URL || '/';
  hero.style.backgroundImage = `url(${base}assets/galpao-por-do-sol-01.jpg)`;
}

// Avisos temporários (data-hide-after="AAAA-MM-DD"): somem sozinhos após a data.
document.querySelectorAll('[data-hide-after]').forEach((notice) => {
  if (Date.now() >= Date.parse(notice.dataset.hideAfter)) notice.remove();
});

// Menu mobile
const navbar = document.getElementById('navbar');
const menuButton = navbar?.querySelector('.mobile-menu-btn');
const menu = document.getElementById('menu-principal');

if (navbar && menuButton && menu) {
  navbar.classList.add('nav-ready');

  const isOpen = () => menuButton.getAttribute('aria-expanded') === 'true';
  const setMenuOpen = (open) => {
    menu.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };

  menuButton.addEventListener('click', () => {
    const open = !isOpen();
    setMenuOpen(open);
    if (open) menu.querySelector('a')?.focus();
  });

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  const closeOutside = (event) => {
    if (isOpen() && !navbar.contains(event.target)) setMenuOpen(false);
  };
  document.addEventListener('pointerdown', closeOutside);
  document.addEventListener('focusin', closeOutside);

  const desktopLayout = window.matchMedia('(min-width: 64rem)');
  desktopLayout.addEventListener('change', () => {
    if (desktopLayout.matches) setMenuOpen(false);
  });
}

// Botão flutuante de WhatsApp: some quando um CTA de contato já está à vista.
const floatingContact = document.querySelector('.whatsapp-float');
if (floatingContact && 'IntersectionObserver' in window) {
  const visibleTargets = new Set();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= 0.5) visibleTargets.add(entry.target);
      else visibleTargets.delete(entry.target);
    }
    floatingContact.hidden = visibleTargets.size > 0;
  }, { threshold: 0.5, rootMargin: '-72px 0px 0px' });

  document.querySelectorAll('.hero a.btn[href^="https://wa.me/"], #contato, .site-footer').forEach((target) => {
    observer.observe(target);
  });
}
