/* ==========================================================================
   contact.js — accessible client-side validation for the contact form and
   newsletter sign-up. This is presentation-layer validation only; a real
   deployment must also validate and sanitize on the server (CSRF token,
   input allow-listing, rate limiting) before persisting or emailing input.
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initForm(document.querySelector('[data-contact-form]'));
    initForm(document.querySelector('[data-feedback-form]'));
    initNewsletter();
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initForm(form) {
    if (!form) return;
    var successEl = form.querySelector('.form-success');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;

      form.querySelectorAll('[required]').forEach(function (field) {
        field.setAttribute('data-touched', 'true');
        var wrap = field.closest('.form-field');
        var errorEl = wrap ? wrap.querySelector('.form-error') : null;
        var fieldValid = field.checkValidity();

        // Basic sanitation: strip angle brackets so raw HTML/script can't
        // be carried forward if this value is later reflected in the UI.
        if (field.value) field.value = field.value.replace(/[<>]/g, '');

        if (!fieldValid) {
          valid = false;
          if (wrap) wrap.classList.add('error');
          if (errorEl) errorEl.textContent = field.validationMessage || 'This field is required.';
        } else {
          if (wrap) wrap.classList.remove('error');
          if (errorEl) errorEl.textContent = '';
        }
      });

      if (!valid) {
        var firstError = form.querySelector('.error input, .error textarea, .error select');
        if (firstError) firstError.focus();
        return;
      }

      form.reset();
      form.querySelectorAll('[data-touched]').forEach(function (f) { f.removeAttribute('data-touched'); });
      if (successEl) {
        successEl.classList.add('show');
        successEl.setAttribute('role', 'status');
        successEl.focus && successEl.focus();
        setTimeout(function () { successEl.classList.remove('show'); }, 6000);
      }
    });

    form.querySelectorAll('input, textarea, select').forEach(function (field) {
      field.addEventListener('blur', function () {
        field.setAttribute('data-touched', 'true');
      });
    });
  }

  function initNewsletter() {
    var form = document.querySelector('[data-newsletter-form]');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var note = form.querySelector('.form-note[data-newsletter-note]');
      if (!input || !input.checkValidity()) {
        if (input) input.setAttribute('data-touched', 'true');
        return;
      }
      if (note) note.textContent = 'Thank you — you are subscribed to Woreda updates.';
      form.reset();
    });
  }
})();
