export class Cart {
  constructor(app) {
    this.app = app;
    this.couponCode = '';
  }

  render() {
    const cart = this.app.state.cart;
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Apply discount if promo is validated
    let discountAmt = 0;
    let promo = this.app.state.activePromo;
    if (promo) {
      discountAmt = Math.round(subtotal * (promo.discount / 100));
    }
    const finalTotal = subtotal - discountAmt;

    return `
      <div class="cart-drawer-container">
        <!-- Header -->
        <div class="cart-drawer-header">
          <h3>Your Bag (${cart.reduce((sum, item) => sum + item.quantity, 0)})</h3>
          <button class="close-cart-drawer-btn" id="close-cart-drawer-btn">&times;</button>
        </div>

        <!-- Scrollable list -->
        <div class="cart-drawer-items">
          ${cart.length > 0 ? cart.map((item, idx) => {
            const product = this.app.state.products.find(p => p.id === item.productId);
            if (!product) return '';
            return `
              <div class="cart-item" data-idx="${idx}">
                <div class="cart-item-image">
                  <img src="${product.images[0]}" alt="${product.name}">
                </div>
                <div class="cart-item-details">
                  <h4 class="cart-item-title"><a href="#product?id=${product.id}">${product.name}</a></h4>
                  <p class="cart-item-meta">Size: ${item.size} | Color: ${item.color}</p>
                  
                  <div class="cart-item-controls">
                    <div class="qty-picker-small">
                      <button class="qty-btn-sm dec-qty" data-idx="${idx}">-</button>
                      <span class="qty-val">${item.quantity}</span>
                      <button class="qty-btn-sm inc-qty" data-idx="${idx}">+</button>
                    </div>
                    <span class="cart-item-price">Rs. ${(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                </div>
                <button class="cart-item-remove-btn delete-cart-item" data-idx="${idx}" title="Remove Item">&times;</button>
              </div>
            `;
          }).join('') : `
            <div class="empty-cart-drawer flex-center">
              <span>&#128092;</span>
              <h4>Your Luxury Bag is Empty</h4>
              <p>Explore our premium collections and add handpicked garments to your closet.</p>
              <a href="#collection" class="gold-btn close-drawer-action" style="margin-top: 20px; font-size: 0.8rem;">Shop Collection</a>
            </div>
          `}
        </div>

        <!-- Footer calculations panel -->
        ${cart.length > 0 ? `
          <div class="cart-drawer-footer">
            <!-- Promo Code Row -->
            <div class="promo-code-box">
              ${promo ? `
                <div class="applied-coupon">
                  <span>Coupon <strong>${promo.code}</strong> Applied (-${promo.discount}%)</span>
                  <button class="remove-coupon-btn" id="remove-coupon-btn">Remove</button>
                </div>
              ` : `
                <div class="coupon-input-group">
                  <input type="text" id="coupon-code-field" placeholder="Enter Promo Code" value="${this.couponCode}">
                  <button class="gold-btn apply-coupon-btn" id="apply-coupon-btn">Apply</button>
                </div>
              `}
            </div>

            <!-- Subtotal & Total Rows -->
            <div class="totals-breakdown">
              <div class="total-row">
                <span>Subtotal</span>
                <span>Rs. ${subtotal.toLocaleString()}</span>
              </div>
              ${promo ? `
                <div class="total-row discount-row" style="color: var(--primary-maroon);">
                  <span>Discount (${promo.code})</span>
                  <span>- Rs. ${discountAmt.toLocaleString()}</span>
                </div>
              ` : ''}
              <div class="total-row grand-total-row">
                <strong>Total Estimated</strong>
                <strong>Rs. ${finalTotal.toLocaleString()}</strong>
              </div>
            </div>

            <!-- Checkouts buttons -->
            <div class="cart-footer-actions">
              <a href="#checkout" class="gold-btn checkout-drawer-btn" style="display: block; text-align: center;">Proceed To Checkout</a>
              <button class="continue-shopping-btn close-drawer-action" style="margin-top: 10px;">Continue Shopping</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  attachEvents() {
    const container = document.getElementById('cart-drawer-panel');
    if (!container) return;

    // Close buttons
    const closeBtn = document.getElementById('close-cart-drawer-btn');
    const closeActions = container.querySelectorAll('.close-drawer-action');
    const closeFn = () => this.app.toggleCartDrawer(false);

    if (closeBtn) closeBtn.addEventListener('click', closeFn);
    closeActions.forEach(el => el.addEventListener('click', closeFn));

    // Cart Quantity adjust
    const decBtns = container.querySelectorAll('.dec-qty');
    const incBtns = container.querySelectorAll('.inc-qty');
    const delBtns = container.querySelectorAll('.delete-cart-item');

    decBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.idx);
        this.app.updateCartQuantity(idx, -1);
      });
    });

    incBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.idx);
        this.app.updateCartQuantity(idx, 1);
      });
    });

    delBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.idx);
        this.app.removeFromCart(idx);
      });
    });

    // Apply Coupon
    const applyBtn = document.getElementById('apply-coupon-btn');
    const couponField = document.getElementById('coupon-code-field');
    if (applyBtn && couponField) {
      applyBtn.addEventListener('click', () => {
        const code = couponField.value.trim().toUpperCase();
        this.couponCode = code;
        this.app.applyCouponCode(code);
      });
    }

    // Remove Coupon
    const removeBtn = document.getElementById('remove-coupon-btn');
    if (removeBtn) {
      removeBtn.addEventListener('click', () => {
        this.couponCode = '';
        this.app.removeCouponCode();
      });
    }
  }
}
export default Cart;
