// Scroll reveals, the screenshot tabs, and the email links (built here so the address is not plain in the HTML).
(() => {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('in');
      // Stagger cards in the same row a little.
      io.unobserve(e.target);
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach((el, i) => {
    if (el.classList.contains('card') || el.classList.contains('guide')) el.style.transitionDelay = `${(i % 4) * 70}ms`;
    io.observe(el);
  });
  // The 100 spots pop in one by one when the offer scrolls into view.
  const early = document.querySelector('.early-card');
  if (early) {
    early.querySelectorAll('.spots i').forEach((s, i) => { s.style.animationDelay = `${150 + i * 14}ms`; });
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { early.classList.add('in'); o.disconnect(); } }, { threshold: 0.3 }).observe(early);
  }

  // Screenshot tabs (and a slow automatic tour until someone clicks).
  const shots = {
    connections: ['connections.jpg', 'Connect your code and every place your builds go, from one screen.'],
    'add-app': ['add-app.jpg', 'Add an app from GitHub, Bitbucket or a folder on your Mac.'],
    'start-build': ['start-build.jpg', 'One button: Build Latest. Arena checks everything first.'],
    editor: ['editor.jpg', 'Build settings in tabs. Developer options stay hidden until you need them.'],
    'mac-check': ['mac-check.jpg', 'Arena checks your Mac and shows how to install anything missing.'],
  };
  const img = document.getElementById('shot');
  const caption = document.getElementById('caption');
  const tabs = [...document.querySelectorAll('.tab')];
  let auto = true;
  const show = (key) => {
    tabs.forEach((t) => t.classList.toggle('active', t.dataset.shot === key));
    img.classList.add('swap');
    setTimeout(() => {
      img.src = `assets/img/${shots[key][0]}`;
      img.alt = shots[key][1];
      caption.textContent = shots[key][1];
      img.onload = () => img.classList.remove('swap');
    }, 250);
  };
  Object.values(shots).forEach(([f]) => { const p = new Image(); p.src = `assets/img/${f}`; });
  tabs.forEach((t) => t.addEventListener('click', () => { auto = false; show(t.dataset.shot); }));
  let n = 0;
  setInterval(() => { if (!auto || document.hidden) return; n = (n + 1) % tabs.length; show(tabs[n].dataset.shot); }, 5000);

  // Email: support, and a ready-to-send request for one of the 100 free spots.
  const to = ['farhanalidev1', 'gmail.com'].join('@');
  const support = document.getElementById('support-mail');
  support.href = `mailto:${to}?subject=${encodeURIComponent('Arena support')}`;
  const body = [
    'Hi, I would like one of the 100 free Arena spots. I am happy to share feedback.', '',
    'Name:', 'Company or team (optional):',
    'My apps are built with (Flutter / React Native / Expo / native Android / native iOS):',
    'Platforms (Android, iOS or both):',
    'Mac model and macOS version:',
    'Where builds should go (Slack, Firebase, TestFlight, Google Play):',
  ].join('\n');
  document.querySelectorAll('#claim, a[href="#early"].btn-small').forEach((a) => {
    if (a.id === 'claim') a.href = `mailto:${to}?subject=${encodeURIComponent('Arena early access: free spot')}&body=${encodeURIComponent(body)}`;
  });
})();
