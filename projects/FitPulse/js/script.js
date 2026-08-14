// =========================================
// Contact form interaction
// =========================================
const form = document.querySelector('.contact-form');

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = form.querySelector('input[type="text"]').value.trim();

    if (!name) {
      alert('Please enter your name.');
      return;
    }

    form.innerHTML = `<p style="font-weight:600;">Thanks, ${name}! We'll call you within one business day.</p>`;
  });
}

// =========================================
// Highlight active nav link on scroll
// =========================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav a');

window.addEventListener('scroll', function () {
  let current = '';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.style.color = link.getAttribute('href') === `#${current}` ? '#EF476F' : '';
  });
});