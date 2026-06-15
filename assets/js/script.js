/**
 * HELADERÍA CABALLO LOCO — script.js
 * Funcionalidades:
 *  1. Navbar — scroll effect + menú móvil
 *  2. Filtro de sabores por categoría
 *  3. Scroll-reveal (IntersectionObserver)
 *  4. Scroll dots para productos
 *  5. Back-to-top button
 *  6. Footer — año dinámico
 *  7. Smooth scroll con offset para navbar fija
 */

(function () {
  'use strict';

  /* ─────────────────────────────────────────
     1. NAVBAR — scroll effect & hamburger
  ───────────────────────────────────────── */
  const navbar   = document.getElementById('navbar');
  const toggle   = document.getElementById('navToggle');
  const navMenu  = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  function onScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run on load

  // Hamburger toggle
  toggle.addEventListener('click', function () {
    const isOpen = navMenu.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu when a link is clicked
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navMenu.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menú');
      document.body.style.overflow = '';
    });
  });

  // Close menu on outside click
  document.addEventListener('click', function (e) {
    if (navMenu.classList.contains('open') &&
        !navMenu.contains(e.target) &&
        !toggle.contains(e.target)) {
      navMenu.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  /* ─────────────────────────────────────────
     2. FILTRO DE SABORES
  ───────────────────────────────────────── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const flavorCards = document.querySelectorAll('.flavor-card');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = this.dataset.filter;

      // Update active button state
      filterBtns.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      this.classList.add('active');
      this.setAttribute('aria-pressed', 'true');

      // Filter cards with a subtle animation
      flavorCards.forEach(function (card) {
        if (filter === 'all' || card.dataset.category === filter) {
          card.removeAttribute('hidden');
          // Trigger reflow for animation
          card.style.animation = 'none';
          card.offsetHeight; // reflow
          card.style.animation = 'fadeUp .4s ease both';
        } else {
          card.setAttribute('hidden', '');
        }
      });
    });
  });

  /* ─────────────────────────────────────────
     3. SCROLL-REVEAL (IntersectionObserver)
  ───────────────────────────────────────── */
  // Add reveal class to target elements
  const revealTargets = [
    '.stat',
    '.nosotros__img-wrap',
    '.nosotros__text',
    '.flavor-card',
    '.producto-card',
    '.promo-card',
    '.review-card',
    '.contacto__info',
    '.contacto__map',
    '.nosotros__pillars li',
  ];

  revealTargets.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (el, i) {
      el.classList.add('reveal');
      // Stagger delay for grid items (up to 3 steps)
      const delay = Math.min(i % 4, 3);
      if (delay > 0) el.classList.add('reveal-delay-' + delay);
    });
  });

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // fire once
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ─────────────────────────────────────────
     4. SCROLL DOTS — productos carousel
  ───────────────────────────────────────── */
  const scrollContainer = document.querySelector('.productos__scroll-container');
  const dots = document.querySelectorAll('.scroll-dots .dot');
  const dotsContainer = document.querySelector('.scroll-dots');

  if (scrollContainer && dots.length) {
    function updateDots() {
      const total = scrollContainer.scrollWidth - scrollContainer.clientWidth;
      if (dotsContainer) {
        dotsContainer.style.display = total > 0 ? '' : 'none';
      }
      if (total <= 0) return;

      const current = scrollContainer.scrollLeft;
      const progress = current / total;
      const activeIndex = Math.round(progress * (dots.length - 1));

      dots.forEach(function (d, i) {
        d.classList.toggle('active', i === activeIndex);
      });
    }

    scrollContainer.addEventListener('scroll', updateDots, { passive: true });
    window.addEventListener('resize', updateDots, { passive: true });
    updateDots(); // run on load

    // Dot click — scroll to that position
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        const total = scrollContainer.scrollWidth - scrollContainer.clientWidth;
        scrollContainer.scrollTo({
          left: (i / (dots.length - 1)) * total,
          behavior: 'smooth',
        });
      });
    });
  }

  /* ─────────────────────────────────────────
     5. BACK-TO-TOP BUTTON
  ───────────────────────────────────────── */
  const backToTop = document.getElementById('backToTop');

  if (backToTop) {
    window.addEventListener('scroll', function () {
      backToTop.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ─────────────────────────────────────────
     6. FOOTER — año actual dinámico
  ───────────────────────────────────────── */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ─────────────────────────────────────────
     7. SMOOTH SCROLL con offset para navbar
  ───────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href').slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      const navHeight = navbar ? navbar.offsetHeight : 72;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });

      // Move focus for accessibility (A11y)
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });

      // Update URL hash without jumping
      if (history.pushState) {
        history.pushState(null, null, '#' + id);
      } else {
        location.hash = id;
      }
    });
  });

  /* ─────────────────────────────────────────
     EXTRA: Active nav link on scroll
  ───────────────────────────────────────── */
  const sections = document.querySelectorAll('main section[id]');

  const activeLinkObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle(
              'nav-link--active',
              link.getAttribute('href') === '#' + id
            );
          });
        }
      });
    },
    { rootMargin: '-50% 0px -50% 0px' }
  );

  sections.forEach(function (sec) { activeLinkObserver.observe(sec); });

})();
