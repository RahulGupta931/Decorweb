/**
 * Ceramics: five decorative plates standing in a rounded wooden rack, each
 * with a rim, a well and a painted ring of dots. The plate under the pointer
 * stands upright and lifts; the ones in front lean forward and the ones
 * behind lean back, staggered outwards from it. The slider is the stagger.
 */
const {
  Cam, fit, proj, facing, circ, hull, ringAt, run, open, rings, prism, poly, rad, clamp,
  tween, tset, tval, tdone, mk, solid, put, place, register, pointer, disposer,
} = HL;

const RS = [52, 44, 48, 36, 30], N = RS.length, G = 15, CX = 56, ZB = 12, TK = 1.6, DOTS = 10;
const REST = -14, BACK = -26, FWD = 18, LIFT = 14, MARK = 2;
const X0 = CX - 60, X1 = CX + 60, Y0 = -12, Y1 = (N - 1) * G + 12;

/** A point at angle a and radius r on plate i, leaning th degrees and lifted by lift. */
function onPlate(P, i, th, lift, r, a, back = 0) {
  const R = RS[i], s = Math.sin(rad(th)), c = Math.cos(rad(th));
  const u = CX + r * Math.cos(a), v = R + r * Math.sin(a);
  return P(u, i * G + v * s - back * c, ZB + v * c + back * s + lift);
}
const ring = (P, i, th, lift, r, back) => {
  const pts = [];
  for (let k = 0; k < 48; k++) pts.push(onPlate(P, i, th, lift, r, (k / 48) * Math.PI * 2, back));
  return pts;
};

// each plate's own painting, in plate polar coordinates [r / R, angle]: rosettes, spokes, a spiral, scalloped rims
const petal = (r0, r1, a0, w) => {
  const p = [];
  for (let k = 0; k <= 8; k++) p.push([r0 + (r1 - r0) * (k / 8), a0 + w * Math.sin((Math.PI * k) / 8)]);
  for (let k = 7; k > 0; k--) p.push([r0 + (r1 - r0) * (k / 8), a0 - w * Math.sin((Math.PI * k) / 8)]);
  return { c: 1, p };
};
const loop = (f) => ({ c: 1, p: Array.from({ length: 160 }, (_, k) => [f((k / 160) * Math.PI * 2), (k / 160) * Math.PI * 2]) });
const spoke = (r0, r1, a) => ({ c: 0, p: [[r0, a], [r1, a]] });
const each = (m, f) => Array.from({ length: m }, (_, k) => f((k / m) * Math.PI * 2));
const PAT = [
  [loop(() => 0.2), loop(() => 0.34), loop((a) => 0.93 + 0.03 * Math.sin(12 * a))],
  [loop(() => 0.16), ...each(12, (a) => spoke(0.2, 0.44, a)), ...each(24, (a) => spoke(0.89, 0.97, a))],
  [{ c: 0, p: Array.from({ length: 72 }, (_, k) => [0.04 + (0.4 * k) / 71, (k / 71) * Math.PI * 6]) }, loop((a) => 0.93 + 0.025 * Math.sin(14 * a))],
  [...each(5, (a) => petal(0.08, 0.42, a, 0.45)), loop(() => 0.07), ...each(20, (a) => spoke(0.89, 0.97, a))],
  [...each(8, (a) => petal(0.1, 0.46, a, 0.28)), loop((a) => 0.93 + 0.025 * Math.sin(16 * a))],
];

