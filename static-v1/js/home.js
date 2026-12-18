/* Home page scenes. Needs main.js first. */

/* ---------- jhalar strands + jhumar sparkles (built for any motion setting) ---------- */
(() => {
  const box = $('.strands'), n = Math.round(innerWidth / 46);
  box.innerHTML = Array.from({ length: n }, (_, i) => `<div class="strand" style="--i:${i};height:${30 + Math.abs(Math.sin(i * 1.7)) * 42}%"></div>`).join('');
  $('.sparks').innerHTML = Array.from({ length: 8 }, (_, i) =>
    `<i style="left:${30 + (i * 37) % 40}%;top:${12 + (i * 23) % 40}%;animation-delay:${(i * .37) % 2.8}s"></i>`).join('');
})();

/* ---------- before / after ---------- */
const ba = $('.ba'), baInput = $('.ba input');
baInput.addEventListener('input', () => ba.style.setProperty('--x', baInput.value + '%'));

/* ---------- reel 3D drum ---------- */
const track = $('.reel-track'), reelCards = $$('.reel-card');
function drum() {
  const mid = innerWidth / 2;
  reelCards.forEach(c => {
    const r = c.getBoundingClientRect();
    const d = Math.max(-1, Math.min(1, ((r.left + r.width / 2) - mid) / (innerWidth * .6)));
    c.style.transform = `rotateY(${-d * 25}deg) scale(${1 - Math.abs(d) * .15})`;
    c.style.opacity = 1 - Math.abs(d) * .45;
  });
}
track.addEventListener('scroll', () => requestAnimationFrame(drum), { passive: true });
addEventListener('resize', drum);
drum();

/* ---------- counters (static fallback) ---------- */
const fmt = (el, v) => { el.textContent = Math.round(v).toLocaleString('en-IN') + (el.dataset.suffix || ''); };
$$('[data-count]').forEach(el => fmt(el, +el.dataset.count));

/* ---------- 360° lamp frames ---------- */
const spin = $('#spin'), cv = $('#spin canvas'), ctx = cv.getContext('2d'), FRAMES = 36, frames = [];
let frameNow = 0;
function drawFrame(i) {
  frameNow = i;
  const im = frames[i];
  if (!im || !im.complete || !im.naturalWidth) return;
  const s = cv.clientWidth * devicePixelRatio;
  if (cv.width !== s) cv.width = cv.height = s;
  const k = Math.min(s / im.naturalWidth, s / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
  ctx.clearRect(0, 0, s, s);
  ctx.drawImage(im, (s - w) / 2, (s - h) / 2, w, h);
}
(() => {
  const src = i => `images/lamp-360/${String(i + 1).padStart(3, '0')}.webp`;
  const first = new Image();
  first.onload = () => {
    spin.classList.add('has-seq');
    frames[0] = first;
    for (let i = 1; i < FRAMES; i++) { const im = new Image(); im.onload = () => i === frameNow && drawFrame(i); im.src = src(i); frames[i] = im; }
    drawFrame(0);
  };
  first.src = src(0);
})();

/* ---------- hero particles ---------- */
function particles() {
  const c = $('.particles'), g = c.getContext('2d'), N = DESKTOP ? 60 : 20;
  let w, h, run = true;
  const size = () => { w = c.width = c.clientWidth * devicePixelRatio; h = c.height = c.clientHeight * devicePixelRatio; };
  size(); addEventListener('resize', size);
  const ps = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 1.8, v: .0004 + Math.random() * .0012, p: Math.random() * 6 }));
  new IntersectionObserver(([e]) => { run = e.isIntersecting; if (run) requestAnimationFrame(tick); }).observe(c);
  function tick(t) {
    if (!run || document.hidden) { run = false; return; }
    g.clearRect(0, 0, w, h);
    g.globalCompositeOperation = 'lighter';
    for (const q of ps) {
      q.y -= q.v; if (q.y < -.05) { q.y = 1.05; q.x = Math.random(); }
      const a = .25 + .35 * Math.sin(t / 700 + q.p), x = (q.x + Math.sin(t / 3000 + q.p) * .01) * w, y = q.y * h, r = q.r * devicePixelRatio;
      const grd = g.createRadialGradient(x, y, 0, x, y, r * 4);
      grd.addColorStop(0, `rgba(255,215,150,${a})`); grd.addColorStop(1, 'rgba(255,215,150,0)');
      g.fillStyle = grd; g.beginPath(); g.arc(x, y, r * 4, 0, 7); g.fill();
    }
    requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !run) { run = true; requestAnimationFrame(tick); } });
  requestAnimationFrame(tick);
}

