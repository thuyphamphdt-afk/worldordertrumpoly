(function () {
  'use strict';

  document.querySelectorAll('[data-insights-list]').forEach(function (root) {
    var batchSize = parseInt(root.getAttribute('data-batch-size'), 10) || 6;
    var cards = Array.prototype.slice.call(root.querySelectorAll('[data-insights-card]'));
    var chips = Array.prototype.slice.call(root.querySelectorAll('[data-tag-filter]'));
    var countEl = root.querySelector('[data-insights-count]');
    var loadMoreRow = root.querySelector('[data-insights-load-more-row]');
    var loadMoreBtn = root.querySelector('[data-insights-load-more]');

    var selectedTag = 'all';
    var visibleCount = batchSize;

    function matches(card) {
      if (selectedTag === 'all') return true;
      var tags = (card.getAttribute('data-tags') || '').split(',');
      return tags.indexOf(selectedTag) !== -1;
    }

    function render() {
      var filtered = cards.filter(matches);
      var shown = 0;
      cards.forEach(function (card) {
        var isMatch = matches(card);
        var show = isMatch && shown < visibleCount;
        if (isMatch) shown++;
        card.style.display = show ? '' : 'none';
      });
      if (countEl) {
        countEl.textContent = filtered.length + ' article' + (filtered.length === 1 ? '' : 's');
      }
      if (loadMoreRow) {
        loadMoreRow.style.display = filtered.length > visibleCount ? 'flex' : 'none';
      }
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('is-selected'); });
        chip.classList.add('is-selected');
        selectedTag = chip.getAttribute('data-tag-filter');
        visibleCount = batchSize;
        render();
      });
    });

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', function () {
        visibleCount += batchSize;
        render();
      });
    }

    render();
  });
})();
