export class ProductCard {
  static render(product, app) {
    const isWishlisted = app.state.wishlist.includes(product.id);
    const hasDiscount = product.discount > 0;
    const ratingStars = '&#9733;'.repeat(Math.round(product.rating)) + '&#9734;'.repeat(5 - Math.round(product.rating));
    
    return `
      <div class="product-card" data-id="${product.id}">
        <!-- Image Area -->
        <div class="card-image-wrapper">
          <a href="#product?id=${product.id}" class="card-image-link hover-target">
            <img class="product-image lazy-image" src="${product.images[0]}" alt="${product.name}" loading="lazy">
            ${product.images[1] ? `<img class="product-image-hover" src="${product.images[1]}" alt="${product.name}">` : ''}
          </a>

          <!-- Discount Badge -->
          ${hasDiscount ? `<span class="badge discount-badge">-${product.discount}%</span>` : ''}
          ${product.stock <= 3 && product.stock > 0 ? `<span class="badge low-stock-badge">Only ${product.stock} Left</span>` : ''}
          ${product.stock === 0 ? `<span class="badge out-of-stock-badge">Sold Out</span>` : ''}

          <!-- Floating Actions -->
          <div class="card-actions">
            <button class="action-btn wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}" title="${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}">
              <span>${isWishlisted ? '&#9829;' : '&#9825;'}</span>
            </button>
            <button class="action-btn quick-view-btn" data-id="${product.id}" title="Quick View">
              <span>&#128065;</span>
            </button>
          </div>

          <!-- Add to Cart Slider Button -->
          ${product.stock > 0 ? `
            <button class="add-to-cart-quick-btn" data-id="${product.id}">
              Add To Cart
            </button>
          ` : `
            <button class="add-to-cart-quick-btn sold-out" disabled>
              Out of Stock
            </button>
          `}
        </div>

        <!-- Meta Details -->
        <div class="card-info">
          <span class="card-category">${product.category} &bull; ${product.subcategory}</span>
          <h3 class="card-title">
            <a href="#product?id=${product.id}">${product.name}</a>
          </h3>
          
          <!-- Rating -->
          <div class="card-rating" title="${product.rating} stars out of ${product.reviewsCount} reviews">
            <span class="stars">${ratingStars}</span>
            <span class="count">(${product.reviewsCount})</span>
          </div>

          <!-- Price Tag -->
          <div class="card-price">
            ${hasDiscount ? `
              <span class="new-price">Rs. ${product.price.toLocaleString()}</span>
              <span class="old-price">Rs. ${product.originalPrice.toLocaleString()}</span>
            ` : `
              <span class="price">Rs. ${product.price.toLocaleString()}</span>
            `}
          </div>
        </div>
      </div>
    `;
  }

  static attachEvents(container, app) {
    // Wishlist toggle
    const wishlistBtns = container.querySelectorAll('.wishlist-btn');
    wishlistBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        const id = btn.dataset.id;
        app.toggleWishlist(id);
      });
    });

    // Add to cart quick trigger
    const addBtns = container.querySelectorAll('.add-to-cart-quick-btn');
    addBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        const id = btn.dataset.id;
        const product = app.state.products.find(p => p.id === id);
        
        if (product && product.stock > 0) {
          // Select default size and color
          const size = product.sizes[0];
          const color = product.colors[0]?.name || "Default";
          app.addToCart(id, 1, size, color);
          app.showNotification(`${product.name} added to bag!`);
        }
      });
    });

    // Quick View Overlay trigger
    const quickViewBtns = container.querySelectorAll('.quick-view-btn');
    quickViewBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        const id = btn.dataset.id;
        app.showQuickViewModal(id);
      });
    });
  }
}
export default ProductCard;
