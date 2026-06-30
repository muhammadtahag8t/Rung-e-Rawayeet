import { initialProducts } from './data/initialProducts.js';
import { CustomCursor } from './components/CustomCursor.js';
import { Navbar } from './components/Navbar.js';
import { Hero } from './components/Hero.js';
import { CollectionView } from './components/CollectionView.js';
import { ProductDetail } from './components/ProductDetail.js';
import { Cart } from './components/Cart.js';
import { Checkout } from './components/Checkout.js';
import { AboutBrand } from './components/AboutBrand.js';
import { Footer } from './components/Footer.js';
import { AdminDashboard } from './components/AdminDashboard.js';

class App {
  constructor() {
    this.state = {
      products: [],
      cart: [],
      wishlist: [],
      orders: [],
      users: [],
      currentUser: null,
      activePromo: null,
      currentPage: 'home',
      searchQuery: ''
    };

    this.components = {};
    this.init();
  }

  init() {
    // Hide native cursor setup
    document.body.style.cursor = 'none';

    // 1. Load data from LocalStorage or seed defaults
    this.loadStateFromLocalStorage();

    // 2. Initialize Core Components
    this.components.cursor = new CustomCursor();
    this.components.navbar = new Navbar(this);
    this.components.hero = new Hero(this);
    this.components.collectionView = new CollectionView(this);
    this.components.productDetail = new ProductDetail(this);
    this.components.cart = new Cart(this);
    this.components.checkout = new Checkout(this);
    this.components.footer = new Footer(this);
    this.components.adminDashboard = new AdminDashboard(this);

    // 3. Set up listeners
    window.addEventListener('hashchange', () => this.handleRouting());
    
    // Quick checkout login click handler
    document.body.addEventListener('click', (e) => {
      if (e.target && e.target.classList.contains('quick-checkout-login')) {
        this.showLoginModal();
      }
    });

    // 4. Run router initially
    this.handleRouting();

    // 5. Hide Loader Screen
    setTimeout(() => {
      const loader = document.getElementById('loading-screen');
      if (loader) {
        loader.classList.add('fade-out');
        setTimeout(() => loader.remove(), 600);
      }
    }, 1000);
  }

  loadStateFromLocalStorage() {
    // Products Catalog
    const storedProds = localStorage.getItem('rr_products');
    if (storedProds) {
      this.state.products = JSON.parse(storedProds);
    } else {
      this.state.products = initialProducts;
      this.saveProductsToLocalStorage();
    }

    // Shopping bag
    const storedCart = localStorage.getItem('rr_cart');
    if (storedCart) this.state.cart = JSON.parse(storedCart);

    // Wishlist
    const storedWish = localStorage.getItem('rr_wishlist');
    if (storedWish) this.state.wishlist = JSON.parse(storedWish);

    // Orders Ledger
    const storedOrders = localStorage.getItem('rr_orders');
    if (storedOrders) {
      this.state.orders = JSON.parse(storedOrders);
    } else {
      // Seed dummy transaction log
      this.state.orders = [
        {
          id: "RR-26-8973",
          customerName: "Ayesha Khan",
          email: "ayesha@example.com",
          phone: "0300-1234567",
          shippingAddress: "Street 4, Sector Y, DHA",
          city: "Lahore",
          paymentMethod: "COD",
          items: [{ productId: "p1", name: "Shahzadi Crimson Anarkali", price: 18500, quantity: 1, size: "M", color: "Crimson Maroon" }],
          total: 15725,
          status: 'Stitching Checks',
          date: '2026-06-20'
        }
      ];
      this.saveOrdersToLocalStorage();
    }

    // Customer accounts list
    const storedUsers = localStorage.getItem('rr_users');
    if (storedUsers) this.state.users = JSON.parse(storedUsers);

    // Active session user
    const storedSessionUser = localStorage.getItem('rr_session_user');
    if (storedSessionUser) this.state.currentUser = JSON.parse(storedSessionUser);

    // Active discount
    const storedPromo = localStorage.getItem('rr_promo');
    if (storedPromo) this.state.activePromo = JSON.parse(storedPromo);
  }

