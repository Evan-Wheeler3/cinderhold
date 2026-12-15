import * as T from 'three';
import { V, forge } from './kit.js';
const R = Math.random,
  FY = 0.012,
  m4 = new T.Matrix4(),
  q = new T.Quaternion(),
  UP = V(0, 1, 0),
  s3 = V(),
  Z0 = new T.Matrix4().makeScale(0, 0, 0);
function splatTex(seed) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d');
  let s = seed;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  x.fillStyle = '#fff';
  const b = (X, Y, a) => {
    x.beginPath();
    x.arc(X, Y, a, 0, 7);
    x.fill();
  };
  for (let i = 0; i < 14; i++) b(64 + (r() - 0.5) * 26, 64 + (r() - 0.5) * 26, 7 + r() * 9);
  for (let i = 0; i < 17; i++) {
    const a = r() * 6.28,
      d = 18 + r() * 40,
      w = 1 + r() * 3.4;
    x.beginPath();
    x.moveTo(64 + Math.cos(a - 0.12) * 14, 64 + Math.sin(a - 0.12) * 14);
    x.quadraticCurveTo(
      64 + Math.cos(a) * d * 0.6,
      64 + Math.sin(a) * d * 0.6,
      64 + Math.cos(a) * d,
      64 + Math.sin(a) * d,
    );
    x.lineTo(64 + Math.cos(a + 0.12) * 14, 64 + Math.sin(a + 0.12) * 14);
    x.fill();
    b(64 + Math.cos(a) * d, 64 + Math.sin(a) * d, w);
  }
  for (let i = 0; i < 20; i++) {
    const a = r() * 6.28,
      d = 34 + r() * 27;
    b(64 + Math.cos(a) * d, 64 + Math.sin(a) * d, 0.6 + r() * 1.8);
  }
  return new T.CanvasTexture(c);
}
export class Gore {
  constructor(sc, sfx) {
    this.sc = sc;
    this.sfx = sfx;
    this.on = true;
    const n = (this.N = 460);
    this.d = [...Array(n)].map(() => ({ l: 0, p: V(), v: V(), s: 1 }));
    this.i = 0;
    const m = (this.mat = new T.MeshStandardMaterial({
      color: '#640505',
      roughness: 0.34,
      metalness: 0,
      envMapIntensity: 0.6,
    }));
    this.im = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), m, n);
    this.im.frustumCulled = false;
    this.im.count = 1;
    this.im.setMatrixAt(0, Z0);
    sc.add(this.im);
    this.M = 54;
    this.dec = [3, 11, 29, 71].map((s, k) => {
      const o = new T.InstancedMesh(
        new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
        new T.MeshPhongMaterial({
          color: '#4d0303',
          specular: '#1c0e0c',
          shininess: 70,
          alphaMap: splatTex(s * 991),
          transparent: true,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2 - k,
          polygonOffsetUnits: -2,
        }),
        this.M,
      );
      o.frustumCulled = false;
      o.count = 1;
      o.setMatrixAt(0, Z0);
      o.receiveShadow = true;
      o.renderOrder = 1;
      o.n = 0;
      o.g = [];
      sc.add(o);
      return o;
    });
    this.dk = 0;
    this.chunks = [];
    this.em = [];
    this.sn = [];
  }
  drop(p, v, s = 1) {
    if (!this.on) return;
    const o = this.d[(this.i = (this.i + 1) % this.N)];
    o.l = 1.6;
    o.p.copy(p);
    o.v.copy(v);
    o.s = s;
    o.h = R() < 0.5;
  }
  // a spray thrown along the cut
  spray(p, n, dir, sp = 3, s = 1) {
    for (let i = 0; i < n; i++) {
      const k = 0.25 + R() * 1.0;
      this.drop(
        p.clone().add(V((R() - 0.5) * 0.08, (R() - 0.5) * 0.08, (R() - 0.5) * 0.08)),
        dir
          .clone()
          .multiplyScalar(sp * k)
          .add(V((R() - 0.5) * sp * 0.55, (R() - 0.3) * sp * 0.5, (R() - 0.5) * sp * 0.55)),
        s * (0.35 + R() * R() * 1.5),
      );
    }
  }
  splat(x, z, s, grow = 0) {
    if (!this.on) return;
    const o = this.dec[(this.dk = (this.dk + 1) % 4)],
      i = (o.n = (o.n + 1) % this.M);
    o.count = Math.max(o.count, i + 1);
    const a = R() * 6.28,
      sx = s * (0.8 + R() * 0.5);
    const put = k => {
      o.setMatrixAt(i, m4.compose(s3.set(x, FY, z), q.setFromAxisAngle(UP, a), V(sx * k, 1, s * k)));
      o.instanceMatrix.needsUpdate = true;
    };
    if (grow) o.g.push({ t: 0, d: grow, put });
    put(grow ? 0.15 : 1);
  }
  emit(f, rate, life, sp, dir) {
    this.em.push({ f, rate, l: life, m: life, sp, dir, a: 0, t: 0 });
  }
  // sinew: strands between stump and piece that stretch thin and snap
  sinew(a, b, r, n = 9) {
    if (!this.on) return;
    for (let i = 0; i < n; i++) {
      const o = new T.Mesh(new T.CylinderGeometry(0.0022 + R() * 0.004, 0.0022 + R() * 0.004, 1, 5), this.mat),
        f = () => V((R() - 0.5) * r * 1.5, (R() - 0.5) * r * 1.5, (R() - 0.5) * r * 1.5);
      this.sc.add(o);
      this.sn.push({ o, a, b, fa: f(), fb: f(), m: 0.1 + R() * 0.26 });
    }
  }
  // rigid pieces: fall, bounce, come to rest, bleed
  chunk(o, at, v, w, { r = 0.08, axis = null, bleed = 0, snd = 'fall', cut = null } = {}) {
    o.position.copy(at);
    this.sc.add(o);
    o.castShadow = true;
    this.chunks.push({ o, v: v.clone(), w: w.clone(), r, axis, bleed, snd, cut, b: 0, rest: false, e: 0 });
  }
  reset() {
    for (const s of this.sn) s.o.removeFromParent();
    this.sn = [];
    for (const c of this.chunks) {
      c.o.removeFromParent();
      c.o.traverse(m => m.geometry && m.geometry.dispose());
    }
    this.chunks = [];
    this.em = [];
    for (const o of this.d) o.l = 0;
    for (const o of this.dec) {
      o.g = [];
      o.n = 0;
      o.count = 1;
      o.setMatrixAt(0, Z0);
      o.instanceMatrix.needsUpdate = true;
    }
  }
  update(dt) {
    let n = 0;
    for (const o of this.d) {
      if (o.l <= 0) continue;
      o.l -= dt;
      o.v.y -= 9.8 * dt;
      o.v.multiplyScalar(Math.exp(-dt * 0.5));
      o.p.addScaledVector(o.v, dt);
      if (o.p.y < FY) {
        o.l = 0;
        if (o.h || o.s > 0.7) this.splat(o.p.x, o.p.z, (0.07 + 0.15 * o.s) * (0.8 + R() * 0.6));
        continue;
      }
      if (this.eye && o.p.distanceToSquared(this.eye) < 0.16) continue;
      const sp = o.v.length(),
        r = this.eye ? 0.0042 * Math.min(1.9, o.s) : 0.007 * o.s;
      q.setFromUnitVectors(UP, s3.copy(o.v).multiplyScalar(1 / Math.max(0.01, sp)));
      this.im.setMatrixAt(
        n++,
        m4.compose(
          o.p,
          q,
          this.eye
            ? V(r * 0.72, r * (1.05 + sp * 1.5 * (o.h ? 1 : 0.35)), r * 0.72)
            : V(r * 0.8, r * (1.1 + sp * 1.15), r * 0.8),
        ),
      );
    }
    if (!n) this.im.setMatrixAt(n++, Z0);
    this.im.count = n;
    this.im.instanceMatrix.needsUpdate = true;
    for (const o of this.dec)
      o.g = o.g.filter(g => {
        g.t += dt;
        const k = Math.min(1, g.t / g.d);
        g.put(0.15 + 0.85 * (1 - (1 - k) ** 2));
        return k < 1;
      });
    this.em = this.em.filter(e => {
      e.l -= dt;
      e.t += dt;
      const k = Math.max(0, e.l / e.m),
        beat = 0.25 + 0.75 * Math.pow(Math.max(0, Math.sin(e.t * 8.5)), 2);
      e.a += e.rate * k * beat * dt;
      while (e.a > 1) {
        e.a--;
        const p = e.f(),
          d = e.dir();
        this.drop(
          p,
          d
            .multiplyScalar(e.sp * (0.35 + 0.65 * k) * beat * (0.7 + R() * 0.5))
            .add(V((R() - 0.5) * 0.5, (R() - 0.5) * 0.5, (R() - 0.5) * 0.5)),
          0.5 + R() * 0.9,
        );
      }
      return e.l > 0;
    });
    this.sn = this.sn.filter(s => {
      const a = s.a().add(s.fa),
        b = s.b().add(s.fb),
        d = b.clone().sub(a),
        l = d.length();
      if (l > s.m || !this.on) {
        s.o.removeFromParent();
        for (let i = 0; i < 5; i++)
          this.drop(a.clone().lerp(b, i / 4), V((R() - 0.5) * 0.5, R() * 0.4, (R() - 0.5) * 0.5), 0.4 + R() * 0.6);
        return false;
      }
      s.o.position.copy(a).lerp(b, 0.5);
      s.o.quaternion.setFromUnitVectors(UP, d.multiplyScalar(1 / Math.max(l, 1e-4)));
      const w = 1.3 - (0.9 * l) / s.m;
      s.o.scale.set(w, l, w);
      return true;
    });
    for (const c of this.chunks) {
      if (c.rest) continue;
      const o = c.o;
      c.v.y -= 9.8 * dt;
      o.position.addScaledVector(c.v, dt);
      const a = c.w.length() * dt;
      if (a > 1e-5) o.quaternion.premultiply(q.setFromAxisAngle(s3.copy(c.w).normalize(), a));
      if (c.bleed && this.on && !c.b && R() < dt * 70)
        this.drop(
          c.cut ? o.localToWorld(c.cut.clone()) : o.position.clone(),
          c.v
            .clone()
            .multiplyScalar(0.4)
            .add(V(R() - 0.5, R() * 0.6, R() - 0.5)),
          0.5 + R(),
        );
      if (o.position.y < c.r) {
        o.position.y = c.r;
        if (c.v.y < -0.5) {
          c.b++;
          const k = Math.min(1, -c.v.y / 4);
          this.sfx.play(c.snd, c.b > 1 ? 0.35 * k + 0.1 : 0.9 * k + 0.1, c.b > 1 ? 1.15 : 1);
          this.sfx.play('gore', c.bleed ? 0.5 * k : 0);
          c.bleed && this.splat(o.position.x, o.position.z, 0.22 + 0.16 * R());
        }
        c.v.y *= -0.3;
        c.v.x *= 0.62;
        c.v.z *= 0.62;
        c.w.multiplyScalar(0.55);
      }
      if (o.position.y <= c.r + 0.002) {
        const f = Math.exp(-dt * 5);
        c.v.x *= f;
        c.v.z *= f;
        c.w.multiplyScalar(f);
        if (c.axis) {
          const x = c.axis.clone().applyQuaternion(o.quaternion),
            t = x.clone().setY(0).normalize();
          q.setFromUnitVectors(x, t);
          const h = q.clone();
          o.quaternion.premultiply(new T.Quaternion().slerp(h, 1 - Math.exp(-dt * 9)));
        }
        if (Math.hypot(c.v.x, c.v.z) < 0.05 && Math.abs(c.v.y) < 0.3 && c.w.length() < 0.25 && (c.e += dt) > 0.35) {
          c.rest = true;
          if (c.bleed) {
            const p = c.cut ? o.localToWorld(c.cut.clone()) : o.position;
            this.splat(p.x, p.z, 0.55 * c.bleed, 5);
            this.splat(p.x + 0.06, p.z - 0.05, 0.4 * c.bleed, 7);
          }
        }
      }
    }
  }
}
// ---- cutting a skinned mesh in two along its bones
export function split(g, bones, names, extra) {
  const si = g.attributes.skinIndex,
    sw = g.attributes.skinWeight,
    P = g.attributes.position,
    S = new Set(names.map(n => bones.findIndex(b => b.name === n))),
    n = P.count,
    f = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    let a = 0;
    for (let k = 0; k < 4; k++) if (S.has(si.getComponent(i, k))) a += sw.getComponent(i, k);
    f[i] = a > 0.5 && (!extra || extra(P.getX(i), P.getY(i), P.getZ(i))) ? 1 : 0;
  }
  const A = [],
    B = [],
    ix = g.index.array;
  for (let i = 0; i < ix.length; i += 3)
    (f[ix[i]] + f[ix[i + 1]] + f[ix[i + 2]] > 1 ? B : A).push(ix[i], ix[i + 1], ix[i + 2]);
  const mk = a => {
    const o = new T.BufferGeometry();
    for (const k in g.attributes) o.setAttribute(k, g.attributes[k]);
    o.setIndex(a);
    return o;
  };
  return { keep: mk(A), cut: mk(B) };
}
// freeze a skinned piece as it stands right now, around a pivot in world space
export function freeze(mesh, geo, pivot, mat) {
  const ix = geo.index.array,
    mp = new Map(),
    id = [],
    I = [];
  for (const i of ix) {
    if (!mp.has(i)) {
      mp.set(i, id.length);
      id.push(i);
    }
    I.push(mp.get(i));
  }
  const P = new Float32Array(id.length * 3),
    v = V();
  mesh.updateMatrixWorld(true);
  mesh.skeleton.update();
  const src = mesh.geometry.attributes;
  id.forEach((i, k) => {
    v.fromBufferAttribute(src.position, i);
    mesh.applyBoneTransform(i, v);
    v.applyMatrix4(mesh.matrixWorld)
      .sub(pivot)
      .toArray(P, k * 3);
  });
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(P, 3));
  for (const n of ['duv', 'aux', 'uv'])
    if (src[n]) {
      const z = src[n].itemSize,
        A = new Float32Array(id.length * z);
      id.forEach((i, k) => {
        for (let c = 0; c < z; c++) A[k * z + c] = src[n].getComponent(i, c);
      });
      g.setAttribute(n, new T.BufferAttribute(A, z));
    }
  g.setIndex(I);
  g.computeVertexNormals();
  const o = new T.Mesh(g, mat);
  o.receiveShadow = true;
  return o;
}
// raw end of a limb: torn meat, fat, bone
export function stump(r, seed = 1, bone = 0.34) {
  let s = seed * 7919;
  const rn = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const g = new T.SphereGeometry(r, 22, 12, 0, 7, 0, Math.PI * 0.62),
    p = g.attributes.position,
    c = new Float32Array(p.count * 3),
    C = new T.Color();
  const ph = [...Array(7)].map(() => [rn() * 6.28, (2 + rn() * 5) | 0, rn()]);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i),
      a = Math.atan2(z, x),
      d = Math.hypot(x, z) / r;
    let h = 0;
    for (const [f, k, w] of ph) h += Math.sin(a * k + f + d * 9 * w) * 0.14 * w;
    p.setY(i, y * 0.3 + h * r * 0.55 * (1 - d * d * 0.5) + (d > 0.8 ? (rn() - 0.2) * r * 0.35 : 0));
    C.set(d > 0.86 ? '#6b2a1c' : h > 0.12 ? '#7c1410' : h < -0.12 ? '#2a0304' : '#4e0907');
    c.set([C.r, C.g, C.b], i * 3);
  }
  g.setAttribute('color', new T.BufferAttribute(c, 3));
  g.computeVertexNormals();
  const G = new T.Group();
  const a = new T.Mesh(
    g,
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.2, side: T.DoubleSide, emissive: '#160000' }),
  );
  G.add(a);
  for (const x of bone > 0.3 ? [-0.22, 0.26] : [0]) {
    const b = new T.Mesh(
      new T.CylinderGeometry(r * 0.17, r * 0.19, r * 0.55, 9),
      new T.MeshStandardMaterial({ color: '#b39c7c', roughness: 0.5 }),
    );
    b.position.set(x * r * 1.1, r * 0.32, 0);
    b.rotation.z = (rn() - 0.5) * 0.4;
    G.add(b);
    const k = new T.Mesh(
      new T.CircleGeometry(r * 0.11, 8).rotateX(-Math.PI / 2),
      new T.MeshStandardMaterial({ color: '#4a0d0a', roughness: 0.4 }),
    );
    k.position.set(x * r * 1.1 - Math.sin(b.rotation.z) * r * 0.28, r * 0.32 + r * 0.283, 0);
    k.rotation.z = b.rotation.z;
    G.add(k);
  }
  return G;
}
const un = (s, C) => {
  const b = atob(s),
    u = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  return new C(u.buffer);
};
export async function loadFace() {
  const [j, im] = await Promise.all([
    fetch('d/face.json').then(r => r.json()),
    (async () => {
      const i = new Image();
      i.src = 'd/face.webp';
      await i.decode();
      return i;
    })(),
  ]);
  const g = new T.BufferGeometry(),
    N = un(j.r, Int8Array),
    n4 = new Float32Array(N.length);
  for (let i = 0; i < N.length; i++) n4[i] = N[i] / 127;
  g.setAttribute('position', new T.BufferAttribute(un(j.p, Float32Array), 3));
  g.setAttribute('normal', new T.BufferAttribute(n4, 3));
  g.setAttribute('uv', new T.BufferAttribute(un(j.u, Float32Array), 2));
  g.setAttribute('skinIndex', new T.BufferAttribute(un(j.s, Uint8Array), 4));
  g.setAttribute('skinWeight', new T.BufferAttribute(un(j.w, Uint8Array), 4, true));
  g.setIndex(new T.BufferAttribute(un(j.i, Uint16Array), 1));
  const half = (x, srgb) => {
    const c = document.createElement('canvas');
    c.width = im.width / 2;
    c.height = im.height;
    c.getContext('2d').drawImage(im, (-x * im.width) / 2, 0);
    const t = new T.CanvasTexture(c);
    t.flipY = false;
    t.anisotropy = 4;
    if (srgb) t.colorSpace = T.SRGBColorSpace;
    return t;
  };
  return {
    g,
    m: new T.MeshStandardMaterial({
      map: half(0, 1),
      normalMap: half(1),
      color: '#a39a94',
      envMapIntensity: 0.55,
      normalScale: new T.Vector2(0.75, -0.75),
      roughness: 0.56,
      metalness: 0,
      side: T.DoubleSide,
    }),
  };
}
