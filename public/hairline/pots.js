/**
 * Pots: a ribbed table planter on its saucer, with seven leaves rising from
 * the soil. The pointer is the light: every leaf turns towards it on its own
 * spring, the ones already facing it the most, the ones facing away a little.
 * The leaf pointing nearest the light is bright. The slider is how far they turn.
 */
const {
  Cam, fit, proj, unproj, facing, circ, hull, open, poly, ringAt, run, seg, clamp,
  spring, stepS, mk, register, pointer, disposer,
} = HL;

const ZR = 74, ZS = 68, RT = 42;
// each leaf: base offset, rest azimuth, tilt from upright, length
const LEAVES = [
  [-6, -4, -2.4, 0.5, 96], [5, -6, -1.2, 0.62, 84], [8, 4, 0.2, 0.7, 90], [-2, 7, 1.5, 0.66, 82],
  [-8, 2, 2.7, 0.58, 88], [2, -1, -0.5, 0.22, 112], [0, 3, 0.9, 0.42, 100],
];
const MARK = 5;

function taper(P, front, r0, z0, r1, z1) {
  const lo = circ(r0, 48), hi = circ(r1, 48), inner = circ(Math.max(r1 - 2, 1), 48);
  return { sil: poly(hull(ringAt(P, lo, z0).concat(ringAt(P, hi, z1)))), crease: open(ringAt(P, run(inner, front), z1)) };
}
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let turn = value;

  const C = Cam(45, 0.5, 1.5);
  fit(C, [[-60, -60, 0], [60, 60, 0], [60, -60, 0], [-60, 60, 0], [0, 0, ZS + 112], [-50, -50, ZS + 90], [50, 50, ZS + 70]], 200, 160);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const sau = taper(P, front, 36, 0, 46, 8);
  mk("path", { d: sau.sil, class: "sil" }, g);
  mk("path", { d: sau.crease, class: "nf lo" }, g);
  const pot = taper(P, front, 30, 8, RT, ZR);
  mk("path", { d: pot.sil, class: "sil" }, g);
  // ribs on the near face, between a foot band and a rim band
  const rAt = (z) => 30 + ((RT - 30) * (z - 8)) / (ZR - 8);
  const band = (z) => mk("path", { d: open(ringAt(P, run(circ(rAt(z), 48), front), z)), class: "nf lo" }, g);
  band(16); band(ZR - 9);
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    if (!front({ nu: Math.cos(a - 0.3), nv: Math.sin(a - 0.3) }) || !front({ nu: Math.cos(a + 0.3), nv: Math.sin(a + 0.3) })) continue;
    mk("path", { d: seg(P(c * rAt(19), s * rAt(19), 19), P(c * rAt(ZR - 12), s * rAt(ZR - 12), ZR - 12)), class: "nf lo" }, g);
  }
  // the mouth: the far half of the rim seen inside, the soil with a few pebbles, and the near rim
  mk("path", { d: open(ringAt(P, run(circ(RT - 3, 48), (q) => !front(q)), ZR)), class: "nf lo" }, g);
  mk("path", { d: poly(ringAt(P, circ(RT - 4, 48), ZS)), class: "nf lo" }, g);
  [[-16, 12, 2.6], [20, -6, 2.2], [-6, -22, 2.8], [22, 16, 2], [-26, -6, 2.2], [10, 24, 2.6], [-20, 24, 1.8]].forEach(([x, y, r]) =>
    mk("path", { d: poly(ringAt(P, circ(r, 10).map((q) => ({ u: x + q.u, v: y + q.v })), ZS)), class: "nf lo" }, g));
  mk("path", { d: pot.crease, class: "nf" }, g);
  const lg = mk("g", {}, g);

  const leaves = LEAVES.map(([bx, by, az, tilt, L]) => ({
    bx, by, az, tilt, L,
    grp: mk("g", {}, lg), a: spring(az, { k: 70, c: 14 }), t: spring(tilt, { k: 70, c: 14 }),
  }));
  leaves.forEach((lf) => {
    lf.stem = mk("path", { class: "nf" }, lf.grp);
    lf.blade = mk("path", { class: "sil" }, lf.grp);
    lf.rib = mk("path", { class: "nf lo" }, lf.grp);
    lf.vein = mk("path", { class: "nf lo" }, lf.grp);
  });

  /** A leaf: a stem rising at (a, t), and a lens-shaped blade on its outer part, broad across the stem. */
  function draw(lf) {
    const a = lf.a.x, t = lf.t.x, ca = Math.cos(a), sa = Math.sin(a), st = Math.sin(t), ct = Math.cos(t);
    const at = (f, w) => P(lf.bx + ca * st * lf.L * f - sa * w, lf.by + sa * st * lf.L * f + ca * w, ZS + ct * lf.L * f);
    const W = lf.L * 0.17, left = [], right = [];
    for (let k = 0; k <= 8; k++) {
      const f = 0.38 + (k / 8) * 0.62, w = W * Math.sin(Math.PI * (k / 8));
      left.push(at(f, w)); right.unshift(at(f, -w));
    }
    lf.stem.setAttribute("d", seg(at(0, 0), at(0.38, 0)));
    lf.blade.setAttribute("d", poly(left.concat(right)));
    lf.rib.setAttribute("d", seg(at(0.42, 0), at(0.94, 0)));
    const wf = (f) => W * Math.sin(Math.PI * ((f - 0.38) / 0.62)) * 0.72;
    lf.vein.setAttribute("d", [0.5, 0.62, 0.74, 0.84].map((f) =>
      seg(at(f, 0), at(f + 0.07, wf(f + 0.07))) + seg(at(f, 0), at(f + 0.07, -wf(f + 0.07)))).join(""));
    lf.depth = lf.bx + lf.by + (ca + sa) * st * lf.L * 0.6;
  }

  const B = register(stage, (dt) => {
    let m = false;
    for (const lf of leaves) { if (stepS(lf.a, dt)) m = true; if (stepS(lf.t, dt)) m = true; draw(lf); }
    leaves.slice().sort((p, q) => p.depth - q.depth).forEach((lf) => lg.appendChild(lf.grp));
    return m;
  });
  bag.add(B.unregister);

  const side = (a) => ["front", "left", "back", "right"][((Math.round((a - Math.PI / 4) / (Math.PI / 2)) % 4) + 4) % 4];
  function light(dir) {
    let best = MARK, bd = Infinity;
    leaves.forEach((lf, i) => {
      if (dir === null) { lf.a.t = lf.az; lf.t.t = lf.tilt; return; }
      const d = wrap(dir - lf.az), f = 0.45 + 0.55 * Math.cos(d / 2);
      lf.a.t = lf.az + d * f * turn;
      lf.t.t = clamp(lf.tilt + 0.32 * f * turn, 0.2, 1.1);
      if (Math.abs(d) < bd) { bd = Math.abs(d); best = i; }
    });
    leaves.forEach((lf, i) => lf.blade.classList.toggle("hi", i === best));
    read.textContent = dir === null ? "rest" : side(dir);
    B.wake();
  }
  light(null);

  bag.add(pointer(stage, {
    // the light's direction, read on the plane the leaves rise through
    move: ([x, y]) => { const [wx, wy] = unproj(C, x, y, ZS + 40); light(Math.atan2(wy, wx)); },
    leave: () => light(null),
  }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { turn = v; }, destroy: bag.dispose };
}

hairline({
  name: "pots",
  means: "A table planter whose leaves turn towards the pointer, as a plant turns towards the light.",
  rules: [1, 3, 5, 8],
  range: [0.4, 0.75, 1],
  tour: [[300, 150], [110, 170], [200, 270], null],
  mount,
});
