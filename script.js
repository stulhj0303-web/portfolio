// =====================================
// Portfolio Interactions (Vanilla JS)
// =====================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. Mobile menu toggle ---------- */
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // close menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  /* ---------- 2. Scroll fade-in (Intersection Observer) ---------- */
  const fadeTargets = document.querySelectorAll('.fade-section');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');

        // stagger child cards inside the section, if any
        const cards = entry.target.querySelectorAll(
          '.project-card, .stack-badge'
        );
        cards.forEach((card, index) => {
          card.style.transitionDelay = `${index * 70}ms`;
        });

        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeTargets.forEach((target) => observer.observe(target));

  /* ---------- 3. Active nav link highlight on scroll ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('header nav a[href^="#"]');

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle(
              'text-brown-500',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((section) => navObserver.observe(section));

});
