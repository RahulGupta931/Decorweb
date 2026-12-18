/**
 * Festive: a brass thali for Diwali. Nine diyas sit round its rim, and a
 * kalash with a coconut stands at its centre. The pointer lights the diya
 * nearest it: its flame rises tallest, and the flames beside it catch in turn,
 * lower and later, round the rim. At rest one diya burns. The slider is the stagger.
 */
const {
  Cam, fit, proj, unproj, facing, circ, hull, open, poly, ringAt, run, seg,
  tween, tset, tval, tdone, mk, place, register, pointer, disposer,
} = HL;

const N = 9, RT = 84, RD = 62, ZT = 8, FL = 34, MARK = 1;

/** A round body through a stack of [radius, height] rings, eased between them so it bulges instead of breaking. */
function round(P, stack) {
  const pts = [];
  for (let i = 0; i < stack.length; i++) {
    const [r1, h1] = stack[i], [r0, h0] = stack[Math.max(i - 1, 0)];
    for (let k = i ? 1 : 6; k <= 6; k++) {
      const t = k / 6, e = r1 > r0 ? Math.sin((Math.PI * t) / 2) : 1 - Math.cos((Math.PI * t) / 2);
      pts.push(...ringAt(P, circ(r0 + (r1 - r0) * e, 40), h0 + (h1 - h0) * t));
    }
  }
  return poly(hull(pts));
}

/** The radius of that eased body at height z. */
function rOf(stack, z) {
  for (let i = 1; i < stack.length; i++) {
    const [r0, h0] = stack[i - 1], [r1, h1] = stack[i];
    if (z <= h1) { const t = (z - h0) / (h1 - h0); return r0 + (r1 - r0) * (r1 > r0 ? Math.sin((Math.PI * t) / 2) : 1 - Math.cos((Math.PI * t) / 2)); }
  }
  return stack[stack.length - 1][0];
}
const KB = [[14, ZT], [25, ZT + 18], [11, ZT + 40]], KC = [[9, ZT + 48], [14, ZT + 60], [4, ZT + 74]];
const A0 = -Math.PI / 4, A1 = (3 * Math.PI) / 4; // the near half, for this camera

