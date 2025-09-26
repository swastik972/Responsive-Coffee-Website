// Basic interactive behaviors: nav toggle, smooth scroll, dynamic year, simple form handling.

document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('nav-toggle');
  const navLinks = document.querySelectorAll('.nav-link');
  const yearEl = document.getElementById('year');

  // Show current year in footer
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Toggle mobile nav
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.classList.toggle('open');
  });

  // Close mobile nav when clicking a link and smooth scroll to section
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      // collapse nav on mobile
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.classList.remove('open');
      }
    });
  });

  // Simple form submit handler (no server)
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thanks! Your message was sent (demo).');
      form.reset();
    });
  }

  // Optional: add a small scroll reveal for sections
  const revealItems = document.querySelectorAll('.section, .hero');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(el => revealObserver.observe(el));
});
