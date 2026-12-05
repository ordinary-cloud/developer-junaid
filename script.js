(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const stored = localStorage.getItem('junaid-portfolio-theme');
  if (stored === 'light' || stored === 'dark') root.dataset.theme = stored;
  const syncTheme = () => {
    const light = root.dataset.theme === 'light';
    toggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    toggle.title = light ? 'Switch to dark mode' : 'Switch to light mode';
    themeMeta.content = light ? '#f1f0e8' : '#101311';
  };
  syncTheme();
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('junaid-portfolio-theme', root.dataset.theme);
    syncTheme();
  });

  const menuButton = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  menuButton.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));

  document.querySelectorAll('.service-card').forEach(card => card.addEventListener('click', () => {
    const wasOpen = card.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.service-card').forEach(item => item.setAttribute('aria-expanded', 'false'));
    if (!wasOpen) card.setAttribute('aria-expanded', 'true');
  }));

  const revealTargets = document.querySelectorAll('.section-index, .statement-big, .statement-note, .services-intro, .service-card, .mindset-layout, .contact-main, .contact-bottom');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), {threshold: .12, rootMargin: '0px 0px -35px 0px'});
    revealTargets.forEach(el => { el.classList.add('reveal-in'); observer.observe(el); });
  } else revealTargets.forEach(el => el.classList.add('is-visible'));


})();
