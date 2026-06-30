class Hero {
  constructor(app) {
    this.app = app;
    this.currentSlide = 0;
    this.slideInterval = null;
    this.isDraggingOver = false;
  }

  getSlides() {
    // Return custom slides if uploaded by user/admin, else defaults
    const stored = localStorage.getItem('hero_banners');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error("Failed to parse stored hero banners", e);
      }
    }

    return [
      {
        image: "./assets/hero_1.jpg",
        title: "Rung-e-Rewayaat",
        subtitle: "Where Tradition Meets Modern Elegance",
        tag: "Luxe Festive '26"
      },
      {
        image: "./assets/hero_2.jpg",
        title: "Sartorial Grace",
        subtitle: "Luxury Craftsmanship and Regal Silhouettes",
        tag: "Traditional Wear"
      },
      {
        image: "./assets/hero_3.jpg",
        title: "Modern Fusion",
        subtitle: "Minimalist Outfits Reimagined with Mughal Patterns",
        tag: "Contemporary Fit"
      }
    ];
  }

  saveSlides(slides) {
    localStorage.setItem('hero_banners', JSON.stringify(slides));
  }

  render() {
    const slides = this.getSlides();
    this.startAutoSlider(slides.length);

    return `
      <section class="hero-section ${this.isDraggingOver ? 'drag-over' : ''}" id="hero-slider-section">
        
        <!-- Drag & Drop Luxury Overlay Hint -->
        <div class="hero-drag-overlay">
          <div class="drag-overlay-inner">
            <span class="drag-icon">&#8681;</span>
            <h3>Drop Luxury Banners Here</h3>
            <p>Drag one or multiple JPG/PNG images to instantly update the slider</p>
          </div>
        </div>

        <!-- Slider Container -->
        <div class="hero-slides-container">
          ${slides.map((slide, index) => `
            <div class="hero-slide ${index === this.currentSlide ? 'active' : ''}" style="background-image: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url('${slide.image}');">
              <div class="hero-content">
                <span class="hero-tag animate-up">${slide.tag}</span>
                <h1 class="hero-title animate-up">${slide.title}</h1>
                <p class="hero-subtitle animate-up">${slide.subtitle}</p>
                <div class="hero-actions animate-up">
                  <a href="#collection" class="gold-btn">Shop Now</a>
                  <a href="#about" class="outline-btn" style="color: var(--white); border-color: var(--white);">Explore Story</a>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Carousel Indicators -->
        <div class="hero-indicators">
          ${slides.map((_, index) => `
            <button class="indicator-dot ${index === this.currentSlide ? 'active' : ''}" data-index="${index}" aria-label="Go to slide ${index + 1}"></button>
          `).join('')}
        </div>

        <!-- Slider Controls -->
        <button class="slider-arrow prev-arrow" id="slider-prev" aria-label="Previous Slide">&#10094;</button>
        <button class="slider-arrow next-arrow" id="slider-next" aria-label="Next Slide">&#10095;</button>

        <!-- Dynamic Slide Uploader Controls Widget for Admin / Power Users -->
        <div class="hero-uploader-panel">
          <label for="hero-file-input" class="upload-trigger-btn">
            <span>&#128247; Customize Slider Banners</span>
            <input type="file" id="hero-file-input" accept="image/*" multiple style="display: none;">
          </label>
          ${slides.length > 3 ? `<button class="reset-banners-btn" id="reset-banners-btn">Reset Defaults</button>` : ''}
        </div>
      </section>
    `;
  }

  startAutoSlider(length) {
    if (this.slideInterval) clearInterval(this.slideInterval);
    if (length <= 1) return;

    this.slideInterval = setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % length;
      this.updateSlideDOM();
    }, 6000);
  }

  updateSlideDOM() {
    const section = document.getElementById('hero-slider-section');
    if (!section) return;

    const slides = section.querySelectorAll('.hero-slide');
    const dots = section.querySelectorAll('.indicator-dot');

    slides.forEach((slide, idx) => {
      if (idx === this.currentSlide) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    dots.forEach((dot, idx) => {
      if (idx === this.currentSlide) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  attachEvents() {
    const section = document.getElementById('hero-slider-section');
    if (!section) return;

    const slides = this.getSlides();

    // Arrows
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        this.currentSlide = (this.currentSlide - 1 + slides.length) % slides.length;
        this.updateSlideDOM();
        this.startAutoSlider(slides.length);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.currentSlide = (this.currentSlide + 1) % slides.length;
        this.updateSlideDOM();
        this.startAutoSlider(slides.length);
      });
    }

    // Dots
    const dots = section.querySelectorAll('.indicator-dot');
    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        const index = parseInt(dot.dataset.index);
        this.currentSlide = index;
        this.updateSlideDOM();
        this.startAutoSlider(slides.length);
      });
    });

    // Reset button
    const resetBtn = document.getElementById('reset-banners-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        localStorage.removeItem('hero_banners');
        this.currentSlide = 0;
        this.app.showNotification("Default hero banners restored");
        this.app.updateDOM();
      });
    }

    // File input selection
    const fileInp = document.getElementById('hero-file-input');
    if (fileInp) {
      fileInp.addEventListener('change', (e) => {
        this.handleFiles(e.target.files);
      });
    }

    // Drag and Drop Listeners
    section.addEventListener('dragenter', (e) => {
      e.preventDefault();
      this.isDraggingOver = true;
      section.classList.add('drag-over');
    });

    section.addEventListener('dragover', (e) => {
      e.preventDefault();
      this.isDraggingOver = true;
      section.classList.add('drag-over');
    });

    section.addEventListener('dragleave', (e) => {
      e.preventDefault();
      // Only remove if leaving outer section boundary
      if (e.relatedTarget === null || !section.contains(e.relatedTarget)) {
        this.isDraggingOver = false;
        section.classList.remove('drag-over');
      }
    });

    section.addEventListener('drop', (e) => {
      e.preventDefault();
      this.isDraggingOver = false;
      section.classList.remove('drag-over');
      
      if (e.dataTransfer && e.dataTransfer.files) {
        this.handleFiles(e.dataTransfer.files);
      }
    });
  }

  handleFiles(files) {
    if (!files || files.length === 0) return;

    const loaders = Array.from(files).map(file => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          resolve({
            image: e.target.result,
            title: "Custom Lookbook",
            subtitle: file.name.replace(/\.[^/.]+$/, ""),
            tag: "Uploaded Collection"
          });
        };
        reader.readAsDataURL(file);
      });
    });

    Promise.all(loaders).then(newSlides => {
      const currentSlides = this.getSlides();
      // Append or replace? Let's append new ones to the list.
      const updated = [...currentSlides, ...newSlides];
      this.saveSlides(updated);
      this.currentSlide = currentSlides.length; // Jump to first new slide
      this.app.showNotification(`Successfully uploaded ${newSlides.length} new hero banners!`);
      this.app.updateDOM();
    });
  }
}

window.Hero = Hero;