function taper(P, front, cx, cy, r0, z0, r1, z1) {
  const sh = (ring) => ring.map((q) => ({ ...q, u: q.u + cx, v: q.v + cy }));
  const lo = sh(circ(r0, 40)), hi = sh(circ(r1, 40)), inner = sh(circ(Math.max(r1 - 1.6, 0.5), 40));
  return { sil: poly(hull(ringAt(P, lo, z0).concat(ringAt(P, hi, z1)))), crease: open(ringAt(P, run(inner, front), z1)) };
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  const C = Cam(45, 0.5, 1.6);
  fit(C, [[-RT, -RT, 0], [RT, RT, 0], [RT, -RT, 0], [-RT, RT, 0], [0, 0, 96], [-RD, -10, ZT + 8 + FL + 6], [10, -RD, ZT + 8 + FL + 6]], 200, 160);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  // the thali: a wide, shallow plate with a raised rim and an engraved ring
  const th = taper(P, front, 0, 0, RT - 8, 0, RT, ZT);
  mk("path", { d: th.sil, class: "sil" }, g);
  mk("path", { d: poly(ringAt(P, circ(RT - 6, 64), ZT)), class: "nf" }, g);
  mk("path", { d: poly(ringAt(P, circ(RT - 30, 64), ZT)), class: "nf lo dash" }, g);
  // an engraved rangoli: twelve petals round the kalash, inside a ring
  const on = (stack, a, z, d = 0) => { const r = rOf(stack, z) + d; return P(Math.cos(a) * r, Math.sin(a) * r, z); };
  const pet = [];
  for (let k = 0; k < 12; k++) {
    const a0 = (k / 12) * Math.PI * 2, p = [];
    for (let j = 0; j < 16; j++) { const t = j <= 8 ? j / 8 : (16 - j) / 8, a = a0 + (j <= 8 ? 1 : -1) * 0.16 * Math.sin(Math.PI * t); p.push(P(Math.cos(a) * (30 + 16 * t), Math.sin(a) * (30 + 16 * t), ZT)); }
    pet.push(poly(p));
  }
  mk("path", { d: pet.join("") + poly(ringAt(P, circ(28, 64), ZT)), class: "nf lo" }, g);

  // diyas by angle round the rim; the far ones before the kalash, the near ones after
  const diyas = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 + 0.5, x = Math.cos(a) * RD, y = Math.sin(a) * RD;
    diyas.push({ i, x, y, a, f: tween(0) });
  }
  const make = (d) => {
    const grp = mk("g", {}, g);
    const bowl = taper(P, front, d.x, d.y, 6, ZT, 12, ZT + 7);
    mk("path", { d: bowl.sil, class: "sil" }, grp);
    // the oil, seen past the far rim, and the near rim
    mk("path", { d: open(ringAt(P, run(circ(9.4, 40).map((q) => ({ ...q, u: q.u + d.x, v: q.v + d.y })), (q) => !front(q)), ZT + 5.4)), class: "nf lo" }, grp);
    mk("path", { d: bowl.crease, class: "nf" }, grp);
    // the spout, pointing out from the centre
    const sx = d.x + Math.cos(d.a) * 12, sy = d.y + Math.sin(d.a) * 12;
    mk("path", { d: seg(P(d.x + Math.cos(d.a) * 9, d.y + Math.sin(d.a) * 9, ZT + 7), P(sx, sy, ZT + 8)), class: "nf" }, grp);
    d.wick = [sx, sy];
    d.flame = mk("path", { class: "sil" }, grp);
    d.dot = mk("circle", { r: 1.4, class: "dot off" }, grp);
  };
  diyas.filter((d) => d.x + d.y < 0).sort((p, q) => p.x + p.y - (q.x + q.y)).forEach(make);

  // the kalash: a round pot, a neck, a ring of mango leaves (far ones behind the coconut) and a coconut
  mk("path", { d: round(P, KB), class: "sil" }, g);
  // a painted band of zigzag round the belly, and a marigold garland draped over the shoulder
  const band = (z) => open(ringAt(P, run(circ(rOf(KB, z), 40), front), z));
  const zig = Array.from({ length: 25 }, (_, k) => on(KB, A0 + 0.14 + ((A1 - A0 - 0.28) * k) / 24, ZT + (k % 2 ? 14 : 20)));
  mk("path", { d: band(ZT + 11) + band(ZT + 23) + open(zig), class: "nf lo" }, g);
  const flowers = Array.from({ length: 11 }, (_, k) => on(KB, A0 + 0.55 + ((A1 - A0 - 1.1) * k) / 10, ZT + 33 - 7 * Math.sin((Math.PI * k) / 10), 1.5));
  mk("path", { d: open(flowers), class: "nf lo" }, g);
  // each marigold a frilled disc with a heart
  const disc = ([x, y], r, f) => poly(Array.from({ length: 24 }, (_, j) => { const t = (j / 24) * Math.PI * 2, q = r + f * Math.cos(8 * t); return [x + q * Math.cos(t), y + q * Math.sin(t) * 0.8]; }));
  flowers.forEach((f) => { mk("path", { d: disc(f, 2.6, 0.45), class: "sil" }, g); mk("path", { d: disc(f, 0.9, 0), class: "nf lo" }, g); });
  const neck = taper(P, front, 0, 0, 10, ZT + 38, 13, ZT + 48);
  mk("path", { d: neck.sil, class: "sil" }, g);
  mk("path", { d: neck.crease, class: "nf lo" }, g);
  const leaf = (k) => {
    const a = (k / 7) * Math.PI * 2 + 0.3, b = P(Math.cos(a) * 11, Math.sin(a) * 11, ZT + 47), t = P(Math.cos(a) * 26, Math.sin(a) * 26, ZT + 58);
    const m = [(b[0] + t[0]) / 2, (b[1] + t[1]) / 2];
    return { near: Math.cos(a) + Math.sin(a) >= 0, d: poly([b, [m[0] + 3, m[1] - 3], t, [m[0] - 3, m[1] + 3]]), rib: seg(b, t) };
  };
  const leaves = [0, 1, 2, 3, 4, 5, 6].map(leaf);
  const leafAt = (l) => { mk("path", { d: l.d, class: "sil" }, g); mk("path", { d: l.rib, class: "nf lo" }, g); };
  leaves.filter((l) => !l.near).forEach(leafAt);
  mk("path", { d: round(P, KC), class: "sil" }, g);
  // the coconut's husk fibres, down its near side
  mk("path", { d: [-0.2, 0.4, 1.0, 1.6].map((a) => open(Array.from({ length: 11 }, (_, k) => on(KC, a, ZT + 52 + 2 * k)))).join(""), class: "nf lo" }, g);
  mk("path", { d: seg(P(0, 0, ZT + 74), P(2, 2, ZT + 84)), class: "nf" }, g);
  leaves.filter((l) => l.near).forEach(leafAt);

  diyas.filter((d) => d.x + d.y >= 0).sort((p, q) => p.x + p.y - (q.x + q.y)).forEach(make);

  /** A flame: a teardrop over the wick, h tall; under 1 it is only an unlit wick. */
  function draw(d, now) {
    const h = tval(d.f, now), [wx, wy] = d.wick, b = P(wx, wy, ZT + 8);
    if (h < 1) { d.flame.setAttribute("d", ""); place(d.dot, b); return; }
    const t = P(wx, wy, ZT + 8 + h), m = P(wx, wy, ZT + 8 + h * 0.32), w = 3 + h * 0.2;
    d.flame.setAttribute("d", poly([b, [m[0] + w, m[1]], t, [m[0] - w, m[1]]]));
    place(d.dot, P(wx, wy, ZT + 8 + h * 0.3));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const d of diyas) { draw(d, now); if (!tdone(d.f, now)) moving = true; }
    return moving;
  });
  bag.add(B.unregister);

  // hit test on the thali's resting top: the angle round its centre picks the diya
  function hit([x, y]) {
    const [wx, wy] = unproj(C, x, y, ZT);
    if (Math.hypot(wx, wy) < 28 || Math.hypot(wx, wy) > RT * 1.5) return -1;
    let best = 0, bd = Infinity;
    diyas.forEach((d, i) => { const e = Math.abs(Math.atan2(Math.sin(Math.atan2(wy, wx) - d.a), Math.cos(Math.atan2(wy, wx) - d.a))); if (e < bd) { bd = e; best = i; } });
    return best;
  }

  let act = null;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act >= 0 ? act : MARK;
    act = a;
    for (const d of diyas) {
      const k = Math.min(Math.abs(d.i - from), N - Math.abs(d.i - from));
      const h = a < 0 ? (d.i === MARK ? FL * 0.8 : 0) : Math.max(0, FL * (1 - k / 4));
      tset(d.f, h, now, k * stag);
      const on = d.i === (a >= 0 ? a : MARK);
      d.flame.classList.toggle("hi", on); d.dot.classList.toggle("off", !on);
    }
    read.textContent = a < 0 ? "rest" : "diya " + (a + 1);
    B.wake();
  }
  setActive(-1);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { stag = v; }, destroy: bag.dispose };
}

hairline({
  name: "festive",
  means: "A Diwali thali of diyas round a kalash: the pointer lights the nearest diya, and the flames beside it catch in turn.",
  rules: [1, 2, 4, 6],
  range: [0, 60, 120],
  tour: [[290, 200], [200, 250], [110, 190], null],
  mount,
});
