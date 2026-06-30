export class Checkout {
  constructor(app) {
    this.app = app;
    this.orderPlaced = false;
    this.latestOrder = null;
  }

  render() {
    if (this.orderPlaced && this.latestOrder) {
      return this.renderOrderSuccess();
    }

    const cart = this.app.state.cart;
    if (cart.length === 0) {
      return `
        <div class="section-padding flex-center" style="min-height: 60vh; flex-direction: column;">
          <h3>Your Bag is Empty</h3>
          <p>Please add outfits to your shopping bag before proceeding to checkout.</p>
          <a href="#collection" class="gold-btn" style="margin-top: 20px;">Browse Collections</a>
        </div>
      `;
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const promo = this.app.state.activePromo;
    const discountAmt = promo ? Math.round(subtotal * (promo.discount / 100)) : 0;
    const finalTotal = subtotal - discountAmt;
    const isAuthed = this.app.state.currentUser;

    return `
      <div class="checkout-page section-padding fade-in-section">
        <div class="checkout-grid">
          
          <!-- Left: Checkout Forms Panel -->
          <div class="checkout-form-column">
            <h2>Shipping &amp; Billing Details</h2>
            
            ${!isAuthed ? `
              <div class="checkout-guest-notice">
                <p>Checking out as a Guest. Have an account? <button id="checkout-login-trigger" class="text-link">Login here</button> to auto-fill details.</p>
              </div>
            ` : ''}

            <form id="checkout-payment-form">
              <div class="checkout-section">
                <h3>1. Customer Information</h3>
                <div class="form-row">
                  <div class="premium-form-group half-width">
                    <label for="bill-fname">First Name</label>
                    <input type="text" id="bill-fname" class="premium-input" placeholder="Ayesha" value="${isAuthed ? isAuthed.name.split(' ')[0] || '' : ''}" required>
                  </div>
                  <div class="premium-form-group half-width">
                    <label for="bill-lname">Last Name</label>
                    <input type="text" id="bill-lname" class="premium-input" placeholder="Khan" value="${isAuthed ? isAuthed.name.split(' ')[1] || '' : ''}" required>
                  </div>
                </div>
                <div class="form-row">
                  <div class="premium-form-group half-width">
                    <label for="bill-email">Email Address</label>
                    <input type="email" id="bill-email" class="premium-input" placeholder="ayesha@example.com" value="${isAuthed ? isAuthed.email : ''}" required>
                  </div>
                  <div class="premium-form-group half-width">
                    <label for="bill-phone">Mobile Number</label>
                    <input type="tel" id="bill-phone" class="premium-input" placeholder="0300-1234567" required>
                  </div>
                </div>
              </div>

              <div class="checkout-section">
                <h3>2. Shipping Address</h3>
                <div class="premium-form-group">
                  <label for="bill-address">Street Address</label>
                  <input type="text" id="bill-address" class="premium-input" placeholder="House/Apartment number, Street name, Area" required>
                </div>
                <div class="form-row">
                  <div class="premium-form-group half-width">
                    <label for="bill-city">City</label>
                    <select id="bill-city" class="premium-input" required>
                      <option value="Lahore">Lahore</option>
                      <option value="Karachi">Karachi</option>
                      <option value="Islamabad">Islamabad</option>
                      <option value="Rawalpindi">Rawalpindi</option>
                      <option value="Faisalabad">Faisalabad</option>
                      <option value="Peshawar">Peshawar</option>
                      <option value="Multan">Multan</option>
                      <option value="Quetta">Quetta</option>
                    </select>
                  </div>
                  <div class="premium-form-group half-width">
                    <label for="bill-postal">Postal Code (Optional)</label>
                    <input type="text" id="bill-postal" class="premium-input" placeholder="54000">
                  </div>
                </div>
              </div>

              <div class="checkout-section">
                <h3>3. Payment Method</h3>
                <div class="payment-options-grid">
                  <label class="payment-card active">
                    <input type="radio" name="payment" value="COD" checked>
                    <div class="payment-card-content">
                      <span class="icon">&#128181;</span>
                      <strong>Cash on Delivery (COD)</strong>
                      <p>Pay cash when your outfit is delivered to your door.</p>
                    </div>
                  </label>
                  
                  <label class="payment-card">
                    <input type="radio" name="payment" value="Card">
                    <div class="payment-card-content">
                      <span class="icon">&#128179;</span>
                      <strong>Credit / Debit Card</strong>
                      <p>Visa, MasterCard, or UnionPay online gateway.</p>
                    </div>
                  </label>
                </div>

                <div id="card-inputs-panel" style="display: none; margin-top: 20px;">
                  <div class="premium-form-group">
                    <label for="card-num">Card Number</label>
                    <input type="text" id="card-num" class="premium-input" placeholder="xxxx xxxx xxxx xxxx">
                  </div>
                  <div class="form-row">
                    <div class="premium-form-group half-width">
                      <label for="card-exp">Expiry Date</label>
                      <input type="text" id="card-exp" class="premium-input" placeholder="MM/YY">
                    </div>
                    <div class="premium-form-group half-width">
                      <label for="card-cvv">CVV</label>
                      <input type="password" id="card-cvv" class="premium-input" placeholder="xxx">
                    </div>
                  </div>
                </div>
              </div>

              <button type="submit" class="gold-btn place-order-btn">Place Order (Rs. ${finalTotal.toLocaleString()})</button>
            </form>
          </div>

          <!-- Right: Order Summary Panel -->
          <div class="checkout-summary-column">
            <div class="summary-card">
              <h3>Order Summary</h3>
              <div class="summary-items-list">
                ${cart.map(item => {
                  const product = this.app.state.products.find(p => p.id === item.productId);
                  if (!product) return '';
                  return `
                    <div class="summary-item">
                      <div class="item-img">
                        <img src="${product.images[0]}" alt="${product.name}">
                      </div>
                      <div class="item-info">
                        <h4>${product.name}</h4>
                        <p>Qty: ${item.quantity} | Size: ${item.size}</p>
                      </div>
                      <span class="item-price">Rs. ${(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  `;
                }).join('')}
              </div>

              <hr class="divider">

              <!-- Calculation rows -->
              <div class="summary-totals">
                <div class="summary-row">
                  <span>Subtotal</span>
                  <span>Rs. ${subtotal.toLocaleString()}</span>
                </div>
                <div class="summary-row">
                  <span>Shipping Cost</span>
                  <span style="color: var(--success); font-weight: 500;">FREE</span>
                </div>
                ${promo ? `
                  <div class="summary-row" style="color: var(--primary-maroon);">
                    <span>Promo Discount (${promo.code})</span>
                    <span>- Rs. ${discountAmt.toLocaleString()}</span>
                  </div>
                ` : ''}
                <hr class="divider">
                <div class="summary-row grand-total">
                  <strong>Grand Total</strong>
                  <strong>Rs. ${finalTotal.toLocaleString()}</strong>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    `;
  }

  renderOrderSuccess() {
    const o = this.latestOrder;
    const ratingStars = '&#9733;';
    
    return `
      <div class="order-success-page section-padding fade-in-section">
        <div class="success-card">
          <div class="success-header">
            <span class="success-check-icon">&#10003;</span>
            <h1>Thank You for Your Order!</h1>
            <p>Your order is placed and is currently being processed. An email confirmation has been sent.</p>
            <div class="order-number-box">
              <span>Order Number:</span>
              <strong>${o.id}</strong>
            </div>
          </div>

          <!-- Order Progress Tracker bar -->
          <div class="tracking-progress-container">
            <h3>Real-Time Order Tracking</h3>
            <div class="progress-bar-timeline">
              <div class="timeline-step active">
                <div class="step-dot">1</div>
                <span>Placed</span>
              </div>
              <div class="timeline-step active">
                <div class="step-dot">2</div>
                <span>Stitching Checks</span>
              </div>
              <div class="timeline-step">
                <div class="step-dot">3</div>
                <span>Shipped</span>
              </div>
              <div class="timeline-step">
                <div class="step-dot">4</div>
                <span>Delivered</span>
              </div>
            </div>
            <p class="timeline-status-text">Your luxury outfit is currently undergoing stitching and quality control checkups at our atelier.</p>
          </div>

          <!-- Order Summary Details -->
          <div class="success-details-grid">
            <div class="shipping-details-box">
              <h3>Shipping Information</h3>
              <p><strong>Name:</strong> ${o.customerName}</p>
              <p><strong>Address:</strong> ${o.shippingAddress}</p>
              <p><strong>City:</strong> ${o.city}</p>
              <p><strong>Contact:</strong> ${o.phone}</p>
              <p><strong>Payment Method:</strong> ${o.paymentMethod === 'COD' ? 'Cash on Delivery' : 'Prepaid Debit Card'}</p>
            </div>

            <div class="success-summary-box">
              <h3>Items Ordered</h3>
              <div class="success-items-list">
                ${o.items.map(item => `
                  <div class="success-item">
                    <span>${item.name} (${item.size}) x ${item.quantity}</span>
                    <strong>Rs. ${(item.price * item.quantity).toLocaleString()}</strong>
                  </div>
                `).join('')}
                <hr class="divider">
                <div class="success-total-row">
                  <span>Grand Total Paid</span>
                  <strong>Rs. ${o.total.toLocaleString()}</strong>
                </div>
              </div>
            </div>
          </div>

          <div class="success-footer-actions">
            <a href="#collection" class="gold-btn">Continue Shopping</a>
            <button class="outline-btn track-whatsapp-btn" id="track-whatsapp-btn">
              <span>&#9993;</span> Track via WhatsApp Concierge
            </button>
          </div>

        </div>
      </div>
    `;
  }

  attachEvents() {
    const container = document.getElementById('main-content-view');
    if (!container) return;

    if (this.orderPlaced && this.latestOrder) {
      // WhatsApp concierge order link
      const whatsappBtn = document.getElementById('track-whatsapp-btn');
      if (whatsappBtn) {
        whatsappBtn.addEventListener('click', () => {
          const text = encodeURIComponent(`As Salam Alaykum Rung-e-Rewayaat, I would like to track my Order No: ${this.latestOrder.id} for Rs. ${this.latestOrder.total.toLocaleString()}.`);
          window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
        });
      }
      return;
    }

    // Guest login trigger
    const loginTrigger = document.getElementById('checkout-login-trigger');
    if (loginTrigger) {
      loginTrigger.addEventListener('click', () => {
        this.app.showLoginModal();
      });
    }

    // Payment radios toggle
    const radios = container.querySelectorAll('input[name="payment"]');
    const cardInputs = document.getElementById('card-inputs-panel');
    radios.forEach(radio => {
      radio.addEventListener('change', () => {
        // Toggle active class on labels
        container.querySelectorAll('.payment-card').forEach(c => c.classList.remove('active'));
        radio.closest('.payment-card').classList.add('active');

        if (radio.value === 'Card') {
          cardInputs.style.display = 'block';
        } else {
          cardInputs.style.display = 'none';
        }
      });
    });

    // Place Order submission
    const checkoutForm = document.getElementById('checkout-payment-form');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Capture inputs
        const fname = document.getElementById('bill-fname').value;
        const lname = document.getElementById('bill-lname').value;
        const email = document.getElementById('bill-email').value;
        const phone = document.getElementById('bill-phone').value;
        const address = document.getElementById('bill-address').value;
        const city = document.getElementById('bill-city').value;
        const payment = container.querySelector('input[name="payment"]:checked').value;

        const cart = this.app.state.cart;
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const promo = this.app.state.activePromo;
        const discountAmt = promo ? Math.round(subtotal * (promo.discount / 100)) : 0;
        const total = subtotal - discountAmt;

        // Compile ordered items matching state products name
        const orderedItems = cart.map(c => {
          const prod = this.app.state.products.find(p => p.id === c.productId);
          return {
            productId: c.productId,
            name: prod?.name || "Premium Attire",
            price: c.price,
            quantity: c.quantity,
            size: c.size,
            color: c.color
          };
        });

        // Deduct inventory stocks from store products
        cart.forEach(c => {
          const prod = this.app.state.products.find(p => p.id === c.productId);
          if (prod) {
            prod.stock = Math.max(0, prod.stock - c.quantity);
          }
        });
        this.app.saveProductsToLocalStorage();

        // Generate Order Object
        const orderId = `RR-${new Date().getFullYear().toString().slice(2)}-${Math.floor(1000 + Math.random() * 9000)}`;
        const newOrder = {
          id: orderId,
          customerName: `${fname} ${lname}`,
          email,
          phone,
          shippingAddress: address,
          city,
          paymentMethod: payment,
          items: orderedItems,
          total,
          status: 'Stitching Checks', // Default progression
          date: new Date().toISOString().split('T')[0]
        };

        // Add to global state orders
        this.app.state.orders.push(newOrder);
        this.app.saveOrdersToLocalStorage();

        // Track and clear cart
        this.latestOrder = newOrder;
        this.orderPlaced = true;
        this.app.clearCart();
        
        this.app.showNotification("Order Placed Successfully!");
        this.app.updateDOM();
      });
    }

  }
}
export default Checkout;
