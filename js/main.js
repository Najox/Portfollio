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

// Agrandissement des captures au clic
const captures = document.querySelectorAll('img.capture');
if (captures.length) {
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<button class="lightbox-close" aria-label="Fermer">&times;</button><img alt="">';
  document.body.appendChild(box);
  const big = box.querySelector('img');
  let last = null;

  const open = img => {
    last = img;
    big.src = img.src;
    big.alt = img.alt;
    box.classList.add('open');
    box.querySelector('.lightbox-close').focus();
  };
  const close = () => {
    box.classList.remove('open');
    if (last) last.focus();
  };

  captures.forEach(img => {
    img.tabIndex = 0;
    img.addEventListener('click', () => open(img));
    img.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); }
    });
  });
  box.addEventListener('click', close);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && box.classList.contains('open')) close();
  });
}

// Année automatique dans le pied de page
document.getElementById('year').textContent = new Date().getFullYear();
