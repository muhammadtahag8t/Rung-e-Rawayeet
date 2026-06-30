export class AdminDashboard {
  constructor(app) {
    this.app = app;
    this.activeTab = 'overview'; // overview, products, banners, orders, customers
    this.newProduct = {
      name: '',
      category: 'Traditional Wear',
      subcategory: 'Kurta',
      price: '',
      originalPrice: '',
      discount: 0,
      description: '',
      sizes: ['S', 'M', 'L'],
      colors: [],
      images: []
    };
  }

  render() {
    const stats = this.calculateStats();
    
    return `
      <div class="admin-page section-padding fade-in-section">
        <div class="admin-header-row">
          <div>
            <h1>Atelier Control Center</h1>
            <p>Welcome back, Atelier Administrator</p>
          </div>
          <button class="outline-btn logout-admin-btn" id="logout-admin-btn">Exit Admin Portal</button>
        </div>

        <div class="admin-layout">
          <!-- Left Navigation Sidebar -->
          <aside class="admin-sidebar">
            <button class="admin-tab-btn ${this.activeTab === 'overview' ? 'active' : ''}" data-tab="overview">
              <span class="icon">&#128200;</span> Overview Stats
            </button>
            <button class="admin-tab-btn ${this.activeTab === 'products' ? 'active' : ''}" data-tab="products">
              <span class="icon">&#128087;</span> Product Catalog
            </button>
            <button class="admin-tab-btn ${this.activeTab === 'banners' ? 'active' : ''}" data-tab="banners">
              <span class="icon">&#128247;</span> Hero Slider Banners
            </button>
            <button class="admin-tab-btn ${this.activeTab === 'orders' ? 'active' : ''}" data-tab="orders">
              <span class="icon">&#128221;</span> Manage Orders
              ${stats.pendingOrdersCount > 0 ? `<span class="admin-badge">${stats.pendingOrdersCount}</span>` : ''}
            </button>
            <button class="admin-tab-btn ${this.activeTab === 'customers' ? 'active' : ''}" data-tab="customers">
              <span class="icon">&#128101;</span> Customer Base
            </button>
          </aside>

          <!-- Right Content Frame -->
          <main class="admin-main-content">
            ${this.renderActiveTabContent(stats)}
          </main>
        </div>
      </div>
    `;
  }

  calculateStats() {
    const products = this.app.state.products;
    const orders = this.app.state.orders;
    
    // Seed default customer count
    const baseCustCount = 8;
    const addedCustomers = this.app.state.users ? this.app.state.users.length : 0;
    
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    const pendingOrdersCount = orders.filter(o => o.status !== 'Delivered').length;

    return {
      revenue: totalRevenue,
      ordersCount: orders.length,
      pendingOrdersCount,
      customersCount: baseCustCount + addedCustomers,
      productsCount: products.length
    };
  }

  renderActiveTabContent(stats) {
    switch (this.activeTab) {
      case 'overview':
        return this.renderOverviewTab(stats);
      case 'products':
        return this.renderProductsTab();
      case 'banners':
        return this.renderBannersTab();
      case 'orders':
        return this.renderOrdersTab();
      case 'customers':
        return this.renderCustomersTab();
      default:
        return `<h3>Select a tab</h3>`;
    }
  }

  renderOverviewTab(stats) {
    return `
      <div class="admin-tab-pane">
        <h2>System Performance Overview</h2>
        
        <!-- Status Widgets Grid -->
        <div class="stats-grid">
          <div class="stat-card">
            <span class="card-icon">&#128181;</span>
            <div class="card-text">
              <h3>Total Sales</h3>
              <strong>Rs. ${stats.revenue.toLocaleString()}</strong>
            </div>
          </div>

          <div class="stat-card">
            <span class="card-icon">&#128092;</span>
            <div class="card-text">
              <h3>Orders Logged</h3>
              <strong>${stats.ordersCount}</strong>
              <p>${stats.pendingOrdersCount} orders active</p>
            </div>
          </div>

          <div class="stat-card">
            <span class="card-icon">&#128100;</span>
            <div class="card-text">
              <h3>Loyalty Customers</h3>
              <strong>${stats.customersCount}</strong>
            </div>
          </div>

          <div class="stat-card">
            <span class="card-icon">&#128087;</span>
            <div class="card-text">
              <h3>Active Designs</h3>
              <strong>${stats.productsCount}</strong>
            </div>
          </div>
        </div>

        <div style="margin-top: 40px;" class="admin-recent-orders-box">
          <h3>Recent Customer Transactions</h3>
          <div class="table-scroll-wrapper" style="margin-top: 20px;">
            <table class="admin-data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${this.app.state.orders.length > 0 ? this.app.state.orders.slice(-5).reverse().map(o => `
                  <tr>
                    <td><strong>${o.id}</strong></td>
                    <td>${o.customerName}</td>
                    <td>${o.date}</td>
                    <td>Rs. ${o.total.toLocaleString()}</td>
                    <td><span class="badge-status status-${o.status.toLowerCase().replace(' ', '-')}">${o.status}</span></td>
                  </tr>
                `).join('') : `
                  <tr>
                    <td colspan="5" style="text-align: center; color: var(--text-light);">No orders processed yet.</td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  renderProductsTab() {
    const products = this.app.state.products;

    return `
      <div class="admin-tab-pane">
        <div class="admin-section-header">
          <h2>Product Catalog Manager</h2>
          <button class="gold-btn" id="open-product-creator-btn">Add New Design</button>
        </div>

        <!-- Catalog List Table -->
        <div class="table-scroll-wrapper" style="margin-top: 20px;">
          <table class="admin-data-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Design Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${products.map(p => `
                <tr data-product-id="${p.id}">
                  <td><img src="${p.images[0]}" alt="${p.name}" class="admin-table-thumb"></td>
                  <td><strong>${p.name}</strong></td>
                  <td>${p.category} &bull; ${p.subcategory}</td>
                  <td>Rs. ${p.price.toLocaleString()}</td>
                  <td><span class="stock-indicator ${p.stock <= 3 ? 'low-stock' : ''}">${p.stock} in stock</span></td>
                  <td>
                    <button class="delete-product-btn admin-action-btn delete-action" data-id="${p.id}">Delete</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <!-- Add Product Slide Modal Overlay -->
        <div class="admin-modal-overlay" id="product-creator-modal">
          <div class="admin-modal-content">
            <div class="modal-header">
              <h2>Add Luxury Garment Design</h2>
              <button class="close-modal-btn" id="close-creator-modal">&times;</button>
            </div>
            
            <form id="admin-create-product-form" style="margin-top: 20px;">
              <div class="premium-form-group">
                <label for="p-name">Outfit Name</label>
                <input type="text" id="p-name" class="premium-input" placeholder="e.g. Mughal Gold Sherwani" required>
              </div>

              <div class="form-row">
                <div class="premium-form-group half-width">
                  <label for="p-cat">Category</label>
                  <select id="p-cat" class="premium-input" required>
                    <option value="Traditional Wear">Traditional Wear</option>
                    <option value="Modern Wear">Modern Wear</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>
                <div class="premium-form-group half-width">
                  <label for="p-subcat">Subcategory</label>
                  <select id="p-subcat" class="premium-input" required>
                    <option value="Kurta">Kurta</option>
                    <option value="Shalwar Kameez">Shalwar Kameez</option>
                    <option value="Embroidered Dresses">Embroidered Dresses</option>
                    <option value="Cultural Wear">Cultural Wear</option>
                    <option value="Contemporary Outfits">Contemporary Outfits</option>
                    <option value="Luxury Fashion">Luxury Fashion</option>
                    <option value="Jewelry">Jewelry</option>
                    <option value="Footwear">Footwear</option>
                  </select>
                </div>
              </div>

              <div class="form-row">
                <div class="premium-form-group half-width">
                  <label for="p-price">Selling Price (PKR)</label>
                  <input type="number" id="p-price" class="premium-input" placeholder="e.g. 12500" required>
                </div>
                <div class="premium-form-group half-width">
                  <label for="p-orig">Original Price (PKR)</label>
                  <input type="number" id="p-orig" class="premium-input" placeholder="e.g. 15000">
                </div>
              </div>

              <div class="form-row">
                <div class="premium-form-group half-width">
                  <label for="p-stock">Stock Qty</label>
                  <input type="number" id="p-stock" class="premium-input" placeholder="e.g. 10" value="10" required>
                </div>
                <div class="premium-form-group half-width">
                  <label for="p-discount">Discount %</label>
                  <input type="number" id="p-discount" class="premium-input" placeholder="e.g. 15" value="0">
                </div>
              </div>

              <div class="premium-form-group">
                <label for="p-desc">Fabrication &amp; Styling Details</label>
                <textarea id="p-desc" class="premium-input" rows="4" placeholder="Detail fabric source, embroidery type (e.g. Hand tilla), styling recommendations..." required></textarea>
              </div>

              <div class="premium-form-group">
                <label>Upload Lookbook Photo</label>
                <input type="file" id="p-images-input" accept="image/*" class="premium-input" required>
              </div>

              <button type="submit" class="gold-btn" style="width: 100%; margin-top: 15px;">Launch Design In Catalog</button>
            </form>
          </div>
        </div>

      </div>
    `;
  }

  renderBannersTab() {
    const banners = this.app.components.hero.getSlides();

    return `
      <div class="admin-tab-pane">
        <h2>Hero Carousel Banner Control</h2>
        <p style="color: var(--text-light); margin-bottom: 20px;">Upload, edit details, or remove active sliders showing on the homepage.</p>
        
        <div class="admin-banners-grid">
          ${banners.map((slide, index) => `
            <div class="admin-banner-card">
              <div class="banner-img-preview" style="background-image: url('${slide.image}');"></div>
              <div class="banner-details">
                <h4>Slide #${index + 1}</h4>
                <p><strong>Title:</strong> ${slide.title}</p>
                <p><strong>Subtitle:</strong> ${slide.subtitle}</p>
                <p><strong>Tag:</strong> ${slide.tag}</p>
                <button class="delete-banner-btn delete-action" data-idx="${index}">Remove Slide</button>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="banner-uploader-box cultural-pattern-bg" style="margin-top: 40px; border: 2px dashed var(--royal-gold); padding: 40px; text-align: center;">
          <h3 style="margin-bottom: 10px;">Drag-and-Drop Uploader</h3>
          <p>Drop background JPG/PNG files here or click the button below to upload new hero banners.</p>
          <label for="admin-banner-input" class="gold-btn" style="display: inline-block; margin-top: 15px;">
            Select Image Files
            <input type="file" id="admin-banner-input" accept="image/*" multiple style="display: none;">
          </label>
        </div>
      </div>
    `;
  }

  renderOrdersTab() {
    const orders = this.app.state.orders;

    return `
      <div class="admin-tab-pane">
        <h2>Manage Client Orders</h2>
        
        <div class="table-scroll-wrapper" style="margin-top: 20px;">
          <table class="admin-data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Client Name</th>
                <th>Contact</th>
                <th>Items Summary</th>
                <th>Total Paid</th>
                <th>Tracking Status</th>
              </tr>
            </thead>
            <tbody>
              ${orders.length > 0 ? orders.map(o => `
                <tr>
                  <td><strong>${o.id}</strong><br><span style="font-size:0.75rem; color:var(--text-light);">${o.date}</span></td>
                  <td>${o.customerName}<br><span style="font-size:0.8rem; color:var(--text-light);">${o.email}</span></td>
                  <td>${o.phone}<br><span style="font-size:0.8rem; color:var(--text-light);">${o.city}</span></td>
                  <td>
                    ${o.items.map(item => `
                      <span class="order-item-chip">${item.name} (${item.size}) x ${item.quantity}</span>
                    `).join('')}
                  </td>
                  <td><strong>Rs. ${o.total.toLocaleString()}</strong></td>
                  <td>
                    <select class="order-status-update-select" data-id="${o.id}">
                      <option value="Placed" ${o.status === 'Placed' ? 'selected' : ''}>Placed</option>
                      <option value="Stitching Checks" ${o.status === 'Stitching Checks' ? 'selected' : ''}>Stitching Checks</option>
                      <option value="Shipped" ${o.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
                      <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                    </select>
                  </td>
                </tr>
              `).join('') : `
                <tr>
                  <td colspan="6" style="text-align: center; color: var(--text-light);">No orders currently in progress.</td>
                </tr>
              `}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  renderCustomersTab() {
    // Return registered custom users combined with placeholders
    const staticCustomers = [
      { name: "Ayesha Khan", email: "ayesha@example.com", phone: "0300-1234567", ordersCount: 4 },
      { name: "Sania Malik", email: "sania@example.com", phone: "0321-7654321", ordersCount: 2 },
      { name: "Zainab R.", email: "zainab@gmail.com", phone: "0333-8901234", ordersCount: 1 },
      { name: "Hassan Alvi", email: "hassan.a@yahoo.com", phone: "0312-4567890", ordersCount: 3 }
    ];

    const users = this.app.state.users || [];
    const combined = [...staticCustomers, ...users.map(u => ({
      name: u.name,
      email: u.email,
      phone: "Custom Account",
      ordersCount: this.app.state.orders.filter(o => o.email === u.email).length
    }))];

    return `
      <div class="admin-tab-pane">
        <h2>Customer Database Directory</h2>
        
        <div class="table-scroll-wrapper" style="margin-top: 20px;">
          <table class="admin-data-table">
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Email Address</th>
                <th>Phone Number</th>
                <th>Orders Placed</th>
              </tr>
            </thead>
            <tbody>
              ${combined.map(c => `
                <tr>
                  <td><strong>${c.name}</strong></td>
                  <td>${c.email}</td>
                  <td>${c.phone}</td>
                  <td><strong>${c.ordersCount}</strong></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  attachEvents() {
    const container = document.getElementById('main-content-view');
    if (!container) return;

    // Exit Admin
    const logoutBtn = document.getElementById('logout-admin-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        window.location.hash = '';
      });
    }

    // Sidebar tab buttons switching
    const tabBtns = container.querySelectorAll('.admin-sidebar .admin-tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeTab = btn.dataset.tab;
        this.app.updateDOM();
      });
    });

    // Product deleting action
    const deleteBtns = container.querySelectorAll('.delete-product-btn');
    deleteBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const products = this.app.state.products.filter(p => p.id !== id);
        this.app.state.products = products;
        this.app.saveProductsToLocalStorage();
        this.app.showNotification("Product deleted successfully.");
        this.app.updateDOM();
      });
    });

    // Toggle product creator modal overlay
    const openBtn = document.getElementById('open-product-creator-btn');
    const closeBtn = document.getElementById('close-creator-modal');
    const creatorModal = document.getElementById('product-creator-modal');

    if (openBtn && creatorModal) {
      openBtn.addEventListener('click', () => {
        creatorModal.classList.add('show');
      });
    }

    if (closeBtn && creatorModal) {
      closeBtn.addEventListener('click', () => {
        creatorModal.classList.remove('show');
      });
    }

    // Create Product Form Handler (convert photo files locally)
    const createForm = document.getElementById('admin-create-product-form');
    if (createForm) {
      createForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('p-name').value;
        const category = document.getElementById('p-cat').value;
        const subcategory = document.getElementById('p-subcat').value;
        const price = parseInt(document.getElementById('p-price').value);
        const originalPrice = parseInt(document.getElementById('p-orig').value) || price;
        const stock = parseInt(document.getElementById('p-stock').value);
        const discount = parseInt(document.getElementById('p-discount').value) || 0;
        const description = document.getElementById('p-desc').value;
        
        const imgInput = document.getElementById('p-images-input');
        
        if (imgInput && imgInput.files && imgInput.files[0]) {
          const reader = new FileReader();
          reader.onload = (readerEvent) => {
            const productImg = readerEvent.target.result;
            
            // Build Product entry
            const newId = `p-user-${Date.now()}`;
            const createdProduct = {
              id: newId,
              name,
              category,
              subcategory,
              price,
              originalPrice,
              discount,
              rating: 5.0,
              reviewsCount: 0,
              description,
              images: [productImg],
              sizes: ["S", "M", "L"],
              colors: [{ name: "Ivory", code: "#FFFFF0" }],
              stock,
              reviews: []
            };

            this.app.state.products.push(createdProduct);
            this.app.saveProductsToLocalStorage();

            creatorModal.classList.remove('show');
            this.app.showNotification(`Created Product: ${name}`);
            this.app.updateDOM();
          };
          reader.readAsDataURL(imgInput.files[0]);
        }
      });
    }

    // Banner Manager deletion
    const bannerDelBtns = container.querySelectorAll('.delete-banner-btn');
    bannerDelBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.idx);
        const currentBanners = this.app.components.hero.getSlides();
        currentBanners.splice(idx, 1);
        this.app.components.hero.saveSlides(currentBanners);
        this.app.showNotification("Hero slide deleted.");
        this.app.updateDOM();
      });
    });

    // Banner Select Files input
    const bannerInp = document.getElementById('admin-banner-input');
    if (bannerInp) {
      bannerInp.addEventListener('change', (e) => {
        this.app.components.hero.handleFiles(e.target.files);
      });
    }

    // Orders Tracking dropdown
    const orderSelects = container.querySelectorAll('.order-status-update-select');
    orderSelects.forEach(select => {
      select.addEventListener('change', (e) => {
        const id = select.dataset.id;
        const newStatus = e.target.value;
        const order = this.app.state.orders.find(o => o.id === id);
        if (order) {
          order.status = newStatus;
          this.app.saveOrdersToLocalStorage();
          this.app.showNotification(`Order ${id} status updated to: ${newStatus}`);
          this.app.updateDOM();
        }
      });
    });
  }
}
export default AdminDashboard;
