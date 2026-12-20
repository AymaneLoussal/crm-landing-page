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