  // LocalStorage Savers
  saveProductsToLocalStorage() {
    localStorage.setItem('rr_products', JSON.stringify(this.state.products));
  }
  saveCartToLocalStorage() {
    localStorage.setItem('rr_cart', JSON.stringify(this.state.cart));
  }
  saveWishlistToLocalStorage() {
    localStorage.setItem('rr_wishlist', JSON.stringify(this.state.wishlist));
  }
  saveOrdersToLocalStorage() {
    localStorage.setItem('rr_orders', JSON.stringify(this.state.orders));
  }
  saveUsersToLocalStorage() {
    localStorage.setItem('rr_users', JSON.stringify(this.state.users));
  }

  handleRouting() {
    const hash = window.location.hash || '#';
    const cleanHash = hash.split('?')[0];

    // Determine current page state variable
    if (cleanHash === '#' || cleanHash === '') {
      this.state.currentPage = 'home';
    } else if (cleanHash === '#collection') {
      this.state.currentPage = 'collection';
    } else if (cleanHash === '#product') {
      this.state.currentPage = 'product';
    } else if (cleanHash === '#checkout') {
      this.state.currentPage = 'checkout';
    } else if (cleanHash === '#about') {
      this.state.currentPage = 'about';
    } else if (cleanHash === '#contact') {
      this.state.currentPage = 'contact';
    } else if (cleanHash === '#wishlist') {
      this.state.currentPage = 'wishlist';
    } else if (cleanHash === '#admin') {
      this.state.currentPage = 'admin';
    } else if (cleanHash === '#account') {
      this.state.currentPage = 'account';
    } else {
      this.state.currentPage = 'home';
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    this.updateDOM();
  }

  updateDOM() {
    // 1. Render Header Shell
    const headerNode = document.getElementById('navbar-view');
    if (headerNode) {
      headerNode.innerHTML = this.components.navbar.render();
      this.components.navbar.attachEvents();
    }

    // 2. Render Main Body View content based on Route
    const mainNode = document.getElementById('main-content-view');
    if (mainNode) {
      mainNode.innerHTML = this.renderPageContent();
      this.attachPageEvents();
    }

    // 3. Render Cart Drawer Sidebar
    const cartNode = document.getElementById('cart-drawer-panel');
    if (cartNode) {
      cartNode.innerHTML = this.components.cart.render();
      this.components.cart.attachEvents();
    }

    // 4. Render Footer Shell
    const footerNode = document.getElementById('footer-view');
    if (footerNode) {
      footerNode.innerHTML = this.components.footer.render();
      this.components.footer.attachEvents();
    }
  }

  renderPageContent() {
    switch (this.state.currentPage) {
      case 'home':
        return this.renderHomeView();
      case 'collection':
        return this.components.collectionView.render();
      case 'product':
        return this.components.productDetail.render();
      case 'checkout':
        return this.components.checkout.render();
      case 'about':
        return AboutBrand.renderStory() + AboutBrand.renderGallery();
      case 'contact':
        return this.renderContactView();
      case 'wishlist':
        return this.renderWishlistView();
      case 'admin':
        return this.components.adminDashboard.render();
      case 'account':
        return this.renderAccountView();
      default:
        return this.renderHomeView();
    }
  }

  attachPageEvents() {
    switch (this.state.currentPage) {
      case 'home':
        this.components.hero.attachEvents();
        AboutBrand.attachEvents();
        // Bind card events
        const container = document.getElementById('main-content-view');
        import('./components/ProductCard.js').then(module => {
          module.ProductCard.attachEvents(container, this);
        });
        break;
      case 'collection':
        this.components.collectionView.attachEvents();
        break;
      case 'product':
        this.components.productDetail.attachEvents();
        break;
      case 'checkout':
        this.components.checkout.attachEvents();
        break;
      case 'contact':
        this.attachContactEvents();
        break;
      case 'wishlist':
        this.attachWishlistEvents();
        break;
      case 'admin':
        this.components.adminDashboard.attachEvents();
        break;
      case 'account':
        this.attachAccountEvents();
        break;
    }
  }

  // Home Page View
  renderHomeView() {
    const featuredList = this.state.products.slice(0, 4);

    return `
      <!-- Hero Carousel -->
      ${this.components.hero.render()}

      <!-- Brand Narrative Highlight Intro -->
      <section class="home-narrative section-padding text-center fade-in-section">
        <span class="sub-narrative">Handcrafted Regality</span>
        <h2>Mughal Legacy in Contemporary Silk</h2>
        <p class="narrative-body">At Rung-e-Rewayaat, each silhouette is engineered at our local atelier to echo the intricate craft histories of the sub-continent. Spanning centuries of fabric design from royal court Peshwas to classic daily kurtas, our wear reflects high-end luxury styling for the contemporary wearer.</p>
        <a href="#about" class="outline-btn" style="margin-top: 25px;">Our Heritage Journey</a>
      </section>

      <!-- Featured Products Catalogue Showcase -->
      <section class="home-featured section-padding cultural-pattern-bg fade-in-section">
        <div class="section-header">
          <h2>Featured Masterpieces</h2>
          <p>Curated festive wear and hand-stitch styles</p>
        </div>
        <div class="products-grid">
          ${featuredList.map(prod => {
            // Dynamically import ProductCard
            return `<div class="prod-card-placeholder" data-id="${prod.id}"></div>`;
          }).join('')}
        </div>
        <div class="flex-center" style="margin-top: 50px;">
          <a href="#collection" class="gold-btn">Explore Full Catalogue</a>
        </div>
      </section>

      <!-- Traditional and Modern Split Banner Section -->
      <section class="split-collection-banners">
        <div class="split-banner traditional-banner cultural-pattern-maroon" style="background-image: linear-gradient(rgba(88,15,30,0.5), rgba(88,15,30,0.7)), url('./assets/banner_traditional.jpg');">
          <div class="banner-overlay-content">
            <span>Traditional Wear</span>
            <h2>Timeless Classics</h2>
            <p>Anarkalis, Peshwas gowns, and embellished linen kurta sets.</p>
            <a href="#collection?category=Traditional Wear" class="outline-btn" style="color: var(--white); border-color: var(--white);">Discover Traditional</a>
          </div>
        </div>

        <div class="split-banner modern-banner" style="background-image: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url('./assets/banner_modern.jpg');">
          <div class="banner-overlay-content">
            <span>Modern Wear</span>
            <h2>Contemporary Cuts</h2>
            <p>Fusion velvet blazers, minimal jumpsuits, and casual drapes.</p>
            <a href="#collection?category=Modern Wear" class="outline-btn" style="color: var(--white); border-color: var(--white);">Discover Modern</a>
          </div>
        </div>
      </section>

      <!-- Storytelling & Testimonials sliders -->
      ${AboutBrand.renderStory()}
      ${AboutBrand.renderTestimonials()}
    `;
  }

  // Override Home featured placeholder rendering for ProductCard
  renderHomeFeaturedCards() {
    const placeholders = document.querySelectorAll('.prod-card-placeholder');
    if (placeholders.length === 0) return;

    import('./components/ProductCard.js').then(module => {
      placeholders.forEach(pl => {
        const id = pl.dataset.id;
        const prod = this.state.products.find(p => p.id === id);
        if (prod) {
          pl.outerHTML = module.ProductCard.render(prod, this);
        }
      });
      // Attach events to newly inserted elements
      const container = document.getElementById('main-content-view');
      module.ProductCard.attachEvents(container, this);
    });
  }

  // Wishlist Page View
  renderWishlistView() {
    const wishlistItems = this.state.products.filter(p => this.state.wishlist.includes(p.id));

    return `
      <div class="wishlist-page section-padding fade-in-section">
        <div class="section-header">
          <h2>My Wardrobe Wishlist</h2>
          <p>Your curated items saved for styling considerations</p>
        </div>

        ${wishlistItems.length > 0 ? `
          <div class="products-grid">
            ${wishlistItems.map(prod => {
              return `<div class="prod-card-placeholder" data-id="${prod.id}"></div>`;
            }).join('')}
          </div>
        ` : `
          <div class="empty-wishlist-box text-center" style="padding: 60px 0;">
            <span class="icon" style="font-size: 3rem; color: var(--royal-gold);">&#9825;</span>
            <h3 style="margin-top: 20px;">Your wishlist is empty</h3>
            <p style="color: var(--text-light); margin-top: 10px;">Browse our designs and tap the heart icon to save them here.</p>
            <a href="#collection" class="gold-btn" style="display: inline-block; margin-top: 25px;">Explore Collection</a>
          </div>
        `}
      </div>
    `;
  }

  attachWishlistEvents() {
    const container = document.getElementById('main-content-view');
    import('./components/ProductCard.js').then(module => {
      module.ProductCard.attachEvents(container, this);
    });
  }

  // Contact Page View
  renderContactView() {
    return `
      <div class="contact-page section-padding fade-in-section">
        <div class="section-header">
          <h2>Contact Our Atelier</h2>
          <p>Get in touch for custom size fittings and orders</p>
        </div>

        <div class="contact-grid">
          <!-- Left info panel -->
          <div class="contact-info-panel cultural-pattern-maroon">
            <h3>Atelier Address</h3>
            <p>Rung-e-Rewayaat Head Office &amp; Atelier Flagship Store<br>Block L, Gulberg III, Lahore, Pakistan</p>
            
            <div class="contact-details-list">
              <p><strong>Support Helpline:</strong> +92-42-111-786-786</p>
              <p><strong>WhatsApp Support:</strong> +92 300 1234567</p>
              <p><strong>Custom Styling Concierge:</strong> custom@rungerewayaat.com</p>
              <p><strong>Client Relations:</strong> support@rungerewayaat.com</p>
            </div>

            <div class="whatsapp-card" style="margin-top: 40px; background: rgba(255,255,255,0.08); padding: 25px; border-left: 3px solid #25D366;">
              <h4>Live Chat Fitting Help</h4>
              <p style="font-size: 0.85rem; margin-top: 5px; opacity: 0.9;">Message our custom fitting masters directly on WhatsApp to submit custom body coordinates (Bust, length, hips) for bespoke stitch tailoring.</p>
              <a href="https://wa.me/923001234567" target="_blank" class="gold-btn" style="display: inline-block; margin-top: 15px; font-size: 0.8rem; background: #25D366; border-color: #25D366; color: white;">Open WhatsApp Concierge</a>
            </div>
          </div>

          <!-- Right Form panel -->
          <div class="contact-form-panel">
            <h3>Send A Message</h3>
            <form id="contact-support-form">
              <div class="premium-form-group">
                <label for="contact-name">Full Name</label>
                <input type="text" id="contact-name" class="premium-input" placeholder="Maria Bibi" required>
              </div>
              <div class="premium-form-group">
                <label for="contact-email">Email Address</label>
                <input type="email" id="contact-email" class="premium-input" placeholder="maria@example.com" required>
              </div>
              <div class="premium-form-group">
                <label for="contact-subject">Inquiry Subject</label>
                <select id="contact-subject" class="premium-input">
                  <option value="Custom Fit Fitting">Custom Fit Stitch Fitting</option>
                  <option value="Order Status Tracking">Order Status Tracking Inquiry</option>
                  <option value="Return / Exchanges">Exchanges &amp; Returns</option>
                  <option value="General feedback">General Feedback</option>
                </select>
              </div>
              <div class="premium-form-group">
                <label for="contact-message">Your Message</label>
                <textarea id="contact-message" class="premium-input" rows="5" placeholder="Detail your inquiries here..." required></textarea>
              </div>

              <button type="submit" class="gold-btn" style="width: 100%;">Submit Inquiry</button>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  attachContactEvents() {
    const form = document.getElementById('contact-support-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.showNotification("Message sent! Our support team will reply within 24 hours.");
        form.reset();
      });
    }
  }

  // Account Page View - Order History and Tracking Timeline
  renderAccountView() {
    const u = this.state.currentUser;
    if (!u) {
      return `
        <div class="section-padding flex-center" style="min-height: 60vh; flex-direction: column;">
          <h3>A login session is required.</h3>
          <p>Please login to access your order tracking and personal details panel.</p>
          <button class="gold-btn quick-checkout-login" style="margin-top: 20px;">Open Login Screen</button>
        </div>
      `;
    }

    const myOrders = this.state.orders.filter(o => o.email === u.email);

    return `
      <div class="account-page section-padding fade-in-section">
        <div class="account-header">
          <div>
            <h1>My Client Profile</h1>
            <p>Welcome, <strong>${u.name}</strong> (${u.email})</p>
          </div>
          <button class="outline-btn" id="logout-user-btn">Logout</button>
        </div>

        <div class="account-layout" style="margin-top: 40px;">
          <!-- Latest Active Order Tracking timeline -->
          ${myOrders.length > 0 ? `
            <div class="active-tracking-box">
              <h3>Latest Order Track: <strong>${myOrders[myOrders.length - 1].id}</strong></h3>
              <div class="progress-bar-timeline" style="margin-top: 30px;">
                <div class="timeline-step active">
                  <div class="step-dot">1</div>
                  <span>Placed</span>
                </div>
                <div class="timeline-step ${['Stitching Checks', 'Shipped', 'Delivered'].includes(myOrders[myOrders.length - 1].status) ? 'active' : ''}">
                  <div class="step-dot">2</div>
                  <span>Atelier Stitching</span>
                </div>
                <div class="timeline-step ${['Shipped', 'Delivered'].includes(myOrders[myOrders.length - 1].status) ? 'active' : ''}">
                  <div class="step-dot">3</div>
                  <span>Shipped</span>
                </div>
                <div class="timeline-step ${myOrders[myOrders.length - 1].status === 'Delivered' ? 'active' : ''}">
                  <div class="step-dot">4</div>
                  <span>Delivered</span>
                </div>
              </div>
              <p class="timeline-status-desc" style="text-align: center; margin-top: 25px; font-weight: 300;">
                Current status: <strong>${myOrders[myOrders.length - 1].status}</strong>. Your outfit is receiving meticulous stitching adjustments.
              </p>
            </div>
          ` : ''}

          <!-- Orders list history -->
          <div class="order-history-box" style="margin-top: 40px;">
            <h3>Your Purchase Log</h3>
            <div class="table-scroll-wrapper" style="margin-top: 20px;">
              <table class="admin-data-table">
                <thead>
                  <tr>
                    <th>Order No.</th>
                    <th>Date</th>
                    <th>Items</th>
                    <th>Amount</th>
                    <th>Tracking</th>
                  </tr>
                </thead>
                <tbody>
                  ${myOrders.length > 0 ? myOrders.map(o => `
                    <tr>
                      <td><strong>${o.id}</strong></td>
                      <td>${o.date}</td>
                      <td>${o.items.map(i => `${i.name} (${i.size})`).join(', ')}</td>
                      <td>Rs. ${o.total.toLocaleString()}</td>
                      <td><span class="badge-status status-${o.status.toLowerCase().replace(' ', '-')}">${o.status}</span></td>
                    </tr>
                  `).join('') : `
                    <tr>
                      <td colspan="5" style="text-align: center; color: var(--text-light);">You have not placed any orders yet.</td>
                    </tr>
                  `}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  attachAccountEvents() {
    const logoutBtn = document.getElementById('logout-user-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('rr_session_user');
        this.state.currentUser = null;
        this.showNotification("Logged out successfully");
        window.location.hash = '';
      });
    }
  }

