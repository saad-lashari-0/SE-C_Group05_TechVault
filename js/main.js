/**
 * ==============================================================================
 * TechVault - Gaming Gear & PC Parts E-Commerce Platform
 * js/main.js - Global Interactive Logic, State Management & Event Handlers
 * ==============================================================================
 * Tech Stack: Clean Vanilla JavaScript (ES6+), localStorage, zero frameworks.
 * Universally reusable across all 15 project pages.
 * Author: Member 1 (Frontend Lead)
 * ==============================================================================
 */

(function () {
  'use strict';

  /* -------------------------------------------------------------------------- */
  /* 1. GLOBAL STATE & CONSTANTS                                                */
  /* -------------------------------------------------------------------------- */
  const CART_STORAGE_KEY = 'techvault_cart_v1';
  let cart = [];

  // Active filter state for the Homepage product showcase
  const productFilterState = {
    category: 'all',
    searchQuery: '',
    sortBy: 'featured'
  };

  // Bundle calculator selection state
  let bundleSelectedIds = [];

  /* -------------------------------------------------------------------------- */
  /* 2. INITIALIZATION ON DOM READY                                             */
  /* -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initBrandConfig();
    initCart();
    initHeaderAndDrawers();
    initSearchModal();
    initScrollReveal();

    // Homepage-specific feature initializers
    if (document.getElementById('hero-slider')) {
      initHeroSlider();
    }
    if (document.getElementById('flash-countdown')) {
      initFlashCountdown();
    }
    if (document.getElementById('products-grid')) {
      initProductCatalog();
    }
    if (document.getElementById('bundle-calculator')) {
      initBundleCalculator();
    }
    if (document.getElementById('newsletter-form')) {
      initNewsletterForm();
    }

    // Subpage initializers (About / Contact)
    if (document.getElementById('milestones-grid') || document.querySelector('.milestone-counter')) {
      initMilestoneCounters();
    }
    if (document.getElementById('branch-selector-wrapper')) {
      initBranchSelector();
    } else if (document.getElementById('branches-container')) {
      renderStoreBranches();
    }
    if (document.getElementById('support-ticket-form')) {
      initSupportTicketForm();
    }
    if (document.getElementById('warranty-lookup-form')) {
      initWarrantyLookup();
    }
    if (document.getElementById('faq-accordion-list')) {
      initFaqAccordion();
    }
    if (document.getElementById('team-container')) {
      renderTeamMembers();
    }
  });

  /* -------------------------------------------------------------------------- */
  /* 3. BRAND SYNCHRONIZATION FROM SITE_CONFIG                                  */
  /* -------------------------------------------------------------------------- */
  function initBrandConfig() {
    if (typeof SITE_CONFIG === 'undefined') return;

    // Synchronize page titles if needed
    const brandElements = document.querySelectorAll('.dynamic-brand-name');
    brandElements.forEach(el => {
      el.textContent = SITE_CONFIG.brandName;
    });

    // Update announcement bar text
    const announcementEl = document.getElementById('announcement-dynamic-text');
    if (announcementEl && SITE_CONFIG.announcementText) {
      announcementEl.textContent = SITE_CONFIG.announcementText;
    }

    // Update phone & email links
    const phoneLinks = document.querySelectorAll('.dynamic-phone-link');
    phoneLinks.forEach(link => {
      link.href = `tel:${SITE_CONFIG.supportPhone.replace(/[^0-9+]/g, '')}`;
      link.textContent = SITE_CONFIG.supportPhone;
    });

    const emailLinks = document.querySelectorAll('.dynamic-email-link');
    emailLinks.forEach(link => {
      link.href = `mailto:${SITE_CONFIG.supportEmail}`;
      link.textContent = SITE_CONFIG.supportEmail;
    });
  }

  /* -------------------------------------------------------------------------- */
  /* 4. CART LOGIC (LOCALSTORAGE BACKED)                                        */
  /* -------------------------------------------------------------------------- */
  function initCart() {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY) || localStorage.getItem('corerig_cart_v1');
      cart = stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.warn('LocalStorage unavailable, defaulting to in-memory cart', e);
      cart = [];
    }
    updateCartUI();
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.warn('Could not save cart to localStorage', e);
    }
    updateCartUI();
  }

  function getProductById(id) {
    if (typeof PRODUCTS === 'undefined') return null;
    return PRODUCTS.find(p => p.id === Number(id));
  }

  function addToCart(productId, quantity = 1, options = {}) {
    const product = getProductById(productId);
    if (!product) {
      console.error('Product not found with id:', productId);
      return;
    }

    const existingIndex = cart.findIndex(item => item.id === product.id);
    if (existingIndex > -1) {
      cart[existingIndex].qty += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.categoryLabel || product.category,
        qty: quantity
      });
    }

    saveCart();
    triggerBadgeBump();

    if (!options.silent) {
      showToast(`Added "${product.name}" to your cart.`, 'success');
      openCartDrawer();
    }
  }

  function updateCartItemQty(productId, delta) {
    const itemIndex = cart.findIndex(item => item.id === Number(productId));
    if (itemIndex === -1) return;

    cart[itemIndex].qty += delta;
    if (cart[itemIndex].qty <= 0) {
      const removedName = cart[itemIndex].name;
      cart.splice(itemIndex, 1);
      showToast(`Removed "${removedName}" from cart.`, 'warning');
    }

    saveCart();
  }

  function removeFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.id === Number(productId));
    if (itemIndex > -1) {
      const removedName = cart[itemIndex].name;
      cart.splice(itemIndex, 1);
      saveCart();
      showToast(`Removed "${removedName}" from cart.`, 'warning');
    }
  }

  function clearCart() {
    if (cart.length === 0) return;
    cart = [];
    saveCart();
    showToast('Your shopping cart has been cleared.', 'info');
  }

  function calculateCartTotals() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const threshold = (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.freeShippingThreshold) ? SITE_CONFIG.freeShippingThreshold : 25000;
    const remainingForFreeShipping = Math.max(0, threshold - subtotal);
    const progressPercent = Math.min(100, Math.round((subtotal / threshold) * 100));

    return { totalCount, subtotal, remainingForFreeShipping, progressPercent, threshold };
  }

  function updateCartUI() {
    const { totalCount, subtotal, remainingForFreeShipping, progressPercent } = calculateCartTotals();

    // 1. Update Cart Badges across the document
    const badgeElements = document.querySelectorAll('.cart-count-badge');
    badgeElements.forEach(badge => {
      badge.textContent = totalCount;
      badge.style.display = totalCount > 0 ? 'flex' : 'none';
    });

    // 2. Update Cart Drawer Body & Empty States
    const cartItemsContainer = document.getElementById('cart-drawer-items');
    const cartEmptyState = document.getElementById('cart-drawer-empty');
    const cartFooter = document.getElementById('cart-drawer-footer');
    const cartSubtotalEl = document.getElementById('cart-drawer-subtotal');
    const shippingTextEl = document.getElementById('shipping-meter-status');
    const shippingBarEl = document.getElementById('shipping-meter-bar');

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '';
      if (cartEmptyState) cartEmptyState.style.display = 'flex';
      if (cartFooter) cartFooter.style.display = 'none';
      if (shippingBarEl) shippingBarEl.style.width = '0%';
      if (shippingTextEl) shippingTextEl.innerHTML = `Add <strong>${formatCurrency(SITE_CONFIG.freeShippingThreshold || 25000)}</strong> for Free Express Delivery!`;
      return;
    }

    if (cartEmptyState) cartEmptyState.style.display = 'none';
    if (cartFooter) cartFooter.style.display = 'block';

    if (cartSubtotalEl) {
      cartSubtotalEl.textContent = formatCurrency(subtotal);
    }

    // Shipping meter calculation
    if (shippingBarEl && shippingTextEl) {
      shippingBarEl.style.width = `${progressPercent}%`;
      if (remainingForFreeShipping <= 0) {
        shippingTextEl.innerHTML = `<span style="color: var(--color-success); font-weight: 700;">🎉 Congratulations! You qualify for Free Express Shipping!</span>`;
        shippingBarEl.style.backgroundColor = 'var(--color-success)';
      } else {
        shippingTextEl.innerHTML = `Add <strong>${formatCurrency(remainingForFreeShipping)}</strong> more to get <strong>Free Express Shipping</strong>`;
        shippingBarEl.style.backgroundColor = 'var(--primary-color)';
      }
    }

    // Render Items
    cartItemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item" data-product-id="${item.id}">
        <img src="${item.image}" alt="${escapeHtml(item.name)}" class="cart-item-image" loading="lazy">
        <div class="cart-item-details">
          <div class="cart-item-title">${escapeHtml(item.name)}</div>
          <div class="cart-item-price">${formatCurrency(item.price)}</div>
          <div class="cart-item-controls">
            <div class="qty-counter">
              <button type="button" class="qty-btn btn-cart-dec" data-id="${item.id}" aria-label="Decrease quantity">-</button>
              <span class="qty-display">${item.qty}</span>
              <button type="button" class="qty-btn btn-cart-inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="cart-item-remove btn-cart-del" data-id="${item.id}">Remove</button>
          </div>
        </div>
      </div>
    `).join('');

    // Attach row listeners
    cartItemsContainer.querySelectorAll('.btn-cart-inc').forEach(btn => {
      btn.addEventListener('click', () => updateCartItemQty(btn.getAttribute('data-id'), 1));
    });
    cartItemsContainer.querySelectorAll('.btn-cart-dec').forEach(btn => {
      btn.addEventListener('click', () => updateCartItemQty(btn.getAttribute('data-id'), -1));
    });
    cartItemsContainer.querySelectorAll('.btn-cart-del').forEach(btn => {
      btn.addEventListener('click', () => removeFromCart(btn.getAttribute('data-id')));
    });
  }

  function triggerBadgeBump() {
    const badges = document.querySelectorAll('.cart-count-badge');
    badges.forEach(badge => {
      badge.classList.remove('bump');
      void badge.offsetWidth; // Force DOM reflow
      badge.classList.add('bump');
    });
  }

  /* -------------------------------------------------------------------------- */
  /* 5. SLIDE-OVER DRAWERS & SEARCH MODAL                                       */
  /* -------------------------------------------------------------------------- */
  function initHeaderAndDrawers() {
    const cartTriggerBtns = document.querySelectorAll('.cart-trigger-btn');
    const cartOverlay = document.getElementById('cart-drawer-overlay');
    const cartCloseBtn = document.getElementById('cart-drawer-close');
    const cartClearBtn = document.getElementById('cart-drawer-clear');
    const checkoutBtn = document.getElementById('cart-drawer-checkout');

    cartTriggerBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openCartDrawer();
      });
    });

    if (cartCloseBtn && cartOverlay) {
      cartCloseBtn.addEventListener('click', closeCartDrawer);
      cartOverlay.addEventListener('click', (e) => {
        if (e.target === cartOverlay) closeCartDrawer();
      });
    }

    if (cartClearBtn) {
      cartClearBtn.addEventListener('click', clearCart);
    }

    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return;
    const isSubpage = window.location.pathname.includes('/pages/');
    window.location.href = isSubpage ? 'checkout.html' : 'pages/checkout.html';
  });
    }

    // Mobile Navigation Drawer
    const mobileToggleBtn = document.getElementById('mobile-menu-toggle');
    const mobileOverlay = document.getElementById('mobile-drawer-overlay');
    const mobileCloseBtn = document.getElementById('mobile-drawer-close');

    if (mobileToggleBtn && mobileOverlay) {
      mobileToggleBtn.addEventListener('click', () => {
        mobileOverlay.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      });
    }

    if (mobileCloseBtn && mobileOverlay) {
      mobileCloseBtn.addEventListener('click', closeMobileDrawer);
      mobileOverlay.addEventListener('click', (e) => {
        if (e.target === mobileOverlay) closeMobileDrawer();
      });
    }

    // Global Escape Key Listener
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCartDrawer();
        closeMobileDrawer();
        closeSearchModal();
      }
    });
  }

  function openCartDrawer() {
    const cartOverlay = document.getElementById('cart-drawer-overlay');
    if (cartOverlay) {
      cartOverlay.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeCartDrawer() {
    const cartOverlay = document.getElementById('cart-drawer-overlay');
    if (cartOverlay) {
      cartOverlay.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  }

  function closeMobileDrawer() {
    const mobileOverlay = document.getElementById('mobile-drawer-overlay');
    if (mobileOverlay) {
      mobileOverlay.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  }

  /* -------------------------------------------------------------------------- */
  /* 6. INSTANT SEARCH MODAL                                                    */
  /* -------------------------------------------------------------------------- */
  function initSearchModal() {
    const searchTriggerBtns = document.querySelectorAll('.search-trigger-btn');
    const searchOverlay = document.getElementById('search-modal-overlay');
    const searchCloseBtn = document.getElementById('search-modal-close');
    const searchInput = document.getElementById('global-search-input');
    const searchResults = document.getElementById('search-modal-results');

    if (!searchOverlay) return;

    searchTriggerBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openSearchModal();
      });
    });

    if (searchCloseBtn) {
      searchCloseBtn.addEventListener('click', closeSearchModal);
    }

    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) closeSearchModal();
    });

    if (searchInput && searchResults) {
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim().toLowerCase();
        if (!query) {
          searchResults.innerHTML = `<p style="padding: 1.5rem; text-align: center; color: var(--text-muted); font-size: 0.9rem;">Type to search graphics cards, processors, keyboards, and displays...</p>`;
          return;
        }

        if (typeof PRODUCTS === 'undefined') return;

        const matches = PRODUCTS.filter(p =>
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          (p.specs && p.specs.some(s => s.toLowerCase().includes(query)))
        );

        if (matches.length === 0) {
          searchResults.innerHTML = `
            <div style="padding: 2rem; text-align: center; color: var(--text-muted);">
              <p>No products found matching "<strong>${escapeHtml(query)}</strong>"</p>
            </div>
          `;
          return;
        }

        searchResults.innerHTML = matches.map(p => `
          <div class="search-result-item" data-product-id="${p.id}">
            <img src="${p.image}" alt="${escapeHtml(p.name)}" class="search-result-thumb">
            <div style="flex: 1;">
              <div style="font-weight: 600; font-size: 0.9rem; color: var(--text-primary);">${escapeHtml(p.name)}</div>
              <div style="font-size: 0.775rem; color: var(--text-muted);">${p.brand} • ${p.categoryLabel}</div>
            </div>
            <div style="font-weight: 700; color: var(--primary-color); font-size: 0.95rem;">
              ${formatCurrency(p.price)}
            </div>
          </div>
        `).join('');

        searchResults.querySelectorAll('.search-result-item').forEach(item => {
          item.addEventListener('click', () => {
            const pid = item.getAttribute('data-product-id');
            addToCart(pid, 1);
            closeSearchModal();
          });
        });
      });
    }
  }

  function openSearchModal() {
    const searchOverlay = document.getElementById('search-modal-overlay');
    const searchInput = document.getElementById('global-search-input');
    if (searchOverlay) {
      searchOverlay.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      if (searchInput) {
        setTimeout(() => searchInput.focus(), 100);
      }
    }
  }

  function closeSearchModal() {
    const searchOverlay = document.getElementById('search-modal-overlay');
    if (searchOverlay) {
      searchOverlay.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  }

  /* -------------------------------------------------------------------------- */
  /* 7. TOAST NOTIFICATION UTILITY                                              */
  /* -------------------------------------------------------------------------- */
  function showToast(message, type = 'info', duration = 3200) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let iconSvg = '';
    if (type === 'success') {
      iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: #34D399;"><polyline points="20 6 9 17 4 12"/></svg>`;
    } else if (type === 'warning') {
      iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: #FBBF24;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
    } else {
      iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: #60A5FA;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
    }

    toast.innerHTML = `
      ${iconSvg}
      <div style="flex: 1; font-weight: 500;">${message}</div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('hide');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  // Make showToast accessible globally for other scripts/pages
  window.showToast = showToast;
  window.addToCart = addToCart;

  /* -------------------------------------------------------------------------- */
  /* 8. SCROLL REVEAL (INTERSECTION OBSERVER)                                   */
  /* -------------------------------------------------------------------------- */
  function initScrollReveal() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  /* -------------------------------------------------------------------------- */
  /* 9. HOMEPAGE: HERO SHOWCASE SLIDER                                          */
  /* -------------------------------------------------------------------------- */
  function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dotsContainer = document.getElementById('hero-dots');
    const prevBtn = document.getElementById('hero-prev-btn');
    const nextBtn = document.getElementById('hero-next-btn');

    if (!slides.length) return;

    let currentSlide = 0;
    let autoPlayTimer = null;

    // Render navigation dots
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = `hero-dot ${index === 0 ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
      });
    }

    function goToSlide(index) {
      slides[currentSlide].classList.remove('active');
      const dots = dotsContainer ? dotsContainer.querySelectorAll('.hero-dot') : [];
      if (dots[currentSlide]) dots[currentSlide].classList.remove('active');

      currentSlide = (index + slides.length) % slides.length;

      slides[currentSlide].classList.add('active');
      if (dots[currentSlide]) dots[currentSlide].classList.add('active');

      resetAutoPlay();
    }

    function nextSlide() {
      goToSlide(currentSlide + 1);
    }

    function prevSlide() {
      goToSlide(currentSlide - 1);
    }

    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);

    function startAutoPlay() {
      autoPlayTimer = setInterval(nextSlide, 7000);
    }

    function resetAutoPlay() {
      clearInterval(autoPlayTimer);
      startAutoPlay();
    }

    startAutoPlay();

    const sliderRoot = document.getElementById('hero-slider');
    if (sliderRoot) {
      sliderRoot.addEventListener('mouseenter', () => clearInterval(autoPlayTimer));
      sliderRoot.addEventListener('mouseleave', startAutoPlay);
    }
  }

  /* -------------------------------------------------------------------------- */
  /* 10. HOMEPAGE: LIVE FLASH-SALE COUNTDOWN TIMER                              */
  /* -------------------------------------------------------------------------- */
  function initFlashCountdown() {
    const deal = typeof FLASH_DEAL !== 'undefined' ? FLASH_DEAL : {
      hoursRemaining: 47,
      minutesRemaining: 59,
      secondsRemaining: 45
    };

    let totalSeconds = (deal.hoursRemaining * 3600) + (deal.minutesRemaining * 60) + deal.secondsRemaining;

    const hoursEl = document.getElementById('timer-hours');
    const minutesEl = document.getElementById('timer-minutes');
    const secondsEl = document.getElementById('timer-seconds');
    const dealAddToCartBtn = document.getElementById('flash-deal-add-cart');

    function updateTimer() {
      if (totalSeconds <= 0) {
        if (hoursEl) hoursEl.textContent = '00';
        if (minutesEl) minutesEl.textContent = '00';
        if (secondsEl) secondsEl.textContent = '00';
        return;
      }

      totalSeconds--;

      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
      if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
      if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    updateTimer();
    setInterval(updateTimer, 1000);

    if (dealAddToCartBtn && deal.productId) {
      dealAddToCartBtn.addEventListener('click', () => {
        addToCart(deal.productId, 1);
      });
    }
  }

  /* -------------------------------------------------------------------------- */
  /* 11. HOMEPAGE: DYNAMIC PRODUCT CATALOG (RENDER & FILTER)                    */
  /* -------------------------------------------------------------------------- */
  function initProductCatalog() {
    const productsGrid = document.getElementById('products-grid');
    const emptyState = document.getElementById('products-empty-state');
    const categoryPills = document.querySelectorAll('.filter-pill');
    const searchInput = document.getElementById('product-filter-search');
    const sortSelect = document.getElementById('product-filter-sort');
    const resetFilterBtn = document.getElementById('reset-filters-btn');

    if (!productsGrid || typeof PRODUCTS === 'undefined') return;

    // Filter pill click listener
    categoryPills.forEach(pill => {
      pill.addEventListener('click', () => {
        categoryPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        productFilterState.category = pill.getAttribute('data-category');
        renderProductList();
      });
    });

    // Search input listener (debounced)
    if (searchInput) {
      let debounceTimeout = null;
      searchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimeout);
        debounceTimeout = setTimeout(() => {
          productFilterState.searchQuery = e.target.value.trim().toLowerCase();
          renderProductList();
        }, 150);
      });
    }

    // Sort dropdown change listener
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        productFilterState.sortBy = e.target.value;
        renderProductList();
      });
    }

    // Reset filters button listener
    if (resetFilterBtn) {
      resetFilterBtn.addEventListener('click', () => {
        productFilterState.category = 'all';
        productFilterState.searchQuery = '';
        productFilterState.sortBy = 'featured';

        categoryPills.forEach(p => p.classList.remove('active'));
        const allPill = document.querySelector('.filter-pill[data-category="all"]');
        if (allPill) allPill.classList.add('active');

        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.value = 'featured';

        renderProductList();
      });
    }

    // Initial render
    renderProductList();

    function renderProductList() {
      let filtered = [...PRODUCTS];

      // 1. Filter by category
      if (productFilterState.category !== 'all') {
        filtered = filtered.filter(p => p.category === productFilterState.category);
      }

      // 2. Filter by search query
      if (productFilterState.searchQuery) {
        const query = productFilterState.searchQuery;
        filtered = filtered.filter(p =>
          p.name.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.categoryLabel.toLowerCase().includes(query) ||
          (p.specs && p.specs.some(s => s.toLowerCase().includes(query)))
        );
      }

      // 3. Sort products
      if (productFilterState.sortBy === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (productFilterState.sortBy === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
      } else if (productFilterState.sortBy === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
      }

      // 4. Handle Empty State
      if (filtered.length === 0) {
        productsGrid.innerHTML = '';
        if (emptyState) emptyState.style.display = 'block';
        return;
      }

      if (emptyState) emptyState.style.display = 'none';

      // 5. Generate Product Cards
      productsGrid.innerHTML = filtered.map(product => {
        const specsText = product.specs ? product.specs.join(' • ') : '';
        const badgeHtml = product.badge ? `<span class="badge badge-${product.badgeType || 'sale'} product-badge-tag">${product.badge}</span>` : '';

        return `
          <article class="product-card card-hover" data-id="${product.id}">
            <div class="product-thumb-wrapper">
              ${badgeHtml}
              <img src="${product.image}" alt="${escapeHtml(product.name)}" class="product-img" loading="lazy">
              ${specsText ? `<div class="product-quick-specs">${escapeHtml(specsText)}</div>` : ''}
            </div>
            <div class="product-body">
              <span class="product-brand">${escapeHtml(product.brand)}</span>
              <h3 class="product-title" title="${escapeHtml(product.name)}">${escapeHtml(product.name)}</h3>
              <div class="product-rating-row">
                <div class="stars-container" aria-label="Rated ${product.rating} out of 5 stars">
                  ★★★★★
                </div>
                <span class="rating-count">(${product.reviewsCount})</span>
              </div>
              <div class="product-card-footer">
                <div class="product-price-box">
                  <span class="product-price-current">${formatCurrency(product.price)}</span>
                  ${product.originalPrice ? `<span class="product-price-orig">${formatCurrency(product.originalPrice)}</span>` : ''}
                </div>
                <button type="button" class="btn btn-primary btn-sm btn-add-cart" data-id="${product.id}" aria-label="Add ${escapeHtml(product.name)} to cart">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                  Add
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');

      // Event delegation for "Add to Cart" buttons
      productsGrid.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const pid = btn.getAttribute('data-id');
          addToCart(pid, 1);
        });
      });
    }
  }

  /* -------------------------------------------------------------------------- */
  /* 12. HOMEPAGE: INTERACTIVE BUNDLE SAVINGS CALCULATOR                        */
  /* -------------------------------------------------------------------------- */
  function initBundleCalculator() {
    const listContainer = document.getElementById('bundle-items-list');
    const subtotalEl = document.getElementById('bundle-calc-subtotal');
    const discountEl = document.getElementById('bundle-calc-discount');
    const totalEl = document.getElementById('bundle-calc-total');
    const savingsEl = document.getElementById('bundle-calc-savings');
    const addBundleBtn = document.getElementById('bundle-add-to-cart-btn');

    if (!listContainer || typeof BUNDLE_ITEMS === 'undefined') return;

    // Initialize checked state from defaultSelected
    bundleSelectedIds = BUNDLE_ITEMS.filter(item => item.defaultSelected).map(item => item.id);

    // Render Items
    listContainer.innerHTML = BUNDLE_ITEMS.map(item => {
      const isChecked = bundleSelectedIds.includes(item.id);
      return `
        <label class="bundle-item-row" for="chk-${item.id}">
          <div class="bundle-checkbox-wrapper">
            <input type="checkbox" id="chk-${item.id}" class="bundle-checkbox" data-id="${item.id}" ${isChecked ? 'checked' : ''}>
          </div>
          <div class="bundle-item-info">
            <div class="bundle-item-role">${item.role}</div>
            <div class="bundle-item-name">${escapeHtml(item.name)}</div>
            <div class="bundle-item-specs">${item.specsSummary}</div>
          </div>
          <div class="bundle-item-price">${formatCurrency(item.price)}</div>
        </label>
      `;
    }).join('');

    // Attach checkbox change events
    listContainer.querySelectorAll('.bundle-checkbox').forEach(chk => {
      chk.addEventListener('change', (e) => {
        const id = chk.getAttribute('data-id');
        if (e.target.checked) {
          if (!bundleSelectedIds.includes(id)) bundleSelectedIds.push(id);
        } else {
          bundleSelectedIds = bundleSelectedIds.filter(item => item !== id);
        }
        recalculateBundle();
      });
    });

    function recalculateBundle() {
      const selectedItems = BUNDLE_ITEMS.filter(item => bundleSelectedIds.includes(item.id));
      const subtotal = selectedItems.reduce((sum, item) => sum + item.price, 0);

      // 10% Bundle Discount Rule
      const discountPercentage = 0.10;
      const discountAmount = Math.round(subtotal * discountPercentage);
      const finalTotal = subtotal - discountAmount;

      if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
      if (discountEl) discountEl.textContent = `-${formatCurrency(discountAmount)}`;
      if (savingsEl) savingsEl.textContent = formatCurrency(discountAmount);
      if (totalEl) totalEl.textContent = formatCurrency(finalTotal);

      if (addBundleBtn) {
        addBundleBtn.disabled = selectedItems.length === 0;
        addBundleBtn.textContent = selectedItems.length > 0
          ? `Add Bundle to Cart (${selectedItems.length} Items)`
          : `Select Hardware Components`;
      }
    }

    if (addBundleBtn) {
      addBundleBtn.addEventListener('click', () => {
        const selectedItems = BUNDLE_ITEMS.filter(item => bundleSelectedIds.includes(item.id));
        if (selectedItems.length === 0) {
          showToast('Please select at least one component for your bundle.', 'warning');
          return;
        }

        selectedItems.forEach(item => {
          addToCart(item.productId, 1, { silent: true });
        });

        showToast(`Added ${selectedItems.length} bundle items to your cart with 10% savings!`, 'success');
        openCartDrawer();
      });
    }

    recalculateBundle();
  }

  /* -------------------------------------------------------------------------- */
  /* 13. HOMEPAGE: NEWSLETTER FORM VALIDATION                                    */
  /* -------------------------------------------------------------------------- */
  function initNewsletterForm() {
    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('newsletter-email');
    const errorMsg = document.getElementById('newsletter-error');
    const successBox = document.getElementById('newsletter-success');

    if (!form || !emailInput) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email) {
        showError('Please enter your email address.');
        return;
      }

      if (!emailRegex.test(email)) {
        showError('Please enter a valid email address (e.g., student@university.edu).');
        return;
      }

      // Valid state
      clearError();
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Subscribing...';
      }

      setTimeout(() => {
        form.style.display = 'none';
        if (successBox) {
          successBox.innerHTML = `<strong>Welcome to TechVault Insiders!</strong><br>A 5% welcome voucher code has been dispatched to <em>${escapeHtml(email)}</em>.`;
          successBox.classList.add('show');
        }
        showToast('Successfully subscribed to hardware restock alerts!', 'success');
      }, 700);
    });

    emailInput.addEventListener('input', () => {
      clearError();
    });

    function showError(msg) {
      emailInput.classList.add('error');
      if (errorMsg) {
        errorMsg.textContent = msg;
        errorMsg.classList.add('show');
      }
    }

    function clearError() {
      emailInput.classList.remove('error');
      if (errorMsg) {
        errorMsg.classList.remove('show');
      }
    }
  }

  /* -------------------------------------------------------------------------- */
  /* 14. SUBPAGE: ANIMATED STORE MILESTONE COUNTERS (PAGES/ABOUT.HTML)          */
  /* -------------------------------------------------------------------------- */
  function initMilestoneCounters() {
    const counterElements = document.querySelectorAll('.milestone-counter');
    if (!counterElements.length) return;

    let hasAnimated = false;

    function runCounters() {
      if (hasAnimated) return;
      hasAnimated = true;

      counterElements.forEach(el => {
        const target = parseFloat(el.getAttribute('data-target') || '0');
        const prefix = el.getAttribute('data-prefix') || '';
        const suffix = el.getAttribute('data-suffix') || '';
        const isDecimal = String(target).includes('.');
        const duration = 1800; // ms
        const startTime = performance.now();

        function update(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const easeProgress = 1 - Math.pow(1 - progress, 3);
          const currentVal = target * easeProgress;

          if (isDecimal) {
            el.textContent = `${prefix}${currentVal.toFixed(1)}${suffix}`;
          } else {
            el.textContent = `${prefix}${Math.floor(currentVal).toLocaleString()}${suffix}`;
          }

          if (progress < 1) {
            requestAnimationFrame(update);
          } else {
            if (isDecimal) {
              el.textContent = `${prefix}${target.toFixed(1)}${suffix}`;
            } else {
              el.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
            }
          }
        }

        requestAnimationFrame(update);
      });
    }

    const observerTarget = document.getElementById('milestones-grid') || counterElements[0];
    if (observerTarget && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            runCounters();
            observer.disconnect();
          }
        });
      }, { threshold: 0.2 });
      observer.observe(observerTarget);
    } else {
      runCounters();
    }
  }

  /* -------------------------------------------------------------------------- */
  /* 15. SUBPAGE: INTERACTIVE EXPERIENCE CENTER / BRANCH SELECTOR               */
  /* -------------------------------------------------------------------------- */
  function initBranchSelector() {
    const wrapper = document.getElementById('branch-selector-wrapper');
    if (!wrapper || typeof STORE_BRANCHES === 'undefined' || !STORE_BRANCHES.length) return;

    let activeIndex = 0;

    function isLabOpen(branch) {
      const now = new Date();
      // UTC + 5 for PKT
      const pktHours = (now.getUTCHours() + 5 + now.getUTCMinutes() / 60) % 24;
      const day = now.getUTCDay(); // 0 is Sunday
      if (day === 0) return false;
      return pktHours >= (branch.openHour || 11) && pktHours < (branch.closeHour || 21);
    }

    function render() {
      const branch = STORE_BRANCHES[activeIndex];
      const open = isLabOpen(branch);

      wrapper.innerHTML = `
        <div class="branch-selector-container">
          <div class="branch-tabs-row" role="tablist" aria-label="Experience Centers">
            ${STORE_BRANCHES.map((b, idx) => `
              <button type="button" class="branch-tab-btn ${idx === activeIndex ? 'active' : ''}" data-idx="${idx}" role="tab" aria-selected="${idx === activeIndex}">
                <span class="tab-city-icon">📍</span>
                <span class="tab-text-wrap">
                  <span class="tab-branch-city">${escapeHtml(b.city)} Campus</span>
                  <span class="tab-branch-name">${escapeHtml(b.shortName || b.name)}</span>
                </span>
                ${isLabOpen(b) ? '<span class="tab-live-pulse" title="PC Build Lab Active"></span>' : ''}
              </button>
            `).join('')}
          </div>

          <div class="branch-detail-card" role="tabpanel">
            <div class="branch-detail-header">
              <div>
                <span class="section-tag" style="font-size: 0.75rem; margin-bottom: 0.4rem;">${escapeHtml(branch.city)} Flagship Campus</span>
                <h3 class="branch-detail-title">${escapeHtml(branch.name)}</h3>
                <p class="branch-detail-address">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  <span>${escapeHtml(branch.address)}</span>
                </p>
              </div>

              <div class="branch-live-status-wrap">
                <div class="live-status-badge ${open ? 'status-open' : 'status-closed'}">
                  <span class="pulse-dot"></span>
                  <strong>${open ? 'Live: PC Build Lab Open' : 'PC Build Lab Closed for Intake'}</strong>
                </div>
                <span class="status-subtext">${open ? `Operating Today Until ${branch.closeHour > 12 ? (branch.closeHour - 12) + ':00 PM' : branch.closeHour + ':00 AM'} PKT` : 'Walk-in Intake Reopens Tomorrow at 11:00 AM PKT'}</span>
              </div>
            </div>

            <div class="branch-detail-grid">
              <div class="branch-info-col">
                <div class="branch-info-item">
                  <div class="info-label">Operating Schedule</div>
                  <div class="info-value"><strong>${escapeHtml(branch.hours)}</strong></div>
                </div>
                <div class="branch-info-item">
                  <div class="info-label">Direct Line</div>
                  <div class="info-value"><a href="tel:${branch.phone.replace(/[^0-9+]/g, '')}" class="text-accent">${escapeHtml(branch.phone)}</a></div>
                </div>
                <div class="branch-info-item">
                  <div class="info-label">Campus Inquiries</div>
                  <div class="info-value"><a href="mailto:${branch.email}" class="text-accent">${escapeHtml(branch.email)}</a></div>
                </div>
                <div class="branch-info-item">
                  <div class="info-label">Assembly & RMA SLA</div>
                  <div class="info-value"><span class="badge badge-accent">${escapeHtml(branch.turnaround || 'Same-Day Triage')}</span></div>
                </div>
              </div>

              <div class="branch-features-col">
                <div class="info-label" style="margin-bottom: 0.6rem;">Specialized Center Facilities & Testing Suites</div>
                <div class="branch-tags-list">
                  ${(branch.features || []).map(f => `
                    <div class="branch-feature-pill">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                      <span>${escapeHtml(f)}</span>
                    </div>
                  `).join('')}
                </div>
                ${branch.leadTechnician ? `
                  <div class="branch-tech-note">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    <span><strong>Supervising Engineer:</strong> ${escapeHtml(branch.leadTechnician)} • ${escapeHtml(branch.benchmarkingBenches || 'Certified Lab')}</span>
                  </div>
                ` : ''}
              </div>
            </div>

            <div class="branch-actions-row">
              <button type="button" class="btn btn-primary btn-sm btn-directions" data-addr="${escapeHtml(branch.address)}">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
                Copy Center Address
              </button>
              <a href="contact.html?branch=${encodeURIComponent(branch.id)}" class="btn btn-outline btn-sm">
                Book Walk-In Rig Consultation
              </a>
            </div>
          </div>
        </div>
      `;

      const tabs = wrapper.querySelectorAll('.branch-tab-btn');
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          activeIndex = parseInt(tab.getAttribute('data-idx'), 10);
          render();
        });
      });

      const copyBtn = wrapper.querySelector('.btn-directions');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          const addr = copyBtn.getAttribute('data-addr');
          if (navigator.clipboard) {
            navigator.clipboard.writeText(addr).then(() => {
              showToast('Center address copied to clipboard!', 'success');
            }).catch(() => {
              showToast(addr, 'info');
            });
          } else {
            showToast(addr, 'info');
          }
        });
      }
    }

    render();
  }

  /* -------------------------------------------------------------------------- */
  /* 16. SUBPAGE: CUSTOMER & RMA SUPPORT TICKET FORM (PAGES/CONTACT.HTML)       */
  /* -------------------------------------------------------------------------- */
  const TICKET_STORAGE_KEY = 'techvault_support_tickets';

  function initSupportTicketForm() {
    const form = document.getElementById('support-ticket-form');
    if (!form) return;

    const nameInput = document.getElementById('ticket-name');
    const emailInput = document.getElementById('ticket-email');
    const orderInput = document.getElementById('ticket-order-id');
    const categorySelect = document.getElementById('ticket-category');
    const descInput = document.getElementById('ticket-description');
    const confirmationBox = document.getElementById('ticket-confirmation-card');
    const recentTicketsList = document.getElementById('recent-tickets-list');
    const recentTicketsWrap = document.getElementById('recent-tickets-container');

    function setFieldState(field, isValid, errorMsg = '') {
      const errorDiv = document.getElementById(`${field.id}-error`);
      if (isValid) {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
        if (errorDiv) {
          errorDiv.textContent = '';
          errorDiv.style.display = 'none';
        }
      } else {
        field.classList.remove('is-valid');
        field.classList.add('is-invalid');
        if (errorDiv) {
          errorDiv.textContent = errorMsg;
          errorDiv.style.display = 'block';
        }
      }
      return isValid;
    }

    function validateName() {
      const val = (nameInput.value || '').trim();
      if (!val) {
        return setFieldState(nameInput, false, 'Full name is required.');
      }
      if (val.length < 3) {
        return setFieldState(nameInput, false, 'Name must be at least 3 characters.');
      }
      return setFieldState(nameInput, true);
    }

    function validateEmail() {
      const val = (emailInput.value || '').trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!val) {
        return setFieldState(emailInput, false, 'Email address is required.');
      }
      if (!emailRegex.test(val)) {
        return setFieldState(emailInput, false, 'Please enter a valid email address (e.g. user@domain.com).');
      }
      return setFieldState(emailInput, true);
    }

    function validateOrder() {
      const val = (orderInput.value || '').trim();
      const orderRegex = /^TV-\d{4,6}$/i;
      if (!val) {
        return setFieldState(orderInput, false, 'Order number is required.');
      }
      if (!orderRegex.test(val)) {
        return setFieldState(orderInput, false, 'Order number must match format TV-XXXX (e.g. TV-8492).');
      }
      return setFieldState(orderInput, true);
    }

    function validateCategory() {
      const val = (categorySelect.value || '').trim();
      if (!val) {
        return setFieldState(categorySelect, false, 'Please select an inquiry category.');
      }
      return setFieldState(categorySelect, true);
    }

    function validateDesc() {
      const val = (descInput.value || '').trim();
      if (!val) {
        return setFieldState(descInput, false, 'Issue description is required.');
      }
      if (val.length < 15) {
        return setFieldState(descInput, false, 'Please provide more details (minimum 15 characters).');
      }
      return setFieldState(descInput, true);
    }

    nameInput.addEventListener('input', validateName);
    nameInput.addEventListener('blur', validateName);

    emailInput.addEventListener('input', validateEmail);
    emailInput.addEventListener('blur', validateEmail);

    orderInput.addEventListener('input', () => {
      validateOrder();
    });
    orderInput.addEventListener('blur', () => {
      orderInput.value = orderInput.value.toUpperCase().trim();
      validateOrder();
    });

    categorySelect.addEventListener('change', validateCategory);

    descInput.addEventListener('input', validateDesc);
    descInput.addEventListener('blur', validateDesc);

    function loadRecentTickets() {
      if (!recentTicketsList || !recentTicketsWrap) return;
      let tickets = [];
      try {
        const stored = localStorage.getItem(TICKET_STORAGE_KEY);
        tickets = stored ? JSON.parse(stored) : [];
      } catch (e) {
        tickets = [];
      }

      if (!tickets.length) {
        recentTicketsWrap.style.display = 'none';
        return;
      }

      recentTicketsWrap.style.display = 'block';
      recentTicketsList.innerHTML = tickets.slice().reverse().map(t => `
        <div class="recent-ticket-item">
          <div class="recent-ticket-top">
            <span class="ticket-badge-id">#${escapeHtml(t.id)}</span>
            <span class="ticket-status-pill status-${(t.status || 'Logged').toLowerCase()}">${escapeHtml(t.status || 'Logged')}</span>
          </div>
          <div class="recent-ticket-body">
            <strong>${escapeHtml(t.category)}</strong> (Order: <code>${escapeHtml(t.orderId)}</code>)
            <p class="recent-ticket-desc">${escapeHtml(t.description)}</p>
          </div>
          <div class="recent-ticket-meta">Logged: ${escapeHtml(t.timestamp)} • Target SLA: &lt; 4 Hours</div>
        </div>
      `).join('');
    }

    loadRecentTickets();

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isOrderValid = validateOrder();
      const isCatValid = validateCategory();
      const isDescValid = validateDesc();

      if (!isNameValid || !isEmailValid || !isOrderValid || !isCatValid || !isDescValid) {
        showToast('Please fix the highlighted form errors before submitting.', 'danger');
        const firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Registering Ticket...';
      }

      setTimeout(() => {
        const ticketId = `TKT-${Math.floor(10000 + Math.random() * 90000)}`;
        const now = new Date();
        const timestamp = now.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        }) + ' at ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

        const ticketData = {
          id: ticketId,
          name: nameInput.value.trim(),
          email: emailInput.value.trim(),
          orderId: orderInput.value.trim().toUpperCase(),
          category: categorySelect.options[categorySelect.selectedIndex].text,
          categoryValue: categorySelect.value,
          description: descInput.value.trim(),
          timestamp: timestamp,
          status: 'Logged'
        };

        try {
          const stored = localStorage.getItem(TICKET_STORAGE_KEY);
          const tickets = stored ? JSON.parse(stored) : [];
          tickets.push(ticketData);
          localStorage.setItem(TICKET_STORAGE_KEY, JSON.stringify(tickets));
        } catch (err) {
          console.warn('Failed to save ticket to localStorage', err);
        }

        if (confirmationBox) {
          confirmationBox.innerHTML = `
            <div class="ticket-confirm-content">
              <div class="ticket-confirm-icon">✓</div>
              <span class="section-tag" style="margin-bottom: 0.35rem;">Support Request Registered</span>
              <h3 style="font-size: 1.4rem; margin-bottom: 0.5rem; color: var(--text-primary);">Ticket #${ticketId} Created</h3>
              <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1.5rem;">
                A confirmation with your tracking link has been dispatched to <strong>${escapeHtml(ticketData.email)}</strong>. Our hardware engineers are assigned.
              </p>

              <div class="ticket-summary-table">
                <div class="summary-row"><span>Ticket Reference:</span><strong>#${ticketId}</strong></div>
                <div class="summary-row"><span>Client Name:</span><strong>${escapeHtml(ticketData.name)}</strong></div>
                <div class="summary-row"><span>Order Number:</span><strong>${escapeHtml(ticketData.orderId)}</strong></div>
                <div class="summary-row"><span>Inquiry Class:</span><strong>${escapeHtml(ticketData.category)}</strong></div>
                <div class="summary-row"><span>Target Response SLA:</span><strong class="text-accent">&lt; 4 Business Hours</strong></div>
                <div class="summary-row"><span>Registered Timestamp:</span><span>${escapeHtml(ticketData.timestamp)}</span></div>
              </div>

              <div style="margin-top: 1.5rem; display: flex; gap: 0.75rem; flex-wrap: wrap;">
                <button type="button" class="btn btn-outline btn-sm" id="btn-submit-another">Submit Another Request</button>
                <a href="#recent-tickets-container" class="btn btn-primary btn-sm">View Saved Tickets</a>
              </div>
            </div>
          `;
          confirmationBox.style.display = 'block';
          form.style.display = 'none';

          const anotherBtn = confirmationBox.querySelector('#btn-submit-another');
          if (anotherBtn) {
            anotherBtn.addEventListener('click', () => {
              form.reset();
              [nameInput, emailInput, orderInput, categorySelect, descInput].forEach(f => {
                f.classList.remove('is-valid', 'is-invalid');
              });
              confirmationBox.style.display = 'none';
              form.style.display = 'block';
            });
          }
        }

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Submit Support Ticket';
        }

        showToast(`Ticket #${ticketId} submitted! Response ETA < 4 hours.`, 'success');
        loadRecentTickets();
      }, 500);
    });
  }

  /* -------------------------------------------------------------------------- */
  /* 17. SUBPAGE: ENHANCED WARRANTY LOOKUP (WITH CHIPS & REMAINING DAYS)         */
  /* -------------------------------------------------------------------------- */
  function initWarrantyLookup() {
    const form = document.getElementById('warranty-lookup-form');
    const serialInput = document.getElementById('warranty-serial-input');
    const resultBox = document.getElementById('warranty-result-box');

    if (!form || !serialInput || !resultBox || typeof WARRANTY_DATABASE === 'undefined') return;

    function runLookup(serialVal) {
      const serial = (serialVal || serialInput.value).trim().toUpperCase();

      if (!serial) {
        showToast('Please enter a hardware serial number to verify.', 'warning');
        serialInput.focus();
        return;
      }

      serialInput.value = serial;
      const record = WARRANTY_DATABASE.find(item => item.serialNumber.toUpperCase() === serial);

      if (record) {
        const expireDate = new Date(record.expiresOn);
        const today = new Date();
        const diffMs = expireDate - today;
        const remainingDays = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
        const totalCoverageDays = (record.warrantyYears || 3) * 365;
        const coveragePct = Math.min(100, Math.max(8, Math.round((remainingDays / totalCoverageDays) * 100)));

        resultBox.innerHTML = `
          <div class="warranty-result-card active-verified">
            <div class="warranty-card-header">
              <span class="warranty-status-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                Active Official Distributor Coverage
              </span>
              <span class="warranty-days-pill">${remainingDays} Days Remaining</span>
            </div>

            <h4 class="warranty-product-name">${escapeHtml(record.product)}</h4>

            <div class="warranty-meter-wrapper">
              <div class="warranty-meter-track">
                <div class="warranty-meter-fill" style="width: ${coveragePct}%;"></div>
              </div>
              <div class="warranty-meter-labels">
                <span>Purchased: ${escapeHtml(record.purchaseDate)}</span>
                <span>Valid Until: ${escapeHtml(record.expiresOn)}</span>
              </div>
            </div>

            <div class="warranty-spec-grid">
              <div class="warranty-spec-item">
                <span class="spec-label">Serial Number</span>
                <span class="spec-val"><code>${escapeHtml(record.serialNumber)}</code></span>
              </div>
              <div class="warranty-spec-item">
                <span class="spec-label">Distributor Channel</span>
                <span class="spec-val">${escapeHtml(record.distributor || 'Authorized Local Importer')}</span>
              </div>
              <div class="warranty-spec-item">
                <span class="spec-label">Warranty Term</span>
                <span class="spec-val">${escapeHtml(record.warrantyPeriod)}</span>
              </div>
              <div class="warranty-spec-item">
                <span class="spec-label">RMA Eligibility</span>
                <span class="spec-val" style="color: var(--color-success); font-weight: 700;">Direct Walk-In or Courier Intake</span>
              </div>
            </div>
          </div>
        `;
        showToast(`Verified: ${record.product}`, 'success');
      } else {
        resultBox.innerHTML = `
          <div class="warranty-result-card not-found">
            <div class="warranty-card-header">
              <span class="warranty-status-badge status-warning">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                Serial Not Registered
              </span>
            </div>
            <p style="margin: 0.6rem 0; font-size: 0.9rem; color: var(--text-secondary); line-height: 1.5;">
              We couldn't locate serial <strong>"${escapeHtml(serial)}"</strong> in our instant active registry.
            </p>
            <p style="font-size: 0.825rem; color: var(--text-muted); margin: 0;">
              Please double check the barcode label on your anti-static packaging or original sales invoice. You can also click any of the sample serial chips above to test the verification pipeline.
            </p>
          </div>
        `;
        showToast('Serial not found in database.', 'warning');
      }

      resultBox.classList.add('show');
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      runLookup();
    });

    const chips = document.querySelectorAll('.serial-chip');
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        const serial = chip.getAttribute('data-serial') || chip.textContent.trim();
        serialInput.value = serial;
        runLookup(serial);
      });
    });
  }

  /* -------------------------------------------------------------------------- */
  /* 18. SUBPAGE: INTERACTIVE FAQ ACCORDION                                     */
  /* -------------------------------------------------------------------------- */
  function initFaqAccordion() {
    const accordion = document.getElementById('faq-accordion-list');
    if (!accordion) return;

    if (typeof FAQS !== 'undefined' && FAQS.length && !accordion.children.length) {
      accordion.innerHTML = FAQS.map((faq, idx) => `
        <div class="faq-accordion-item ${idx === 0 ? 'active' : ''}">
          <button type="button" class="faq-accordion-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="faq-panel-${idx}">
            <span class="faq-question-text">${escapeHtml(faq.question)}</span>
            <span class="faq-chevron-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
            </span>
          </button>
          <div class="faq-accordion-panel" id="faq-panel-${idx}" style="${idx === 0 ? 'max-height: 500px;' : 'max-height: 0;'}">
            <div class="faq-panel-inner">
              <p>${escapeHtml(faq.answer)}</p>
            </div>
          </div>
        </div>
      `).join('');
    }

    const triggers = accordion.querySelectorAll('.faq-accordion-trigger');
    triggers.forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-accordion-item');
        const panel = item.querySelector('.faq-accordion-panel');
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';

        if (isExpanded) {
          btn.setAttribute('aria-expanded', 'false');
          item.classList.remove('active');
          panel.style.maxHeight = '0';
        } else {
          btn.setAttribute('aria-expanded', 'true');
          item.classList.add('active');
          panel.style.maxHeight = `${panel.scrollHeight + 30}px`;
        }
      });
    });
  }

  /* -------------------------------------------------------------------------- */
  /* 19. SUBPAGE: DYNAMIC BRANCHES & TEAM RENDERERS                             */
  /* -------------------------------------------------------------------------- */
  function renderStoreBranches() {
    const container = document.getElementById('branches-container');
    if (!container || typeof STORE_BRANCHES === 'undefined') return;

    container.innerHTML = STORE_BRANCHES.map(branch => `
      <div class="branch-card card-hover">
        <span class="section-tag" style="font-size: 0.7rem; margin-bottom: 0.5rem;">${branch.city} Campus</span>
        <h4>${escapeHtml(branch.name)}</h4>
        <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 1rem;">${escapeHtml(branch.address)}</p>
        <div style="font-size: 0.825rem; color: var(--text-muted); line-height: 1.6;">
          <div><strong>Phone:</strong> ${branch.phone}</div>
          <div><strong>Hours:</strong> ${branch.hours}</div>
        </div>
        <div style="margin-top: 1rem; display: flex; flex-wrap: wrap; gap: 0.35rem;">
          ${(branch.features || []).map(f => `<span class="badge" style="background-color: var(--bg-secondary); border: 1px solid var(--border-light); font-size: 0.7rem;">${f}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }

  function renderTeamMembers() {
    const container = document.getElementById('team-container');
    if (!container || typeof PROJECT_TEAM === 'undefined') return;

    container.innerHTML = PROJECT_TEAM.map((member, idx) => `
      <div class="team-card card-hover">
        <div class="team-avatar-box">M${idx + 1}</div>
        <h4 style="font-size: 1.1rem; margin-bottom: 0.25rem;">${member.role}</h4>
        <p style="font-size: 0.875rem; color: var(--text-muted);">${member.contribution}</p>
      </div>
    `).join('');
  }

  /* -------------------------------------------------------------------------- */
  /* 16. FORMATTING & STRING HELPERS                                            */
  /* -------------------------------------------------------------------------- */
  function formatCurrency(amount) {
    const symbol = (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.currencySymbol) ? SITE_CONFIG.currencySymbol : 'PKR ';
    return `${symbol}${Number(amount).toLocaleString('en-US')}`;
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Export helpers for teammate usage
  window.formatCurrency = formatCurrency;
  window.escapeHtml = escapeHtml;

})();
