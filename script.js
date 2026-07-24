/* ══════════════════════════════════════════════════════════════
   Rendezvous — Portfolio Script
   Theme switcher · Card deck · Scroll reveals · Mobile nav
   ══════════════════════════════════════════════════════════════ */

;(function () {
  'use strict';

  // ── Theme System ───────────────────────────────────────────
  const THEME_KEY = 'rendezvous-theme';
  const themeButtons = document.querySelectorAll('.theme-opt');

  function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(mode) {
    const resolved = mode === 'system' ? getSystemTheme() : mode;
    const html = document.documentElement;

    // Add transition class briefly
    html.classList.add('theme-anim');

    if (resolved === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }

    // Update active state on all theme toggles
    themeButtons.forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.theme === mode);
    });

    // Remove animation class after transition
    setTimeout(() => html.classList.remove('theme-anim'), 600);
  }

  function setTheme(mode) {
    localStorage.setItem(THEME_KEY, mode);
    applyTheme(mode);
  }

  // Init theme
  const savedTheme = localStorage.getItem(THEME_KEY) || 'system';
  applyTheme(savedTheme);

  // Listen for system changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if ((localStorage.getItem(THEME_KEY) || 'system') === 'system') {
      applyTheme('system');
    }
  });

  // Bind theme buttons
  themeButtons.forEach(btn => {
    btn.addEventListener('click', () => setTheme(btn.dataset.theme));
  });

  // ── Mobile Navigation ──────────────────────────────────────
  const mobileOverlay = document.getElementById('mobile-nav-overlay');
  const mobileOpenBtn = document.getElementById('mobile-menu-open');
  const mobileCloseBtn = document.getElementById('mobile-menu-close');
  const mobileNavLinks = mobileOverlay ? mobileOverlay.querySelectorAll('.mobile-nav-link') : [];

  function openMobileNav() {
    if (!mobileOverlay) return;
    mobileOverlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    if (!mobileOverlay) return;
    mobileOverlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  if (mobileOpenBtn) mobileOpenBtn.addEventListener('click', openMobileNav);
  if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileNav);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileNav();
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMobileNav();
  });

  // ── Scroll Reveal ──────────────────────────────────────────
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback: show everything immediately
    revealElements.forEach(el => el.classList.add('is-visible'));
  }

  // ── Active Nav Indicator ───────────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const sidebarLinks = document.querySelectorAll('.sidebar-links a[data-section]');

  function updateActiveNav() {
    const scrollY = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        sidebarLinks.forEach(link => {
          link.classList.toggle('is-active', link.dataset.section === id);
        });
      }
    });
  }

  // Throttled scroll handler
  let scrollTick = false;
  window.addEventListener('scroll', () => {
    if (!scrollTick) {
      requestAnimationFrame(() => {
        updateActiveNav();
        updateBackToTop();
        scrollTick = false;
      });
      scrollTick = true;
    }
  }, { passive: true });

  // ── Back to Top ────────────────────────────────────────────
  const backToTopBtn = document.getElementById('back-to-top');

  function updateBackToTop() {
    if (!backToTopBtn) return;
    if (window.scrollY > 600) {
      backToTopBtn.classList.add('is-visible');
    } else {
      backToTopBtn.classList.remove('is-visible');
    }
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Footer Year ────────────────────────────────────────────
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ── Contact Form (Formspree AJAX) ──────────────────────────
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('.submit-btn');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending…';
      if (formStatus) formStatus.textContent = '';

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          if (formStatus) formStatus.textContent = '✓ Message sent successfully!';
          contactForm.reset();
        } else {
          throw new Error('Form submission failed');
        }
      } catch (err) {
        if (formStatus) formStatus.textContent = '✗ Something went wrong. Please try again.';
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }
    });
  }

  // ── Initial calls ──────────────────────────────────────────
  updateActiveNav();
  updateBackToTop();

})();

// ── Card Deck Interaction (global) ───────────────────────────
function activateCard(clickedCard) {
  const deck = clickedCard.closest('[data-deck]');
  if (!deck) return;

  // If already center, do nothing
  if (clickedCard.classList.contains('is-center')) return;

  const cards = Array.from(deck.querySelectorAll('.deck-card'));
  const positions = ['is-left', 'is-center', 'is-right'];

  // Find current positions
  const centerIdx = cards.findIndex(c => c.classList.contains('is-center'));
  const clickedIdx = cards.indexOf(clickedCard);

  if (centerIdx === -1 || clickedIdx === -1) return;

  // Determine rotation direction
  const clickedPos = clickedCard.classList.contains('is-left') ? 'left' : 'right';

  // Remove all position classes
  cards.forEach(c => c.classList.remove(...positions));

  if (clickedPos === 'left') {
    // Left clicked: rotate right (left→center, center→right, right→left)
    const order = [clickedIdx];
    const remaining = cards.filter((_, i) => i !== clickedIdx);
    // Center goes right, right goes left
    const oldCenter = cards[centerIdx];
    const other = remaining.find(c => c !== oldCenter);

    clickedCard.classList.add('is-center');
    oldCenter.classList.add('is-right');
    if (other) other.classList.add('is-left');
  } else {
    // Right clicked: rotate left (right→center, center→left, left→right)
    const oldCenter = cards[centerIdx];
    const other = cards.find(c => c !== clickedCard && c !== oldCenter);

    clickedCard.classList.add('is-center');
    oldCenter.classList.add('is-left');
    if (other) other.classList.add('is-right');
  }
}
