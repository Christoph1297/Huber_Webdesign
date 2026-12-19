// HUBER WEBDESIGN – kleine Helfer. Alle Inhalte funktionieren auch ohne JavaScript.
(() => {
  // Mobiles Menü
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('navigation');
  if (toggle && nav) {
    const label = toggle.querySelector('.label');
    const setOpen = open => {
      nav.classList.toggle('open', open);
      document.body.classList.toggle('menu-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      toggle.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? 'Schließen' : 'Menü';
    };
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); toggle.focus(); } });
    matchMedia('(min-width: 861px)').addEventListener('change', e => { if (e.matches) setOpen(false); });
  }

  // Leistungslinks wählen die Anfrageart im Formular vor (?leistung=...)
  const select = document.getElementById('service');
  if (select) {
    const wanted = new URLSearchParams(location.search).get('leistung');
    if (wanted) [...select.options].forEach(o => { if (o.value === wanted) select.value = wanted; });
  }

  // Kontaktformular: öffnet einen E-Mail-Entwurf an office@huber-webdesign.com.
  // Es werden keine Daten an einen Server übertragen oder gespeichert.
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const d = new FormData(form);
      const subject = `Projektanfrage${d.get('service') ? ' – ' + d.get('service') : ''}`;
      const body = `Hallo Christoph,\n\n${d.get('message')}\n\n—\nName: ${d.get('name')}\nE-Mail: ${d.get('email')}\nTelefon: ${d.get('phone') || '–'}\nThema: ${d.get('service') || 'Noch offen'}\n`;
      document.getElementById('form-status').textContent = 'Dein E-Mail-Programm öffnet sich mit der fertigen Nachricht. Bitte dort noch auf „Senden“ tippen.';
      location.href = `mailto:office@huber-webdesign.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  // Jahr im Footer
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Dezentes Einblenden beim Scrollen
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
    }), { threshold: .1, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }
})();
