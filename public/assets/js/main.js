/* ══════════════════════════════════════════════════════════════
   Rendezvous | Portfolio Script
   Card deck · Scroll reveals · Mobile nav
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

  // ── Card Deck: tabbing to a card's link brings that card forward
  document.querySelectorAll('[data-deck]').forEach(deck => {
    deck.addEventListener('focusin', e => {
      const card = e.target.closest('.deck-card');
      if (card) activateCard(card);
    });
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
  const centerIdx = cards.findIndex(c => c.classList.contains('is-center'));
  const clickedIdx = cards.indexOf(clickedCard);

  if (centerIdx === -1 || clickedIdx === -1) return;

  const total = cards.length;
  
  // Remove all position classes
  cards.forEach(c => c.classList.remove('is-left', 'is-center', 'is-right', 'is-hidden'));

  // Calculate new indices (circular array)
  // The clicked card becomes center.
  // The card before it (circular) becomes left.
  // The card after it (circular) becomes right.
  // All others become hidden.
  const prevIdx = (clickedIdx - 1 + total) % total;
  const nextIdx = (clickedIdx + 1) % total;

  cards.forEach((c, idx) => {
    if (idx === clickedIdx) {
      c.classList.add('is-center');
    } else if (idx === prevIdx) {
      c.classList.add('is-left');
    } else if (idx === nextIdx) {
      c.classList.add('is-right');
    } else {
      c.classList.add('is-hidden');
    }
  });
}
