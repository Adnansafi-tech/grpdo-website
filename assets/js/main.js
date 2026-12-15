(() => {
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav__toggle');

  // Sticky nav style
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.nav__links a').forEach(a =>
    a.addEventListener('click', () => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', false); }));

  // Active section link
  const links = [...document.querySelectorAll('.nav__links a')];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

  // Reveal on scroll
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 80 + 'ms';
    io.observe(el);
  });

  // Animated counters
  const counters = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '';
      const t0 = performance.now(), dur = 1600;
      const tick = t => {
        const p = Math.min((t - t0) / dur, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
        el.textContent = v + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counters.unobserve(el);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('[data-count]').forEach(el => counters.observe(el));

  // Gallery
  const photos = [
    ['conference-hall', 'peace', 'Conference on strengthening mediation in peacebuilding'],
    ['election2', 'elections', 'Observing a local election'],
    ['edu-class1', 'education', 'Youth training session'],
    ['csweek2', 'civil', 'National Civil Society Week'],
    ['team-awards', 'education', 'Participants receiving certificates'],
    ['women3', 'women', 'Signing for an end to forced marriage'],
    ['dialogue2', 'peace', 'Policy roundtable'],
    ['csweek4', 'civil', 'National Civil Society Week'],
    ['election1', 'elections', 'Ballot box at a community election'],
    ['edu-class2', 'women', 'Young Afghan women in training'],
    ['dialogue3', 'peace', 'Workshop session'],
    ['election3', 'elections', 'Election day monitoring'],
    ['peace5', 'peace', 'Joint civil society gathering'],
    ['meeting2', 'education', 'Capacity-building training'],
    ['dialogue1', 'peace', 'Stakeholder consultation'],
    ['hero', 'civil', 'Community members and partners'],
    ['election6', 'elections', 'Election coordination meeting'],
    ['dialogue4', 'education', 'Roundtable discussion'],
    ['peace2', 'peace', 'Civil society working session'],
    ['csweek1', 'civil', 'Afghanistan National Civil Society Week'],
  ];
  const grid = document.getElementById('masonry');
  let visible = [];
  const render = filter => {
    visible = photos.filter(p => filter === 'all' || p[1] === filter);
    grid.innerHTML = visible.map(([f, , c], i) =>
      `<figure data-i="${i}" style="animation-delay:${(i % 8) * 50}ms"><img src="assets/img/${f}.jpg" alt="${c}" loading="lazy"><figcaption>${c}</figcaption></figure>`).join('');
  };
  render('all');
  document.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(x => x.classList.toggle('is-active', x === b));
    render(b.dataset.filter);
  }));

  // Lightbox
  const lb = document.getElementById('lightbox'), lbImg = lb.querySelector('img');
  let cur = 0;
  const show = i => { cur = (i + visible.length) % visible.length; lbImg.src = `assets/img/${visible[cur][0]}.jpg`; lbImg.alt = visible[cur][2]; };
  const close = () => { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); };
  grid.addEventListener('click', e => {
    const fig = e.target.closest('figure'); if (!fig) return;
    show(+fig.dataset.i); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
  });
  lb.querySelector('.lightbox__close').onclick = close;
  lb.querySelector('.lightbox__prev').onclick = () => show(cur - 1);
  lb.querySelector('.lightbox__next').onclick = () => show(cur + 1);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });

  // Projects
  const projects = [
    { img: 'women3', tag: "Women's Rights", name: 'One Million Signatures campaign', place: 'Kabul and provinces', year: '2016',
      goal: 'Have violence against women and forced marriage (baad) recognised as crimes in Afghan law.',
      progress: 'Launched nationally with civil society and international organisations, with public signing events.' },
    { img: 'edu-class1', tag: "Girls' Education", name: 'My Education, My Right', place: 'Kabul', year: '2019',
      goal: 'Put the right to education, including for girls, at the top of the national agenda.',
      progress: 'National conference with 70+ national and international organisations and government; joint position paper.' },
    { img: 'team-awards', tag: 'Education', name: 'National essay competition', place: 'Kabul', year: 'International Day Against Drug Abuse',
      goal: 'Give young women and men a platform to write about drug abuse and its impact on their communities.',
      progress: 'Hundreds of essays received; the top ten were judged by academics, writers and rights activists.' },
    { img: 'peace5', tag: 'Peace', name: 'Inclusive peace consultation', place: 'Kabul', year: '2020',
      goal: 'Make sure every community, including minorities, is heard in the peace process.',
      progress: '130 representatives from across the provinces met for three days; recommendations published.' },
    { img: 'conference-hall', tag: 'Peace', name: 'Mediation in peacebuilding conference', place: 'Kabul', year: '2019',
      goal: 'Strengthen the role of mediation and civil society in building peace.',
      progress: 'Conference with experts and activists; panel on the role of civil society in mediation.' },
    { img: 'election2', tag: 'Civic participation', name: 'Election observation', place: 'Nationwide', year: '2018 – 2020',
      goal: 'Support transparent elections and encourage women and men to take part.',
      progress: 'Founding member of the Civil Society Election Coordination Group; officially accredited observers.' },
  ];
  document.getElementById('projectGrid').innerHTML = projects.map(p => `
    <article class="pcard reveal is-in">
      <div class="pcard__img"><img src="assets/img/${p.img}.jpg" alt="${p.name}" loading="lazy"><span class="tag">${p.tag}</span></div>
      <div class="pcard__body">
        <h3>${p.name}</h3>
        <dl>
          <div><dt>Location</dt><dd>${p.place}</dd></div>
          <div><dt>When</dt><dd>${p.year}</dd></div>
          <div><dt>Goal</dt><dd>${p.goal}</dd></div>
          <div><dt>Progress</dt><dd>${p.progress}</dd></div>
        </dl>
      </div>
    </article>`).join('');

  // Forms -> email app
  const mail = (subject, body) => {
    location.href = `mailto:info@grpdo.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(e.target);
    mail(d.get('subject'), `${d.get('message')}\n\n— ${d.get('name')} (${d.get('email')})`);
  });
  document.getElementById('volunteerForm').addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(e.target);
    mail(`Volunteer request: ${d.get('area')}`,
      `Name: ${d.get('name')}\nEmail: ${d.get('email')}\nPhone: ${d.get('phone') || '-'}\nArea of interest: ${d.get('area')}\n\n${d.get('message')}`);
  });
  document.getElementById('subscribeForm').addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(e.target);
    mail('Subscribe to Green Roots news', `Please add ${d.get('email')} to the Green Roots news list.`);
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
