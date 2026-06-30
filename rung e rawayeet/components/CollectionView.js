import { ProductCard } from './ProductCard.js';

export class CollectionView {
  constructor(app) {
    this.app = app;
    this.filters = {
      category: '',
      subcategory: '',
      size: '',
      color: '',
      maxPrice: 30000,
      sortBy: 'featured'
    };
  }

  setFiltersFromUrl() {
    const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
    this.filters.category = params.get('category') || '';
    this.filters.subcategory = params.get('subcategory') || '';
    this.filters.search = params.get('search') || '';
    if (params.get('maxPrice')) {
      this.filters.maxPrice = parseInt(params.get('maxPrice'));
    }
  }

  render() {
    this.setFiltersFromUrl();
    
    // Filtering logic
    let products = [...this.app.state.products];

    if (this.filters.category) {
      products = products.filter(p => p.category === this.filters.category);
    }
    if (this.filters.subcategory) {
      products = products.filter(p => p.subcategory === this.filters.subcategory);
    }
    if (this.filters.search) {
      const q = this.filters.search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q)
      );
    }
    if (this.filters.size) {
      products = products.filter(p => p.sizes.includes(this.filters.size));
    }
    if (this.filters.color) {
      products = products.filter(p => p.colors.some(c => c.name === this.filters.color));
    }
    products = products.filter(p => p.price <= this.filters.maxPrice);

    // Sorting logic
    if (this.filters.sortBy === 'price-low') {
      products.sort((a, b) => a.price - b.price);
    } else if (this.filters.sortBy === 'price-high') {
      products.sort((a, b) => b.price - a.price);
    } else if (this.filters.sortBy === 'rating') {
      products.sort((a, b) => b.rating - a.rating);
    }

    // Extract unique values for filter panels
    const allCategories = [...new Set(this.app.state.products.map(p => p.category))];
    const allSubcategories = [...new Set(this.app.state.products.filter(p => !this.filters.category || p.category === this.filters.category).map(p => p.subcategory))];
    
    // Hardcoded swatch pools
    const sizesPool = ["XS", "S", "M", "L", "XL", "One Size"];
    const colorsPool = [
      { name: "Crimson Maroon", code: "#800020" },
      { name: "Emerald Green", code: "#004B23" },
      { name: "Royal Blue", code: "#0B3C5D" },
      { name: "Ivory White", code: "#FFFFF0" },
      { name: "Classic Beige", code: "#E8DCC4" },
      { name: "Charcoal Black", code: "#111111" },
      { name: "Antique Gold", code: "#C5A880" }
    ];

    return `
      <div class="collection-page fade-in-section">
        
        <!-- Collection Banner Header -->
        <div class="collection-hero cultural-pattern-maroon">
          <div class="collection-hero-content">
            <h1>${this.filters.category || 'All Collections'}</h1>
            <p>${this.filters.search ? `Search results for: "${this.filters.search}"` : 'Heritage Craftsmanship Meets Modern Silhouettes'}</p>
          </div>
        </div>

        <div class="collection-layout">
          <!-- Left Sidebar Filters -->
          <aside class="collection-sidebar" id="filter-sidebar">
            <div class="sidebar-filter-header">
              <h3>Filters</h3>
              <button class="clear-filters-btn" id="clear-filters-btn">Clear All</button>
            </div>

            <!-- Categories Accordion -->
            <div class="filter-group">
              <h4 class="filter-title">Category</h4>
              <div class="filter-options">
                <a href="#collection" class="filter-link ${!this.filters.category ? 'active' : ''}" data-category-filter="">All Collections</a>
                ${allCategories.map(cat => `
                  <a href="#collection?category=${encodeURIComponent(cat)}" class="filter-link ${this.filters.category === cat ? 'active' : ''}" data-category-filter="${cat}">${cat}</a>
                `).join('')}
              </div>
            </div>

            <!-- Subcategories Accordion -->
            <div class="filter-group">
              <h4 class="filter-title">Subcategory</h4>
              <div class="filter-options">
                ${allSubcategories.map(sub => `
                  <button class="filter-pill-btn ${this.filters.subcategory === sub ? 'active' : ''}" data-sub-filter="${sub}">
                    ${sub}
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Size Filter -->
            <div class="filter-group">
              <h4 class="filter-title">Size</h4>
              <div class="sizes-swatch-grid">
                ${sizesPool.map(sz => `
                  <button class="size-swatch-btn ${this.filters.size === sz ? 'active' : ''}" data-size-filter="${sz}">
                    ${sz}
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Color Swatch Filter -->
            <div class="filter-group">
              <h4 class="filter-title">Color Palette</h4>
              <div class="colors-swatch-flex">
                ${colorsPool.map(col => `
                  <button class="color-swatch-btn ${this.filters.color === col.name ? 'active' : ''}" 
                          data-color-filter="${col.name}" 
                          style="background-color: ${col.code};" 
                          title="${col.name}">
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Price Slider -->
            <div class="filter-group">
              <h4 class="filter-title">Max Price</h4>
              <div class="price-slider-wrapper">
                <input type="range" id="price-range-input" min="2000" max="30000" step="1000" value="${this.filters.maxPrice}">
                <div class="price-range-values">
                  <span>Rs. 2,000</span>
                  <strong>Rs. ${this.filters.maxPrice.toLocaleString()}</strong>
                </div>
              </div>
            </div>
          </aside>

          <!-- Right Grid Area -->
          <main class="collection-main">
            <!-- Grid Toolbar Info -->
            <div class="collection-toolbar">
              <p class="results-count">Showing <strong>${products.length}</strong> items</p>
              <div class="toolbar-actions">
                <select id="sort-selector" class="premium-sort-select">
                  <option value="featured" ${this.filters.sortBy === 'featured' ? 'selected' : ''}>Sort: Featured</option>
                  <option value="price-low" ${this.filters.sortBy === 'price-low' ? 'selected' : ''}>Price: Low to High</option>
                  <option value="price-high" ${this.filters.sortBy === 'price-high' ? 'selected' : ''}>Price: High to Low</option>
                  <option value="rating" ${this.filters.sortBy === 'rating' ? 'selected' : ''}>Customer Rating</option>
                </select>
                <button class="mobile-filter-toggle-btn" id="mobile-filter-toggle">
                  Filters &#9776;
                </button>
              </div>
            </div>

            <!-- Products Catalogue Grid -->
            ${products.length > 0 ? `
              <div class="products-grid">
                ${products.map(prod => ProductCard.render(prod, this.app)).join('')}
              </div>
            ` : `
              <div class="no-products-found">
                <span class="no-results-icon">&#9785;</span>
                <h3>No Outfits Match Your Filter</h3>
                <p>Try clearing filters or adjusting price range sliders</p>
                <button class="gold-btn clear-all-link">Clear All Filters</button>
              </div>
            `}
          </main>
        </div>
      </div>
    `;
  }

  attachEvents() {
    const container = document.getElementById('main-content-view');
    if (!container) return;

    // Attach card triggers
    ProductCard.attachEvents(container, this.app);

    // Subcategory click
    const subBtns = container.querySelectorAll('[data-sub-filter]');
    subBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const sub = btn.dataset.subFilter;
        this.filters.subcategory = this.filters.subcategory === sub ? '' : sub;
        this.updateFilterUrl();
      });
    });

    // Size click
    const sizeBtns = container.querySelectorAll('[data-size-filter]');
    sizeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const sz = btn.dataset.sizeFilter;
        this.filters.size = this.filters.size === sz ? '' : sz;
        this.app.updateDOM();
      });
    });

    // Color click
    const colorBtns = container.querySelectorAll('[data-color-filter]');
    colorBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const col = btn.dataset.colorFilter;
        this.filters.color = this.filters.color === col ? '' : col;
        this.app.updateDOM();
      });
    });

    // Price range slider
    const priceInp = document.getElementById('price-range-input');
    if (priceInp) {
      priceInp.addEventListener('change', (e) => {
        this.filters.maxPrice = parseInt(e.target.value);
        this.app.updateDOM();
      });
      priceInp.addEventListener('input', (e) => {
        const textLabel = priceInp.parentElement.querySelector('strong');
        if (textLabel) textLabel.innerText = `Rs. ${parseInt(e.target.value).toLocaleString()}`;
      });
    }

    // Clear filters
    const clearBtn = container.querySelector('#clear-filters-btn');
    const clearLink = container.querySelector('.clear-all-link');
    const resetFn = () => {
      this.filters = {
        category: '',
        subcategory: '',
        size: '',
        color: '',
        maxPrice: 30000,
        sortBy: 'featured',
        search: ''
      };
      window.location.hash = 'collection';
    };
    if (clearBtn) clearBtn.addEventListener('click', resetFn);
    if (clearLink) clearLink.addEventListener('click', resetFn);

    // Sort selection
    const sortSel = document.getElementById('sort-selector');
    if (sortSel) {
      sortSel.addEventListener('change', (e) => {
        this.filters.sortBy = e.target.value;
        this.app.updateDOM();
      });
    }

    // Mobile filter responsive drawer toggle
    const mobFilterBtn = document.getElementById('mobile-filter-toggle');
    const sidebar = document.getElementById('filter-sidebar');
    if (mobFilterBtn && sidebar) {
      mobFilterBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
      });
    }
  }

  updateFilterUrl() {
    let hash = 'collection';
    const params = [];
    if (this.filters.category) params.push(`category=${encodeURIComponent(this.filters.category)}`);
    if (this.filters.subcategory) params.push(`subcategory=${encodeURIComponent(this.filters.subcategory)}`);
    if (this.filters.search) params.push(`search=${encodeURIComponent(this.filters.search)}`);
    if (params.length > 0) hash += '?' + params.join('&');
    window.location.hash = hash;
  }
}
export default CollectionView;
