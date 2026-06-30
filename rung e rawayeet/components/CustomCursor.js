class CustomCursor {
  constructor() {
    this.dot = null;
    this.outline = null;
    this.init();
  }

  init() {
    // Inject cursor DOM elements if they don't exist
    if (!document.querySelector('.custom-cursor-dot')) {
      this.dot = document.createElement('div');
      this.dot.className = 'custom-cursor-dot';
      
      this.outline = document.createElement('div');
      this.outline.className = 'custom-cursor-outline';
      
      document.body.appendChild(this.dot);
      document.body.appendChild(this.outline);
    } else {
      this.dot = document.querySelector('.custom-cursor-dot');
      this.outline = document.querySelector('.custom-cursor-outline');
    }

    // Attach tracking
    document.addEventListener('mousemove', (e) => {
      const x = e.clientX;
      const y = e.clientY;

      // Update dot instantly
      this.dot.style.top = `${y}px`;
      this.dot.style.left = `${x}px`;

      // Pass variables for hover detail anchors (e.g. zoom text position)
      document.documentElement.style.setProperty('--cursor-x', `${x}px`);
      document.documentElement.style.setProperty('--cursor-y', `${y}px`);

      // Animate outline smoothly
      this.outline.animate({
        top: `${y}px`,
        left: `${x}px`
      }, { duration: 150, fill: 'forwards' });
    });

    this.addHoverListeners();
  }

  addHoverListeners() {
    const observer = new MutationObserver(() => {
      this.bindHoverables();
    });

    observer.observe(document.body, { childList: true, subtree: true });
    this.bindHoverables();
  }

  bindHoverables() {
    // Links, buttons, input fields, images, cart, dashboards
    const hoverables = document.querySelectorAll('a, button, input, select, textarea, .hover-target, [role="button"]');
    hoverables.forEach(elem => {
      if (elem.dataset.cursorBound) return;
      
      elem.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-hovering-link');
      });
      elem.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hovering-link');
      });
      
      elem.dataset.cursorBound = "true";
    });

    // Zoomable Image items
    const zoomables = document.querySelectorAll('.zoom-hover-target');
    zoomables.forEach(elem => {
      if (elem.dataset.cursorZoomBound) return;

      elem.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-zooming');
      });
      elem.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-zooming');
      });

      elem.dataset.cursorZoomBound = "true";
    });
  }
}

window.CustomCursor = CustomCursor;
