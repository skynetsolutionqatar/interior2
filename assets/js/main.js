// Interaction only: mobile nav, project filter and the enquiry form. Motion lives in motion.js.
(function () {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');

  function setNav(open) {
    nav.dataset.open = String(open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.querySelector('i').className = 'ph-light ' + (open ? 'ph-x' : 'ph-list');
  }

  toggle.addEventListener('click', () => setNav(nav.dataset.open !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.dataset.open === 'true') { setNav(false); toggle.focus(); }
  });

  // Projects page: filter by type; ?type=residential preselects one.
  const filter = document.getElementById('project-filter');
  if (filter) {
    const buttons = [...filter.querySelectorAll('[data-filter]')];
    const cards = [...document.querySelectorAll('#project-list > [data-type]')];
    const apply = (type) => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === type)));
      cards.forEach((c) => { c.hidden = type !== 'all' && c.dataset.type !== type; });
      const shown = cards.filter((c) => !c.hidden).length;
      document.getElementById('filter-status').textContent = shown + ' projects shown';
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    };
    filter.addEventListener('click', (e) => {
      const b = e.target.closest('[data-filter]');
      if (b) apply(b.dataset.filter);
    });
    const wanted = new URLSearchParams(location.search).get('type');
    if (buttons.some((b) => b.dataset.filter === wanted)) apply(wanted);
  }

  const form = document.getElementById('enquiry');
  if (!form) return;
  const status = document.getElementById('form-status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      status.textContent = 'Please fill in your name and an email or phone number.';
      form.reportValidity();
      return;
    }
    // No backend in v1: confirm locally.
    status.textContent = 'Thank you. We will be in touch to arrange your consultation.';
    form.reset();
  });
})();
