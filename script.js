// ===== STARS =====
function createStars() {
  const container = document.getElementById('stars');
  if (!container) return;
  const count = 160;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 2.5 + 0.5;
    star.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation-delay: ${Math.random() * 3}s;
      animation-duration: ${2 + Math.random() * 3}s;
      opacity: ${Math.random() * 0.7 + 0.1};
    `;
    container.appendChild(star);
  }
}

// ===== MOBILE NAV =====
function initNav() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const elements = document.querySelectorAll(
    '.feat-card, .timeline-card, .orbit-card, .band-card, .ai-card, .challenge-card, .bus-card, .conclusion-point, .def-item, .student-profile, .profile-image-card, .profile-details'
  );

  elements.forEach(el => el.classList.add('fade-up'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

// ===== NAVBAR SCROLL EFFECT =====
function initNavScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.style.background = 'rgba(5, 10, 20, 0.98)';
    } else {
      navbar.style.background = 'rgba(5, 10, 20, 0.9)';
    }
  }, { passive: true });
}

// ===== ACTIVE NAV LINK =====
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
}

// ===== STAGGERED CARD DELAYS =====
function initStagger() {
  const groups = [
    '.feature-cards .feat-card',
    '.orbit-cards .orbit-card',
    '.band-grid .band-card',
    '.ai-grid .ai-card',
    '.bus-grid .bus-card',
    '.challenge-grid .challenge-card',
    '.conclusion-grid .conclusion-point'
  ];

  groups.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.08}s`;
    });
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  createStars();
  initNav();
  initNavScroll();
  initScrollAnimations();
  initActiveNav();
  initStagger();
});

// Active nav style
const style = document.createElement('style');
style.textContent = `.nav-links a.active { color: #00d4ff !important; }`;
document.head.appendChild(style);
