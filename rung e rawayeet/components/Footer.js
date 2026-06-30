export class Footer {
  constructor(app) {
    this.app = app;
  }

  render() {
    return `
      <footer class="luxury-footer cultural-pattern-maroon">
        <div class="footer-container">
          
          <!-- Column 1: Brand Info -->
          <div class="footer-column brand-info-col">
            <span class="footer-logo">Rung-e-Rewayaat</span>
            <p class="footer-tagline">“Where Tradition Meets Modern Elegance”</p>
            <p class="footer-desc">Curating premium Pakistani luxury fashion since 1998. Preserving heritage crafts, hand-embroideries, and classic silhouettes for the modern global individual.</p>
            <div class="footer-social-links">
              <a href="#" class="social-icon" title="Follow on Instagram" aria-label="Instagram">&#128248;</a>
              <a href="#" class="social-icon" title="Follow on Facebook" aria-label="Facebook">&#128221;</a>
              <a href="#" class="social-icon" title="Follow on Pinterest" aria-label="Pinterest">&#128204;</a>
              <a href="#" class="social-icon" title="Contact on WhatsApp" aria-label="WhatsApp">&#128172;</a>
            </div>
          </div>

          <!-- Column 2: Quick Links -->
          <div class="footer-column links-col">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#">Home Page</a></li>
              <li><a href="#collection">Shop Catalogue</a></li>
              <li><a href="#collection?category=Traditional Wear">Traditional Collection</a></li>
              <li><a href="#collection?category=Modern Wear">Modern Wear</a></li>
              <li><a href="#collection?category=Accessories">Accessories</a></li>
              <li><a href="#about">Our Story</a></li>
              <li><a href="#admin" style="color: var(--royal-gold);">Admin Panel</a></li>
            </ul>
          </div>

          <!-- Column 3: Customer Care -->
          <div class="footer-column links-col">
            <h3>Customer Care</h3>
            <ul>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#wishlist">Your Wishlist</a></li>
              <li><a href="#account">Track Order</a></li>
              <li><a href="#about">Size Guidelines</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms &amp; Conditions</a></li>
            </ul>
          </div>

          <!-- Column 4: Newsletter -->
          <div class="footer-column newsletter-col">
            <h3>Newsletter</h3>
            <p>Subscribe to receive luxury lookbooks, seasonal launches, and private styling invitations.</p>
            
            <form id="footer-newsletter-form" class="footer-news-form">
              <div class="news-input-wrapper">
                <input type="email" id="news-email-field" placeholder="Enter your email" required>
                <button type="submit" class="news-submit-btn" aria-label="Subscribe">&#10142;</button>
              </div>
            </form>
            <div id="newsletter-status-msg" style="display: none; margin-top: 10px; color: var(--royal-gold); font-size: 0.8rem;"></div>
          </div>

        </div>

        <!-- Lower Bar -->
        <div class="footer-lower-bar">
          <p>&copy; ${new Date().getFullYear()} Rung-e-Rewayaat Luxury Fashion. All Rights Reserved. Crafted with love &bull; Designed in Pakistan.</p>
        </div>
      </footer>
    `;
  }

  attachEvents() {
    const newsForm = document.getElementById('footer-newsletter-form');
    const statusMsg = document.getElementById('newsletter-status-msg');
    
    if (newsForm && statusMsg) {
      newsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('news-email-field').value;
        newsForm.reset();
        
        statusMsg.innerText = "Thank you! You are now subscribed to Rung-e-Rewayaat exclusives.";
        statusMsg.style.display = 'block';

        this.app.showNotification("Subscribed to newsletter!");
        
        setTimeout(() => {
          statusMsg.style.display = 'none';
        }, 5000);
      });
    }
  }
}
export default Footer;
