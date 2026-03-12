/* ═══════════════════════════════════════════
   CASTY KINYUA — PORTFOLIO
   script.js
═══════════════════════════════════════════ */

/* ──────────────────────────────
   1. DARK / LIGHT MODE TOGGLE
────────────────────────────── */
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const html        = document.documentElement;

// Load saved theme from localStorage
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}


/* ──────────────────────────────
   2. STICKY NAVBAR — shadow on scroll
────────────────────────────── */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


/* ──────────────────────────────
   3. HAMBURGER MENU (mobile)
────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});


/* ──────────────────────────────
   4. SCROLL REVEAL ANIMATIONS
────────────────────────────── */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); // only animate once
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));


/* ──────────────────────────────
   5. SKILL BAR ANIMATION
────────────────────────────── */
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill   = entry.target;
      const target = fill.getAttribute('data-w');
      // Small delay so reveal animation plays first
      setTimeout(() => {
        fill.style.width = target + '%';
      }, 200);
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(fill => skillObserver.observe(fill));


/* ──────────────────────────────
   6. ACTIVE NAV LINK on scroll
────────────────────────────── */
const sections    = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      allNavLinks.forEach(link => link.classList.remove('active'));
      const activeLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => sectionObserver.observe(section));

// Style for active nav link
const navStyle = document.createElement('style');
navStyle.textContent = `.nav-links a.active { color: var(--accent); } .nav-links a.active::after { width: 100%; }`;
document.head.appendChild(navStyle);


/* ──────────────────────────────
   7. CONTACT FORM HANDLER
────────────────────────────── */
const contactForm  = document.getElementById('contactForm');
const formSuccess  = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = contactForm.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  // Simulate sending (replace with real backend/EmailJS later)
  setTimeout(() => {
    contactForm.reset();
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    btn.disabled = false;
    formSuccess.classList.add('show');

    setTimeout(() => {
      formSuccess.classList.remove('show');
    }, 5000);
  }, 1500);
});


/* ──────────────────────────────
   8. TYPED HERO TITLE EFFECT
────────────────────────────── */
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  const titles = [
    'Frontend Developer',
    'WordPress Specialist',
    'Creative Web Builder',
    'Learning Lions Student'
  ];
  let currentIndex = 0;
  let charIndex    = 0;
  let isDeleting   = false;

  function typeEffect() {
    const current = titles[currentIndex];

    if (!isDeleting) {
      heroTitle.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000); // pause before deleting
        return;
      }
    } else {
      heroTitle.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        currentIndex = (currentIndex + 1) % titles.length;
      }
    }

    setTimeout(typeEffect, isDeleting ? 60 : 90);
  }

  // Start after page reveal
  setTimeout(typeEffect, 1200);
}


/* ──────────────────────────────
   9. SMOOTH SCROLL for all anchor links
────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80; // account for fixed navbar height
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


/* ──────────────────────────────
   10. HERO ENTRANCE ANIMATION
────────────────────────────── */
window.addEventListener('load', () => {
  // Stagger the hero elements on first load
  const heroItems = document.querySelectorAll('.hero .reveal');
  heroItems.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('visible');
    }, 150 + i * 120);
  });
});
