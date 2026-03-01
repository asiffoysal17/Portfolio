/**
 * Asif Foysal - Portfolio
 * Theme toggle, scroll animations, mobile nav, contact form
 */

(function () {
  'use strict';

  // ----- Theme Toggle -----
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;

  function getStoredTheme() {
    return localStorage.getItem('portfolio-theme') || 'light';
  }

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }

  function initTheme() {
    const theme = getStoredTheme();
    setTheme(theme);
  }

  if (themeToggle) {
    initTheme();
    themeToggle.addEventListener('click', function () {
      const current = html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });
  }

  // ----- Hero entrance animations -----
  const heroAnimated = document.querySelectorAll('.hero .animate-in');
  function revealHero() {
    heroAnimated.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  if (heroAnimated.length) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        requestAnimationFrame(revealHero);
      });
    } else {
      requestAnimationFrame(revealHero);
    }
  }

  // ----- Scroll-triggered animations -----
  const scrollTargets = document.querySelectorAll('.animate-on-scroll');
  const observerOptions = { root: null, rootMargin: '0px 0px -80px 0px', threshold: 0.1 };

  function observeScroll(entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }

  const scrollObserver = new IntersectionObserver(observeScroll, observerOptions);
  scrollTargets.forEach(function (el) {
    scrollObserver.observe(el);
  });

  // ----- Mobile nav toggle -----
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.querySelector('.nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      navMenu.classList.toggle('active');
      navToggle.classList.toggle('active');
      document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    document.querySelectorAll('.nav-menu a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ----- Smooth scroll for anchor links (enhance native behavior) -----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ----- Contact form -----
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
      }
      // Open default mail client (no backend)
      const mailto = 'mailto:asiffoysal104@gmail.com?subject=Portfolio contact from ' + encodeURIComponent(name) + '&body=' + encodeURIComponent('From: ' + email + '\n\n' + message);
      window.location.href = mailto;
      contactForm.reset();
    });
  }

  // ----- Footer year -----
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
