// ============================================================
// Shared site behaviour — used by both index.html and portfolio.html
// Every block below checks that its target elements exist before
// running, so this one file works safely on either page.
// ============================================================

// --- Reveal-on-scroll animation (homepage sections) ---
(function initReveal(){
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if ('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting){
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }
})();

// --- Contact form (homepage) ---
// There is no backend yet, so the form opens the visitor's email app with the
// message filled in. Swap this for a form service (Formspree, Web3Forms, etc.)
// when you want submissions to arrive without the visitor's mail client.
(function initContactForm(){
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const val = (id) => (document.getElementById(id) || {}).value || '';
    const subject = 'Enquiry: ' + val('topic');
    const body = 'Name: ' + val('name') + '\nEmail: ' + val('email') + '\n\n' + val('message');
    window.location.href = 'mailto:qnixxsolutions@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    const note = form.querySelector('.form-note');
    if (note) note.hidden = false;
  });
})();

// --- Portfolio media placeholders ---
// If a photo or video file hasn't been added yet at the expected
// path, this hides the broken image/video and reveals the
// dimension-labelled placeholder box behind it instead.
(function initMediaFallbacks(){
  const mediaEls = document.querySelectorAll('.media-img, .media-video');
  if (!mediaEls.length) return;

  mediaEls.forEach((el) => {
    el.addEventListener('error', () => el.classList.add('media-error'));
  });
})();

// --- Dark mode toggle ---
// The initial theme (saved choice, or system preference as a fallback)
// is already applied by a tiny inline script in <head> before this file
// even loads, so there's no flash of the wrong theme on page load.
// This block only handles what happens when the button is clicked.
(function initThemeToggle(){
  const btn = document.querySelector('.theme-toggle');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('qnixx-theme', next);
  });
})();

// --- Mobile menu ---
// Below 860px the link row is hidden by CSS; this button shows it as a panel.
(function initMobileMenu(){
  const btn = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!btn || !nav) return;
  const set = (open) => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  btn.addEventListener('click', () => set(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
})();
