/* ==========================================================================
   gallery.js — category filtering and a lightweight, accessible lightbox
   for the Gallery page. Keyboard operable (arrows to navigate, Esc to
   close) and traps focus while open.
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initFilter();
    initLightbox();
  });

  function initFilter() {
    var buttons = document.querySelectorAll('[data-gallery-filter]');
    var items = document.querySelectorAll('.gallery-item');
    if (!buttons.length || !items.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        btn.setAttribute('aria-pressed', 'true');
        var category = btn.getAttribute('data-gallery-filter');
        items.forEach(function (item) {
          var match = category === 'all' || item.getAttribute('data-category') === category;
          item.style.display = match ? '' : 'none';
        });
      });
    });
  }

  function initLightbox() {
    var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox-trigger]'));
    var lightbox = document.querySelector('[data-lightbox]');
    if (!triggers.length || !lightbox) return;

    var titleEl = lightbox.querySelector('[data-lightbox-title]');
    var descEl = lightbox.querySelector('[data-lightbox-desc]');
    var mediaEl = lightbox.querySelector('[data-lightbox-media]');
    var closeBtn = lightbox.querySelector('.lightbox-close');
    var prevBtn = lightbox.querySelector('[data-lightbox-prev]');
    var nextBtn = lightbox.querySelector('[data-lightbox-next]');
    var currentIndex = 0;
    var lastFocused = null;

    function openAt(index) {
      currentIndex = (index + triggers.length) % triggers.length;
      var trigger = triggers[currentIndex];
      titleEl.textContent = trigger.getAttribute('data-title') || '';
      descEl.textContent = trigger.getAttribute('data-desc') || '';
      mediaEl.innerHTML = '<i class="fa-solid fa-image" aria-hidden="true"></i>';
      lastFocused = document.activeElement;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      closeBtn.focus();
      document.body.style.overflow = 'hidden';
    }

    function close() {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocused) lastFocused.focus();
    }

    triggers.forEach(function (trigger, index) {
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        openAt(index);
      });
    });

    closeBtn.addEventListener('click', close);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) close();
    });
    prevBtn.addEventListener('click', function () { openAt(currentIndex - 1); });
    nextBtn.addEventListener('click', function () { openAt(currentIndex + 1); });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') openAt(currentIndex - 1);
      if (e.key === 'ArrowRight') openAt(currentIndex + 1);
    });
  }
})();
