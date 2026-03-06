/* =============================================
   SEONHONG KIM — Portfolio Scripts
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // === NAV SCROLL EFFECT ===
  const nav = document.getElementById('nav');
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // === MOBILE MENU ===
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mmLinks = document.querySelectorAll('.mm-link');

  const openMenu = () => {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
    const spans = burger.querySelectorAll('span');
    spans[0].style.transform = 'rotate(45deg) translate(4.5px, 4.5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(4.5px, -4.5px)';
  };

  const closeMenu = () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
    const spans = burger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  };

  burger.addEventListener('click', () => {
    mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
  });

  mmLinks.forEach(link => link.addEventListener('click', closeMenu));

  // === SCROLL REVEAL ===
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger siblings in the same parent
          const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal:not(.visible)'));
          const idx = siblings.indexOf(entry.target);
          const delay = idx > 0 ? idx * 80 : 0;

          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(el => observer.observe(el));

  // === SMOOTH ACTIVE NAV LINK ===
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__links a');

  const activeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.style.color = '';
            link.style.borderBottomColor = '';
          });
          const active = document.querySelector(`.nav__links a[href="#${entry.target.id}"]`);
          if (active) active.style.color = 'var(--gold)';
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(s => activeObserver.observe(s));

  // === SKILL TAG HOVER STAGGER ===
  document.querySelectorAll('.skill-group__items').forEach(group => {
    const items = group.querySelectorAll('span');
    items.forEach((item, i) => {
      item.style.transitionDelay = `${i * 25}ms`;
    });
  });

});
