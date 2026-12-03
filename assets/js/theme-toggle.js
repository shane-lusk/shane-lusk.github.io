/* Theme toggle and CV viewer.
   Research project cards use native <details> and need no JavaScript.
   The initial theme is applied by a small inline script in head.html,
   before the page is drawn. This file adds the toggle button behaviour. */
(function () {
  'use strict';

  function init() {
    const root = document.documentElement;
    const storageKey = 'shane-site-theme';
    const themeToggle = document.querySelector('[data-theme-toggle]');
    const themeLabel = document.querySelector('[data-theme-label]');
    const systemLight = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;

    function savedTheme() {
      let value = null;
      try { value = window.localStorage.getItem(storageKey); } catch (error) {}
      return value === 'light' || value === 'dark' ? value : null;
    }

    function systemTheme() {
      return systemLight && systemLight.matches ? 'light' : 'dark';
    }

    function applyTheme(theme) {
      root.setAttribute('data-theme', theme);
      if (themeLabel) themeLabel.textContent = theme === 'dark' ? 'Light' : 'Dark';
      if (themeToggle) themeToggle.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme');
    }

    applyTheme(savedTheme() || systemTheme());

    if (themeToggle) {
      themeToggle.addEventListener('click', function () {
        const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        try { window.localStorage.setItem(storageKey, nextTheme); } catch (error) {}
        applyTheme(nextTheme);
      });
    }

    // Follow the operating-system setting until the visitor picks a theme.
    if (systemLight && systemLight.addEventListener) {
      systemLight.addEventListener('change', function () {
        if (!savedTheme()) applyTheme(systemTheme());
      });
    }

    const pdfToggle = document.querySelector('[data-pdf-toggle]');
    const pdfPanel = document.querySelector('[data-pdf-panel]');
    if (pdfToggle && pdfPanel) {
      pdfToggle.addEventListener('click', function () {
        const nextOpen = pdfToggle.getAttribute('aria-expanded') !== 'true';
        pdfToggle.setAttribute('aria-expanded', String(nextOpen));
        pdfPanel.hidden = !nextOpen;
        pdfToggle.textContent = nextOpen ? 'Hide CV viewer' : 'View CV on this page';
        if (nextOpen) window.setTimeout(function () { pdfPanel.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50);
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