/** Whether screen point q is inside polygon pts. */
function inside([x, y], pts) {
  let hit = false;
  for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) {
    const [xa, ya] = pts[a], [xb, yb] = pts[b];
    if ((ya > y) !== (yb > y) && x < ((xb - xa) * (y - ya)) / (yb - ya) + xa) hit = !hit;
  }
  return hit;
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  const C = Cam(45, 0.5, 1.6);
  fit(C, [[X0, Y0, 0], [X1, Y1, 0], [X1, Y0, 0], [X0, Y1, 0], [X0, Y0, ZB + 2 * RS[0] + LIFT], [X1, Y1, ZB + 2 * RS[3] + LIFT]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  // the rack: a rounded block, with a groove along its top that the plates stand in
  const [outer, inner] = rings(X0, Y0, X1, Y1, 12, 2);
  put(solid(g), prism(P, front, outer, inner, 0, ZB));
  mk("path", { d: poly([P(X0 + 14, -3, ZB), P(X1 - 14, -3, ZB), P(X1 - 14, Y1 - 9, ZB), P(X0 + 14, Y1 - 9, ZB)]), class: "nf lo" }, g);

  // a pair of dowels at each end of the rack between slots, so each plate stands in its own bay
  const pegs = (y) => [X0 + 6, X1 - 6].forEach((x) => {
    const at = (r) => circ(r, 24).map((q) => ({ ...q, u: q.u + x, v: q.v + y }));
    mk("path", { d: poly(hull(ringAt(P, at(2.4), ZB).concat(ringAt(P, at(2.4), ZB + 16)))), class: "sil" }, g);
    mk("path", { d: open(ringAt(P, run(at(1.4), front), ZB + 16)), class: "nf" }, g);
  });
  pegs(-G / 2);

  // plates, back to front
  const plates = RS.map((R, i) => {
    const grp = mk("g", {}, g);
    const back = mk("path", { class: "lo" }, grp), face = mk("path", { class: "sil" }, grp);
    const rim = mk("path", { class: "nf lo" }, grp), well = mk("path", { class: "nf" }, grp);
    const paint = mk("path", { class: "nf lo" }, grp);
    const dots = [];
    for (let k = 0; k < DOTS; k++) dots.push(mk("circle", { r: 1.1, class: "dot off" }, grp));
    pegs((i + 0.5) * G);
    return { i, back, face, rim, well, paint, dots, a: tween(REST), z: tween(0) };
  });

  function draw(pl, now) {
    const th = tval(pl.a, now), lift = tval(pl.z, now), R = RS[pl.i];
    pl.back.setAttribute("d", poly(ring(P, pl.i, th, lift, R, TK)));
    pl.face.setAttribute("d", poly(ring(P, pl.i, th, lift, R, 0)));
    pl.rim.setAttribute("d", poly(ring(P, pl.i, th, lift, R * 0.86, 0)));
    pl.well.setAttribute("d", poly(ring(P, pl.i, th, lift, R * 0.5, 0)));
    pl.paint.setAttribute("d", PAT[pl.i].map((l) => (l.c ? poly : open)(l.p.map(([r, a]) => onPlate(P, pl.i, th, lift, R * r, a)))).join(""));
    pl.dots.forEach((d, k) => place(d, onPlate(P, pl.i, th, lift, R * 0.68, (k / DOTS) * Math.PI * 2)));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const pl of plates) { draw(pl, now); if (!tdone(pl.a, now) || !tdone(pl.z, now)) moving = true; }
    return moving;
  });
  bag.add(B.unregister);

  // hit test against the resting discs: the nearest plate whose rest outline holds the pointer
  const rest = RS.map((_, i) => ring(P, i, REST, 0, RS[i], 0));
  const hit = (q) => { for (let i = N - 1; i >= 0; i--) if (inside(q, rest[i])) return i; return -1; };

  let act = null;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act >= 0 ? act : MARK;
    act = a;
    plates.forEach((pl, i) => {
      const k = Math.abs(i - from);
      tset(pl.a, a < 0 ? REST : i < a ? BACK : i > a ? FWD : 0, now, k * stag);
      tset(pl.z, i === a ? LIFT : 0, now, k * stag);
      const on = i === (a >= 0 ? a : MARK);
      pl.well.classList.toggle("hi", on);
      pl.face.classList.toggle("hi", i === a);
      pl.dots.forEach((d) => d.classList.toggle("off", !on));
    });
    read.textContent = a < 0 ? "rest" : "plate " + (a + 1);
    B.wake();
  }
  setActive(-1);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { stag = clamp(v, 0, 120); }, destroy: bag.dispose };
}

hairline({
  name: "ceramics",
  means: "Decorative plates in a rack: the plate under the pointer stands up, and the others lean away from it in turn.",
  rules: [1, 2, 4, 6],
  range: [0, 40, 90],
  tour: [[160, 110], [215, 170], [260, 215], null],
  mount,
});
