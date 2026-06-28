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
      'nav.about': 'About',
      'nav.experience': 'Experience',
      'nav.projects': 'Projects',
      'nav.contact': 'Contact',
      'hero.title': 'Full-Stack Developer.',
      'hero.desc': 'Focused on back-end, API architecture, and production systems with .NET, NestJS, and Angular.',
      'hero.cv': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Download CV',
      'hero.contact': 'Get in touch',
      'about.title': 'About',
      'about.p1': 'Full-Stack developer with hands-on experience in real production projects. I work with <span class="highlight">.NET</span>, <span class="highlight">Angular</span>, and <span class="highlight">NestJS</span>, focused on back-end and REST API architecture.',
      'about.p2': 'Currently working on three simultaneous production projects — legal systems, risk management, and critical applications — while studying Computer Science at <span class="highlight">PUCPR</span>.',
      'about.edu': 'Computer Science — PUCPR',
      'lang.pt': 'Native',
      'lang.en': 'Fluent · C2',
      'lang.es': 'Basic · A2',
      'exp.title': 'Experience',
      'exp.role1': 'Full-Stack Developer',
      'exp.date1': '2026 — Present',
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
      'proj.title': 'Projects',
      'proj.gt.desc': 'App that connects people with similar routes into ride-sharing hubs — split an Uber/99 or offer your car. Verified identity with doc + selfie, women-only filter, and route similarity matching. MVP validated with ~85% acceptance.',
      'proj.xf.title': 'Fragile X Syndrome Screening',
      'proj.xf.desc': 'Clinical application for Fragile X Syndrome screening. Evaluates symptoms via interactive checklist, calculates risk scores, and generates recommendations for genetic testing.',
      'proj.crud.desc': 'Product and order management system with full CRUD operations, filters, and online demo.',
      'proj.crud.badge': 'Live demo',
      'proj.crud.repo': 'Repository',
      'proj.ec.desc': 'E-commerce platform with product catalog, shopping cart, and complete order flow.',
      'proj.ec.badge': 'Coming soon',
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
