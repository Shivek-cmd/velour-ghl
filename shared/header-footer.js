// Header scroll effect
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
  });
}

// Active nav link based on current page
const currentPath = window.location.pathname;
const navLinksAll = document.querySelectorAll('.nav-link');

navLinksAll.forEach(link => {
  link.classList.remove('active');
  if (link.getAttribute('href') === currentPath) {
    link.classList.add('active');
  }
});
