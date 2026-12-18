/**
 * Accent furniture: a sideboard on four tapered legs. Three drawers stand on
 * its left and two panelled doors on its right, each with a knob, under an
 * overhanging top that carries a vase, a stack of books and a bowl of fruit.
 * The pointer is a hand on its front: the drawer under it slides out and shows
 * its inside, the door under it swings open on its hinge to show a shelf and a
 * jar, and whatever it leaves closes again. The slider is how far they open.
 */
const {
  Cam, fit, proj, facing, circ, rings, prism, rrect, hull, open, poly, ringAt, run, seg,
  tween, tset, tval, tdone, mk, solid, put, register, pointer, disposer,
} = HL;

const X = 48, Y = 16, ZB = 12, ZT = 52;
// the front's parts at rest, on the face y = Y: [name, x0, x1, z0, z1, kind, hinge]
const PARTS = [
  ["bottom drawer", -45, -17, 14, 25, "drawer"],
  ["middle drawer", -45, -17, 26.5, 37.5, "drawer"],
  ["top drawer", -45, -17, 39, 50, "drawer"],
  ["left door", -14.5, 15, 14, 50, "door", -1],
  ["right door", 16.5, 45, 14, 50, "door", -1],
];

function taper(P, front, cx, cy, r0, z0, r1, z1) {
  const sh = (ring) => ring.map((q) => ({ ...q, u: q.u + cx, v: q.v + cy }));
  const lo = sh(circ(r0, 32)), hi = sh(circ(r1, 32)), inner = sh(circ(Math.max(r1 - 1.2, 0.4), 32));
  return { sil: poly(hull(ringAt(P, lo, z0).concat(ringAt(P, hi, z1)))), crease: open(ringAt(P, run(inner, front), z1)) };
}
/** A disc of radius r in a vertical plane, given as a map from (s, z) to the world. */
const disc = (P, at, s, z, r) => poly(Array.from({ length: 20 }, (_, k) => { const t = (k / 20) * Math.PI * 2; return P(...at(s + Math.cos(t) * r, z + Math.sin(t) * r)); }));
const inQuad = (q, x, y) => q.every((a, i) => { const b = q[(i + 1) % q.length]; return (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]) >= 0; }) ||
  q.every((a, i) => { const b = q[(i + 1) % q.length]; return (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]) <= 0; });

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let most = value;

  const C = Cam(45, 0.5, 2.15);
  fit(C, [[-X, -Y, 0], [X, Y + 30, 0], [X, -Y, 0], [-X - 10, Y + 20, 0], [-30, -4, 80]], 200, 166);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);
  const path = (cls, d = "") => mk("path", { class: cls, d }, g);
  const onFace = (x, z) => [x, Y, z];

  // legs, far to near, then the case, its top, and the panel on its end
  for (const [x, y] of [[-X + 4, -Y + 4], [X - 4, -Y + 4], [-X + 4, Y - 4], [X - 4, Y - 4]]) {
    const l = taper(P, front, x, y, 1.4, 0, 2.6, ZB + 1);
    path("sil", l.sil);
  }
  put(solid(g), prism(P, front, ...rings(-X, -Y, X, Y, 2, 1.2), ZB, ZT));
  path("nf lo", poly(rrect(-Y + 5, ZB + 5, Y - 5, ZT - 5, 2, 4).map((q) => P(X, q.u, q.v))));
  path("nf lo", seg(P(-X + 1, Y, ZB + 1), P(X - 1, Y, ZB + 1)) + seg(P(-15.75, Y, ZB + 1), P(-15.75, Y, ZT - 1)));
  put(solid(g), prism(P, front, ...rings(-X - 2.5, -Y - 2.5, X + 2.5, Y + 2.5, 3, 1.4), ZT, ZT + 3.5));

  // behind every part: its opening
  for (const [, x0, x1, z0, z1] of PARTS) path("nf lo", poly(rrect(x0, z0, x1, z1, 1, 3).map((q) => P(...onFace(q.u, q.v)))));

  // the moving parts: drawers bottom to top, so a drawer out lies over the one below; then the doors
  const live = PARTS.map(([name, x0, x1, z0, z1, kind, hinge]) => ({
    name, x0, x1, z0, z1, kind, hinge, t: tween(0, 520),
    cave: path("nf lo"), things: path("sil"), box: solid(g), inside: path("nf lo"), panel: path("nf lo"), knob: path("sil"), knob2: path("nf"),
    quad: [onFace(x0, z0), onFace(x1, z0), onFace(x1, z1), onFace(x0, z1)].map((p) => P(...p)),
  }));

  function drawPart(p, f) {
    const { x0, x1, z0, z1 } = p, zm = (z0 + z1) / 2;
    if (p.kind === "drawer") {
      const s = f * most, yf = Y + s + 1.5;
      put(p.box, prism(P, front, ...rings(x0 + 0.4, Y, x1 - 0.4, yf, 0.8, 0.8), z0 + 0.4, z1 - 0.4));
      p.inside.setAttribute("d", s > 1.5 ? poly(rrect(x0 + 1.6, Y + 0.3, x1 - 1.6, Y + s, 0.6, 3).map((q) => P(q.u, q.v, z1 - 0.4))) : "");
      const at = (u, z) => [u, yf, z];
      p.panel.setAttribute("d", poly(rrect(x0 + 2.5, z0 + 2.2, x1 - 2.5, z1 - 2.2, 1, 3).map((q) => P(...at(q.u, q.v)))));
      p.knob.setAttribute("d", disc(P, at, (x0 + x1) / 2, zm, 1.5));
      p.knob2.setAttribute("d", disc(P, (u, z) => [u, yf + 1.4, z], (x0 + x1) / 2, zm, 0.9));
      return;
    }
    // inside a door, seen only while it opens: a shelf, a jar on it, a stack of plates under it
    const xm = (x0 + x1) / 2;
    if (f > 0.05) {
      p.cave.setAttribute("d", seg(P(x0 + 1, Y, zm), P(x1 - 1, Y, zm)) + seg(P(x0 + 1, Y - 3, zm), P(x1 - 1, Y - 3, zm)) +
        [0, 1.6, 3.2].map((dz) => taper(P, front, xm - 4, Y - 6, 5.5, z0 + 1 + dz, 6.4, z0 + 2 + dz).sil).join(""));
      p.things.setAttribute("d", taper(P, front, xm + 3, Y - 4.5, 2.8, zm, 3.2, zm + 8).sil + taper(P, front, xm + 3, Y - 4.5, 1.6, zm + 8, 2, zm + 10).sil +
        taper(P, front, xm + 9, Y - 4, 2, zm, 2, zm + 6).sil);
    } else { p.cave.setAttribute("d", ""); p.things.setAttribute("d", ""); }
    // a door turns about its hinge edge, out toward the viewer
    const w = x1 - x0, hx = p.hinge < 0 ? x0 : x1, dir = -p.hinge, a = f * (most / 22) * 1.75;
    const d = [dir * Math.cos(a), Math.sin(a)], n = [-dir * Math.sin(a), Math.cos(a)];
    const at = (t, z, off = 1.5) => [hx + d[0] * t + n[0] * off, Y + d[1] * t + n[1] * off, z];
    const corners = [];
    for (const t of [0.3, w - 0.3]) for (const z of [z0 + 0.4, z1 - 0.4]) for (const off of [0, 1.5]) corners.push(P(...at(t, z, off)));
    p.box.sil.setAttribute("d", poly(hull(corners)));
    p.box.cr.setAttribute("d", seg(P(...at(0.3, z1 - 0.4)), P(...at(w - 0.3, z1 - 0.4))));
    p.inside.setAttribute("d", "");
    p.panel.setAttribute("d", poly(rrect(3, z0 + 3.5, w - 3, z1 - 3.5, 1.5, 3).map((q) => P(...at(q.u, q.v)))) + poly(rrect(5, z0 + 5.5, w - 5, z1 - 5.5, 1, 3).map((q) => P(...at(q.u, q.v)))));
    p.knob.setAttribute("d", disc(P, at, w - 3.2, zm, 1.5));
    p.knob2.setAttribute("d", disc(P, (t, z) => at(t, z, 2.9), w - 3.2, zm, 0.9));
  }

  // on the top: a vase, a stack of books, a bowl of fruit
  const vase = [[3.6, 0, 6.5, 8], [6.5, 8, 4.2, 15], [4.2, 15, 2, 21], [2, 21, 3, 24]];
  for (const [r0, z0, r1, z1] of vase) path("sil", taper(P, front, -30, -4, r0, ZT + 3.5 + z0, r1, ZT + 3.5 + z1).sil);
  path("nf lo", taper(P, front, -30, -4, 2, ZT + 24.5, 3, ZT + 27.5).crease);
  path("nf", seg(P(-30, -4, ZT + 27.5), P(-31, -4, ZT + 34)) + seg(P(-30, -4, ZT + 27.5), P(-27, -3, ZT + 33)));
  [[0, -6, 0], [1.2, -5, 2.4], [-0.8, -6.5, 4.8]].forEach(([dx, y, dz], i) => {
    const b = prism(P, front, ...rings(-6 + dx, y - 6 + i, 10 + dx, y + 5, 0.8, 0.8), ZT + 3.5 + dz, ZT + 5.9 + dz);
    path("sil", b.sil); path("nf lo", b.crease);
  });
  const bowl = taper(P, front, 28, -2, 3.5, ZT + 3.5, 8.5, ZT + 8.5);
  path("sil", bowl.sil);
  for (const [x, y, r] of [[25, -3, 3.4], [30, -4, 3.2], [28, 1, 3.6]]) {
    const f = [];
    for (let k = 0; k < 20; k++) { const t = (k / 20) * Math.PI * 2; f.push(P(x + Math.cos(t) * r * 0.62, y - Math.cos(t) * r * 0.62, ZT + 9 + r * 0.4 + Math.sin(t) * r * 0.75)); }
    path("sil", poly(f));
  }
  path("nf lo", bowl.crease);

  function draw(now) { for (const p of live) drawPart(p, tval(p.t, now)); }
  const B = register(stage, (_dt, now) => { draw(now); return live.some((p) => !tdone(p.t, now)); });
  bag.add(B.unregister);

  let on = null;
  function hover(p) {
    if (p === on) return;
    const now = performance.now();
    if (on) tset(on.t, 0, now, 0);
    if (p) tset(p.t, 1, now, on ? 140 : 0);
    on = p;
    read.textContent = p ? p.name : "rest";
    B.wake();
  }
  read.textContent = "rest";
  draw(performance.now());

  // the part under the pointer, tested against where it stands closed
  bag.add(pointer(stage, {
    move: ([x, y]) => hover(live.find((p) => inQuad(p.quad, x, y)) || null),
    leave: () => hover(null),
  }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { most = v; draw(performance.now()); }, destroy: bag.dispose };
}

hairline({
  name: "furniture",
  means: "A sideboard of three drawers and two doors: the drawer under the pointer slides out, the door under it swings open.",
  rules: [1, 5, 6, 8],
  range: [12, 18, 24],
  tour: [[150, 200], [235, 205], [290, 190], null],
  mount,
});
