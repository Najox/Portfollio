// Menu mobile
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('main-nav');

toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  });
});

// Bordure de l'en-tête au défilement
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 8);
}, { passive: true });

// Filtres de la page Projets
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.toggle('active', b === btn));
    const f = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      const ctx = card.querySelector('.project-context').textContent.trim();
      card.hidden = f !== 'all' && ctx !== f;
    });
  });
});

// Apparition des sections au défilement
const targets = document.querySelectorAll('.section-head, .option-card, .mission-list li, .cv-col, .org-card, .project-card, .veille-item, .doc-item');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  targets.forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

// Année automatique dans le pied de page
document.getElementById('year').textContent = new Date().getFullYear();
