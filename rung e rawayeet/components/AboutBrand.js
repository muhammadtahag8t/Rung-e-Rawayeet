export class AboutBrand {
  static renderStory() {
    return `
      <section class="about-brand-section section-padding fade-in-section" id="story-section">
        <div class="about-split-grid">
          <div class="about-image-column cultural-pattern-bg">
            <div class="luxury-frame">
              <!-- Generate a beautiful fashion model with image generator or mock path -->
              <img src="./assets/about_story.jpg" alt="Rung-e-Rewayaat Heritage Craftsmanship" class="about-hero-img">
            </div>
          </div>
          <div class="about-text-column">
            <span class="about-tag">Since 1998</span>
            <h2>Weaving Heritage into Modern Elegance</h2>
            <p class="about-lead">Rung-e-Rewayaat was born from a singular vision: to preserve the dying crafts of traditional Pakistani weavers and tailors, translating their heritage skills into contemporary luxury fashion.</p>
            <p>Every piece in our collections tells a story of identity. Our artisans spend weeks hand-crafting intricate zardozi, hand-block prints, and delicate needle tilla works onto premium silks, handwoven cottons, and rich velvets. By merging historical Mughal aesthetic principles with modern minimal cuts, we create premium, timeless attire for the modern global individual.</p>
            <div class="about-features">
              <div class="feat-item">
                <strong>100% Hand-Crafted</strong>
                <p>Authentic craftsmanship by local heritage tailors.</p>
              </div>
              <div class="feat-item">
                <strong>Artisanal Revival</strong>
                <p>Sustaining local artisan families across Punjab &amp; Sindh.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  static renderGallery() {
    return `
      <section class="gallery-section section-padding fade-in-section" id="gallery-section">
        <div class="section-header">
          <h2>The Atelier Lookbook</h2>
          <p>Captured moments of elegance, style, and luxury</p>
        </div>
        <div class="gallery-grid">
          <div class="gallery-item large-item zoom-hover-target">
            <img src="./assets/gallery_1.jpg" alt="Festive Velvet collection" loading="lazy">
            <div class="gallery-hover-info">
              <h4>Festive Velvet Suite</h4>
              <span>Luxe Collection '26</span>
            </div>
          </div>
          <div class="gallery-item zoom-hover-target">
            <img src="./assets/gallery_2.jpg" alt="Traditional Kurta block print" loading="lazy">
            <div class="gallery-hover-info">
              <h4>Artisanal Block Prints</h4>
              <span>Traditional Wear</span>
            </div>
          </div>
          <div class="gallery-item zoom-hover-target">
            <img src="./assets/gallery_3.jpg" alt="Silk Peshwas details" loading="lazy">
            <div class="gallery-hover-info">
              <h4>Mughal Silhouette Peshwas</h4>
              <span>Silk Edit</span>
            </div>
          </div>
          <div class="gallery-item zoom-hover-target">
            <img src="./assets/gallery_4.jpg" alt="Contemporary gold jewellery" loading="lazy">
            <div class="gallery-hover-info">
              <h4>Royal Jhumkas &amp; Chokers</h4>
              <span>Accessories</span>
            </div>
          </div>
          <div class="gallery-item zoom-hover-target">
            <img src="./assets/gallery_5.jpg" alt="Customer styling post" loading="lazy">
            <div class="gallery-hover-info">
              <h4>Handmade Leather Khussa</h4>
              <span>Footwear Collection</span>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  static renderTestimonials() {
    const reviews = [
      {
        name: "Zahra Hashmi",
        city: "Lahore",
        comment: "I ordered the Shahzadi Crimson Anarkali for my brother's wedding and I was absolutely blown away. The weight of the embroidery, the fit, and the fabric quality are equivalent to high-end designer labels charging triple the price!",
        rating: 5,
        img: "./assets/client_1.jpg"
      },
      {
        name: "Fatima Bilal",
        city: "Karachi",
        comment: "The Velvet Blazer is a masterpiece. It bridges modern styling with Eastern buttons so beautifully. The packaging felt extremely premium, and shipping was completed in just 2 days. Highly recommended!",
        rating: 5,
        img: "./assets/client_2.jpg"
      },
      {
        name: "Hamza Abbasi",
        city: "Islamabad",
        comment: "Outstanding Zari Kurta set. The linen is breathable and extremely premium. I'm highly impressed by the customer service, they helped me pick the right shoulder sizing via WhatsApp.",
        rating: 5,
        img: "./assets/client_3.jpg"
      }
    ];

    return `
      <section class="testimonials-section section-padding cultural-pattern-bg fade-in-section" id="testimonials-section">
        <div class="section-header">
          <h2>Customer Testimonials</h2>
          <p>Hear from our global Rung-e-Rewayaat family</p>
        </div>

        <div class="testimonials-slider-wrapper">
          <div class="testimonials-track" id="testimonials-track">
            ${reviews.map((rev, idx) => `
              <div class="testimonial-slide">
                <div class="testimonial-card">
                  <div class="client-avatar">
                    <img src="${rev.img}" alt="${rev.name}">
                  </div>
                  <div class="client-rating">
                    ${'&#9733;'.repeat(rev.rating)}
                  </div>
                  <p class="client-quote">"${rev.comment}"</p>
                  <h4 class="client-name">${rev.name}</h4>
                  <span class="client-city">${rev.city}, PK</span>
                </div>
              </div>
            `).join('')}
          </div>
          
          <div class="testimonials-controls">
            <button class="slider-dot active" data-slide="0"></button>
            <button class="slider-dot" data-slide="1"></button>
            <button class="slider-dot" data-slide="2"></button>
          </div>
        </div>
      </section>
    `;
  }

  static attachEvents() {
    // Slider pagination buttons
    const track = document.getElementById('testimonials-track');
    const dots = document.querySelectorAll('.testimonials-controls .slider-dot');
    
    if (track && dots.length > 0) {
      dots.forEach(dot => {
        dot.addEventListener('click', () => {
          const slideIdx = parseInt(dot.dataset.slide);
          
          // Reset dots
          dots.forEach(d => d.classList.remove('active'));
          dot.classList.add('active');

          // Translate track
          const translateAmt = -slideIdx * 100;
          track.style.transform = `translateX(${translateAmt}%)`;
        });
      });
    }
  }
}
export default AboutBrand;