  // Toast System
  showNotification(msg) {
    let toast = document.querySelector('.notification-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'notification-toast';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<span>${msg}</span><button id="close-toast-btn">Dismiss</button>`;
    toast.classList.add('show');

    // Attach dismissal
    const closeBtn = document.getElementById('close-toast-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => toast.classList.remove('show'));
    }

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  }

  // Shopping cart modifiers
  addToCart(productId, quantity, size, color) {
    const product = this.state.products.find(p => p.id === productId);
    if (!product) return;

    // Check if duplicate item exists
    const duplicate = this.state.cart.find(
      item => item.productId === productId && item.size === size && item.color === color
    );

    if (duplicate) {
      duplicate.quantity += quantity;
    } else {
      this.state.cart.push({
        productId,
        quantity,
        size,
        color,
        price: product.price
      });
    }

    this.saveCartToLocalStorage();
    this.updateDOM();
    this.toggleCartDrawer(true);
  }

  updateCartQuantity(index, amt) {
    const item = this.state.cart[index];
    if (!item) return;

    item.quantity += amt;
    if (item.quantity <= 0) {
      this.state.cart.splice(index, 1);
    }

    this.saveCartToLocalStorage();
    this.updateDOM();
  }

  removeFromCart(index) {
    this.state.cart.splice(index, 1);
    this.saveCartToLocalStorage();
    this.updateDOM();
  }

  clearCart() {
    this.state.cart = [];
    this.saveCartToLocalStorage();
    this.updateDOM();
  }

  toggleCartDrawer(forceShow = null) {
    const drawer = document.getElementById('cart-drawer-view');
    if (!drawer) return;

    if (forceShow === true) {
      drawer.classList.add('open');
    } else if (forceShow === false) {
      drawer.classList.remove('open');
    } else {
      drawer.classList.toggle('open');
    }
  }

  // Wishlist modifier
  toggleWishlist(productId) {
    const idx = this.state.wishlist.indexOf(productId);
    if (idx !== -1) {
      this.state.wishlist.splice(idx, 1);
      this.showNotification("Removed item from wishlist");
    } else {
      this.state.wishlist.push(productId);
      this.showNotification("Saved item to wishlist");
    }
    this.saveWishlistToLocalStorage();
    this.updateDOM();
  }

  // Coupon promo code engine
  applyCouponCode(code) {
    const coupons = {
      'WELCOME20': 20,
      'ROYAL10': 10
    };

    if (coupons[code]) {
      this.state.activePromo = {
        code,
        discount: coupons[code]
      };
      localStorage.setItem('rr_promo', JSON.stringify(this.state.activePromo));
      this.showNotification(`Coupon ${code} applied successfully!`);
      this.updateDOM();
    } else {
      this.showNotification("Invalid coupon code entered");
    }
  }

  removeCouponCode() {
    this.state.activePromo = null;
    localStorage.removeItem('rr_promo');
    this.showNotification("Coupon code removed");
    this.updateDOM();
  }

  // Quick View Lightbox modal
  showQuickViewModal(productId) {
    const product = this.state.products.find(p => p.id === productId);
    if (!product) return;

    // Create Modal Element on body
    let modal = document.getElementById('quickview-modal-overlay');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'quickview-modal-overlay';
      modal.className = 'quick-modal-overlay';
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="quick-modal-content">
        <button class="close-modal-btn" id="close-quickview-modal">&times;</button>
        <div class="quick-modal-grid">
          <div class="quick-modal-image">
            <img src="${product.images[0]}" alt="${product.name}">
          </div>
          <div class="quick-modal-details">
            <span>${product.category}</span>
            <h2>${product.name}</h2>
            <strong>Rs. ${product.price.toLocaleString()}</strong>
            <p>${product.description.slice(0, 150)}...</p>
            <a href="#product?id=${product.id}" class="gold-btn" id="quick-view-full-details" style="display: block; text-align: center; margin-top: 20px;">View Full Details</a>
          </div>
        </div>
      </div>
    `;

    modal.classList.add('show');

    // Close binding
    const closeBtn = document.getElementById('close-quickview-modal');
    const closeFn = () => modal.classList.remove('show');
    if (closeBtn) closeBtn.addEventListener('click', closeFn);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeFn();
    });

    const fullDetailBtn = document.getElementById('quick-view-full-details');
    if (fullDetailBtn) {
      fullDetailBtn.addEventListener('click', () => closeFn());
    }
  }

  // Account User Auth Login/Signup modal
  showLoginModal() {
    let modal = document.getElementById('auth-modal-overlay');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'auth-modal-overlay';
      modal.className = 'quick-modal-overlay';
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="quick-modal-content" style="max-width: 400px; padding: 40px 30px;">
        <button class="close-modal-btn" id="close-auth-modal">&times;</button>
        <div class="auth-box">
          <h2 id="auth-title">Client Login</h2>
          <p id="auth-desc" style="font-size:0.8rem; color:var(--text-light); margin-bottom: 25px;">Enter credentials to track stitching metrics and orders</p>
          
          <form id="auth-action-form">
            <div class="premium-form-group" id="reg-name-group" style="display: none;">
              <label for="auth-name-inp">Your Name</label>
              <input type="text" id="auth-name-inp" class="premium-input" placeholder="Zara Khan">
            </div>

            <div class="premium-form-group">
              <label for="auth-email-inp">Email Address</label>
              <input type="email" id="auth-email-inp" class="premium-input" placeholder="zara@example.com" required>
            </div>

            <div class="premium-form-group">
              <label for="auth-pass-inp">Password</label>
              <input type="password" id="auth-pass-inp" class="premium-input" placeholder="••••••••" required>
            </div>

            <button type="submit" class="gold-btn" style="width: 100%; margin-top: 10px;" id="auth-submit-btn">Login</button>
          </form>

          <p class="auth-toggle-note" style="margin-top: 20px; font-size: 0.8rem; text-align: center; color: var(--text-light);">
            Don't have an account? <button id="auth-toggle-view-btn" class="text-link" style="color:var(--primary-maroon); font-weight:600;">Create Account</button>
          </p>
        </div>
      </div>
    `;

    modal.classList.add('show');

    let mode = 'login'; // login, register

    const closeBtn = document.getElementById('close-auth-modal');
    const closeFn = () => modal.classList.remove('show');
    if (closeBtn) closeBtn.addEventListener('click', closeFn);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeFn();
    });

