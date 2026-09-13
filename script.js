document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav__link');
  const langToggle = document.getElementById('langToggle');

  let currentLang = localStorage.getItem('lang') || 'pt';
  const originalTexts = {};

  // --- i18n ---
  const translations = {
    en: {
      'nav.experience': 'Experience',
      'nav.projects': 'Projects',
      'nav.contact': 'Contact',
      'hero.title': 'Full-Stack Developer.',
      'hero.cv': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Download CV',
      'hero.contact': 'Get in touch',
      'about.edu': 'Computer Science — PUCPR',
      'lang.pt': 'Native',
      'lang.en': 'Fluent · C2',
      'lang.es': 'Basic · A2',
      'exp.title': 'Experience',
      'exp.role0': 'Full-Stack Developer',
      'exp.date0': '2026 — Present',
      'exp.d0a': '<strong>React + Laravel (PHP)</strong> — Development of a system to help companies adapt to the Brazilian Tax Reform.',
      'exp.role1': 'Full-Stack Developer',
      'exp.date1': '2026 — Sep 2026',
      'exp.company1': 'Confidential Company',
      'exp.d1a': '<strong>.NET + Angular</strong> — Legal system with document manipulation and AI agent development.',
      'exp.d1b': '<strong>NestJS + PHP</strong> — Risk management system; leading the technology migration from legacy back-end to NestJS.',
      'exp.d1c': '<strong>Flask + MongoDB</strong> — Maintenance and refactoring of critical system with exposed security vulnerabilities.',
      'exp.d1d': 'Version control with SVN in corporate environment.',
      'exp.role2': 'IT Intern',
      'exp.d2a': 'Development of a solution for automatic generation of medical reports in PDF from web forms — Node.js/Express backend with pdf-lib rendering.',
      'edu.title': 'Education',
      'edu.role1': 'Computer Science',
      'edu.date1': '2025 — Present',
      'edu.d1a': 'Transferred from UNIVALI, where I completed the first 4 semesters (2023–2024).',
      'edu.role2': 'Technical Degree in Industrial Mechanics',
      'skills.tools': 'Tools & Practices',
      'skills.langs': 'Languages',
      'proj.title': 'Projects',
      'proj.gt.award': '🏆 1st place at the Project Gallery of the Bachelor\'s in Computer Science at PUCPR, in the Creative Experience: Innovating Collaboratively course.',
      'proj.gt.video': 'Watch video',
      'proj.gt.desc': 'App that connects people with similar routes to share rides safely. Each user registers their usual routes, creates or joins ride hubs — groups traveling the same route and time —, chats with the group, and rates the trip afterward. Verified identity with doc + selfie, women-only filter, and route similarity matching. MVP validated with ~85% acceptance.',
      'proj.ssr.badge': 'MVP complete',
      'proj.ssr.placeholder': 'Preview coming soon',
      'proj.ssr.desc': 'Web app that helps music students train sight-reading: it generates a random melody, shows the sheet music, then plays it back so you can compare what you read with what it actually sounds like — with tempo control, a metronome, and other features. MVP complete — being prepared for launch as an app (App Store) and as a web application.',
      'proj.ssr.note': '🔒 Private repository — project not yet published.',
      'proj.xf.title': 'Fragile X Syndrome Screening',
      'proj.xf.desc': 'Clinical application for Fragile X Syndrome screening. Evaluates symptoms via interactive checklist, calculates risk scores, and generates recommendations for genetic testing. Also developed in the Creative Experience: Building Computational Solutions course, part of the Computer Science program at PUCPR.',
      'proj.crud.desc': 'Product and order management system with full CRUD operations, filters, and online demo.',
      'proj.crud.badge': 'Live demo',
      'proj.crud.repo': 'Repository',
      'proj.ec.desc': 'E-commerce platform with product catalog, shopping cart, and complete order flow.',
      'proj.ec.badge': 'Under maintenance',
      'proj.ec.note': '🔒 Private repository — project under maintenance.',
      'contact.title': 'Contact',
      'contact.text': 'Open to new opportunities and collaborations. Want to discuss a project or a role — reach out.',
      'footer.text': 'Built by <span class="highlight">Vinícius Budag</span>'
    }
  };

  translations.pt = {};

  function storeOriginals() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      originalTexts[key] = el.innerHTML;
      translations.pt[key] = el.innerHTML;
    });
  }

  function setLang(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

    langToggle.querySelectorAll('.nav__lang-opt').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.lang === lang);
    });

    const dict = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.innerHTML = dict[key];
    });
  }

  storeOriginals();
  if (currentLang === 'en') setLang('en');

  langToggle.addEventListener('click', (e) => {
    const opt = e.target.closest('.nav__lang-opt');
    if (!opt || opt.dataset.lang === currentLang) return;
    setLang(opt.dataset.lang);
  });

  // --- Scroll nav ---
  window.addEventListener('scroll', () => {
    nav.classList.toggle('nav--scrolled', window.scrollY > 50);
  });

  // --- Mobile menu ---
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // --- Fade-up on scroll ---
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const parent = entry.target.parentElement;
        const siblings = parent ? Array.from(parent.querySelectorAll(':scope > .fade-up')) : [];
        const idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${Math.max(0, idx) * 0.08}s`;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // --- Project image carousels ---
  document.querySelectorAll('[data-carousel]').forEach(carousel => {
    const track = carousel.querySelector('.carousel__track');
    const imgs = Array.from(track.querySelectorAll('img'));

    const checks = imgs.map(img => new Promise(resolve => {
      if (img.complete) return resolve({ img, ok: img.naturalWidth > 0 });
      img.addEventListener('load', () => resolve({ img, ok: true }), { once: true });
      img.addEventListener('error', () => resolve({ img, ok: false }), { once: true });
    }));

    Promise.all(checks).then(results => {
      results.forEach(({ img, ok }) => { if (!ok) img.remove(); });
      initCarousel(carousel);
    });
  });

  function initCarousel(carousel) {
    const track = carousel.querySelector('.carousel__track');
    const prevBtn = carousel.querySelector('.carousel__btn--prev');
    const nextBtn = carousel.querySelector('.carousel__btn--next');
    const dotsWrap = carousel.querySelector('.carousel__dots');
    const slides = Array.from(track.children);

    if (slides.length <= 1) {
      if (prevBtn) prevBtn.style.display = 'none';
      if (nextBtn) nextBtn.style.display = 'none';
      if (dotsWrap) dotsWrap.style.display = 'none';
      return;
    }

    let index = 0;

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel__dot';
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        goTo(i);
      });
      dotsWrap.appendChild(dot);
    });

    const dots = Array.from(dotsWrap.children);

    function update() {
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === index));
    }

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      update();
    }

    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      goTo(index - 1);
    });

    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      goTo(index + 1);
    });

    update();
  }

  // --- Image lightbox (click to enlarge) ---
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox.querySelector('.lightbox__img');
  const lightboxClose = lightbox.querySelector('.lightbox__close');

  function openLightbox(img) {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.hidden = false;
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = '';
  }

  document.querySelectorAll('.project-card__img').forEach(img => {
    img.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openLightbox(img);
    });
  });

  lightbox.addEventListener('click', closeLightbox);
  lightboxImg.addEventListener('click', (e) => e.stopPropagation());
  lightboxClose.addEventListener('click', (e) => {
    e.stopPropagation();
    closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });

  // --- Active nav on scroll ---
  const sections = document.querySelectorAll('section[id]');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('nav__link--active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => sectionObserver.observe(s));
});
