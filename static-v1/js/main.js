/* ============================================================
   EDIT YOUR BUSINESS DETAILS HERE — used on every page.
   ============================================================ */
const SITE = {
  name: 'Decor House',
  whatsapp: '91XXXXXXXXXX',            // country code + number, digits only
  phone: '+91 XXXXX XXXXX',
  email: 'hello@example.com',
  address: 'Showroom address, Market, City – PIN',
  hours: 'Mon–Sat, 10:00 am – 8:30 pm',
  mapsUrl: 'https://maps.google.com/?q=Decor+House',
  gst: 'GSTIN: XXXXXXXXXXXXXXX',
  instagram: '#', facebook: '#', youtube: '#',
};

const CATS = [
  { id: 'lamps', name: 'Lamps', group: 'lighting', art: 'lamp', line: 'Table and floor lamps in brass, wood and fabric.' },
  { id: 'side-lamps', name: 'Side Lamps', group: 'lighting', art: 'sidelamp', line: 'Soft light for bedsides, sofas and consoles.' },
  { id: 'jhumars', name: 'Jhumars', group: 'lighting', art: 'jhumar', line: 'Crystal, brass and modern chandeliers.' },
  { id: 'jhalar-lights', name: 'Jhalar Lights', group: 'lighting', art: 'bulb', line: 'Hanging fringe and festive string lights.' },
  { id: 'table-pots', name: 'Table Pots', group: 'decor', art: 'pot', line: 'Ceramic and metal planters for living spaces.' },
  { id: 'clay-decor', name: 'Clay Decor', group: 'decor', art: 'vase', line: 'Handmade terracotta vases, diyas and accents.' },
  { id: 'festive', name: 'Festive Collection', group: 'decor', art: 'diya', line: 'Diwali, wedding and celebration picks.' },
];

/* ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const MOTION = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const DESKTOP = matchMedia('(min-width: 1024px) and (hover: hover)').matches;
const HAS_GSAP = !!(window.gsap && window.ScrollTrigger);
const wa = (text = 'Hi, I would like to know more about your products.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
if (HAS_GSAP) gsap.registerPlugin(ScrollTrigger);
else document.documentElement.classList.remove('motion'); // CDN failed: show everything static

const ICON = {
  wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z"/><path d="M9 8.5c0 3.5 2.7 6.5 6.5 6.5l1-1.6-2-1-1 .8a4.6 4.6 0 0 1-2.3-2.3l.8-1-1-2Z" fill="currentColor" stroke="none"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V21M6 11h8"/></svg>',
  yt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3Z" fill="currentColor"/></svg>',
};

/* Line-art illustrations shown in every image slot until a real photo is uploaded. */
function sprite() {
  const bowl = x => 300 + 24 * Math.sqrt(1 - ((x - 200) / 150) ** 2);
  const drops = [60, 95, 130, 165, 200, 235, 270, 305, 340].map((x, i) => {
    const y = bowl(x), l = i % 2 ? 58 : 38;
    return `<path d="M${x} ${y}v${l}"/><path d="M${x} ${y + l}l6 9-6 13-6-13z"/>`;
  }).join('');
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-jhumar" viewBox="0 0 400 470">
    <g fill="none" stroke="#C8A15A" stroke-width="3" stroke-linecap="round">
      <path d="M200 0v122M200 148v152M200 324v84"/><ellipse cx="200" cy="135" rx="62" ry="12"/>
      <path d="M200 206c-50 0-100 6-135-24M200 206c50 0 100 6 135-24M200 236c-35 0-70 4-100-14M200 236c35 0 70 4 100-14"/>
      <ellipse cx="200" cy="300" rx="150" ry="24"/></g>
    <g fill="#C8A15A"><rect x="60" y="168" width="10" height="16"/><rect x="330" y="168" width="10" height="16"/><rect x="95" y="208" width="10" height="16"/><rect x="295" y="208" width="10" height="16"/></g>
    <g fill="#FFE2A8"><ellipse cx="65" cy="158" rx="7" ry="11"/><ellipse cx="335" cy="158" rx="7" ry="11"/><ellipse cx="100" cy="198" rx="7" ry="11"/><ellipse cx="300" cy="198" rx="7" ry="11"/></g>
    <g stroke="#E8DCC4" stroke-width="1.5" fill="#F4EDE3" fill-opacity=".85">${drops}<path d="M200 408l10 16-10 22-10-22z"/></g>
  </symbol>
  <symbol id="i-lamp" viewBox="0 0 200 320">
    <path d="M52 24h96l40 112H12z" fill="#EAD3A4"/><path d="M100 24h48l40 112h-88z" fill="#D9BC86"/>
    <path d="M100 136v130" stroke="#C8A15A" stroke-width="6"/><path d="M100 176c-16 9-16 34 0 44 16-10 16-35 0-44z" fill="#C8A15A"/>
    <ellipse cx="100" cy="274" rx="56" ry="10" fill="#C8A15A"/><path d="M50 280h100l8 24H42z" fill="#8B6A35"/>
  </symbol>
  <symbol id="i-sidelamp" viewBox="0 0 200 300">
    <rect x="36" y="20" width="128" height="96" rx="10" fill="#EAD3A4"/><rect x="100" y="20" width="64" height="96" rx="10" fill="#D9BC86"/>
    <path d="M100 116c0 40-26 60-26 100s26 50 26 50 26-10 26-50-26-60-26-100z" fill="#B5643C"/>
    <ellipse cx="100" cy="272" rx="44" ry="9" fill="#8B6A35"/>
  </symbol>
  <symbol id="i-pot" viewBox="0 0 200 240">
    <g fill="#6F7B5A"><path d="M100 110C80 70 60 40 28 30c10 42 36 72 72 80z"/><path d="M100 110c10-45 30-80 62-96-5 46-26 82-62 96z"/><path d="M100 110c-4-40 0-76 10-102 16 36 10 72-10 102z"/></g>
    <path d="M46 112h108l-14 110a14 14 0 0 1-14 12H74a14 14 0 0 1-14-12z" fill="currentColor"/>
    <rect x="38" y="100" width="124" height="20" rx="4" fill="currentColor"/><path d="M58 156h84" stroke="#fff" stroke-opacity=".28" stroke-width="3"/>
  </symbol>
  <symbol id="i-vase" viewBox="0 0 200 260">
    <path d="M78 10h44v18c0 18 46 38 46 98 0 62-34 124-68 124S32 188 32 126c0-60 46-80 46-98z" fill="currentColor"/>
    <path d="M40 118h120M44 148h112" stroke="#F6F1EA" stroke-opacity=".4" stroke-width="3"/>
    <path d="M60 133l10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8" fill="none" stroke="#F6F1EA" stroke-opacity=".4" stroke-width="2"/>
  </symbol>
  <symbol id="i-diya" viewBox="0 0 200 140">
    <path d="M100 62c-14-16-8-40 0-54 8 14 14 38 0 54z" fill="#FFC56B"/><path d="M100 60c-6-7-4-18 0-24 4 6 6 17 0 24z" fill="#FFF1C9"/>
    <path d="M18 70c0 38 38 56 82 56s82-18 82-56z" fill="#B5643C"/><path d="M18 70h164" stroke="#8C4A2A" stroke-width="6" stroke-linecap="round"/>
  </symbol>
  <symbol id="i-bulb" viewBox="0 0 100 300">
    <path d="M50 0v196" stroke="#5A4A36" stroke-width="2"/><rect x="40" y="194" width="20" height="22" rx="3" fill="#C8A15A"/>
    <circle cx="50" cy="248" r="34" fill="#FFE2A8"/><path d="M44 222c0 14 12 14 12 28" stroke="#C8A15A" stroke-width="2" fill="none"/>
  </symbol>
</svg>`;
}

function chrome() {
  const tile = c => `<div class="fly-tile">
      <a href="category.html?c=${c.id}"><figure class="slot" data-slot="nav-${c.id}" data-size="800×600" data-art="${c.art}" data-alt="${c.name}"></figure><h3>${c.name}</h3></a>
      <div class="fly-links"><a href="category.html?c=${c.id}">Explore</a><a data-wa="Hi, I'm interested in your ${c.name}.">Enquire</a></div></div>`;
  const side = `<div class="fly-side"><a href="contact.html#bulk">Bulk &amp; Dealer Orders</a><a data-wa="Hi, please send me your latest catalogue.">Request Catalogue</a><a href="contact.html">Visit the Showroom</a><a href="about.html">Our Story</a></div>`;
  const fly = (g, label) => `<div class="flyout" id="fly-${g}" role="region" aria-label="${label}"><div class="fly-tiles">${CATS.filter(c => c.group === g).map(tile).join('')}</div>${side}</div>`;
  const header = `
  <header class="nav" id="nav">
    <a class="brand" href="index.html">${SITE.name}</a>
    <nav class="menu" aria-label="Main">
      <span class="pill" aria-hidden="true"></span>
      <button class="menu-item" data-fly="lighting" aria-expanded="false" aria-controls="fly-lighting">Lighting</button>
      <button class="menu-item" data-fly="decor" aria-expanded="false" aria-controls="fly-decor">Decor</button>
      <a class="menu-item" href="category.html?c=festive">Festive</a>
      <a class="menu-item" href="about.html">About</a>
      <a class="menu-item" href="contact.html">Contact</a>
    </nav>
    <div class="nav-right">
      <a class="icon-btn" data-tel aria-label="Call us">${ICON.phone}</a>
      <a class="icon-btn" data-wa aria-label="Chat on WhatsApp">${ICON.wa}</a>
      <a class="btn btn-primary btn-sm" href="contact.html">Enquire</a>
      <button class="menu-btn" aria-expanded="false" aria-controls="drawer">Menu</button>
    </div>
    ${fly('lighting', 'Lighting')}${fly('decor', 'Decor')}
  </header>
  <div class="scrim"></div>
  <aside class="drawer" id="drawer" aria-label="Menu">
    <div class="drawer-head"><a class="brand" href="index.html">${SITE.name}</a><button class="icon-btn drawer-close" aria-label="Close menu">${ICON.close}</button></div>
    <nav>${CATS.map(c => `<a href="category.html?c=${c.id}">${c.name}${ICON.arrow}</a>`).join('')}
      <a href="about.html">About${ICON.arrow}</a><a href="contact.html">Contact${ICON.arrow}</a></nav>
    <div class="drawer-foot"><a class="btn btn-primary" data-wa>${ICON.wa} WhatsApp</a><a class="btn btn-secondary" data-tel>${ICON.phone} Call</a></div>
  </aside>
  <a class="fab" data-wa aria-label="Chat on WhatsApp">${ICON.wa}</a>
  <div class="curtain" aria-hidden="true"></div>
  <div class="cursor" aria-hidden="true"><span>View</span></div>`;

  const footer = `
  <footer class="footer">
    <div class="foot-grid">
      <div><a class="brand" href="index.html">${SITE.name}</a><p>Lamps, jhumars, jhalar lights, table pots and handmade clay décor. Retail, wholesale and event orders.</p>
        <div class="socials"><a class="icon-btn" href="${SITE.instagram}" aria-label="Instagram">${ICON.ig}</a><a class="icon-btn" href="${SITE.facebook}" aria-label="Facebook">${ICON.fb}</a><a class="icon-btn" href="${SITE.youtube}" aria-label="YouTube">${ICON.yt}</a></div></div>
      <div><h3>Lighting</h3><ul>${CATS.filter(c => c.group === 'lighting').map(c => `<li><a href="category.html?c=${c.id}">${c.name}</a></li>`).join('')}</ul></div>
      <div><h3>Decor</h3><ul>${CATS.filter(c => c.group === 'decor').map(c => `<li><a href="category.html?c=${c.id}">${c.name}</a></li>`).join('')}</ul></div>
      <div><h3>Visit</h3><ul><li data-site="address"></li><li data-site="hours"></li><li><a data-tel data-site="phone"></a></li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li></ul></div>
    </div>
    <div class="foot-base"><span>© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</span><span data-site="gst"></span></div>
  </footer>`;

  document.body.insertAdjacentHTML('afterbegin', sprite() + header);
  document.body.insertAdjacentHTML('beforeend', footer);
}

function fillSiteData() {
  $$('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa || undefined); a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-tel]').forEach(a => { a.href = 'tel:' + SITE.phone.replace(/[^\d+]/g, ''); });
  $$('[data-site]').forEach(el => { el.textContent = SITE[el.dataset.site]; });
  $$('[data-maps]').forEach(a => { a.href = SITE.mapsUrl; a.target = '_blank'; a.rel = 'noopener'; });
}

/* Image slots: <figure class="slot" data-slot="name" data-size="WxH" data-art="lamp">.
   Loads images/<name>.webp, then .jpg, then .png. Until one exists, shows art + a label. */
function initSlots(root = document) {
  $$('.slot:not([data-ready])', root).forEach(f => {
    f.dataset.ready = '1';
    const name = f.dataset.slot;
    if (f.dataset.art) f.insertAdjacentHTML('beforeend', `<svg class="art" aria-hidden="true"><use href="#i-${f.dataset.art}"/></svg>`);
    f.insertAdjacentHTML('beforeend', `<span class="ph">${name}${f.dataset.size ? ' · ' + f.dataset.size : ''}</span>`);
    const exts = ['webp', 'jpg', 'png'];
    let i = 0;
    const img = new Image();
    img.alt = f.dataset.alt || '';
    img.decoding = 'async';
    if (!f.hasAttribute('data-eager')) img.loading = 'lazy';
    img.onload = () => f.classList.add('loaded');
    img.onerror = () => { if (++i < exts.length) img.src = `images/${name}.${exts[i]}`; else img.remove(); };
    img.src = `images/${name}.${exts[0]}`;
    f.prepend(img);
    if (f.dataset.video) {
      const v = document.createElement('video');
      Object.assign(v, { muted: true, loop: true, playsInline: true, autoplay: MOTION, preload: 'metadata' });
      v.setAttribute('aria-hidden', 'true');
      v.onloadeddata = () => f.classList.add('loaded', 'has-video');
      v.onerror = () => v.remove();
      v.src = `images/${f.dataset.video}.mp4`;
      f.prepend(v);
    }
  });
}

function initNav() {
  const nav = $('#nav'), pill = $('.pill'), scrim = $('.scrim'), drawer = $('#drawer'), menuBtn = $('.menu-btn');
  let openFly = null;

  $$('.menu-item').forEach(it => it.addEventListener('mouseenter', () => {
    pill.style.translate = `${it.offsetLeft}px 0`;
    pill.style.width = it.offsetWidth + 'px';
    pill.classList.add('on');
    it.dataset.fly ? setFly(it.dataset.fly) : setFly(null);
  }));
  $('.menu').addEventListener('mouseleave', () => pill.classList.remove('on'));
  nav.addEventListener('mouseleave', () => setFly(null));

  function setFly(id) {
    if (openFly === id) return;
    openFly = id;
    $$('.flyout').forEach(f => f.classList.toggle('open', f.id === 'fly-' + id));
    $$('[data-fly]').forEach(b => b.setAttribute('aria-expanded', b.dataset.fly === id));
    nav.classList.toggle('fly-open', !!id);
    scrim.classList.toggle('on', !!id);
  }
  $$('[data-fly]').forEach(b => b.addEventListener('click', () => setFly(openFly === b.dataset.fly ? null : b.dataset.fly)));

  const focusables = () => $$('a, button', drawer);
  function setDrawer(open) {
    drawer.classList.toggle('open', open);
    scrim.classList.toggle('on', open);
    menuBtn.setAttribute('aria-expanded', open);
    open ? focusables()[0].focus() : menuBtn.focus();
  }
  menuBtn.addEventListener('click', () => setDrawer(true));
  $('.drawer-close').addEventListener('click', () => setDrawer(false));
  scrim.addEventListener('click', () => { setFly(null); if (drawer.classList.contains('open')) setDrawer(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { setFly(null); if (drawer.classList.contains('open')) setDrawer(false); }
    if (e.key === 'Tab' && drawer.classList.contains('open')) {
      const f = focusables(), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Nav colour follows the section under it (data-theme="light" | "dark").
  let ticking = false;
  function update() {
    ticking = false;
    nav.classList.toggle('scrolled', scrollY > 40);
    const under = document.elementsFromPoint(innerWidth / 2, 28).find(el => !nav.contains(el) && el.closest('[data-theme]'));
    nav.classList.toggle('on-light', under?.closest('[data-theme]').dataset.theme === 'light');
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

function splitWords() {
  $$('[data-split]').forEach(el => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="w"><span>${w}</span></span>`).join(' ');
  });
}

