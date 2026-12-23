/* Theme switcher and footer year, shared by every page */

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
      btn.setAttribute('aria-pressed', btn.dataset.theme === mode);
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

  // Footer year on project pages
  document.querySelectorAll('.detail-year').forEach(el => el.textContent = new Date().getFullYear());
})();
