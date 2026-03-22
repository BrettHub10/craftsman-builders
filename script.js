// =============================================
//  Craftsman Builders LLC — script.js
// =============================================

// ---------- Navbar scroll shadow ----------
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ---------- Hamburger menu ----------
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('mobile-open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('mobile-open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('mobile-open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  }
});

// ---------- Contact form ----------
const form = document.getElementById('contact-form');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = form.querySelector('[name="name"]').value.trim();
  const phone   = form.querySelector('[name="phone"]').value.trim();
  const email   = form.querySelector('[name="email"]').value.trim();
  const project = form.querySelector('[name="project"]').value;
  const message = form.querySelector('[name="message"]').value.trim();

  // Basic validation
  if (!name || !email || !message) {
    alert('Please fill in your name, email, and message.');
    return;
  }

  const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRx.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  // Build mailto
  const subject = encodeURIComponent(`Estimate Request — ${project || 'General Inquiry'}`);
  const body = encodeURIComponent(
`Name: ${name}
Phone: ${phone || 'Not provided'}
Email: ${email}
Project Type: ${project || 'Not specified'}

Message:
${message}`
  );

  window.location.href = `mailto:info@craftsmanbuildersllc.com?subject=${subject}&body=${body}`;
});

// ---------- Animate on scroll (simple IntersectionObserver) ----------
const observerOpts = { threshold: 0.12 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOpts);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
