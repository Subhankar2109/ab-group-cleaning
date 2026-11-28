  // mobile menu
  const burger = document.getElementById('burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open'); burger.setAttribute('aria-expanded', false);
  }));

  // reveal on scroll
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 }) : null;
  document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  // enquiry -> WhatsApp
  document.getElementById('enquiry').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, d = Object.fromEntries(new FormData(f));
    if (!d.name.trim() || !d.phone.trim()) {
      (d.name.trim() ? f.phone : f.name).focus();
      f.reportValidity && f.reportValidity();
      return;
    }
    const lines = [
      'Hi AB Group, I would like a cleaning quote.',
      'Name: ' + d.name,
      'Phone: ' + d.phone,
      'Service: ' + d.service,
      d.area ? 'Area: ' + d.area : '',
      d.date ? 'Preferred date: ' + d.date : '',
      d.msg ? 'Details: ' + d.msg : ''
    ].filter(Boolean).join('\n');
    window.open('https://wa.me/917872313337?text=' + encodeURIComponent(lines), '_blank', 'noopener');
  });

  document.getElementById('yr').textContent = new Date().getFullYear();