/* ============================================================
   Motion scenes (skipped for reduced motion or if GSAP failed)
   ============================================================ */
if (HAS_GSAP && MOTION) {
  particles();

  /* --- 6.1 hero intro --- */
  const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro
    .fromTo('.ignite', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: .35 })
    .to('.ignite', { scale: 40, opacity: 0, duration: 1.1, ease: 'power2.in' }, .35)
    .fromTo('.hero .glow', { opacity: 0, scale: .3 }, { opacity: 1, scale: 1, duration: 1.6, ease: 'power2.out' }, .3)
    .fromTo('.hero .room', { opacity: 0 }, { opacity: 1, duration: 1.4 }, .3)
    .set('.hero .jhumar', { opacity: 1 }, .8)
    .fromTo('.hero .jhumar .in', { yPercent: -120 }, { yPercent: 0, duration: 1.1, ease: 'back.out(1.1)' }, .8)
    .fromTo('.hero .jhumar .in', { rotation: 4 }, { rotation: 0, duration: 2.6, ease: 'elastic.out(1, 0.3)' }, 1.5)
    .fromTo(['.hero .lamp-l', '.hero .lamp-r'], { opacity: 0 }, { opacity: 1, duration: .6, stagger: .15 }, 1.2)
    .fromTo(['.hero .lamp-l .in', '.hero .lamp-r .in'], { yPercent: 40, filter: 'blur(12px)' }, { yPercent: 0, filter: 'blur(0px)', duration: 1.1, stagger: .15 }, 1.2)
    .fromTo('.lamp-halo', { opacity: 0 }, { keyframes: { opacity: [0, .9, .15, 1, .35, 1] }, duration: .9, stagger: .15, ease: 'none' }, 1.5)
    .set('.hero .copy-in', { opacity: 1 }, 1.6)
    .from('.hero h1 .w > span', { yPercent: 115, duration: 1, stagger: .08 }, 1.6)
    .from(['.hero .tag', '.hero .ctas'], { y: 24, opacity: 0, duration: .8, stagger: .12 }, 2.2)
    .from('#nav', { yPercent: -100, opacity: 0, duration: .7 }, 2.2)
    .add(() => {
      gsap.to('.hero .jhumar .in', { rotation: .6, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      gsap.to('.hero .glow', { opacity: .82, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    });

  /* --- hero mouse parallax --- */
  if (DESKTOP) {
    const movers = $$('.hero .px').map(el => ({ d: +el.dataset.depth, x: gsap.quickTo(el, 'x', { duration: 1, ease: 'power3' }), y: gsap.quickTo(el, 'y', { duration: 1, ease: 'power3' }) }));
    $('.hero').addEventListener('mousemove', e => {
      const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
      movers.forEach(m => { m.x(-nx * m.d * 2); m.y(-ny * m.d * 2); });
    });
  }

  /* --- hero scroll-out: push into the jhumar, glow floods the screen --- */
  gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=100%', pin: true, scrub: true } })
    .to('.hero .jhumar', { scale: 1.6, yPercent: -12, ease: 'none' }, 0)
    .to('.hero .lamp-l', { xPercent: -130, ease: 'none' }, 0)
    .to('.hero .lamp-r', { xPercent: 130, ease: 'none' }, 0)
    .to('.hero-copy', { opacity: 0, y: -60, filter: 'blur(10px)', ease: 'none', duration: .5 }, 0)
    .to('.hero .glow', { scale: 2.4, ease: 'none' }, 0)
    .to('.flood', { opacity: 1, ease: 'none', duration: .5 }, .5);

  /* --- 6.2 reel: pinned horizontal drum (desktop) --- */
  if (DESKTOP) {
    const dist = () => track.scrollWidth - innerWidth;
    gsap.to(track, {
      x: () => -dist(), ease: 'none', onUpdate: drum,
      scrollTrigger: { trigger: '.reel', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true },
    });
  }

  /* --- 6.3 jhumar light-on --- */
  const lightOn = { trigger: '#jhumar', start: 'top 85%', end: 'center center', scrub: true };
  gsap.fromTo('#jhumar .bg', { filter: 'brightness(.25)' }, { filter: 'brightness(1)', ease: 'none', scrollTrigger: lightOn });
  gsap.fromTo('#jhumar .halo', { opacity: 0, scale: .4 }, { opacity: 1, scale: 1, ease: 'none', scrollTrigger: { ...lightOn } });

  /* --- 6.4 jhalar curtain drop --- */
  gsap.from('.strand', { scaleY: 0, duration: 1.3, ease: 'power3.out', stagger: { each: .035, from: 'random' }, scrollTrigger: { trigger: '#jhalar', start: 'top 70%' } });

  /* --- 6.5 split doors --- */
  gsap.from('.half:first-child', { xPercent: -35, opacity: 0, duration: 1.3, ease: 'power3.out', scrollTrigger: { trigger: '.split', start: 'top 75%' } });
  gsap.from('.half:last-child', { xPercent: 35, opacity: 0, duration: 1.3, ease: 'power3.out', scrollTrigger: { trigger: '.split', start: 'top 75%' } });

  /* --- 6.6 360° lamp: scroll scrubs frames, light turns on halfway --- */
  const f = { v: 0 };
  gsap.timeline({ scrollTrigger: { trigger: '#spin', start: 'top top', end: '+=200%', pin: true, scrub: .5 } })
    .to(f, { v: FRAMES - 1, ease: 'none', duration: 1, onUpdate: () => drawFrame(Math.round(f.v)) }, 0)
    .fromTo('.spin-fallback .slot', { rotateY: 0 }, { rotateY: 360, ease: 'none', duration: 1 }, 0)
    .to('#spin .halo', { opacity: 1, scale: 1.25, duration: .15 }, .45)
    .from('.callout.c1', { opacity: 0, x: -30, duration: .1 }, .2)
    .from('.callout.c2', { opacity: 0, x: 30, duration: .1 }, .45)
    .from('.callout.c3', { opacity: 0, x: -30, duration: .1 }, .7);

  /* --- 6.7 floating pots --- */
  $$('.pot-float').forEach((el, i) => gsap.fromTo(el, { y: 60 * +el.dataset.speed, rotation: i % 2 ? -4 : 4 }, {
    y: -90 * +el.dataset.speed, rotation: i % 2 ? 4 : -4, ease: 'none',
    scrollTrigger: { trigger: '#pots', start: 'top bottom', end: 'bottom top', scrub: true },
  }));

  /* --- 6.8 potter's wheel + clay trail --- */
  const clayST = { trigger: '#clay', start: 'top bottom', end: 'bottom top', scrub: true };
  gsap.to('.wheel', { rotation: 200, ease: 'none', scrollTrigger: clayST });
  gsap.to('.orbit', { rotation: -200, ease: 'none', scrollTrigger: { ...clayST } });
  gsap.fromTo('.clay-main', { scale: .85, y: 30 }, { scale: 1, y: 0, ease: 'none', scrollTrigger: { trigger: '#clay', start: 'top bottom', end: 'center center', scrub: true } });
  const trail = $('.clay-trail path'), len = trail.getTotalLength();
  gsap.set(trail, { strokeDasharray: len, strokeDashoffset: len });
  gsap.to(trail, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { ...clayST } });

  /* --- 6.9 before/after hint wiggle --- */
  const hint = { v: 50 };
  gsap.to(hint, {
    keyframes: { v: [50, 28, 72, 50] }, duration: 2.4, ease: 'sine.inOut',
    onUpdate: () => { baInput.value = hint.v; ba.style.setProperty('--x', hint.v + '%'); },
    scrollTrigger: { trigger: ba, start: 'top 65%' },
  });

  /* --- 6.10 counters --- */
  $$('[data-count]').forEach(el => {
    const o = { v: 0 }; fmt(el, 0);
    gsap.to(o, { v: +el.dataset.count, duration: 2.2, ease: 'power2.out', onUpdate: () => fmt(el, o.v), scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
}

/* ---------- testimonials loop: duplicate cards for a seamless marquee ---------- */
(() => {
  if (!MOTION) return;
  const t = $('.marquee-track');
  $$('.review', t).forEach(r => {
    const c = r.cloneNode(true);
    c.setAttribute('aria-hidden', 'true');
    const s = $('.slot', c);
    s.classList.remove('loaded'); s.removeAttribute('data-ready'); s.replaceChildren(); // rebuild so the clone gets its own load handler
    t.append(c);
  });
  initSlots(t);
})();
