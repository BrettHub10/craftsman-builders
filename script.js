// =============================================
//  Craftsman Builders LLC — script.js
// =============================================

// ---------- Site configuration ----------
// Fill these in once the accounts exist. Anything left blank is simply skipped,
// so the site keeps working before setup is finished.
const CONFIG = {
  // Web3Forms access key (free at https://web3forms.com — enter info@craftsmanbuildersllc.com,
  // the key is emailed to that inbox). It is safe to publish; it only allows sending to that inbox.
  // Until it's set, the form falls back to opening the visitor's email app.
  web3formsKey: 'b1e9f088-094d-4c9f-906a-64484b34f9f8',
  // Google Analytics 4 measurement ID, e.g. 'G-XXXXXXXXXX'
  ga4Id: 'G-BPSR831K0R',
  // Google Ads conversion tag, e.g. 'AW-123456789', plus the conversion labels
  // for each action (from Google Ads > Goals > Conversions).
  adsId: '',
  adsLeadLabel: '',   // form submitted
  adsCallLabel: '',   // phone number clicked
};

// ---------- Analytics (GA4 + Google Ads) ----------
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }

(function loadGoogleTag() {
  const primary = CONFIG.ga4Id || CONFIG.adsId;
  if (!primary) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${primary}`;
  document.head.appendChild(s);
  gtag('js', new Date());
  if (CONFIG.ga4Id) gtag('config', CONFIG.ga4Id);
  if (CONFIG.adsId) gtag('config', CONFIG.adsId);
})();

function track(eventName, params = {}) {
  gtag('event', eventName, params);
  const label = eventName === 'generate_lead' ? CONFIG.adsLeadLabel
              : eventName === 'phone_click'   ? CONFIG.adsCallLabel : '';
  if (CONFIG.adsId && label) gtag('event', 'conversion', { send_to: `${CONFIG.adsId}/${label}` });
}

document.querySelectorAll('[data-track]').forEach(el => {
  el.addEventListener('click', () => track(el.dataset.track, { link_url: el.getAttribute('href') }));
});

// ---------- Footer year ----------
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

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
const statusEl = document.getElementById('form-status');
if (form) { // service pages have no form
const submitBtn = form.querySelector('.form-submit');

function showStatus(kind, msg) {
  statusEl.className = `form-status ${kind}`;
  statusEl.textContent = msg;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name    = form.querySelector('[name="name"]').value.trim();
  const phone   = form.querySelector('[name="phone"]').value.trim();
  const email   = form.querySelector('[name="email"]').value.trim();
  const project = form.querySelector('[name="project"]').value;
  const message = form.querySelector('[name="message"]').value.trim();

  if (!name || !email || !message) {
    showStatus('err', 'Please fill in your name, email, and a short description of your project.');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showStatus('err', 'Please enter a valid email address.');
    return;
  }
  if (form.querySelector('[name="botcheck"]').value) return; // spam bot

  const subject = `Estimate Request — ${project || 'General Inquiry'} — ${name}`;

  // Fallback until a form backend is configured: open the visitor's email app.
  if (!CONFIG.web3formsKey) {
    const body = `Name: ${name}\nPhone: ${phone || 'Not provided'}\nEmail: ${email}\nProject Type: ${project || 'Not specified'}\n\nMessage:\n${message}`;
    track('generate_lead', { method: 'mailto', project_type: project || 'unspecified' });
    window.location.href = `mailto:info@craftsmanbuildersllc.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending…';
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: CONFIG.web3formsKey,
        subject,
        from_name: 'Craftsman Builders Website',
        replyto: email,
        name, email,
        phone: phone || 'Not provided',
        project_type: project || 'Not specified',
        message,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.message || 'Send failed');
    track('generate_lead', { method: 'form', project_type: project || 'unspecified' });
    form.reset();
    const thanks = document.getElementById('thanks');
    document.getElementById('thanks-name').textContent = `, ${name.split(' ')[0]}`;
    form.hidden = true;
    thanks.hidden = false;
    thanks.focus({ preventScroll: true });
    thanks.scrollIntoView({ block: 'center' });
  } catch (err) {
    showStatus('err', 'Sorry — something went wrong sending your request. Please call (603) 235-9189 or email info@craftsmanbuildersllc.com.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send My Request';
  }
});
}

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
