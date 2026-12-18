/* Category page: category.html?c=<category id>. Needs main.js and products.js first. */
(() => {
  const id = new URLSearchParams(location.search).get('c');
  const cat = CATS.find(c => c.id === id) || CATS[0];
  const items = cat.id === 'festive' ? PRODUCTS.filter(p => p.tags.includes('festive')) : PRODUCTS.filter(p => p.category === cat.id);
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const price = p => p.price == null ? 'Price on request' : '₹' + p.price.toLocaleString('en-IN');
  const ask = p => `Hi, I'm interested in the ${p.name} (${p.id}). Please share price and availability.`;

  document.title = `${cat.name} | ${SITE.name}`;
  $('#cat-title').textContent = cat.name;
  $('#cat-crumb').textContent = cat.name;
  $('#cat-line').textContent = cat.line;
  const hero = $('#cat-hero');
  hero.replaceChildren(); hero.removeAttribute('data-ready'); // main.js ran before the slot name was known
  Object.assign(hero.dataset, { slot: cat.id + '-hero', art: cat.art, alt: cat.name });
  if (cat.art === 'pot' || cat.art === 'vase') hero.style.color = '#B5643C';

  /* filters: materials found in this category */
  const mats = [...new Set(items.map(p => p.material))];
  $('#filters').innerHTML = ['All', ...mats].map((m, i) => `<button class="chip" aria-pressed="${i === 0}" data-m="${esc(m)}">${esc(m)}</button>`).join('');
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip').forEach(c => c.setAttribute('aria-pressed', c === b));
    render(b.dataset.m === 'All' ? items : items.filter(p => p.material === b.dataset.m));
  });

  const art = p => (CATS.find(c => c.id === p.category) || cat).art;
  const tint = p => ['pot', 'vase'].includes(art(p)) ? ' style="color:#B5643C"' : '';
  function render(list) {
    $('#count').textContent = `${list.length} ${list.length === 1 ? 'piece' : 'pieces'}`;
    $('#grid').innerHTML = list.map(p => `
      <article class="card" data-id="${p.id}">
        <button class="card-media" data-tilt data-cursor aria-label="Quick view: ${esc(p.name)}">
          <figure class="slot" data-slot="${p.images[0]}" data-size="1200×1500" data-art="${art(p)}" data-alt="${esc(p.name)}, ${esc(p.material)}"${tint(p)}></figure>
          ${p.images[1] ? `<figure class="slot alt" data-slot="${p.images[1]}" data-alt=""></figure>` : ''}
        </button>
        <div class="card-info">
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.material)} · ${esc(p.size)}</p>
          <p class="price">${price(p)}</p>
        </div>
        <div class="card-actions"><a class="btn btn-primary btn-sm" data-wa="${esc(ask(p))}">Enquire</a><button class="btn btn-secondary btn-sm qv-open">Details</button></div>
      </article>`).join('') || '<p class="empty">New pieces are on their way. Ask us on WhatsApp for what is in the showroom today.</p>';
    initSlots($('#grid'));
    fillSiteData();
    initTilt($('#grid'));
    if (HAS_GSAP && MOTION) gsap.from('#grid .card', { y: 40, opacity: 0, duration: .8, ease: 'power3.out', stagger: .07 });
  }
  render(items);

  /* quick view */
  const dlg = $('#qv');
  $('#grid').addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (!card || !e.target.closest('.card-media, .qv-open')) return;
    const p = PRODUCTS.find(x => x.id === card.dataset.id);
    $('.qv-body', dlg).innerHTML = `
      <div class="qv-gallery">
        <figure class="slot qv-main" data-slot="${p.images[0]}" data-size="1200×1500" data-art="${art(p)}" data-alt="${esc(p.name)}"${tint(p)}></figure>
        <div class="qv-thumbs">${p.images.map((s, i) => `<button aria-label="Image ${i + 1}" data-s="${s}"><figure class="slot" data-slot="${s}" data-alt=""></figure></button>`).join('')}</div>
      </div>
      <div class="qv-info">
        <h2 class="h2" id="qv-title">${esc(p.name)}</h2>
        <p class="price">${price(p)}</p>
        <p>${esc(p.desc || '')}</p>
        <table><tr><th>Material</th><td>${esc(p.material)}</td></tr><tr><th>Size</th><td>${esc(p.size)}</td></tr><tr><th>Code</th><td>${esc(p.id)}</td></tr></table>
        <a class="btn btn-primary" data-wa="${esc(ask(p))}">Enquire on WhatsApp</a>
      </div>`;
    initSlots(dlg);
    fillSiteData();
    dlg.showModal();
  });
  dlg.addEventListener('click', e => {
    const t = e.target.closest('.qv-thumbs button');
    if (t) {
      const main = $('.qv-main', dlg);
      main.replaceChildren(); main.classList.remove('loaded'); main.removeAttribute('data-ready'); main.dataset.slot = t.dataset.s;
      initSlots(dlg);
    }
    if (e.target === dlg || e.target.closest('.qv-close')) dlg.close();
  });

  /* related */
  $('#related').innerHTML = CATS.filter(c => c.id !== cat.id).map(c => `
    <a class="rel" href="category.html?c=${c.id}" data-cursor><figure class="slot" data-slot="nav-${c.id}" data-art="${c.art}" data-alt="${c.name}"${['pot', 'vase'].includes(c.art) ? ' style="color:#B5643C"' : ''}></figure><span>${c.name}</span></a>`).join('');
  initSlots();
})();
