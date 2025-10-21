(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Smooth scroll for in-page anchors (respects prefers-reduced-motion)
  function enableSmoothScroll() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    $$('#main a[href^="#"], header a[href^="#"], .to-top a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href').slice(1);
        if (!targetId) return;
        const target = document.getElementById(targetId);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', `#${targetId}`);
      });
    });
  }

  // Progress indicator utilities
  function updateCommandProgress(completed, total) {
    const now = Number(completed);
    const max = Math.max(1, Number(total));
    const ratio = Math.max(0, Math.min(now / max, 1));

    const text = $('#progress-text');
    const bar = $('#progress-fill');
    const barWrap = $('.progress-bar');

    if (text) text.textContent = `${now}/${max}`;
    if (bar) bar.style.width = `${Math.round(ratio * 100)}%`;
    if (barWrap) {
      barWrap.setAttribute('aria-valuenow', String(now));
      barWrap.setAttribute('aria-valuemax', String(max));
    }
  }

  // Footer year
  function setYear() {
    const y = new Date().getFullYear();
    const el = document.getElementById('year');
    if (el) el.textContent = String(y);
  }

  // Initialize
  document.addEventListener('DOMContentLoaded', () => {
    enableSmoothScroll();
    setYear();

    // Set initial progress: 2/5
    updateCommandProgress(2, 5);

    // Expose a simple API for later manual updates (optional)
    window.CommandCenter = { updateProgress: updateCommandProgress };
  });
})();
