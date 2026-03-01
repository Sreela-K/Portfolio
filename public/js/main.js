/* ═══════════════════════════════════════════════════
   SREELA K PORTFOLIO  ·  main.js
═══════════════════════════════════════════════════ */

/* ── 1. SMOOTH SCROLL FOR ALL ANCHOR LINKS ──────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navH = document.getElementById('navbar')?.offsetHeight || 68;
    window.scrollTo({
      top: target.offsetTop - navH - 10,
      behavior: 'smooth'
    });
  });
});

/* ── 2. ACTIVE NAV LINK ON SCROLL ───────────────────── */
const sections  = document.querySelectorAll('section[id], .section-row[id]');
const navLinks  = document.querySelectorAll('.nav-link');
const navHeight = () => document.getElementById('navbar')?.offsetHeight || 68;

function setActiveNav() {
  let currentId = '';
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top <= navHeight() + 40) currentId = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentId}`) {
      link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', setActiveNav, { passive: true });
setActiveNav(); // run once on load

/* ── 3. SCROLL FADE-IN (for [data-fade] and .work-card) ─ */
const fadeTargets = document.querySelectorAll('[data-fade], .work-card');

const fadeObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (!entry.isIntersecting) return;
    // Stagger cards slightly
    const delay = entry.target.classList.contains('work-card') ? i * 70 : 0;
    setTimeout(() => entry.target.classList.add('visible'), delay);
    fadeObs.unobserve(entry.target);
  });
}, {
  threshold:   0.1,
  rootMargin: '0px 0px -30px 0px'
});

fadeTargets.forEach(el => fadeObs.observe(el));

/* ── 4. CONTACT FORM CLIENT VALIDATION ──────────────── */
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    let valid = true;
    ['name', 'email', 'message'].forEach(id => {
      const field = contactForm.querySelector(`#${id}`);
      if (!field) return;
      if (!field.value.trim()) {
        field.style.borderColor = '#f87171';
        valid = false;
      } else {
        field.style.borderColor = '';
      }
    });
    if (!valid) {
      e.preventDefault();
    }
  });

  // Reset red border on typing
  contactForm.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('input', () => {
      field.style.borderColor = '';
    });
  });
}

/* ── 5. NAVBAR SHADOW ON SCROLL ─────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (!navbar) return;
  if (window.scrollY > 8) {
    navbar.style.boxShadow = '0 2px 16px rgba(0,0,0,0.07)';
  } else {
    navbar.style.boxShadow = 'none';
  }
}, { passive: true });
