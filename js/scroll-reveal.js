/* Safar-e-Haram Scroll Reveal System
   Uses Intersection Observer for smooth, performant animations */

const ScrollReveal = {
  init() {
    // Create Intersection Observer for scroll reveal animations
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Stop observing after animation plays
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Select all elements that should be animated
    const revealElements = document.querySelectorAll(
      '.glass, .gallery-card, .package-card, .review-card, .agency-card, .detail-packages, .about-card, .faq-item, ' +
      'section > .container > h2, section > .container > p'
    );

    revealElements.forEach(el => {
      // Add scroll-reveal class if not already present
      if (!el.classList.contains('scroll-reveal')) {
        el.classList.add('scroll-reveal');
      }
      // Start observing
      observer.observe(el);
    });

    // Add staggered delays and left-to-right motion to cards
    document.querySelectorAll('.glass, .gallery-card, .package-card').forEach((el, idx) => {
      const staggerClass = `stagger-${(idx % 5) + 1}`;
      el.classList.add('scroll-reveal', 'slide-in-lr', staggerClass);
    });

    // Add reveal to section headings and paragraphs
    const sections = document.querySelectorAll('.section');
    sections.forEach((section) => {
      const heading = section.querySelector('h2, h3');
      if (heading) {
        heading.classList.add('scroll-reveal', 'fade-up');
      }
    });
  }
};

// Initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => ScrollReveal.init());
} else {
  ScrollReveal.init();
}
