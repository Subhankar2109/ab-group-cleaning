  // mobile menu
  const burger = document.getElementById('burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open'); burger.setAttribute('aria-expanded', false);
  }));

  // reveal on scroll (with fallbacks so content can never stay hidden)
  const reveals = [...document.querySelectorAll('.reveal')];
  const show = el => el.classList.add('in');
  reveals.filter(el => el.getBoundingClientRect().top < innerHeight).forEach(show);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
    }), { threshold: .12 });
    reveals.forEach(el => io.observe(el));
  } else reveals.forEach(show);
  setTimeout(() => reveals.forEach(show), 2500);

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