function initMotion() {
  if (!HAS_GSAP || !MOTION) return;
  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    window.lenis = lenis;
  }
  $$('[data-split]').forEach(el => {
    if (el.closest('.hero')) return;
    gsap.from($$('.w > span', el), { yPercent: 115, duration: 1, ease: 'power3.out', stagger: .06, scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  $$('[data-reveal]').forEach(el => gsap.from(el, { y: 36, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
  $$('.reveal-img').forEach(el => gsap.fromTo(el, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 85%' } }));

  if (!DESKTOP) return;
  // magnetic buttons
  $$('.btn-primary:not(.btn-sm), .btn-secondary').forEach(b => {
    const x = gsap.quickTo(b, 'x', { duration: .4, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: .4, ease: 'power3' });
    b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .15); y((e.clientY - r.top - r.height / 2) * .3); });
    b.addEventListener('mouseleave', () => { x(0); y(0); });
  });
  // cursor
  const c = $('.cursor'), cx = gsap.quickTo(c, 'x', { duration: .25 }), cy = gsap.quickTo(c, 'y', { duration: .25 });
  addEventListener('mousemove', e => { cx(e.clientX); cy(e.clientY); c.classList.toggle('view', !!e.target.closest('[data-cursor]')); });
}

/* 3D tilt toward the cursor: add data-tilt to any element. */
function initTilt(root = document) {
  if (!DESKTOP || !MOTION) return;
  $$('[data-tilt]:not([data-tilt-ready])', root).forEach(el => {
    el.dataset.tiltReady = '1';
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(900px) rotateY(${px * 16}deg) rotateX(${-py * 16}deg)`;
      el.style.setProperty('--mx', (px + .5) * 100 + '%');
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

/* Gold curtain between pages. */
function initTransitions() {
  const curtain = $('.curtain');
  addEventListener('pageshow', () => curtain.classList.remove('in'));
  if (!MOTION) return;
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || a.origin !== location.origin || a.getAttribute('href').startsWith('#') || (a.pathname === location.pathname && a.search === location.search)) return;
    e.preventDefault();
    curtain.classList.add('in');
    setTimeout(() => { location.href = a.href; }, 420);
  });
}

chrome();
splitWords();
fillSiteData();
initSlots();
initNav();
initMotion();
initTilt();
initTransitions();
