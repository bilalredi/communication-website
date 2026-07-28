/* ==========================================================================
   news.js — client-side search and category filtering for the News page.
   Works against the .news-card items already rendered in news.html, and
   the pagination markup is illustrative (server-side pagination expected
   once this is wired to a real content backend).
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var grid = document.querySelector('[data-news-grid]');
    var searchInput = document.querySelector('[data-news-search]');
    var categoryButtons = document.querySelectorAll('[data-news-category]');
    var emptyState = document.querySelector('[data-news-empty]');
    if (!grid) return;

    var cards = Array.prototype.slice.call(grid.querySelectorAll('.news-card'));
    var activeCategory = 'all';

    function applyFilters() {
      var query = (searchInput && searchInput.value || '').trim().toLowerCase();
      var visibleCount = 0;

      cards.forEach(function (card) {
        var text = card.getAttribute('data-search') || card.textContent;
        var category = card.getAttribute('data-category') || 'all';
        var matchesQuery = !query || text.toLowerCase().indexOf(query) !== -1;
        var matchesCategory = activeCategory === 'all' || category === activeCategory;
        var show = matchesQuery && matchesCategory;
        card.style.display = show ? '' : 'none';
        if (show) visibleCount++;
      });

      if (emptyState) emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
    }

    if (searchInput) {
      searchInput.addEventListener('input', applyFilters);
    }

    categoryButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        categoryButtons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        btn.setAttribute('aria-pressed', 'true');
        activeCategory = btn.getAttribute('data-news-category');
        applyFilters();
      });
    });
  });
})();
