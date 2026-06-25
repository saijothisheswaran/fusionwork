/**
 * Research & Development Section - Interactive Animations & Effects
 * Tesla-style white theme with smooth scroll reveals and hover animations
 */

class RDSection {
  constructor() {
    this.section = document.querySelector('.section-rd');
    this.cards = document.querySelectorAll('.rd-card');
    this.observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };
    this.init();
  }

  init() {
    this.setupScrollObserver();
    this.setupCardInteractions();
    this.enhanceAccessibility();
  }

  /**
   * Setup Intersection Observer for scroll reveal animations
   */
  setupScrollObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Add staggered delay for each card
          setTimeout(() => {
            entry.target.classList.add('reveal-visible');
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, index * 100);
          
          observer.unobserve(entry.target);
        }
      });
    }, this.observerOptions);

    this.cards.forEach((card) => {
      observer.observe(card);
    });
  }

  /**
   * Enhance card interactions with smooth hover effects
   */
  setupCardInteractions() {
    this.cards.forEach((card) => {
      // Hover effect with smooth transitions
      card.addEventListener('mouseenter', (e) => {
        this.addHoverGlow(card, e);
      });

      card.addEventListener('mousemove', (e) => {
        this.updateHoverGlow(card, e);
      });

      card.addEventListener('mouseleave', () => {
        this.removeHoverGlow(card);
      });

      // Click animation
      card.addEventListener('click', () => {
        this.triggerCardClick(card);
      });
    });
  }

  /**
   * Add glow effect on hover
   */
  addHoverGlow(card, event) {
    card.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
  }

  /**
   * Update glow position based on mouse movement
   */
  updateHoverGlow(card, event) {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  }

  /**
   * Remove glow effect
   */
  removeHoverGlow(card) {
    card.style.transition = '';
  }

  /**
   * Trigger subtle animation on card click
   */
  triggerCardClick(card) {
    card.style.transform = 'scale(0.98)';
    setTimeout(() => {
      card.style.transform = '';
    }, 100);
  }

  /**
   * Enhance accessibility features
   */
  enhanceAccessibility() {
    // Add keyboard navigation
    this.cards.forEach((card, index) => {
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'article');

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.triggerCardClick(card);
        }
      });
    });

    // Announce to screen readers
    const header = this.section.querySelector('.section-header h2');
    if (header) {
      header.setAttribute('role', 'heading');
      header.setAttribute('aria-level', '2');
    }
  }
}

/**
 * Smooth Scroll to Top Animation
 */
function smoothScrollToElement(element) {
  const elementPosition = element.getBoundingClientRect().top + window.scrollY;
  const offsetPosition = elementPosition - 100;

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth'
  });
}

/**
 * Initialize on DOM Ready
 */
document.addEventListener('DOMContentLoaded', () => {
  new RDSection();
});

/**
 * Reinitialize on dynamic content loading
 */
window.addEventListener('load', () => {
  // Additional initialization if needed
});

// Export for use in other modules if needed
if (typeof module !== 'undefined' && module.exports) {
  module.exports = RDSection;
}
