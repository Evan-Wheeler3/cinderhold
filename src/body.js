import * as T from 'three';
import { V } from './kit.js';
const Q = () => new T.Quaternion(),
  D2R = Math.PI / 180,
  cl = (v, a, b) => Math.max(a, Math.min(b, v));
const m4 = new T.Matrix4(),
  _b = V(),
  _c = V();
function frame(a, b, q = Q()) {
  const x = a.clone().normalize(),
    y = _b.copy(b).addScaledVector(x, -x.dot(b)).normalize().clone();
  return q.setFromRotationMatrix(m4.makeBasis(x, y, _c.crossVectors(x, y)));
}
// every number a pose is made of. [size, default]
export const CH = {
  root: [3, [0, -0.095, 0]],
  pel: [3, [0, -24, 0]],
  spi: [3, [4, -6, 0]],
  che: [3, [3, -10, 0]],
  nec: [3, [0, 16, 0]],
  hea: [3, [3, 18, 0]],
  lc: [3, [0, 0, 4]],
  rc: [3, [0, 0, -6]],
  lf: [3, [0.16, 0.077, 0.26]],
  lfp: [3, [0.25, 0, 1]],
  lt: [3, [0, 2, 0]],
  rf: [3, [-0.22, 0.085, -0.24]],
  rfp: [3, [-0.7, 0, 0.8]],
  rt: [3, [0, -52, 0]],
  rh: [3, [-0.5, 1.27, 0.1]],
  rp: [3, [-0.8, -0.6, -0.4]],
  d: [3, [-0.36, 0.58, 0.73]],
  ed: [3, [0, 0, 0]],
  lh: [3, [0.1, 1.27, 0.45]],
  lp: [3, [0.8, -0.6, 0]],
  n: [3, [0.18, 0.1, 1]],
  open: [1, [0]],
  two: [1, [0]],
  tw: [1, [0]],
};
export const KEYS = Object.keys(CH);
let off = 0;
export const OF = {};
for (const k of KEYS) {
  OF[k] = off;
  off += CH[k][0];
}
export const NP = off;
export const pack = (o, base) => {
  const a = new Float32Array(NP);
  if (base) a.set(base);
  else for (const k of KEYS) a.set(CH[k][1], OF[k]);
  for (const k in o) {
    if (OF[k] === undefined) throw Error('channel ' + k);
    a.set(typeof o[k] === 'number' ? [o[k]] : o[k], OF[k]);
  }
  return a;
};
// a clip = keys [time, pose, stop?]. tangents flow through a key unless it stops there
export function clip(keys, base, o = {}) {
  let last = base;
  const K = keys.map(([t, p, s]) => {
    last = pack(p, o.abs ? base : last);
    return { t, p: last, s };
  });
  const n = K.length;
  K.forEach((k, i) => {
    k.m = new Float32Array(NP);
    if (k.s || i === 0 || i === n - 1) return;
    const a = K[i - 1],
      b = K[i + 1],
      h0 = k.t - a.t,
      h1 = b.t - k.t;
    for (let j = 0; j < NP; j++) {
      const s0 = (k.p[j] - a.p[j]) / h0,
        s1 = (b.p[j] - k.p[j]) / h1;
      k.m[j] = s0 * s1 <= 0 ? 0 : (s0 * h1 + s1 * h0) / (h0 + h1);
    }
  });
  return { K, len: K[n - 1].t, ...o };
}
export function sample(c, t, out) {
  const K = c.K;
  if (t <= K[0].t) {
    out.set(K[0].p);
    return out;
  }
  if (t >= c.len) {
    out.set(K[K.length - 1].p);
    return out;
  }
  let i = 0;
  while (K[i + 1].t < t) i++;
  const a = K[i],
    b = K[i + 1],
    h = b.t - a.t,
    u = (t - a.t) / h,
    u2 = u * u,
    u3 = u2 * u,
    A = 2 * u3 - 3 * u2 + 1,
    B = (u3 - 2 * u2 + u) * h,
    C = -2 * u3 + 3 * u2,
    E = (u3 - u2) * h;
  for (let j = 0; j < NP; j++) out[j] = A * a.p[j] + B * a.m[j] + C * b.p[j] + E * b.m[j];
  return out;
}
export class Body {
  constructor(r, scale = 1) {
    this.s = scale;
    this.root = new T.Group();
    this.g = new T.Group();
    this.root.add(this.g);
    this.root.scale.setScalar(scale);
    const B = (this.b = {}),
      l = (this.l = r.bones.map(([n, p, h]) => {
        const b = new T.Bone();
        b.name = n;
        b.userData.rest = V(...h);
        B[n] = b;
        return b;
      }));
    r.bones.forEach(([n, p, h], i) => {
      (p < 0 ? this.g : l[p]).add(l[i]);
      l[i].position.copy(l[i].userData.rest);
      if (p >= 0) l[i].position.sub(l[p].userData.rest);
    });
    this.root.updateMatrixWorld(true);
    this.skel = new T.Skeleton(
      l,
      l.map(b => new T.Matrix4().makeTranslation(...b.userData.rest.clone().negate().toArray())),
    );
    const H = k => B[k].userData.rest;
    this.H = H;
    this.hand = r.hand;
    this.W = {};
    this.O = {};
    for (const b of l) {
      this.W[b.name] = Q();
      this.O[b.name] = V();
    }
    this.par = {};
    r.bones.forEach(([n, p]) => (this.par[n] = p < 0 ? null : r.bones[p][0]));
    const L = (this.L = {});
    for (const s of ['l', 'r'])
      for (const [k, a, b, c, fx] of [
        ['arm', 'ua', 'fa', 'ha', V(0, 0, 1)],
        ['leg', 'th', 'sh', 'ft', V(0, 0, -1)],
      ]) {
        const A = H(s + a),
          E = H(s + b),
          C = H(s + c),
          du = E.clone().sub(A),
          df = C.clone().sub(E),
          n = V().crossVectors(du, fx).normalize();
        L[s + k] = {
          a: s + a,
          b: s + b,
          c: s + c,
          l1: du.length(),
          l2: df.length(),
          iu: frame(du, n).invert(),
          il: frame(df, n).invert(),
          df: df.normalize(),
        };
      }
    for (const s of ['l', 'r']) {
      const h = r.hand[s],
        a = V(...h.a),
        fd = V(...h.fd),
        df = L[s + 'arm'].df,
        pn = V(...h.palm).negate();
      h.ax = a;
      h.ih = frame(a, fd).invert();
      h.ctr = V(...h.c).sub(H(s + 'ha'));
      h.dor = pn.addScaledVector(df, -pn.dot(df)).normalize();
      h.perp = V()
        .crossVectors(df, V(0.2, 0.9, 0.3))
        .normalize();
      for (const k of ['grip', 'open'])
        h[k] = Object.fromEntries(Object.entries(h[k]).map(([n, q]) => [n, new T.Quaternion(...q)]));
    }
    this.ang = { l: 0, r: 0 };
    this.sword = new T.Group();
    this.sword.position.set(...r.sword[0]);
    this.sword.quaternion.set(...r.sword[1]);
    B.rha.add(this.sword);
    this.shield = new T.Group();
    B.lfa.add(this.shield);
    this.add = [V(), V(), V()];
    this.av = [V(), V(), V()];
  }
  // a knock: springs on hips, chest and head that ring out on top of any animation
  // h: where the blow landed, 0 at the hips to 1 at the head. a high blow snaps the head, a low one rocks the hips
  knock(x, y, z, m = 1, h = 0.5) {
    const lo = 1.4 - h,
      hi = 0.6 + h;
    this.av[0].add(V(x, y, z).multiplyScalar(0.35 * m * lo));
    this.av[1].add(V(x, y, z).multiplyScalar(m));
    this.av[2].add(V(x, y, z).multiplyScalar(1.5 * m * hi));
  }
  springs(dt) {
    const K = [190, 150, 120],
      C = [17, 14, 11];
    for (let i = 0; i < 3; i++) {
      const a = this.add[i],
        v = this.av[i];
      for (let q = 0; q < 2; q++) {
        v.addScaledVector(a, (-K[i] * dt) / 2).multiplyScalar(Math.exp((-C[i] * dt) / 2));
        a.addScaledVector(v, dt / 2);
      }
    }
  }
  solve(p) {
    const g = k => V(p[OF[k]], p[OF[k] + 1], p[OF[k] + 2]),
      { W, O, H, L } = this,
      eu = (k, i) => {
        const a = i === undefined ? null : this.add[i],
          x = p[OF[k]] + (a ? a.x : 0),
          y = p[OF[k] + 1] + (a ? a.y : 0),
          z = p[OF[k] + 2] + (a ? a.z : 0);
        return Q().setFromEuler(new T.Euler(x * D2R, y * D2R, z * D2R, 'YXZ'));
      };
    const R = g('root');
    O.pelvis.copy(H('pelvis')).add(R);
    W.pelvis.copy(eu('pel', 0));
    const ch = (n, q) => {
      const u = this.par[n];
      W[n].copy(W[u]).multiply(q);
      O[n].copy(H(n)).sub(H(u)).applyQuaternion(W[u]).add(O[u]);
    };
    ch('spine', eu('spi'));
    ch('chest', eu('che', 1));
    ch('neck', eu('nec'));
    ch('head', eu('hea', 2));
    ch('lclav', eu('lc'));
    ch('rclav', eu('rc'));
    const pl0 = k => {
      const u = this.par[k];
      O[k].copy(H(k)).sub(H(u)).applyQuaternion(W[u]).add(O[u]);
    };
    for (const s of 'lr') {
      pl0(s + 'ua');
      pl0(s + 'th');
    }
    const limb = (id, tg, pole) => {
      const l = L[id],
        S = O[l.a],
        v = tg.clone().sub(S),
        M = l.l1 + l.l2,
        d = cl(v.length(), 0.12, M * 0.992);
      v.normalize();
      const ca = cl((l.l1 * l.l1 + d * d - l.l2 * l.l2) / (2 * l.l1 * d), -1, 1),
        q = pole.clone().addScaledVector(v, -pole.dot(v)).normalize(),
        E = S.clone()
          .addScaledVector(v, ca * l.l1)
          .addScaledVector(q, Math.sqrt(1 - ca * ca) * l.l1),
        C = S.clone().addScaledVector(v, d),
        d1 = E.clone().sub(S).normalize(),
        d2 = C.clone().sub(E).normalize(),
        n = V().crossVectors(d1, d2);
      if (n.lengthSq() < 1e-7) n.crossVectors(q, d1).negate();
      n.normalize();
      W[l.a].copy(frame(d1, n)).multiply(l.iu);
      W[l.b].copy(frame(d2, n)).multiply(l.il);
      O[l.b].copy(E);
      O[l.c].copy(C);
      return d2;
    };
    const base = V(0, -0.095, 0),
      mv = R.clone().sub(base);
    mv.y *= 0.85;
    for (const s of ['l', 'r']) {
      limb(s + 'leg', g(s + 'f'), g(s + 'fp'));
      W[s + 'ft'].copy(
        Q().setFromEuler(new T.Euler(p[OF[s + 't']] * D2R, p[OF[s + 't'] + 1] * D2R, p[OF[s + 't'] + 2] * D2R, 'YXZ')),
      );
    }
    const held = (s, tg, pole, D, ed) => {
      const h = this.hand[s],
        dd = D.clone().normalize();
      let d2 = limb(s + 'arm', tg, pole);
      let q;
      for (let it = 0; it < 2; it++) {
        const lim = 0.9,
          c = dd.dot(d2);
        if (Math.abs(c) > lim) {
          const w = dd.clone().addScaledVector(d2, -c).normalize();
          dd.copy(d2)
            .multiplyScalar(Math.sign(c) * lim)
            .addScaledVector(w, Math.sqrt(1 - lim * lim));
        }
        q = frame(dd, d2.clone().add(ed)).multiply(h.ih);
        if (it === 0) {
          const off = h.ctr.clone().applyQuaternion(q);
          d2 = limb(s + 'arm', tg.clone().sub(off), pole);
        }
      } // tg is where the hilt sits, not the wrist
      this.roll(s, d2, h.perp.clone().applyQuaternion(W[s + 'fa']), h.perp.clone().applyQuaternion(q), 0.72);
      W[s + 'ha'].copy(q);
      return dd;
    };
    const D = held('r', g('rh').add(mv), g('rp'), g('d'), g('ed').multiplyScalar(1.6));
    this.D = D;
    const two = p[OF.two];
    if (two > 0.5) {
      const h = this.hand.r,
        c = O.rha.clone().add(h.ctr.clone().applyQuaternion(W.rha));
      held('l', c.addScaledVector(D, -0.15), g('lp'), D, V());
    } else {
      const h = this.hand.l,
        d2 = limb('larm', g('lh').add(mv), g('lp'));
      this.roll('l', d2, h.dor.clone().applyQuaternion(W.lfa), g('n'), 1);
      W.lha.copy(W.lfa);
    }
    // local rotations, and half-bend helpers so plates never shear
    const B = this.b,
      loc = n => {
        const u = this.par[n];
        B[n].quaternion.copy(u ? W[u].clone().invert().multiply(W[n]) : W[n]);
      };
    for (const n of ['pelvis', 'spine', 'chest', 'neck', 'head']) loc(n);
    for (const s of 'lr') {
      for (const n of ['clav', 'ua', 'fa', 'ha', 'th', 'sh', 'ft']) loc(s + n);
      const hf = (a, b, k) => B[s + a].quaternion.identity().slerp(B[s + b].quaternion, k);
      hf('pd', 'ua', 0.52);
      hf('el', 'fa', 0.5);
      hf('kn', 'sh', 0.5);
      hf('ts', 'th', 0.62);
      const h = this.hand[s],
        o = s === 'l' ? cl(p[OF.open], 0, 1) : 0;
      for (const k in h.grip) {
        B[k].quaternion.copy(h.grip[k]);
        o && B[k].quaternion.slerp(h.open[k], o);
      }
    }
    B.pelvis.position.copy(O.pelvis);
  }
  roll(s, ax, x, y, k) {
    x.addScaledVector(ax, -x.dot(ax)).normalize();
    y = y.clone().addScaledVector(ax, -y.dot(ax)).normalize();
    let a = Math.atan2(_c.crossVectors(x, y).dot(ax), x.dot(y));
    while (a - this.ang[s] > Math.PI) a -= 2 * Math.PI;
    while (a - this.ang[s] < -Math.PI) a += 2 * Math.PI;
    if (Math.abs(a) > 4.2) a -= Math.sign(a) * 2 * Math.PI;
    this.ang[s] = a;
    this.W[s + 'fa'].premultiply(Q().setFromAxisAngle(ax, a * k));
  }
  // shield carried by a handle in the fist and a strap round the forearm
  mountShield(j, up = V(-0.15, 1, 0)) {
    const h = this.hand.l,
      A = this.L.larm,
      df = A.df,
      N = h.dor,
      len = A.l2,
      R = j.R,
      d = j.d,
      small = R < 0.24;
    const hp = h.ctr.clone().addScaledVector(df, len),
      along = small ? hp.dot(df) : len * 0.8,
      re = Math.min(0.95, (along - 0.06) / R),
      gap = 0.074 - (small ? d - 0.012 : d * (1 - re * re) * 0.9),
      c = df
        .clone()
        .multiplyScalar(along)
        .addScaledVector(N, hp.dot(N) * 0.0 + gap);
    const sd = V().crossVectors(N, df);
    c.addScaledVector(sd, hp.dot(sd) * 0.5);
    const u = (this.upL || V().crossVectors(df, N).multiplyScalar(-1)).clone();
    u.addScaledVector(N, -u.dot(N)).normalize();
    this.shield.position.copy(c);
    this.shield.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(V().crossVectors(u, N), u, N));
    if (this.arme) this.arme.removeFromParent();
    const G = (this.arme = new T.Group()),
      lea = new T.MeshStandardMaterial({ color: '#2e1c12', roughness: 0.8 }),
      st = new T.MeshStandardMaterial({ color: '#6b675f', roughness: 0.45, metalness: 0.9 }),
      tb = (P, r, m, fl) => {
        const g = new T.TubeGeometry(new T.CatmullRomCurve3(P), 24, r, 7),
          o = new T.Mesh(g, m);
        G.add(o);
      };
    const a = h.ax.clone(),
      back = p => {
        const q = p.clone().sub(c),
          x = q.dot(N),
          r = Math.hypot(q.dot(u), q.dot(V().crossVectors(u, N))) / R;
        return d * (1 - Math.min(1, r * r)) + 0.004 - x;
      };
    for (const s of [-1, 1]) {
      const e = hp.clone().addScaledVector(a, s * 0.066),
        f = e.clone().addScaledVector(N, Math.max(0.02, back(e)));
      tb(
        [
          e.clone().addScaledVector(a, -s * 0.02),
          e,
          e
            .clone()
            .lerp(f, 0.5)
            .addScaledVector(a, s * 0.012),
          f.clone().addScaledVector(a, s * 0.014),
        ],
        0.0062,
        st,
      );
    }
    tb([hp.clone().addScaledVector(a, -0.066), hp, hp.clone().addScaledVector(a, 0.066)], 0.0165, lea);
    if (!small)
      for (const t of [0.36]) {
        const o = df.clone().multiplyScalar(len * t),
          P = [];
        for (let i = 0; i <= 14; i++) {
          const w = (i / 14) * Math.PI,
            x = Math.cos(w),
            y = -Math.sin(w);
          const q = o
            .clone()
            .addScaledVector(sd, x * 0.069)
            .addScaledVector(N, y * 0.069);
          P.push(q);
        }
        for (const e of [0, 14]) {
          const f = P[e].clone();
          f.addScaledVector(N, Math.max(0.015, back(f)));
          e ? P.push(f) : P.unshift(f);
        }
        for (const w of [-0.012, 0, 0.012])
          tb(
            P.map(p => p.clone().addScaledVector(df, w)),
            0.0068,
            lea,
          );
      }
    this.b.lfa.add(G);
    G.traverse(o => {
      if (o.isMesh) o.castShadow = true;
    });
  }
}
// thicken a hilt so it fills the hand
export function fatGrip(g, k = 1.12) {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++)
    if (p.getY(i) < 0.064) {
      const y = p.getY(i),
        f = 1 + (k - 1) * Math.min(1, (0.064 - y) / 0.02);
      p.setX(i, p.getX(i) * f);
      p.setZ(i, p.getZ(i) * f);
    }
  p.needsUpdate = true;
  return g;
}