    // View toggler (login vs register)
    const toggleBtn = document.getElementById('auth-toggle-view-btn');
    const nameGroup = document.getElementById('reg-name-group');
    const authTitle = document.getElementById('auth-title');
    const authDesc = document.getElementById('auth-desc');
    const submitBtn = document.getElementById('auth-submit-btn');

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        if (mode === 'login') {
          mode = 'register';
          nameGroup.style.display = 'block';
          document.getElementById('auth-name-inp').required = true;
          authTitle.innerText = "Create Client Profile";
          authDesc.innerText = "Register for sizing persistence & rewards";
          submitBtn.innerText = "Register Account";
          toggleBtn.innerText = "Login Profile";
        } else {
          mode = 'login';
          nameGroup.style.display = 'none';
          document.getElementById('auth-name-inp').required = false;
          authTitle.innerText = "Client Login";
          authDesc.innerText = "Enter credentials to track stitching metrics and orders";
          submitBtn.innerText = "Login";
          toggleBtn.innerText = "Create Account";
        }
      });
    }

    // Submit handler
    const form = document.getElementById('auth-action-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('auth-email-inp').value;
        const pass = document.getElementById('auth-pass-inp').value;

        if (mode === 'login') {
          // Verify
          const existing = this.state.users.find(u => u.email === email && u.password === pass);
          // Allow demo bypass
          if (email === 'admin@rungerewayaat.com' && pass === 'admin123') {
            closeFn();
            window.location.hash = 'admin';
            this.showNotification("Logged in as Administrator");
            return;
          }

          if (existing || (email === 'user@example.com' && pass === 'password')) {
            const activeUser = existing || { name: "Premium Client", email };
            this.state.currentUser = activeUser;
            localStorage.setItem('rr_session_user', JSON.stringify(activeUser));
            closeFn();
            this.showNotification(`Welcome back, ${activeUser.name}!`);
            this.updateDOM();
            
            // Redirect to account if not in checkout
            if (this.state.currentPage !== 'checkout') {
              window.location.hash = 'account';
            }
          } else {
            this.showNotification("Invalid email or password credentials.");
          }
        } else {
          // Register
          const name = document.getElementById('auth-name-inp').value;
          const duplicate = this.state.users.some(u => u.email === email);

          if (duplicate) {
            this.showNotification("Email already registered. Please login.");
            return;
          }

          const newUser = { name, email, password: pass };
          this.state.users.push(newUser);
          this.saveUsersToLocalStorage();

          this.state.currentUser = newUser;
          localStorage.setItem('rr_session_user', JSON.stringify(newUser));

          closeFn();
          this.showNotification(`Account registered! Welcome ${name}`);
          this.updateDOM();
          
          if (this.state.currentPage !== 'checkout') {
            window.location.hash = 'account';
          }
        }
      });
    }
  }

}

// Start App when DOM content is loaded
document.addEventListener('DOMContentLoaded', () => {
  const application = new App();
  
  // Attach helper function to check featured cards in home route
  setInterval(() => {
    if (application.state.currentPage === 'home') {
      application.renderHomeFeaturedCards();
    }
  }, 100);
});
