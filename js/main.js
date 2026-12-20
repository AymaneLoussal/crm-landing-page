// ========== Mobile menu ==========
const navbar = document.querySelector('.navbar');
const menuToggle = document.querySelector('.menu-toggle');
const menuLinks = document.querySelectorAll('.nav-menu a');

// Open or close the menu when the burger button is clicked
menuToggle.addEventListener('click', () => {
  const isOpen = navbar.classList.toggle('open');

  // Tell screen readers if the menu is open or closed
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

// Close the menu after a link is clicked
menuLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navbar.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', false);
    menuToggle.setAttribute('aria-label', 'Open menu');
  });
});

// ========== Mixland list: click an item to make it active ==========
const mixlandItems = document.querySelectorAll('.mixland-item');

mixlandItems.forEach((item) => {
  item.addEventListener('click', () => {
    // remove "active" from every item, then add it to the clicked one
    mixlandItems.forEach((other) => other.classList.remove('active'));
    item.classList.add('active');
  });
});

// ========== Animations with GSAP ==========
// If the GSAP files did not load, the page still works without animations.
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();

  // Animations only run if the user did NOT ask for reduced motion
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // 1. Hero: elements come in one after the other when the page loads
    // paused: true = wait, it starts only when the fonts are ready (see below)
    const heroTimeline = gsap.timeline({
      paused: true,
      defaults: { duration: 0.8, ease: 'power3.out' },
    });

    heroTimeline
      .from('.navbar', { y: -20, opacity: 0 })
      .from('.hero-title', { y: 40, opacity: 0 }, '-=0.4')
      .from('.hero-text', { y: 30, opacity: 0 }, '-=0.5')
      .from('.hero-buttons', { y: 20, opacity: 0 }, '-=0.5')
      .from('.hero-image', { y: 60, opacity: 0 }, '-=0.4');

    // When the fonts are ready: start the hero animation, and recalculate
    // the scroll positions (the real fonts can change the height of the text)
    const fontsReady = window.fontsReady || Promise.resolve();

    fontsReady.then(() => {
      heroTimeline.play();
      ScrollTrigger.refresh();
    });

    // 2. Other sections: elements fade up when they appear on scroll
    const revealElements = [
      '.section-header',
      '.feature-card',
      '.mixland-item',
      '.mixland-image',
      '.products-image',
      '.products-text',
      '.stats-text',
      '.stats-img',
      '.price-card',
      '.testimonial-content',
      '.cta',
    ].join(', ');

    gsap.set(revealElements, { y: 40, opacity: 0 });

    ScrollTrigger.batch(revealElements, {
      start: 'top 85%', // when the top of the element reaches 85% of the screen
      once: true,       // play only the first time
      onEnter: (elements) => {
        gsap.to(elements, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          stagger: 0.15, // small delay between elements of the same row
          // remove GSAP's inline transform at the end, so CSS :hover transforms work again
          clearProps: 'transform',
        });
      },
    });

    // 3. Stats: numbers count up from 0
    document.querySelectorAll('.fact-number').forEach((number) => {
      const target = Number(number.dataset.target);
      const suffix = number.dataset.suffix;
      const counter = { value: 0 };

      gsap.to(counter, {
        value: target,
        duration: 2,
        ease: 'power1.out',
        scrollTrigger: { trigger: number, start: 'top 90%', once: true },
        onUpdate: () => {
          number.textContent = Math.round(counter.value) + suffix;
        },
      });
    });
  });
}
