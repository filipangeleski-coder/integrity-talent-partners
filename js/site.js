/* ============================================================
   Integrity Talent Partners — shared interactions (light system)
   Nav, smooth-scroll, reveals, hero intro, restrained thread.
   Fast + mobile-first. Fails open: no JS => all content shows.
   ============================================================ */
(function () {
  'use strict';
  const docEl = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktop = window.matchMedia('(min-width: 921px)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---------- NAV (works without GSAP) ---------- */
  const nav = $('.nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  const toggle = $('.nav__toggle'), menu = $('.menu');
  let lenis = null, menuOpen = false;
  function setMenu(o) {
    menuOpen = o;
    if (menu) { menu.classList.toggle('is-open', o); menu.setAttribute('aria-hidden', String(!o)); }
    if (toggle) toggle.setAttribute('aria-expanded', String(o));
    if (lenis) (o ? lenis.stop() : lenis.start());
  }
  if (toggle) toggle.addEventListener('click', () => setMenu(!menuOpen));
  $$('.menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* ---------- fail open ---------- */
  if (!(window.gsap && window.ScrollTrigger)) { docEl.classList.remove('js'); return; }
  const ST = window.ScrollTrigger;
  gsap.registerPlugin(ST);
  const EASE = 'power3.out';

  /* ---------- Lenis (desktop only — fast on mobile) ---------- */
  if (desktop && !reduce && window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
    docEl.classList.add('lenis');
    lenis.on('scroll', ST.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  // smooth in-page anchors
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const t = $(id); if (!t) return;
      e.preventDefault();
      lenis ? lenis.scrollTo(t, { duration: 1.1 }) : t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  /* ---------- HERO INTRO ---------- */
  const heroTitleLines = $$('.hero__title .ln > span');
  if (reduce) {
    gsap.set('.hero__title .ln > span', { yPercent: 0 });
  } else {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    if (heroTitleLines.length) tl.to(heroTitleLines, { yPercent: 0, duration: 1.05, stagger: 0.1 }, 0.1);
    tl.from('.hero__eyebrow', { y: 14, opacity: 0, duration: 0.8 }, 0.2);
    tl.from('.hero__sub', { y: 16, opacity: 0, duration: 0.9 }, 0.5);
    tl.from('.hero__actions', { y: 16, opacity: 0, duration: 0.9 }, 0.65);
    // draw the "two sides meet" motif
    const meetPaths = $$('.meet path');
    meetPaths.forEach((p) => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
    if (meetPaths.length) tl.to(meetPaths, { strokeDashoffset: 0, duration: 1.4, stagger: 0.12, ease: 'power2.inOut' }, 0.4);
    gsap.from('.meet circle', { scale: 0, transformOrigin: 'center', duration: 0.7, stagger: 0.08, ease: 'back.out(1.7)', delay: 1.2 });
  }

  /* ---------- REVEALS ---------- */
  ST.batch('[data-reveal]', {
    start: 'top 88%', once: true,
    onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.95, ease: EASE, stagger: 0.08 })
  });

  /* ---------- COUNTERS (optional, [data-count]) ---------- */
  $$('[data-count]').forEach((el) => {
    const end = parseFloat(el.dataset.count), suffix = el.dataset.suffix || '';
    const o = { v: 0 };
    ST.create({ trigger: el, start: 'top 90%', once: true,
      onEnter: () => gsap.to(o, { v: end, duration: 1.5, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v) + suffix; } }) });
  });

  /* ---------- RESTRAINED THREAD (desktop only) ---------- */
  const svg = $('.thread'), path = $('.thread__path'), node = $('.thread__node');
  const anchors = $$('[data-thread-node]');
  if (svg && path && anchors.length >= 2 && desktop && !reduce) {
    let len = 0;
    function smooth(pts) {
      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
        d += ` C ${(p1.x + (p2.x - p0.x) / 6).toFixed(1)} ${(p1.y + (p2.y - p0.y) / 6).toFixed(1)}, ${(p2.x - (p3.x - p1.x) / 6).toFixed(1)} ${(p2.y - (p3.y - p1.y) / 6).toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
      }
      return d;
    }
    function build() {
      const w = document.documentElement.clientWidth;
      const h = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.style.height = h + 'px';
      const pts = anchors.map((el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2 + window.scrollX, y: r.top + r.height / 2 + window.scrollY }; });
      path.setAttribute('d', smooth(pts));
      len = path.getTotalLength();
      if (!len || !isFinite(len)) return;
      path.style.strokeDasharray = len;
      apply(stRef ? stRef.progress : 0);
    }
    function apply(p) {
      if (!len) return;
      path.style.strokeDashoffset = len * (1 - p);
      if (node) { const pt = path.getPointAtLength(Math.max(0.001, p) * len); node.setAttribute('transform', `translate(${pt.x} ${pt.y})`); }
    }
    let stRef = null;
    build();
    stRef = ST.create({ trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 1, onUpdate: (s) => apply(s.progress) });
    ST.addEventListener('refreshInit', build);
  } else if (node) {
    node.style.display = 'none';
  }

  /* ---------- keep aligned ---------- */
  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => ST.refresh(), 200); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ST.refresh());
  window.addEventListener('load', () => ST.refresh());
})();
