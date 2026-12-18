/**
 * Chairs: a spindle-back rocking chair on a round rug. Two curved rockers carry
 * turned legs, a seat with a tufted cushion, arms on turned posts, side and
 * front stretchers, and a back of five spindles under a crest rail, with a
 * finial on each post. The pointer is a hand on the chair: to its left the
 * chair rocks forward, to its right back, rolling on its rockers on a soft
 * spring that sways before it settles. The slider is how far it rocks.
 */
const {
  Cam, fit, proj, facing, circ, rrect, hull, open, poly, run, seg, clamp, rad,
  spring, stepS, mk, register, pointer, disposer,
} = HL;

const W = 22, ZS = 40, R = 120, RK = 4;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let most = value;

  const C = Cam(45, 0.5, 1.7);
  fit(C, [[-W, -70, 0], [W, 66, 0], [-W, 66, 0], [W, -70, 0], [0, -30, ZS + 76], [0, -6, ZS + 76]], 200, 160);
  const P = proj(C), front = facing(C);

  // the chair rolls on its rockers: turn about the rockers' centre, then roll that centre along the floor
  let th = 0;
  const T = (x, y, z) => {
    const dy = y, dz = z - R, c = Math.cos(th), s = Math.sin(th);
    return P(x, R * th + dy * c + dz * s, R - dy * s + dz * c);
  };
  const rz = (y) => R - Math.sqrt(R * R - y * y); // the rocker's underside at y

  /** A round rod between two world points: the hull of a circle at each end, square to it. */
  function rod(a, b, r) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], n = Math.hypot(...d) || 1, u = d.map((v) => v / n);
    const h = Math.abs(u[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
    let e = [u[1] * h[2] - u[2] * h[1], u[2] * h[0] - u[0] * h[2], u[0] * h[1] - u[1] * h[0]];
    const en = Math.hypot(...e); e = e.map((v) => v / en);
    const f = [u[1] * e[2] - u[2] * e[1], u[2] * e[0] - u[0] * e[2], u[0] * e[1] - u[1] * e[0]];
    const pts = [];
    for (const p of [a, b]) for (let k = 0; k < 12; k++) {
      const t = (k / 12) * Math.PI * 2, cs = Math.cos(t) * r, sn = Math.sin(t) * r;
      pts.push(T(p[0] + e[0] * cs + f[0] * sn, p[1] + e[1] * cs + f[1] * sn, p[2] + e[2] * cs + f[2] * sn));
    }
    return poly(hull(pts));
  }
  /** A rounded slab from z0 to z1 over a rounded footprint: silhouette, and the near half of its top edge. */
  function slab(x0, y0, x1, y1, r, z0, z1) {
    const ring = rrect(x0, y0, x1, y1, r, 6), inner = rrect(x0 + 1.2, y0 + 1.2, x1 - 1.2, y1 - 1.2, Math.max(r - 1.2, 0.5), 6);
    const at = (rg, z) => rg.map((q) => T(q.u, q.v, z));
    return { sil: poly(hull(at(ring, z0).concat(at(ring, z1)))), crease: open(at(run(inner, front), z1)) };
  }
  /** A rocker: a curved plank standing in the plane x. */
  function rocker(x) {
    const top = [], bot = [];
    for (let k = 0; k <= 24; k++) { const y = -44 + (82 * k) / 24; bot.push(T(x, y, rz(y))); top.unshift(T(x, y, rz(y) + RK)); }
    return poly(bot.concat(top));
  }

  // the rug lies still under everything
  const rug = rrect(-52, -60, 52, 60, 40, 10);
  mk("path", { d: poly(rug.map((q) => P(q.u, q.v, 0))), class: "nf lo" }, svg);
  mk("path", { d: poly(rrect(-46, -54, 46, 54, 34, 10).map((q) => P(q.u, q.v, 0))), class: "nf lo dash" }, svg);

  const g = mk("g", {}, svg);
  const parts = [];
  const add = (cls, fn) => { parts.push([mk("path", { class: cls }, g), fn]); };
  const xl = -W + 3, xr = W - 3, yb = -15, yf = 15, legTop = ZS;
  // far to near: left rocker, left legs and stretcher, the back, the right back post, right legs, seat, left arm, cushion, right arm, right rocker
  add("sil", () => rocker(-W + 1));
  add("sil", () => rod([xl, yb, rz(yb) + RK], [xl, yb - 1, legTop], 2.2));
  add("sil", () => rod([xl, yf, rz(yf) + RK], [xl, yf, legTop], 2.2));
  add("sil", () => rod([xl, yb, 20], [xl, yf, 20], 1.4));
  add("sil", () => rod([xl, yb - 1, legTop], [xl, -27, ZS + 70], 2.2));
  add("sil", () => rod([xl, -27, ZS + 70], [xl, -28, ZS + 75], 2.8));
  for (let i = 0; i < 5; i++) { const x = -12 + i * 6; add("sil", () => rod([x, -18, ZS + 5], [x, -26, ZS + 60], 1.2)); }
  add("sil", () => slab(-W - 1, -31, W + 1, -24, 3, ZS + 58, ZS + 67).sil);
  add("nf lo", () => { const a = T(-W + 4, -24, ZS + 62.5), b = T(W - 4, -24, ZS + 62.5); return seg(a, b); });
  add("sil", () => rod([xr, yb, rz(yb) + RK], [xr, yb - 1, legTop], 2.2));
  add("sil", () => rod([xr, yb - 1, legTop], [xr, -27, ZS + 70], 2.2));
  add("sil", () => rod([xr, -27, ZS + 70], [xr, -28, ZS + 75], 2.8));
  add("sil", () => rod([xl, yf, 24], [xr, yf, 24], 1.4));
  add("sil", () => rod([xr, yb, 20], [xr, yf, 20], 1.4));
  add("sil", () => rod([xr, yf, rz(yf) + RK], [xr, yf, legTop], 2.2));
  const seat = () => slab(-W, -19, W, 19, 4, ZS, ZS + 5);
  add("sil", () => seat().sil);
  add("nf lo", () => seat().crease);
  add("sil", () => rod([-W + 1, 14, ZS + 5], [-W + 1, 14, ZS + 25], 1.6));
  add("sil", () => slab(-W - 2, -22, -W + 4, 18, 3, ZS + 24, ZS + 27).sil);
  const cush = () => slab(-W + 5, -17, W - 5, 17, 7, ZS + 5, ZS + 11);
  add("sil", () => cush().sil);
  add("nf lo", () => cush().crease);
  add("nf", () => { const pts = []; for (let k = 0; k < 12; k++) { const t = (k / 12) * Math.PI * 2; pts.push(T(Math.cos(t) * 1.6, Math.sin(t) * 1.6, ZS + 11)); } return poly(pts); });
  add("nf lo", () => seg(T(0, -12, ZS + 11), T(0, -2, ZS + 11)) + seg(T(0, 2, ZS + 11), T(0, 12, ZS + 11)) + seg(T(-12, 0, ZS + 11), T(-2, 0, ZS + 11)) + seg(T(2, 0, ZS + 11), T(12, 0, ZS + 11)));
  add("sil", () => rod([W - 1, 14, ZS + 5], [W - 1, 14, ZS + 25], 1.6));
  const armR = () => slab(W - 4, -22, W + 2, 18, 3, ZS + 24, ZS + 27);
  add("sil", () => armR().sil);
  add("nf lo", () => armR().crease);
  add("sil hi", () => rocker(W - 1));

  const rock = spring(0, { k: 38, c: 5 });
  function draw() { th = rock.x; for (const [el, fn] of parts) el.setAttribute("d", fn()); }

  const B = register(stage, (dt) => { const m = stepS(rock, dt); draw(); return m; });
  bag.add(B.unregister);

  function push(t, atRest) {
    rock.t = t;
    const max = rad(most);
    read.textContent = atRest ? "rest" : t > max * 0.3 ? "forward" : t < -max * 0.3 ? "back" : "level";
    B.wake();
  }
  push(0, true);
  draw();

  // left of the chair rocks it forward, right rocks it back
  const cx = P(0, 0, ZS)[0];
  bag.add(pointer(stage, {
    move: ([x]) => push(-clamp((x - cx) / 110, -1, 1) * rad(most), false),
    leave: () => push(0, true),
  }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { most = v; }, destroy: bag.dispose };
}

hairline({
  name: "chairs",
  means: "A spindle-back rocking chair: the pointer on its left rocks it forward, on its right rocks it back, and it sways to rest.",
  rules: [1, 3, 6, 8],
  range: [6, 10, 14],
  tour: [[90, 170], [310, 170], [200, 150], null],
  mount,
});
