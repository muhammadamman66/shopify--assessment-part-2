(function () {
  'use strict';

  let activeCollection = 'all';
  let activeTags = new Set();

  // DOM Elements
  let productCards = [];
  let noResultsEl = null;
  let resetBtn = null;

  function init() {
    // Get DOM elements
    productCards = Array.from(document.querySelectorAll('.product-card'));
    noResultsEl = document.getElementById('no-results');
    resetBtn = document.getElementById('reset-filters-btn');

    // Check if we have products
    if (productCards.length === 0) {
      console.warn('No product cards found');
      return;
    }

    // Setup event listeners
    setupCollectionFilters();
    setupTagFilters();
    setupResetButton();

    console.log('Product filter initialized:', {
      products: productCards.length,
      collections: document.querySelectorAll('[data-type="collection"]').length,
      tags: document.querySelectorAll('[data-type="tag"]').length
    });
  }

  /**
   * Setup collection filter buttons
   */
  function setupCollectionFilters() {
    const collectionBtns = document.querySelectorAll('[data-type="collection"]');

    collectionBtns.forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const filter = this.getAttribute('data-filter');

        // Update active state
        collectionBtns.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });

        this.classList.add('active');
        this.setAttribute('aria-pressed', 'true');

        // Update state and filter
        activeCollection = filter;
        filterProducts();
      });
    });
  }

  /**
   * Setup tag filter buttons
   */
  function setupTagFilters() {
    const tagBtns = document.querySelectorAll('[data-type="tag"]');

    tagBtns.forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const filter = this.getAttribute('data-filter');

        // Toggle active state
        this.classList.toggle('active');
        const isActive = this.classList.contains('active');
        this.setAttribute('aria-pressed', isActive ? 'true' : 'false');

        // Update state
        if (isActive) {
          activeTags.add(filter);
        } else {
          activeTags.delete(filter);
        }

        // Filter products
        filterProducts();
      });
    });
  }

  /**
   * Setup reset button
   */
  function setupResetButton() {
    if (resetBtn) {
      resetBtn.addEventListener('click', resetFilters);
    }
  }

  /**
   * Main filter function
   */
  function filterProducts() {
    let visibleCount = 0;

    productCards.forEach(card => {
      if (shouldShowProduct(card)) {
        card.classList.remove('hidden');
        visibleCount++;
      } else {
        card.classList.add('hidden');
      }
    });

    // Update no results message
    updateNoResults(visibleCount);

    // Log for debugging
    console.log('Filtered:', {
      collection: activeCollection,
      tags: Array.from(activeTags),
      visible: visibleCount
    });
  }

  /**
   * Check if product should be shown based on active filters
   */
  function shouldShowProduct(card) {
    // Get product data
    const collectionsStr = card.getAttribute('data-collections') || '';
    const tagsStr = card.getAttribute('data-tags') || '';

    // Parse into arrays
    const collections = collectionsStr
      .split(',')
      .map(c => c.trim())
      .filter(c => c);

    const tags = tagsStr
      .split(',')
      .map(t => t.trim())
      .filter(t => t);

    // Check collection match
    const matchesCollection =
      activeCollection === 'all' ||
      collections.includes(activeCollection);

    // Check tags match (product must have ALL selected tags)
    let matchesTags = true;
    if (activeTags.size > 0) {
      matchesTags = Array.from(activeTags).every(tag => tags.includes(tag));
    }

    return matchesCollection && matchesTags;
  }

  /**
   * Update no results message visibility
   */
  function updateNoResults(visibleCount) {
    if (noResultsEl) {
      noResultsEl.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

  /**
   * Reset all filters
   */
  function resetFilters() {
    // Reset collection filters
    const collectionBtns = document.querySelectorAll('[data-type="collection"]');
    collectionBtns.forEach(btn => {
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');

      if (btn.getAttribute('data-filter') === 'all') {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      }
    });

    // Reset tag filters
    const tagBtns = document.querySelectorAll('[data-type="tag"]');
    tagBtns.forEach(btn => {
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
    });

    // Reset state
    activeCollection = 'all';
    activeTags.clear();

    // Filter products
    filterProducts();
  }

  // Make resetFilters available globally for inline onclick
  window.resetFilters = resetFilters;

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();