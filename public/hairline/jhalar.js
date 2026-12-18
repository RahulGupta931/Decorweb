/**
 * Jhalar: a festive string-light curtain hung across a window. A four-pane
 * window stands on its sill; in front of it a rounded rail with ball finials
 * sits on two brackets, and its cord runs down to an adapter on the sill. Ten
 * strands hang from the rail in a scallop of long and short, each with a cap
 * and five glass bulbs. The strand under the pointer swings out towards the
 * viewer and its bulbs light; its neighbours swing less and later, a ripple
 * along the rail. The slider is the stagger, in ms.
 */
const {
  Cam, fit, proj, rings, prism, facing, rrect, circ, hull, open, ringAt, seg, poly, clamp, rad,
  tween, tset, tval, tdone, mk, solid, put, place, register, pointer, disposer,
} = HL;

const N = 10, GAP = 22, X0 = -GAP * (N - 1) / 2, ZR = 140, K = 5, SWING = 34;
const LEN = (i) => 92 + 30 * Math.sin((i / (N - 1)) * Math.PI) - (i % 2 ? 14 : 0);

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  const C = Cam(45, 0.5, 1.16);
  const xa = X0 - 12, xb = -X0 + 12, WY = -14, WT = ZR + 18;
  fit(C, [[xa, WY, WT], [xb, WY, WT], [xa, 60, 0], [xb + 6, 60, 0], [xa, -16, 0]], 200, 160);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const paint = (d, cls) => mk("path", { d, class: cls }, g);
  const box = (x0, y0, x1, y1, r, b, z0, z1) => { const [o, i] = rings(x0, y0, x1, y1, r, b); put(solid(g), prism(P, front, o, i, z0, z1)); };
  // the sill, and on it a four-pane window behind the curtain
  box(xa - 6, -18, xb + 6, 26, 10, 1.6, 0, 6);
  const onWin = (r) => poly(r.map((q) => P(q.u, WY, q.v)));
  const zm = (6 + WT) / 2;
  paint(onWin(rrect(xa + 4, 6, xb - 4, WT, 6, 5)), "sil");
  paint([[xa + 11, 13, -3.5, zm - 3.5], [3.5, 13, xb - 11, zm - 3.5], [xa + 11, zm + 3.5, -3.5, WT - 7], [3.5, zm + 3.5, xb - 11, WT - 7]]
    .map(([u0, v0, u1, v1]) => onWin(rrect(u0, v0, u1, v1, 3, 4))).join(""), "nf lo");
  // brackets from the window to the rail, the cord down the right end and its adapter on the sill
  box(xa + 8, WY, xa + 14, -3, 1.5, 0.5, ZR + 1, ZR + 6);
  box(xb - 14, WY, xb - 8, -3, 1.5, 0.5, ZR + 1, ZR + 6);
  const cord = [];
  for (let k = 0; k <= 12; k++) { const t = k / 12; cord.push(P(xb + 2 + 4 * Math.sin(Math.PI * t), -4 - 4 * t, ZR - (ZR - 12) * t)); }
  paint(open(cord), "nf");
  box(xb - 4, -12, xb + 6, -2, 2, 0.6, 6, 13);

  // strands, left (far) to right (near), each a line and K bulbs
  const strands = [];
  for (let i = 0; i < N; i++) {
    const grp = mk("g", {}, g);
    const line = mk("path", { class: "nf" }, grp);
    const cap = mk("path", { class: "sil" }, grp);
    const glass = [], bulbs = [];
    for (let k = 0; k < K; k++) {
      const big = k === K - 1;
      glass.push(mk("ellipse", { rx: big ? 3.6 : 2.8, ry: big ? 4.6 : 3.6, class: "nf lo" }, grp));
      bulbs.push(mk("circle", { r: big ? 1.6 : 1.2, class: "dot off" }, grp));
    }
    strands.push({ i, x: X0 + i * GAP, line, cap, glass, bulbs, th: tween(0) });
  }

  // the rail last, so its plate covers every strand's knot, with a ball finial at each end
  box(xa, -4, xb, 4, 4, 1, ZR, ZR + 7);
  for (const x of [xa - 3, xb + 3]) {
    const ball = [];
    for (const [r, z] of [[2, ZR - 1], [5, ZR + 3.5], [2, ZR + 8]]) ball.push(...ringAt(P, circ(r, 24).map((q) => ({ ...q, u: q.u + x })), z));
    paint(poly(hull(ball)), "sil");
  }

  function draw(s, now) {
    const th = rad(tval(s.th, now)), L = LEN(s.i), sn = Math.sin(th), cs = Math.cos(th);
    const at = (t) => P(s.x, t * sn, ZR - t * cs);
    s.line.setAttribute("d", seg(at(0), at(L)));
    const c0 = at(1), c1 = at(6);
    s.cap.setAttribute("d", poly([[c0[0] - 2, c0[1]], [c0[0] + 2, c0[1]], [c1[0] + 2, c1[1]], [c1[0] - 2, c1[1]]]));
    s.bulbs.forEach((b, k) => {
      const p = at(L * (k + 1) / K);
      place(b, p);
      s.glass[k].setAttribute("cx", p[0]); s.glass[k].setAttribute("cy", p[1] + 0.6);
    });
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const s of strands) { draw(s, now); if (!tdone(s.th, now)) moving = true; }
    return moving;
  });
  bag.add(B.unregister);

  // hit test: the pointer's screen x against the strands' resting screen x
  const sx = strands.map((s) => P(s.x, 0, ZR - LEN(s.i) / 2));
  function hit([x, y]) {
    let best = -1, bd = GAP;
    sx.forEach(([px, py], i) => {
      const d = Math.abs(x - px);
      if (d < bd && y > py - 90 && y < py + 90) { bd = d; best = i; }
    });
    return best;
  }

  const REST = 6; // one strand lit at rest
  let act = null;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act >= 0 ? act : REST;
    act = a;
    for (const s of strands) {
      const k = Math.abs(s.i - from);
      tset(s.th, a < 0 ? 0 : clamp(SWING * (1 - k / 4), 0, SWING), now, k * stag);
      const on = s.i === (a >= 0 ? a : REST);
      s.line.classList.toggle("hi", on);
      s.bulbs.forEach((b) => { b.classList.toggle("off", !on); });
      s.glass.forEach((e) => { e.classList.toggle("lo", !on); e.classList.toggle("hi", on); });
    }
    read.textContent = a < 0 ? "rest" : "strand " + String(a + 1).padStart(2, "0");
    B.wake();
  }
  setActive(-1);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { stag = v; }, destroy: bag.dispose };
}

hairline({
  name: "jhalar",
  means: "A curtain of string lights: the strand under the pointer swings out and lights, and the swing ripples along the rail.",
  rules: [1, 2, 4, 8],
  range: [0, 40, 80],
  tour: [[150, 170], [230, 190], [290, 220], null],
  mount,
});
