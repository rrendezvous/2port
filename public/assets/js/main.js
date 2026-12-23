/* ══════════════════════════════════════════════════════════════
   Rendezvous | Portfolio Script
   Scroll reveals · Mobile nav
   ══════════════════════════════════════════════════════════════ */

;(function () {
  'use strict';

  // ── Mobile Navigation ──────────────────────────────────────
  const mobileOverlay = document.getElementById('mobile-nav-overlay');
  const mobileOpenBtn = document.getElementById('mobile-menu-open');
  const mobileCloseBtn = document.getElementById('mobile-menu-close');
  const mobileNavLinks = mobileOverlay ? mobileOverlay.querySelectorAll('.mobile-nav-link') : [];

  // While the menu is open, the page behind it cannot be reached
  function setPageInert(isInert) {
    Array.from(document.body.children).forEach(el => {
      if (el !== mobileOverlay) el.inert = isInert;
    });
  }

  function openMobileNav() {
    if (!mobileOverlay) return;
    mobileOverlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    setPageInert(true);
    if (mobileCloseBtn) mobileCloseBtn.focus();
  }

  function closeMobileNav() {
    if (!mobileOverlay || !mobileOverlay.classList.contains('is-open')) return;
    mobileOverlay.classList.remove('is-open');
    document.body.style.overflow = '';
    setPageInert(false);
    if (mobileOpenBtn) mobileOpenBtn.focus({ preventScroll: true });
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
