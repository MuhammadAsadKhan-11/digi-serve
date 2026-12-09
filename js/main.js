/* =========================================================
   DigiServe — Global interactions & animations
   ========================================================= */
(function () {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Preloader ---------- */
  const pre = $('#preloader');
  const hidePre = () => { if (pre) { pre.classList.add('hide'); document.body.classList.remove('loading'); } };
  window.addEventListener('load', () => setTimeout(hidePre, 500));
  setTimeout(hidePre, 3500); // safety

  /* ---------- Header / progress / back-to-top ---------- */
  const header = $('.site-header');
  const prog = $('#scroll-progress');
  const toTop = $('.to-top');
  const ring = toTop ? $('svg.ring circle.fg', toTop) : null;
  const C = 2 * Math.PI * 23;
  if (ring) { ring.style.strokeDasharray = C; ring.style.strokeDashoffset = C; }
  const onScroll = () => {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - innerHeight;
    const p = h > 0 ? y / h : 0;
    if (header) header.classList.toggle('scrolled', y > 30);
    if (prog) prog.style.width = (p * 100) + '%';
    if (toTop) toTop.classList.toggle('show', y > 500);
    if (ring) ring.style.strokeDashoffset = C - p * C;
    // active nav link
    $$('section[id]').forEach(sec => {
      const r = sec.getBoundingClientRect();
      if (r.top <= 140 && r.bottom > 140) {
        $$('.nav-menu > li > a[data-sec]').forEach(a => a.classList.toggle('active', a.dataset.sec === sec.id));
      }
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Mobile menu ---------- */
  const burger = $('.hamburger'), mm = $('.mobile-menu'), ov = $('.overlay');
  const setMenu = (open) => {
    if (!burger) return;
    burger.classList.toggle('open', open); mm.classList.toggle('open', open); ov.classList.toggle('show', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  if (burger) {
    burger.addEventListener('click', () => setMenu(!mm.classList.contains('open')));
    ov.addEventListener('click', () => setMenu(false));
    $$('a', mm).forEach(a => a.addEventListener('click', () => setMenu(false)));
    const close = $('.mm-close', mm); if (close) close.addEventListener('click', () => setMenu(false));
  }

  /* ---------- Cursor glow ---------- */
  const glow = $('#cursor-glow');
  if (glow && !reduce) {
    let tx = -500, ty = -500, cx = tx, cy = ty;
    window.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; });
    (function loop() { cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12; glow.style.left = cx + 'px'; glow.style.top = cy + 'px'; requestAnimationFrame(loop); })();
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$('[data-reveal]');
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const d = parseInt(el.dataset.delay || 0, 10);
        setTimeout(() => el.classList.add('in'), d);
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  }

  /* ---------- Generic "in view" trigger (counters, bars, process) ---------- */
  const onView = (els, cb, th = 0.4) => {
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) { els.forEach(cb); return; }
    const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { cb(e.target); o.unobserve(e.target); } }), { threshold: th });
    els.forEach(el => o.observe(el));
  };
  onView($$('[data-count]'), el => {
    const end = parseFloat(el.dataset.count), suf = el.dataset.suffix || '', dur = 2000;
    if (reduce) { el.textContent = end + suf; return; }
    const t0 = performance.now();
    (function tick(t) {
      const k = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - k, 4);
      el.textContent = Math.round(end * e) + suf;
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  });
  onView($$('.pbar i[data-w]'), el => { el.style.width = el.dataset.w + '%'; });
  onView($$('.process'), el => el.classList.add('in'), 0.3);

  /* ---------- Typing effect ---------- */
  const typed = $('.typed');
  if (typed) {
    const words = JSON.parse(typed.dataset.words || '[]');
    let wi = 0, ci = 0, del = false;
    if (reduce) { typed.textContent = words[0] || ''; }
    else (function type() {
      const w = words[wi];
      typed.textContent = w.slice(0, ci);
      if (!del && ci < w.length) { ci++; setTimeout(type, 85); }
      else if (!del && ci === w.length) { del = true; setTimeout(type, 1700); }
      else if (del && ci > 0) { ci--; setTimeout(type, 40); }
      else { del = false; wi = (wi + 1) % words.length; setTimeout(type, 300); }
    })();
  }

  /* ---------- Hero background slider ---------- */
  const slides = $$('.hero-slide'), dotsWrap = $('.slider-dots'), cap = $('.slide-caption b');
  if (slides.length) {
    let cur = 0, timer;
    const dots = slides.map((s, i) => {
      const b = document.createElement('button');
      b.setAttribute('aria-label', 'Slide ' + (i + 1));
      b.addEventListener('click', () => go(i));
      dotsWrap && dotsWrap.appendChild(b);
      return b;
    });
    const go = (i) => {
      slides[cur].classList.remove('active'); dots[cur].classList.remove('active');
      cur = i;
      slides[cur].classList.add('active');
      void dots[cur].offsetWidth; dots[cur].classList.add('active');
      if (cap) cap.textContent = slides[cur].dataset.label || '';
      clearTimeout(timer); timer = setTimeout(() => go((cur + 1) % slides.length), 6000);
    };
    go(0);
  }

  /* ---------- Particles network ---------- */
  const cvs = $('#particles');
  if (cvs && !reduce) {
    const ctx = cvs.getContext('2d');
    let W, H, pts = [], mouse = { x: -999, y: -999 };
    const resize = () => {
      W = cvs.width = cvs.offsetWidth * devicePixelRatio; H = cvs.height = cvs.offsetHeight * devicePixelRatio;
      const n = Math.min(90, Math.floor((cvs.offsetWidth * cvs.offsetHeight) / 16000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4 * devicePixelRatio, vy: (Math.random() - .5) * .4 * devicePixelRatio, r: (Math.random() * 1.6 + .6) * devicePixelRatio }));
    };
    resize(); window.addEventListener('resize', resize);
    cvs.parentElement.addEventListener('mousemove', e => { const r = cvs.getBoundingClientRect(); mouse.x = (e.clientX - r.left) * devicePixelRatio; mouse.y = (e.clientY - r.top) * devicePixelRatio; });
    cvs.parentElement.addEventListener('mouseleave', () => { mouse.x = mouse.y = -999; });
    const maxD = 130 * devicePixelRatio;
    (function draw() {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        const dxm = p.x - mouse.x, dym = p.y - mouse.y, dm = Math.hypot(dxm, dym);
        if (dm < 150 * devicePixelRatio) { p.x += dxm / dm * 1.2; p.y += dym / dm * 1.2; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fillStyle = i % 3 ? 'rgba(62,141,255,0.8)' : 'rgba(47,230,166,0.8)'; ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < maxD) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.strokeStyle = 'rgba(62,141,255,' + (0.18 * (1 - d / maxD)) + ')'; ctx.lineWidth = devicePixelRatio * .8; ctx.stroke(); }
        }
      }
      requestAnimationFrame(draw);
    })();
  }

  /* ---------- Card spotlight + tilt ---------- */
  $$('.svc-card, [data-tilt]').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty('--mx', x + 'px'); card.style.setProperty('--my', y + 'px');
      if (reduce || matchMedia('(hover:none)').matches) return;
      const rx = ((y / r.height) - .5) * -8, ry = ((x / r.width) - .5) * 8;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  /* ---------- Magnetic buttons ---------- */
  if (!reduce) $$('.btn-primary, .magnetic').forEach(b => {
    b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px, ${(e.clientY - r.top - r.height / 2) * .25 - 3}px)`; });
    b.addEventListener('mouseleave', () => { b.style.transform = ''; });
  });

  /* ---------- Portfolio filter ---------- */
  const fBtns = $$('.filters button');
  fBtns.forEach(btn => btn.addEventListener('click', () => {
    fBtns.forEach(b => b.classList.remove('active')); btn.classList.add('active');
    const f = btn.dataset.filter;
    $$('.work-card').forEach(c => {
      const show = f === 'all' || c.dataset.cat.split(' ').includes(f);
      c.classList.toggle('hide', !show);
      if (show) { c.style.animation = 'none'; void c.offsetWidth; c.style.animation = 'fadeUp .6s cubic-bezier(.22,1,.36,1)'; }
    });
  }));

  /* ---------- Tech stack tabs ---------- */
  const tBtns = $$('.stack-tabs button');
  tBtns.forEach(btn => btn.addEventListener('click', () => {
    tBtns.forEach(b => b.classList.remove('active')); btn.classList.add('active');
    $$('.stack-panel').forEach(p => p.classList.toggle('active', p.id === btn.dataset.tab));
  }));

  /* ---------- FAQ accordion ---------- */
  $$('.faq-item').forEach(item => {
    const q = $('.faq-q', item), a = $('.faq-a', item);
    q.addEventListener('click', () => {
      const open = item.classList.contains('open');
      $$('.faq-item.open').forEach(o => { o.classList.remove('open'); $('.faq-a', o).style.maxHeight = null; $('.faq-q', o).setAttribute('aria-expanded', 'false'); });
      if (!open) { item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; q.setAttribute('aria-expanded', 'true'); }
    });
  });
  const firstFaq = $('.faq-item.open .faq-a'); if (firstFaq) firstFaq.style.maxHeight = firstFaq.scrollHeight + 'px';

  /* ---------- Promise slider ---------- */
  const track = $('.t-track');
  if (track) {
    const n = track.children.length; let i = 0, auto;
    const go = k => { i = (k + n) % n; track.style.transform = `translateX(-${i * 100}%)`; clearInterval(auto); auto = setInterval(() => go(i + 1), 5500); };
    $('.t-prev').addEventListener('click', () => go(i - 1));
    $('.t-next').addEventListener('click', () => go(i + 1));
    go(0);
  }

  /* ---------- Newsletter (front-end only) ---------- */
  $$('.newsletter').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const msg = f.parentElement.querySelector('.nl-msg');
    const email = f.querySelector('input').value.trim();
    window.location.href = 'mailto:asadkhans2310861@gmail.com?subject=' + encodeURIComponent('Newsletter subscription') + '&body=' + encodeURIComponent('Please subscribe: ' + email);
    if (msg) msg.textContent = 'Thanks! We\u2019ll keep you posted.';
    f.reset();
  }));

  /* ---------- Year ---------- */
  $$('.year').forEach(y => y.textContent = new Date().getFullYear());
})();

/* ---------- ElectraGuard gallery: tabs, drag-scroll, lightbox ---------- */
(function () {
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const tabs = $$('.shot-tabs button');
  tabs.forEach(b => b.addEventListener('click', () => {
    tabs.forEach(x => x.classList.remove('active')); b.classList.add('active');
    $$('.shot-rail').forEach(r => r.classList.toggle('active', r.id === 'g-' + b.dataset.g));
  }));
  $$('.shot-rail').forEach(rail => {
    let down = false, sx = 0, sl = 0, moved = false;
    rail.addEventListener('mousedown', e => { down = true; moved = false; sx = e.pageX; sl = rail.scrollLeft; });
    window.addEventListener('mouseup', () => { down = false; rail.classList.remove('dragging'); });
    rail.addEventListener('mousemove', e => { if (!down) return; const dx = e.pageX - sx; if (Math.abs(dx) > 4) { moved = true; rail.classList.add('dragging'); } rail.scrollLeft = sl - dx; });
    rail.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  });
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  const img = lb.querySelector('img'), cap = lb.querySelector('.lb-cap');
  let list = [], idx = 0;
  const show = i => { idx = (i + list.length) % list.length; const f = list[idx]; img.src = f.querySelector('img').src; cap.textContent = f.querySelector('figcaption').textContent + '  (' + (idx + 1) + '/' + list.length + ')'; };
  const open = (fig) => { list = $$('figure.phone', fig.closest('.shot-rail')); show(list.indexOf(fig)); lb.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
  $$('figure.phone').forEach(f => f.addEventListener('click', () => open(f)));
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', e => { e.stopPropagation(); show(idx - 1); });
  lb.querySelector('.lb-next').addEventListener('click', e => { e.stopPropagation(); show(idx + 1); });
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  window.addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(idx + 1); if (e.key === 'ArrowLeft') show(idx - 1); });
})();
