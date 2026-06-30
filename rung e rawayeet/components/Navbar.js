class Navbar {
  constructor(app) {
    this.app = app;
    this.searchOpen = false;
    this.mobileMenuOpen = false;
  }

  render() {
    const totalCartItems = this.app.state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const wishlistCount = this.app.state.wishlist.length;
    const isDarkMode = document.body.classList.contains('dark-mode');

    return `
      <!-- Upper Promo Info Bar -->
      <div class="promo-bar">
        <div class="promo-content">
          <span>COMPLIMENTARY SHIPPING ACROSS PAKISTAN &bull; USE CODE <strong>WELCOME20</strong> FOR 20% OFF</span>
        </div>
      </div>

      <!-- Main Luxury Navbar -->
      <header class="main-header">
        <div class="header-container">
          
          <!-- Mobile Menu Trigger -->
          <button class="mobile-menu-trigger" id="mobile-menu-btn" aria-label="Toggle Navigation">
            <span class="bar"></span>
            <span class="bar"></span>
            <span class="bar"></span>
          </button>

          <!-- Primary Navigation Links -->
          <nav class="desktop-nav">
            <ul>
              <li><a href="#" class="nav-link ${this.app.state.currentPage === 'home' ? 'active' : ''}" data-page="home">Home</a></li>
              <li class="dropdown">
                <a href="#collection" class="nav-link ${this.app.state.currentPage === 'collection' ? 'active' : ''}" data-page="collection">Collections</a>
                <div class="dropdown-menu">
                  <a href="#collection?category=Traditional Wear" class="dropdown-item" data-category="Traditional Wear">Traditional Collection</a>
                  <a href="#collection?category=Modern Wear" class="dropdown-item" data-category="Modern Wear">Modern Collection</a>
                  <a href="#collection?category=Accessories" class="dropdown-item" data-category="Accessories">Accessories</a>
                </div>
              </li>
              <li><a href="#about" class="nav-link ${this.app.state.currentPage === 'about' ? 'active' : ''}" data-page="about">Our Story</a></li>
              <li><a href="#contact" class="nav-link ${this.app.state.currentPage === 'contact' ? 'active' : ''}" data-page="contact">Contact</a></li>
              <li><a href="#admin" class="nav-link ${this.app.state.currentPage === 'admin' ? 'active' : ''}" data-page="admin" style="color: var(--royal-gold); font-weight: 600;">Admin Portal</a></li>
            </ul>
          </nav>

          <!-- Brand Logo Center -->
          <div class="logo-container">
            <a href="#" class="brand-logo" data-page="home">Rung-e-Rewayaat</a>
          </div>

          <!-- Utility Icons -->
          <div class="utility-nav">
            <!-- Theme Toggle -->
            <button class="icon-btn" id="theme-toggle-btn" title="Toggle Theme" aria-label="Toggle Dark Mode">
              <i class="theme-icon">${isDarkMode ? '&#9728;' : '&#9790;'}</i>
            </button>

            <!-- Search Button -->
            <button class="icon-btn" id="search-open-btn" title="Search Catalogue" aria-label="Search">
              <span class="nav-icon-search">&#128269;</span>
            </button>

            <!-- User Profile -->
            <button class="icon-btn" id="user-profile-btn" title="Customer Dashboard" aria-label="User Account">
              <span class="nav-icon-user">&#128100;</span>
              <span class="user-status-dot ${this.app.state.currentUser ? 'logged-in' : ''}"></span>
            </button>

            <!-- Wishlist -->
            <a href="#wishlist" class="icon-btn wishlist-icon-link" title="My Wishlist" aria-label="Wishlist">
              <span class="nav-icon-heart">&#9825;</span>
              ${wishlistCount > 0 ? `<span class="badge">${wishlistCount}</span>` : ''}
            </a>

            <!-- Cart Drawer Button -->
            <button class="icon-btn" id="cart-drawer-btn" title="Open Shopping Bag" aria-label="Shopping Bag">
              <span class="nav-icon-bag">&#128092;</span>
              ${totalCartItems > 0 ? `<span class="badge badge-maroon">${totalCartItems}</span>` : ''}
            </button>
          </div>
        </div>
      </header>

      <!-- Mobile Sidebar Navigation Drawer -->
      <div class="mobile-sidebar ${this.mobileMenuOpen ? 'open' : ''}" id="mobile-sidebar">
        <div class="sidebar-header">
          <span class="sidebar-title">Menu</span>
          <button class="close-sidebar-btn" id="close-sidebar-btn">&times;</button>
        </div>
        <ul class="sidebar-links">
          <li><a href="#" data-page="home">Home</a></li>
          <li><a href="#collection" data-page="collection">All Collections</a></li>
          <li><a href="#collection?category=Traditional Wear" data-category="Traditional Wear">Traditional Wear</a></li>
          <li><a href="#collection?category=Modern Wear" data-category="Modern Wear">Modern Wear</a></li>
          <li><a href="#collection?category=Accessories" data-category="Accessories">Accessories</a></li>
          <li><a href="#about" data-page="about">Our Story</a></li>
          <li><a href="#contact" data-page="contact">Contact Us</a></li>
          <li><a href="#admin" data-page="admin" style="color: var(--royal-gold);">Admin Dashboard</a></li>
        </ul>
      </div>
      <div class="mobile-sidebar-overlay ${this.mobileMenuOpen ? 'show' : ''}" id="sidebar-overlay"></div>

      <!-- Search Overlay Modal -->
      <div class="search-overlay ${this.searchOpen ? 'open' : ''}" id="search-overlay">
        <button class="close-search-btn" id="close-search-btn">&times;</button>
        <div class="search-container">
          <h2 class="search-title">Discover Rung-e-Rewayaat</h2>
          <div class="search-input-wrapper">
            <input type="text" id="search-input-field" placeholder="Search by dress style, material, collection..." value="${this.app.state.searchQuery || ''}">
            <button class="search-submit-btn" id="search-submit-btn">&#128269;</button>
          </div>
          <div class="search-suggestions">
            <span>Trending:</span>
            <a href="#collection?search=Anarkali" class="suggestion-tag">Anarkali</a>
            <a href="#collection?search=Kurta" class="suggestion-tag">Kurta</a>
            <a href="#collection?search=Velvet" class="suggestion-tag">Velvet</a>
            <a href="#collection?search=Jhumkas" class="suggestion-tag">Jhumkas</a>
          </div>
        </div>
      </div>
    `;
  }

  attachEvents() {
    // Mobile menu toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const closeSidebarBtn = document.getElementById('close-sidebar-btn');
    const overlay = document.getElementById('sidebar-overlay');
    
    if (mobileBtn) {
      mobileBtn.addEventListener('click', () => {
        this.mobileMenuOpen = true;
        this.app.updateDOM();
      });
    }

    if (closeSidebarBtn) {
      closeSidebarBtn.addEventListener('click', () => {
        this.mobileMenuOpen = false;
        this.app.updateDOM();
      });
    }

    if (overlay) {
      overlay.addEventListener('click', () => {
        this.mobileMenuOpen = false;
        this.app.updateDOM();
      });
    }

    // Theme toggle
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        this.app.showNotification(`Switched to luxury ${isDarkMode ? 'dark' : 'light'} mode`);
        this.app.updateDOM();
      });
    }

    // Search toggle
    const searchOpenBtn = document.getElementById('search-open-btn');
    const searchCloseBtn = document.getElementById('close-search-btn');
    const searchInputField = document.getElementById('search-input-field');
    const searchSubmitBtn = document.getElementById('search-submit-btn');

    if (searchOpenBtn) {
      searchOpenBtn.addEventListener('click', () => {
        this.searchOpen = true;
        this.app.updateDOM();
        setTimeout(() => {
          const inp = document.getElementById('search-input-field');
          if (inp) inp.focus();
        }, 100);
      });
    }

    if (searchCloseBtn) {
      searchCloseBtn.addEventListener('click', () => {
        this.searchOpen = false;
        this.app.updateDOM();
      });
    }

    if (searchInputField) {
      searchInputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          this.executeSearch(searchInputField.value);
        }
      });
    }

    if (searchSubmitBtn && searchInputField) {
      searchSubmitBtn.addEventListener('click', () => {
        this.executeSearch(searchInputField.value);
      });
    }

    // Link triggers
    const links = document.querySelectorAll('[data-page], [data-category]');
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        this.mobileMenuOpen = false;
        const page = link.dataset.page;
        const category = link.dataset.category;
        
        if (page) {
          if (page === 'home') {
            window.location.hash = '';
          } else {
            window.location.hash = page;
          }
        } else if (category) {
          window.location.hash = `collection?category=${encodeURIComponent(category)}`;
        }
      });
    });

    // Profile Click - Login or User Account Page
    const profileBtn = document.getElementById('user-profile-btn');
    if (profileBtn) {
      profileBtn.addEventListener('click', () => {
        if (this.app.state.currentUser) {
          window.location.hash = 'account';
        } else {
          this.app.showLoginModal();
        }
      });
    }

    // Cart Drawer Toggle
    const cartDrawerBtn = document.getElementById('cart-drawer-btn');
    if (cartDrawerBtn) {
      cartDrawerBtn.addEventListener('click', () => {
        this.app.toggleCartDrawer();
      });
    }
  }

  executeSearch(query) {
    if (!query.trim()) return;
    this.searchOpen = false;
    this.app.state.searchQuery = query;
    window.location.hash = `collection?search=${encodeURIComponent(query)}`;
  }
}

window.Navbar = Navbar;
