// Page load animation
window.addEventListener('load', () => {
  document.querySelectorAll('.page-load').forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('visible');
    }, i * 300); // stagger delay
  });
});

// Scroll animations
const fadeElements = document.querySelectorAll('.fade-in, .contact-card');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

fadeElements.forEach(el => observer.observe(el));
