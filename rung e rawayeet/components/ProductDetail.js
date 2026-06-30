import { ProductCard } from './ProductCard.js';

export class ProductDetail {
  constructor(app) {
    this.app = app;
    this.productId = '';
    this.activeImgIdx = 0;
    this.selectedSize = '';
    this.selectedColor = '';
    this.zoomActive = false;
    this.zoomX = 0;
    this.zoomY = 0;
  }

  setProductIdFromUrl() {
    const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
    const id = params.get('id');
    if (this.productId !== id) {
      this.productId = id;
      this.activeImgIdx = 0;
      this.selectedSize = '';
      this.selectedColor = '';
    }
  }

  render() {
    this.setProductIdFromUrl();
    const product = this.app.state.products.find(p => p.id === this.productId);
    
    if (!product) {
      return `
        <div class="section-padding flex-center" style="min-height: 60vh; flex-direction: column;">
          <h3>Product Not Found</h3>
          <a href="#collection" class="gold-btn" style="margin-top: 20px;">Back to Shop</a>
        </div>
      `;
    }

    // Set defaults if not selected yet
    if (!this.selectedSize && product.sizes.length > 0) {
      this.selectedSize = product.sizes[0];
    }
    if (!this.selectedColor && product.colors.length > 0) {
      this.selectedColor = product.colors[0].name;
    }

    const isWishlisted = this.app.state.wishlist.includes(product.id);
    const hasDiscount = product.discount > 0;
    const ratingStars = '&#9733;'.repeat(Math.round(product.rating)) + '&#9734;'.repeat(5 - Math.round(product.rating));
    
    // AI style Recommendations: matching categories
    const recommendations = this.app.state.products
      .filter(p => p.id !== product.id && (p.category === product.category || p.subcategory === product.subcategory))
      .slice(0, 4);

    return `
      <div class="product-detail-page fade-in-section">
        <div class="product-detail-container">
          
          <!-- Left: Gallery Viewer -->
          <div class="detail-gallery-column">
            <!-- Thumbnails sidebar list -->
            <div class="detail-thumbnails-list">
              ${product.images.map((img, idx) => `
                <div class="thumb-wrapper ${idx === this.activeImgIdx ? 'active' : ''}" data-thumb-idx="${idx}">
                  <img src="${img}" alt="${product.name} thumbnail">
                </div>
              `).join('')}
            </div>

            <!-- Main Image magnifier frame -->
            <div class="detail-main-image-frame zoom-hover-target" id="magnifier-frame">
              <img src="${product.images[this.activeImgIdx]}" id="magnifier-image" alt="${product.name} view">
              <div class="lens" id="magnifier-lens" style="display: none;"></div>
              <div class="zoom-result" id="magnifier-result" style="background-image: url('${product.images[this.activeImgIdx]}'); display: none;"></div>
            </div>
          </div>

          <!-- Right: Purchase Controls Panel -->
          <div class="detail-purchase-column">
            <span class="detail-category">${product.category} &bull; ${product.subcategory}</span>
            <h1 class="detail-title">${product.name}</h1>
            
            <!-- Rating summary -->
            <div class="detail-ratings-row">
              <span class="stars">${ratingStars}</span>
              <a href="#reviews-anchor" class="count-link">${product.reviewsCount} Customer Reviews</a>
            </div>

            <!-- Price row -->
            <div class="detail-price-row">
              ${hasDiscount ? `
                <span class="new-price">Rs. ${product.price.toLocaleString()}</span>
                <span class="old-price">Rs. ${product.originalPrice.toLocaleString()}</span>
                <span class="discount-pill">SAVE ${product.discount}%</span>
              ` : `
                <span class="price">Rs. ${product.price.toLocaleString()}</span>
              `}
            </div>

            <p class="detail-desc">${product.description}</p>

            <hr class="divider">

            <!-- Colors option select -->
            <div class="detail-option-group">
              <span class="option-label">Color: <strong>${this.selectedColor}</strong></span>
              <div class="colors-flex">
                ${product.colors.map(col => `
                  <button class="color-option-btn ${this.selectedColor === col.name ? 'active' : ''}" 
                          data-color="${col.name}" 
                          style="background-color: ${col.code};" 
                          title="${col.name}">
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Size options selector -->
            <div class="detail-option-group">
              <span class="option-label">Size: <strong>${this.selectedSize}</strong></span>
              <div class="sizes-flex">
                ${product.sizes.map(sz => `
                  <button class="size-option-btn ${this.selectedSize === sz ? 'active' : ''}" data-size="${sz}">
                    ${sz}
                  </button>
                `).join('')}
              </div>
              <button class="size-guide-trigger" id="size-guide-btn">Size Chart &amp; Fit Guide</button>
            </div>

            <!-- Quantity select and Actions -->
            <div class="purchase-actions-grid">
              <div class="quantity-picker">
                <button class="qty-btn" id="qty-dec-btn">-</button>
                <input type="number" id="qty-value-input" value="1" min="1" max="${product.stock}">
                <button class="qty-btn" id="qty-inc-btn">+</button>
              </div>

              <button class="gold-btn add-bag-btn" id="add-to-bag-btn">Add to Bag</button>
              <button class="outline-btn wishlist-detail-btn" id="wishlist-detail-btn">
                ${isWishlisted ? '&#9829; Wishlisted' : '&#9825; Add to Wishlist'}
              </button>
            </div>

            <button class="buy-now-btn" id="buy-now-btn">Buy It Now</button>

            <!-- Delivery & Returns Quick Cards -->
            <div class="shipping-info-accordion">
              <div class="shipping-info-item">
                <span class="icon">&#128666;</span>
                <div>
                  <strong>Free Nationwide Shipping</strong>
                  <p>Delivered within 3-5 business days across Pakistan.</p>
                </div>
              </div>
              <div class="shipping-info-item">
                <span class="icon">&#128681;</span>
                <div>
                  <strong>Easy Exchange</strong>
                  <p>Exchange requests accepted within 7 days of delivery.</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        <!-- Product Reviews Panel Section -->
        <section class="reviews-section" id="reviews-anchor">
          <h2>Customer Reviews</h2>
          
          <div class="reviews-split-layout">
            <!-- Reviews List -->
            <div class="reviews-list-pane">
              ${product.reviews.length > 0 ? product.reviews.map(rev => `
                <div class="review-item">
                  <div class="review-meta">
                    <strong>${rev.author}</strong>
                    <span class="review-stars">${'&#9733;'.repeat(rev.rating) + '&#9734;'.repeat(5 - rev.rating)}</span>
                    <span class="review-date">${rev.date}</span>
                  </div>
                  <p class="review-body">${rev.comment}</p>
                </div>
              `).join('') : `
                <div class="no-reviews-box">
                  <p>No customer reviews yet. Be the first to share your experience!</p>
                </div>
              `}
            </div>

            <!-- Submit Review Form -->
            <div class="reviews-form-pane">
              <h3>Write a Review</h3>
              <form id="submit-review-form">
                <div class="premium-form-group">
                  <label for="review-author-input">Your Name</label>
                  <input type="text" id="review-author-input" class="premium-input" placeholder="e.g. Maria Khan" required>
                </div>

                <div class="premium-form-group">
                  <label>Your Rating</label>
                  <div class="rating-stars-picker">
                    <input type="radio" name="rating" id="star-5" value="5" checked><label for="star-5">&#9733;</label>
                    <input type="radio" name="rating" id="star-4" value="4"><label for="star-4">&#9733;</label>
                    <input type="radio" name="rating" id="star-3" value="3"><label for="star-3">&#9733;</label>
                    <input type="radio" name="rating" id="star-2" value="2"><label for="star-2">&#9733;</label>
                    <input type="radio" name="rating" id="star-1" value="1"><label for="star-1">&#9733;</label>
                  </div>
                </div>

                <div class="premium-form-group">
                  <label for="review-comment-input">Review Comment</label>
                  <textarea id="review-comment-input" class="premium-input" rows="4" placeholder="Describe the quality of stitching, embroidery, fabric quality and overall fit..." required></textarea>
                </div>

                <button type="submit" class="gold-btn">Submit Review</button>
              </form>
            </div>
          </div>
        </section>

        <!-- AI Recommendation Section: You May Also Like -->
        ${recommendations.length > 0 ? `
          <section class="recommendations-section">
            <div class="section-header">
              <h2>You May Also Like</h2>
              <p>Curated selections matching your design taste</p>
            </div>
            <div class="products-grid">
              ${recommendations.map(rec => ProductCard.render(rec, this.app)).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Size Guide Modal -->
        <div class="size-modal-overlay" id="size-modal">
          <div class="size-modal-content">
            <button class="close-modal-btn" id="close-size-modal">&times;</button>
            <h2>Size Guide &amp; Chart</h2>
            <p>All measurements are in inches. Standard sizing parameters are detailed below.</p>
            <div class="table-scroll-wrapper">
              <table class="size-chart-table">
                <thead>
                  <tr>
                    <th>Size</th>
                    <th>Bust</th>
                    <th>Waist</th>
                    <th>Hip</th>
                    <th>Length (Kurta)</th>
                    <th>Length (Trouser)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>XS</td>
                    <td>32 - 33</td>
                    <td>26 - 27</td>
                    <td>35 - 36</td>
                    <td>38</td>
                    <td>36</td>
                  </tr>
                  <tr>
                    <td>S</td>
                    <td>34 - 35</td>
                    <td>28 - 29</td>
                    <td>37 - 38</td>
                    <td>39</td>
                    <td>37</td>
                  </tr>
                  <tr>
                    <td>M</td>
                    <td>36 - 38</td>
                    <td>30 - 32</td>
                    <td>39 - 41</td>
                    <td>40</td>
                    <td>38</td>
                  </tr>
                  <tr>
                    <td>L</td>
                    <td>39 - 41</td>
                    <td>33 - 35</td>
                    <td>42 - 44</td>
                    <td>42</td>
                    <td>39</td>
                  </tr>
                  <tr>
                    <td>XL</td>
                    <td>42 - 44</td>
                    <td>36 - 38</td>
                    <td>45 - 47</td>
                    <td>44</td>
                    <td>40</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="size-chart-note">*Custom sizing requests can be made by contacting our WhatsApp concierge service directly.</p>
          </div>
        </div>

      </div>
    `;
  }

  attachEvents() {
    const container = document.getElementById('main-content-view');
    if (!container) return;

    const product = this.app.state.products.find(p => p.id === this.productId);
    if (!product) return;

    // Attach card clicks in the recommendations section
    ProductCard.attachEvents(container, this.app);

    // Thumbnail switching
    const thumbs = container.querySelectorAll('[data-thumb-idx]');
    thumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        this.activeImgIdx = parseInt(thumb.dataset.thumbIdx);
        this.app.updateDOM();
      });
    });

    // Color Swatches
    const colors = container.querySelectorAll('[data-color]');
    colors.forEach(btn => {
      btn.addEventListener('click', () => {
        this.selectedColor = btn.dataset.color;
        this.app.updateDOM();
      });
    });

    // Size selectors
    const sizes = container.querySelectorAll('[data-size]');
    sizes.forEach(btn => {
      btn.addEventListener('click', () => {
        this.selectedSize = btn.dataset.size;
        this.app.updateDOM();
      });
    });

    // Quantity selectors
    const qtyInput = document.getElementById('qty-value-input');
    const decBtn = document.getElementById('qty-dec-btn');
    const incBtn = document.getElementById('qty-inc-btn');

    if (qtyInput) {
      if (decBtn) {
        decBtn.addEventListener('click', () => {
          let v = parseInt(qtyInput.value) - 1;
          qtyInput.value = v < 1 ? 1 : v;
        });
      }
      if (incBtn) {
        incBtn.addEventListener('click', () => {
          let v = parseInt(qtyInput.value) + 1;
          qtyInput.value = v > product.stock ? product.stock : v;
        });
      }
    }

    // Add To Bag trigger
    const addBagBtn = document.getElementById('add-to-bag-btn');
    if (addBagBtn && qtyInput) {
      addBagBtn.addEventListener('click', () => {
        const qty = parseInt(qtyInput.value);
        this.app.addToCart(product.id, qty, this.selectedSize, this.selectedColor);
        this.app.showNotification(`Added ${qty} &bull; ${product.name} (${this.selectedSize}) to bag!`);
      });
    }

    // Buy Now Button
    const buyNowBtn = document.getElementById('buy-now-btn');
    if (buyNowBtn && qtyInput) {
      buyNowBtn.addEventListener('click', () => {
        const qty = parseInt(qtyInput.value);
        this.app.addToCart(product.id, qty, this.selectedSize, this.selectedColor);
        window.location.hash = 'checkout';
      });
    }

    // Wishlist Toggle
    const wishBtn = document.getElementById('wishlist-detail-btn');
    if (wishBtn) {
      wishBtn.addEventListener('click', () => {
        this.app.toggleWishlist(product.id);
      });
    }

    // Size Guide modal
    const sizeGuideBtn = document.getElementById('size-guide-btn');
    const sizeModal = document.getElementById('size-modal');
    const closeSizeModal = document.getElementById('close-size-modal');

    if (sizeGuideBtn && sizeModal) {
      sizeGuideBtn.addEventListener('click', () => {
        sizeModal.classList.add('show');
      });
    }

    if (closeSizeModal && sizeModal) {
      closeSizeModal.addEventListener('click', () => {
        sizeModal.classList.remove('show');
      });
      sizeModal.addEventListener('click', (e) => {
        if (e.target === sizeModal) sizeModal.classList.remove('show');
      });
    }

    // Reviews Form Submission
    const reviewForm = document.getElementById('submit-review-form');
    if (reviewForm) {
      reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const author = document.getElementById('review-author-input').value;
        const rating = parseInt(container.querySelector('input[name="rating"]:checked').value);
        const comment = document.getElementById('review-comment-input').value;
        
        const newReview = {
          author,
          rating,
          date: new Date().toISOString().split('T')[0],
          comment
        };

        // Update local state copy
        product.reviews.push(newReview);
        
        // Recalculate average rating & reviewsCount
        product.reviewsCount = product.reviews.length;
        const totalRating = product.reviews.reduce((sum, r) => sum + r.rating, 0);
        product.rating = parseFloat((totalRating / product.reviews.length).toFixed(1));

        // Persist product dataset updates in LocalStorage
        this.app.saveProductsToLocalStorage();
        this.app.showNotification("Thank you! Review submitted successfully.");
        this.app.updateDOM();
      });
    }

    // Image Zoom Magnifier functionality
    const frame = document.getElementById('magnifier-frame');
    const img = document.getElementById('magnifier-image');
    const lens = document.getElementById('magnifier-lens');
    const result = document.getElementById('magnifier-result');

    if (frame && img && lens && result) {
      frame.addEventListener('mousemove', (e) => {
        lens.style.display = 'block';
        result.style.display = 'block';

        const rect = frame.getBoundingClientRect();
        let x = e.clientX - rect.left - lens.offsetWidth / 2;
        let y = e.clientY - rect.top - lens.offsetHeight / 2;

        // Boundaries check
        if (x < 0) x = 0;
        if (y < 0) y = 0;
        if (x > rect.width - lens.offsetWidth) x = rect.width - lens.offsetWidth;
        if (y > rect.height - lens.offsetHeight) y = rect.height - lens.offsetHeight;

        lens.style.left = `${x}px`;
        lens.style.top = `${y}px`;

        // Ratio calculations
        const rx = result.offsetWidth / lens.offsetWidth;
        const ry = result.offsetHeight / lens.offsetHeight;

        result.style.backgroundPosition = `-${x * rx}px -${y * ry}px`;
        result.style.backgroundSize = `${rect.width * rx}px ${rect.height * ry}px`;
      });

      frame.addEventListener('mouseleave', () => {
        lens.style.display = 'none';
        result.style.display = 'none';
      });
    }
  }
}
export default ProductDetail;
