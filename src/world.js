// The world: a chain of set pieces joined by a walkable route.
// The fight code assumes the hero stands at the origin facing +z. So the hero never moves:
// the world is moved under him (root = inverse of his pose on the route), and each fight
// happens with the hero at the origin exactly as before.
import * as T from 'three';
import { V, forge, glowTex, shared } from './kit.js';
import { emblem } from './cape.js';
import { SETS, PASSAGES, START, THRONE } from './sets.js';

const cl = (v, a, b) => Math.max(a, Math.min(b, v)),
  lerp = (a, b, t) => a + (b - a) * t,
  ss = t => t * t * (3 - 2 * t);
export const rng = s => {
  s = (s >>> 0) % 2147483646 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};

// ---------- geometry baking: many primitives into one mesh, with the attributes the forge shader reads
// material slots for set pieces: 0 iron, 1 floor stone, 2 wood, 3 cloth/wax, 4 chain, 5 wall stone, 6 earth or bone, 7 glow
export class Bake {
  constructor() {
    this.P = [];
    this.N = [];
    this.U = [];
    this.A = [];
  }
  add(g, k = 5, o = {}) {
    g = g.index ? g.toNonIndexed() : g;
    if (o.flat || !g.attributes.normal) g.computeVertexNormals();
    const p = g.attributes.position,
      n = g.attributes.normal,
      ao = o.ao ?? 1,
      ed = o.edge ?? 0,
      us = o.us ?? 1;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i),
        nx = n.getX(i),
        ny = n.getY(i),
        nz = n.getZ(i),
        a = Math.abs(nx),
        b = Math.abs(ny),
        c = Math.abs(nz);
      this.P.push(x, y, z);
      this.N.push(nx, ny, nz);
      if (b > a && b > c) this.U.push(x * us, z * us);
      else if (a > c) this.U.push(z * us, y * us);
      else this.U.push(x * us, y * us);
      const up = b > a && b > c,
        o0 = up ? (ny > 0 ? (y < 0.3 && y > -0.3 ? 0.95 : 0.82) : 0.5) : Math.min(1, 0.44 + cl(y, 0, 6) * 0.16);
      this.A.push(cl(o0 * ao, 0.05, 1), ed, k, 0);
    }
    return this;
  }
  mesh(m) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.P, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(this.N, 3));
    g.setAttribute('duv', new T.Float32BufferAttribute(this.U, 2));
    g.setAttribute('aux', new T.Float32BufferAttribute(this.A, 4));
    g.computeBoundingSphere();
    const o = new T.Mesh(g, m);
    o.receiveShadow = true;
    return o;
  }
}
// ---------- the world's surfaces: photo-scanned texture sets (Poly Haven, CC0), see gen/pbr.py
// two layered atlases: albedo+roughness, and normal xy + occlusion + height. One layer per slot.
let envA = null,
  envN = null;
const ENV_L = 7;
async function layers(src, srgb) {
  const im = new Image();
  im.src = src;
  await im.decode();
  const N = im.width,
    c = document.createElement('canvas');
  c.width = c.height = N;
  const x = c.getContext('2d', { willReadFrequently: true }),
    d = new Uint8Array(N * N * 4 * ENV_L);
  for (let i = 0; i < ENV_L; i++) {
    x.clearRect(0, 0, N, N);
    x.drawImage(im, 0, -i * N);
    d.set(x.getImageData(0, 0, N, N).data, i * N * N * 4);
  }
  const t = new T.DataArrayTexture(d, N, N, ENV_L);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.magFilter = T.LinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  if (srgb) t.colorSpace = T.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}
export async function loadEnv() {
  // premultiplied alpha would ruin roughness and height kept in alpha
  [envA, envN] = await Promise.all([layers('d/env_a.webp', 1), layers('d/env_n.webp', 0)]);
}
// slot -> layer, metres per tile, normal strength, roughness scale, metalness
const SL = {
  L: [0, 1, 2, 3, 4, 5, 6, 0],
  S: [0.9, 1.7, 1.3, 0.7, 2.0, 2.4, 2.0, 1],
  B: [1.0, 1.25, 1.0, 0.8, 1.3, 1.35, 1.1, 0],
  R: [0.9, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1],
  M: [0.7, 0, 0, 0, 0, 0, 0, 0],
};
// the stone material of a set. c: colours per slot as above; they tint the scans to the set's mood
export function stone(c, o = {}) {
  if (!envA) return stoneOld(c, o);
  const m = new T.MeshStandardMaterial({ side: T.FrontSide });
  const cols = c.map(h => new T.Color(h));
  // the scans are about this bright on average: a tint of this colour leaves them as photographed
  // the scans keep their own colour; the set's palette sets their brightness and leans their hue a little
  const tint = cols.map((v, i) => {
    if (i === 7) return v.clone().multiplyScalar(2.1);
    const l = v.r * 0.3 + v.g * 0.59 + v.b * 0.11;
    return new T.Color(l, l, l).lerp(v, 0.35).multiplyScalar(1 / 0.27);
  });
  const u = {
    eA: { value: envA },
    eN: { value: envN },
    uC: { value: tint },
    uL: { value: SL.L },
    uS: { value: SL.S },
    uB: { value: SL.B },
    uR: { value: SL.R },
    uM: { value: SL.M },
    uPulse: shared.glow,
  };
  m.userData.u = u;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader
      .replace(
        '#include <common>',
        '#include <common>\nattribute vec2 duv;attribute vec4 aux;varying vec2 vD;varying vec4 vA;',
      )
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvD=duv;vA=aux;');
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
precision highp sampler2DArray;uniform sampler2DArray eA,eN;uniform vec3 uC[8];uniform float uL[8],uS[8],uB[8],uR[8],uM[8],uPulse;varying vec2 vD;varying vec4 vA;float gM,gR,gO;vec2 gN;int gK;
// two samplings at different scales and turns, mixed by a slow noise, so tiling never shows
void env(int k,out vec4 a,out vec4 n){float L=uL[k];vec2 q=vD/uS[k];vec2 q2=q+vec2(.37,.5);
vec4 a1=texture(eA,vec3(q,L)),a2=texture(eA,vec3(q2,L));vec4 n1=texture(eN,vec3(q,L)),n2=texture(eN,vec3(q2,L));
float lo=(texture(eN,vec3(vD*.045+.2,L)).a*.6+texture(eN,vec3(vD*.11+.7,L)).a*.4)*1.186-.186;float w=smoothstep(.38,.62,lo+(n2.a-n1.a)*.35);
a=mix(a1,a2,w);n=mix(n1,n2,w);a.a=(a.a*255.-40.)/215.;n.a=(n.a*255.-40.)/215.;}`,
      )
      .replace(
        '#include <color_fragment>',
        `int k=int(vA.z+.5);gK=k;vec4 ta,tn;env(k,ta,tn);
vec3 c=ta.rgb*uC[k];
// dirt gathers low on walls and in hollows: the vertex occlusion and the scan's own cavities
float cav=1.-vA.x;float hh=tn.a;c*=mix(1.,.55+.45*hh,.55);c=mix(c,c*vec3(.55,.5,.46),clamp(cav*1.4-.1,0.,1.)*.6);
gR=clamp(ta.a*uR[k]+cav*.08,.08,1.);gM=uM[k]*smoothstep(.25,.6,ta.a*-1.+1.2);gO=tn.b;gN=(tn.xy*2.-1.)*uB[k];
if(k==7)c=vec3(0.);diffuseColor.rgb=c;`,
      )
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gR;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=gM;')
      .replace(
        '#include <normal_fragment_maps>',
        `{vec2 p=vD/uS[gK];vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(p),s1=dFdy(p);vec3 q1p=cross(q1,normal),q0p=cross(normal,q0);vec3 tg=q1p*s0.x+q0p*s1.x,bt=q1p*s0.y+q0p*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float sc=dm==0.?0.:inversesqrt(dm);vec3 n=vec3(gN,sqrt(max(.05,1.-dot(gN,gN))));vec3 nn=tg*n.x*sc+bt*n.y*sc+normal*n.z;float nl=dot(nn,nn);if(nl>1e-6&&nl<1e6)normal=nn*inversesqrt(nl);}`,
      )
      .replace(
        '#include <aomap_fragment>',
        '{float o=mix(.12,1.,pow(vA.x,1.3))*mix(.35,1.,gO);reflectedLight.indirectDiffuse*=o;reflectedLight.indirectSpecular*=o;reflectedLight.directDiffuse*=mix(.6,1.,gO);reflectedLight.directSpecular*=mix(.3,1.,gO*vA.x);}',
      )
      .replace('#include <emissivemap_fragment>', 'if(gK==7)totalEmissiveRadiance+=uC[7]*uPulse;');
  };
  m.customProgramCacheKey = () => 'scan';
  return m;
}
function stoneOld(c, o = {}) {
  const m = forge({ c, rust: o.rust ?? 0.15, grime: o.grime ?? 0.8 }, { ex: 9 });
  const u = m.userData.u;
  u.uL.value = [1, 9, 6, 5, 3, 9, o.l6 ?? 8, 0];
  u.uM.value = [1, 0, 0, 0, 1, 0, 0, 0];
  u.uR.value = [0.55, 0.46, 0.82, 0.95, 0.5, 0.9, o.r6 ?? 0.95, 0.5];
  u.uS.value = [1.6, 0.5, 1.1, 3, 4, 0.42, o.s6 ?? 0.55, 1];
  u.uB.value = [0.35, 0.5, 0.55, 0.4, 0.6, 0.6, 0.55, 0];
  return m;
}

// ---------- the tool kit a set is built with. Everything is in the set's own coordinates:
// the walk enters at (0,0) heading +z; +x is the hero's left
export class Kit {
  constructor(seed) {
    this.r = rng(seed);
    this.b = new Bake();
    this.g = new T.Group();
    this.fires = [];
    this.glows = [];
    this.anims = [];
    this.em = [];
    this.halos = [];
  }
  // build into a turned sub-frame: everything added until pop() is placed at (x,z) turned by a
  push(x, z, a) {
    this.T = new T.Matrix4().makeTranslation(x, 0, z).multiply(new T.Matrix4().makeRotationY(a));
  }
  pop() {
    this.T = null;
  }
  add(g, k, o) {
    if (this.T) g.applyMatrix4(this.T);
    this.b.add(g, k, o);
  }
  tp(p) {
    return this.T ? p.applyMatrix4(this.T) : p;
  }
  R(a = 0, b = 1) {
    return a + (b - a) * this.r();
  }
  tf(g, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) {
    if (rz) g.rotateZ(rz);
    if (rx) g.rotateX(rx);
    if (ry) g.rotateY(ry);
    return g.translate(x, y, z);
  }
  // a block standing on y
  box(w, h, d, x, y, z, ry = 0, k = 5, o) {
    this.add(this.tf(new T.BoxGeometry(w, h, d).translate(0, h / 2, 0), x, y, z, ry), k, o);
  }
  cyl(r0, r1, h, x, y, z, seg = 12, k = 5, o) {
    this.add(this.tf(new T.CylinderGeometry(r1, r0, h, seg).translate(0, h / 2, 0), x, y, z), k, o);
  }
  // a stretch between two points
  limb(a, b, r0, r1, k = 2, seg = 7) {
    const d = V().subVectors(b, a),
      l = d.length(),
      g = new T.CylinderGeometry(r1, r0, l, seg).translate(0, l / 2, 0);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()));
    this.add(g.translate(a.x, a.y, a.z), k);
  }
  col(x, z, h, r = 0.34, o = {}) {
    const k = o.k ?? 5;
    this.box(r * 2.9, 0.34, r * 2.9, x, 0, z, 0, k);
    this.box(r * 2.4, 0.16, r * 2.4, x, 0.34, z, 0, k);
    this.cyl(r, r * 0.9, h - 0.9, x, 0.5, z, o.seg ?? 10, k);
    this.box(r * 2.5, 0.22, r * 2.5, x, h - 0.4, z, 0, k);
    this.box(r * 3, 0.18, r * 3, x, h - 0.18, z, 0, k);
  }
  // an arch ring: inner radius r, thickness t, depth d, springing at y. ry turns it about its centre
  arch(r, t, d, x, y, z, ry = 0, k = 5, pointed = 0) {
    const S = new T.Shape();
    if (!pointed) {
      S.moveTo(-r - t, 0);
      S.absarc(0, 0, r + t, Math.PI, 0, true);
      S.lineTo(r, 0);
      S.absarc(0, 0, r, 0, Math.PI, false);
    } else {
      const o = gothic(r + t, pointed),
        i = gothic(r, pointed);
      o.forEach(([a, b], n) => (n ? S.lineTo(a, b) : S.moveTo(a, b)));
      for (const [a, b] of i.reverse()) S.lineTo(a, b);
    }
    const g = new T.ExtrudeGeometry(S, { depth: d, bevelEnabled: false, curveSegments: 14 }).translate(0, 0, -d / 2);
    this.add(this.tf(g, x, y, z, ry), k);
  }
  // a wall of width w, height h, thickness t, centred on x, its face on z, with arched openings
  // holes: [cx, width, spring height, pointed?, sill]
  wall(w, h, t, x, z, ry = 0, holes = [], k = 5, top = null, y0 = 0) {
    const S = new T.Shape();
    S.moveTo(-w / 2, 0);
    const door = holes.filter(q => !q[4]).sort((a, b) => a[0] - b[0]);
    for (const [c, dw, sh, pt] of door) {
      S.lineTo(c - dw / 2, 0);
      const a = pt ? gothic(dw / 2, pt) : semi(dw / 2);
      for (const [px, py] of a) S.lineTo(c + px, sh + py);
      S.lineTo(c + dw / 2, 0);
    }
    S.lineTo(w / 2, 0);
    if (top) for (const [px, py] of top) S.lineTo(px, py);
    else {
      S.lineTo(w / 2, h);
      S.lineTo(-w / 2, h);
    }
    S.closePath();
    for (const [c, dw, sh, pt, sill] of holes.filter(q => q[4])) {
      const P = new T.Path(),
        a = pt ? gothic(dw / 2, pt) : semi(dw / 2);
      P.moveTo(c - dw / 2, sill);
      for (const [px, py] of a) P.lineTo(c + px, sh + py);
      P.lineTo(c + dw / 2, sill);
      P.closePath();
      S.holes.push(P);
    }
    const g = new T.ExtrudeGeometry(S, { depth: t, bevelEnabled: false, curveSegments: 12 }).translate(0, y0, -t / 2);
    this.add(this.tf(g, x, 0, z, ry), k);
  }
  // a jagged, broken top line for a wall of width w around height h
  broken(w, h, n = 9, amp = 1.4) {
    const p = [];
    for (let i = 0; i <= n; i++) p.push([w / 2 - (i / n) * w, Math.max(0.6, h - this.R(0, amp) * (i % 2 ? 1 : 0.4))]);
    return p;
  }
  merlons(w, y, z, x = 0, ry = 0, t = 0.7) {
    const n = Math.floor(w / 1.1);
    for (let i = 0; i < n; i++)
      if (i % 2 === 0 && this.r() > 0.12) {
        const px = -w / 2 + 0.3 + (i + 0.5) * (w / n),
          c = Math.cos(ry),
          s = Math.sin(ry);
        this.box(0.62, 0.75, t, x + px * c, y, z - px * s, ry);
      }
  }
  rubble(n, x, z, rx, rz, s0 = 0.08, s1 = 0.3, k = 5) {
    for (let i = 0; i < n; i++) {
      const s = this.R(s0, s1),
        g = new T.DodecahedronGeometry(s, 0).scale(this.R(0.8, 1.6), this.R(0.5, 0.9), this.R(0.8, 1.4));
      g.rotateY(this.R(0, 6.3));
      g.rotateX(this.R(-0.3, 0.3));
      this.add(g.translate(x + this.R(-rx, rx), s * 0.3, z + this.R(-rz, rz)), k, { flat: 1 });
    }
  }
  rock(r, x, y, z, sy = 1, k = 5, o = {}) {
    const g = new T.IcosahedronGeometry(r, o.det ?? 1),
      p = g.attributes.position,
      h = (a, b, c) => {
        const s = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453;
        return s - Math.floor(s);
      },
      sd = this.R(0, 99);
    for (let i = 0; i < p.count; i++) {
      const vx = p.getX(i),
        vy = p.getY(i),
        vz = p.getZ(i),
        q = 0.72 + 0.5 * h(Math.round(vx * 40) + sd, Math.round(vy * 40), Math.round(vz * 40));
      p.setXYZ(i, vx * q, vy * q * sy, vz * q);
    }
    g.rotateY(this.R(0, 6.3));
    this.add(g.translate(x, y, z), k, { flat: 1, ao: o.ao ?? 0.85 });
  }
  // a dead tree: recursive limbs
  tree(x, z, h = 4.5, k = 2) {
    const grow = (a, d, l, r, n) => {
      const b = a.clone().addScaledVector(d, l);
      this.limb(a, b, r, r * 0.62, k);
      if (n <= 0 || r < 0.025) return;
      const m = n > 2 ? 2 : this.r() < 0.6 ? 2 : 1;
      for (let i = 0; i < m; i++) {
        const nd = d
          .clone()
          .add(V(this.R(-0.9, 0.9), this.R(-0.1, 0.5), this.R(-0.9, 0.9)))
          .normalize();
        grow(b, nd, l * this.R(0.55, 0.8), r * 0.62, n - 1);
      }
    };
    grow(V(x, -0.2, z), V(this.R(-0.15, 0.15), 1, this.R(-0.15, 0.15)).normalize(), h * 0.42, h * 0.045, 4);
  }
  // a hanging chain along a sagging curve
  chain(a, b, sag = 1, r = 0.045, k = 4) {
    const P = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      P.push(
        a
          .clone()
          .lerp(b, t)
          .add(V(0, -sag * 4 * t * (1 - t), 0)),
      );
    }
    this.add(new T.TubeGeometry(new T.CatmullRomCurve3(P), 40, r, 6), k, { us: 3 });
  }
  skull(x, y, z, s = 1, ry = 0) {
    const g = new T.IcosahedronGeometry(0.1 * s, 1).scale(0.85, 0.9, 1);
    this.add(this.tf(g, x, y + 0.09 * s, z, ry), 6, { flat: 1 });
    this.add(this.tf(new T.BoxGeometry(0.1 * s, 0.06 * s, 0.09 * s), x, y + 0.03 * s, z + 0.03 * s, ry), 6);
  }
  bones(n, x, y, z, rx, rz) {
    for (let i = 0; i < n; i++) {
      if (this.r() < 0.45) this.skull(x + this.R(-rx, rx), y, z + this.R(-rz, rz), this.R(0.8, 1.1), this.R(0, 6.3));
      else {
        const a = V(x + this.R(-rx, rx), y + 0.02, z + this.R(-rz, rz)),
          d = V(this.R(-1, 1), 0, this.R(-1, 1)).normalize();
        this.limb(a, a.clone().addScaledVector(d, this.R(0.25, 0.42)), 0.018, 0.016, 6, 5);
      }
    }
  }
  // fire sources. type: brazier flames, torch, candle (a still flicker)
  fire(x, y, z, o = {}) {
    this.fires.push({
      p: this.tp(V(x, y, z)),
      s: o.s ?? 1,
      c: new T.Color(o.c ?? '#ff7a2c'),
      i: o.i ?? 12,
      r: o.r ?? 9,
      t: o.t ?? 'f',
      ph: this.R(0, 9),
    });
  }
  candle(x, y, z, h = 0.18) {
    this.cyl(0.024, 0.022, h, x, y, z, 6, 3);
    this.glows.push({ p: this.tp(V(x, y + h + 0.035, z)), c: new T.Color('#ffb25a'), s: 0.16, ph: this.R(0, 9) });
  }
  candles(n, x, y, z, rx, rz) {
    for (let i = 0; i < n; i++) this.candle(x + this.R(-rx, rx), y, z + this.R(-rz, rz), this.R(0.08, 0.3));
  }
  brazier(x, z, s = 1, light = 14) {
    const P = [
      [0.02, 0],
      [0.22, 0.02],
      [0.06, 0.1],
      [0.05, 0.95],
      [0.12, 1.0],
      [0.3, 1.22],
      [0.28, 1.24],
      [0.1, 1.05],
    ].map(([a, b]) => new T.Vector2(a * s, b * s));
    this.add(new T.LatheGeometry(P, 12).translate(x, 0, z), 0, { edge: 0.4 });
    this.add(new T.CylinderGeometry(0.24 * s, 0.24 * s, 0.03, 10).translate(x, 1.19 * s, z), 7);
    this.fire(x, 1.22 * s, z, { s, i: light });
  }
  torch(x, y, z, ry = 0, light = 8) {
    const d = V(Math.sin(ry), 0, Math.cos(ry)),
      a = V(x, y, z),
      b = a
        .clone()
        .addScaledVector(d, 0.32)
        .add(V(0, 0.22, 0));
    this.limb(a, b, 0.03, 0.03, 0, 6);
    this.cyl(0.07, 0.05, 0.18, b.x, b.y - 0.05, b.z, 8, 0);
    this.fire(b.x, b.y + 0.12, b.z, { s: 0.45, i: light, r: 7, t: 't' });
  }
  // a banner: a cloth that sways, with an emblem
  banner(x, y, z, ry, w = 1, h = 2.8, o = {}) {
    const m = bannerMat(o.bg ?? '#3d100d', o.fg ?? '#8a6a34', o.e ?? 'star', this.R(0, 999));
    const b = new T.Mesh(new T.PlaneGeometry(w, h, 1, 14), m);
    b.position.set(x, y, z);
    b.rotation.y = ry;
    this.g.add(b);
    this.anims.push(t => (m.userData.t.value = t));
  }
  mist(x, y, z, w, h, ry = Math.PI, col = '#8fa1a4', op = 0.26) {
    if (envA) op *= 0.55;
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h).rotateY(ry),
      new T.MeshBasicMaterial({ map: mistTex(), color: col, transparent: true, opacity: op, depthWrite: false }),
    );
    m.position.set(x, y, z);
    const x0 = x,
      s = this.R(0.08, 0.2),
      p = this.R(0, 9),
      ax = V(Math.cos(ry), 0, -Math.sin(ry));
    this.g.add(m);
    this.anims.push(t => m.position.set(x0, y, z).addScaledVector(ax, Math.sin(t * s + p) * 1.2));
    return m;
  }
  // a soft halo that sits on a light: gate light, glowing glass
  halo(x, y, z, s, col, op = 0.4) {
    const sp = new T.Sprite(
      new T.SpriteMaterial({
        map: glowTex,
        color: col,
        transparent: true,
        opacity: op,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    );
    sp.scale.set(s, s, 1);
    sp.position.set(x, y, z);
    this.g.add(sp);
    this.halos.push({ sp, o: op, r: s * 0.6 });
    return sp;
  }
  // a shaft of light falling from an opening: top radius r0 at y0 to radius r1 on the floor
  shaft(x, y0, z, r0, r1, col, op = 0.22) {
    const g = new T.CylinderGeometry(r0, r1, y0, 24, 1, true).translate(x, y0 / 2, z),
      m = new T.ShaderMaterial({
        uniforms: { c: { value: new T.Color(col) }, o: { value: op } },
        vertexShader:
          'varying float vy,vf;void main(){vy=uv.y;vec4 mv=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);vf=abs(dot(n,normalize(-mv.xyz)));gl_Position=projectionMatrix*mv;}',
        fragmentShader:
          'uniform vec3 c;uniform float o;varying float vy,vf;void main(){gl_FragColor=vec4(c*o*pow(vf,2.5)*(.25+.75*vy),1.);}',
        blending: T.AdditiveBlending,
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
      });
    const o = new T.Mesh(g, m);
    this.g.add(o);
    return o;
  }
  // a flat far silhouette (spires, hills), unaffected by fog so it reads through it
  backdrop(x, y, z, w, h, ry, col, kind = 'spires', fogged = false) {
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h).rotateY(ry),
      new T.MeshBasicMaterial({
        map: skyline(kind, this.R(0, 999)),
        color: col,
        transparent: true,
        fog: fogged,
        depthWrite: false,
      }),
    );
    m.position.set(x, y, z);
    m.renderOrder = -2;
    this.g.add(m);
    return m;
  }
  embers(x0, x1, y0, y1, z0, z1, rate = 20, o = {}) {
    this.em.push({
      a: V(x0, y0, z0),
      b: V(x1, y1, z1),
      rate,
      up: o.up ?? 0.5,
      c: new T.Color(o.c ?? '#ff8a3a'),
      acc: 0,
    });
  }
}
const semi = r => {
  const p = [];
  for (let i = 0; i <= 14; i++) {
    const a = Math.PI - (i / 14) * Math.PI;
    p.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  return p;
};
// a pointed arch of half-width w; k > 1 makes it sharper
function gothic(w, k = 1.5) {
  const r = w * k,
    c = r - w,
    a1 = Math.acos(c / r),
    p = [];
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI - (i / 8) * (Math.PI - (Math.PI - a1));
    p.push([c + Math.cos(a) * r, Math.sin(a) * r]);
  }
  for (let i = 7; i >= 0; i--) p.push([-p[i][0], p[i][1]]);
  return p;
}
let _mist;
function mistTex() {
  if (_mist) return _mist;
  const q = document.createElement('canvas');
  q.width = q.height = 256;
  const y = q.getContext('2d'),
    R = rng(7);
  for (let i = 0; i < 46; i++) {
    const a = 40 + R() * 176,
      b = 70 + R() * 120,
      r = 24 + R() * 52,
      h = y.createRadialGradient(a, b, 0, a, b, r);
    h.addColorStop(0, 'rgba(255,255,255,.09)');
    h.addColorStop(1, 'rgba(255,255,255,0)');
    y.fillStyle = h;
    y.fillRect(0, 0, 256, 256);
  }
  _mist = new T.CanvasTexture(q);
  _mist.userData.keep = 1;
  return _mist;
}
function bannerMat(bg, fg, e, seed) {
  const c = document.createElement('canvas'),
    R = rng(seed + 3);
  c.width = 128;
  c.height = 320;
  const x = c.getContext('2d');
  x.fillStyle = bg;
  x.fillRect(0, 0, 128, 320);
  x.strokeStyle = fg;
  x.lineWidth = 5;
  x.strokeRect(9, -10, 110, 322);
  if (e === 'star') {
    x.fillStyle = fg;
    x.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * 6.283,
        r = i % 2 ? 18 : 40;
      x.lineTo(64 + Math.sin(a) * r, 110 - Math.cos(a) * r);
    }
    x.fill();
  } else emblem(x, e, 64, 110, 36, fg);
  for (let i = 0; i < 40; i++) {
    x.fillStyle = `rgba(6,4,3,${R() * 0.3})`;
    x.beginPath();
    x.arc(R() * 128, R() * 320, 8 + R() * 40, 0, 7);
    x.fill();
  }
  x.globalCompositeOperation = 'destination-out';
  x.beginPath();
  x.moveTo(0, 322);
  for (let a = 0; a <= 128; a += 6) x.lineTo(a, 320 - R() * 70);
  x.lineTo(128, 322);
  x.fill();
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  const m = new T.MeshStandardMaterial({ map: t, alphaTest: 0.5, side: T.DoubleSide, roughness: 0.95 });
  m.userData.t = { value: 0 };
  m.onBeforeCompile = s => {
    s.uniforms.t = m.userData.t;
    s.vertexShader =
      'uniform float t;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        'vec3 transformed=position;transformed.z+=sin(t*1.5+uv.y*5.+position.x)*.12*(1.-uv.y);',
      );
  };
  return m;
}
const _sky = {};
function skyline(kind, seed) {
  const k = kind + (((seed * 7) | 0) % 3);
  if (_sky[k]) return _sky[k];
  const vc = document.createElement('canvas'),
    R = rng(seed + 11);
  vc.width = 512;
  vc.height = 256;
  const v = vc.getContext('2d');
  if (kind === 'spires') {
    for (const [l, al, hh] of [
      [0, 0.55, 70],
      [1, 1, 50],
    ]) {
      v.fillStyle = `rgba(255,255,255,${al})`;
      for (let i = 0; i < 22; i++) {
        const X = i * 24 + l * 11 + R() * 8,
          w = 7 + R() * 14,
          h = hh + R() * 90;
        v.fillRect(X, 256 - h, w, h);
        v.beginPath();
        v.moveTo(X - 3, 256 - h);
        v.lineTo(X + w / 2, 256 - h - 20 - R() * 40);
        v.lineTo(X + w + 3, 256 - h);
        v.fill();
        if (R() < 0.4) v.fillRect(X - 6, 256 - h * 0.5, w + 12, 6);
      }
    }
  } else {
    // ridges of hills, nearest darkest
    for (const [al, b, a] of [
      [0.5, 120, 50],
      [0.8, 160, 40],
      [1, 200, 30],
    ]) {
      v.fillStyle = `rgba(255,255,255,${al})`;
      v.beginPath();
      v.moveTo(0, 256);
      let y = b;
      for (let x = 0; x <= 512; x += 8) {
        y = cl(y + (R() - 0.5) * 14, b - a, b + a * 0.6);
        v.lineTo(x, y);
      }
      v.lineTo(512, 256);
      v.fill();
    }
  }
  const g = v.createLinearGradient(0, 160, 0, 256);
  v.globalCompositeOperation = 'destination-out';
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,.5)');
  v.fillStyle = g;
  v.fillRect(0, 0, 512, 256);
  const t = new T.CanvasTexture(vc);
  t.colorSpace = T.SRGBColorSpace;
  t.userData.keep = 1;
  return (_sky[k] = t);
}

// ---------- particles: flames, embers and dust, in world coordinates, one draw call
const PN = 900;
class Sparks {
  constructor(parent) {
    const g = new T.BufferGeometry();
    this.p = new Float32Array(PN * 3);
    this.c = new Float32Array(PN * 3);
    this.z = new Float32Array(PN);
    g.setAttribute('position', new T.BufferAttribute(this.p, 3));
    g.setAttribute('col', new T.BufferAttribute(this.c, 3));
    g.setAttribute('sz', new T.BufferAttribute(this.z, 1));
    this.u = { map: { value: glowTex }, sc: { value: 400 }, fd: { value: 0.04 } };
    this.m = new T.ShaderMaterial({
      uniforms: this.u,
      vertexShader:
        'attribute float sz;attribute vec3 col;varying vec3 vc;uniform float sc,fd;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;float d=max(-mv.z,.05);gl_PointSize=min(sz*sc/d,256.);vc=col*exp(-fd*fd*d*d);}',
      fragmentShader:
        'uniform sampler2D map;varying vec3 vc;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(vc*t.a,1.);}',
      blending: T.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    });
    this.o = new T.Points(g, this.m);
    this.o.frustumCulled = false;
    this.o.renderOrder = 3;
    parent.add(this.o);
    this.q = [...Array(PN)].map(() => ({
      l: 0,
      m: 1,
      p: V(),
      v: V(),
      c: new T.Color(),
      c2: new T.Color(),
      s0: 0,
      s1: 0,
      k: 0,
    }));
    this.i = 0;
  }
  add(p, v, life, s0, s1, c, c2, k = 0) {
    const q = this.q[(this.i = (this.i + 1) % PN)];
    q.l = q.m = life;
    q.p.copy(p);
    q.v.copy(v);
    q.s0 = s0;
    q.s1 = s1;
    q.c.copy(c);
    q.c2.copy(c2 || c);
    q.k = k;
  }
  update(dt, t) {
    const { p, c, z } = this;
    for (let i = 0; i < PN; i++) {
      const q = this.q[i];
      if (q.l <= 0) {
        if (z[i]) z[i] = 0;
        continue;
      }
      q.l -= dt;
      const u = 1 - Math.max(0, q.l) / q.m;
      if (q.k === 1) q.v.x += Math.sin(t * 2 + i) * dt * 0.4; // embers wander
      q.p.addScaledVector(q.v, dt);
      p[i * 3] = q.p.x;
      p[i * 3 + 1] = q.p.y;
      p[i * 3 + 2] = q.p.z;
      const a =
        q.k === 2
          ? 1
          : q.k === 1
            ? Math.min(1, u * 8) * (1 - u) * (0.6 + 0.4 * Math.sin(t * 13 + i * 3))
            : Math.min(1, u * 7) * (1 - u) ** 1.3;
      c[i * 3] = lerp(q.c.r, q.c2.r, u) * a;
      c[i * 3 + 1] = lerp(q.c.g, q.c2.g, u) * a;
      c[i * 3 + 2] = lerp(q.c.b, q.c2.b, u) * a;
      z[i] = lerp(q.s0, q.s1, u);
    }
    const g = this.o.geometry.attributes;
    g.position.needsUpdate = g.col.needsUpdate = g.sz.needsUpdate = true;
  }
}

// ---------- sky dome: gradient, slow clouds, a moon
function sky() {
  const u = {
    zen: { value: new T.Color('#0d1216') },
    hor: { value: new T.Color('#34403f') },
    cc: { value: new T.Color('#3a4446') },
    md: { value: V(0.28, 0.26, -0.92).normalize() },
    moon: { value: 0 },
    t: { value: 0 },
  };
  const m = new T.ShaderMaterial({
    uniforms: u,
    vertexShader:
      'varying vec3 vd;void main(){vd=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: `uniform vec3 zen,hor,cc,md;uniform float moon,t;varying vec3 vd;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
void main(){vec3 d=normalize(vd);float y=d.y;vec3 c=mix(hor,zen,pow(clamp(y,0.,1.),.6));
float md2=dot(d,md);vec3 mc=vec3(.9,.95,1.)*moon;c+=mc*(pow(max(md2,0.),40.)*.25+pow(max(md2,0.),400.)*.4);
if(y>0.){vec2 q=d.xz/(y+.18)*1.4+vec2(t*.01,t*.004);float k=smoothstep(.45,.85,fb(q));float lit=pow(max(md2,0.),6.)*moon;c=mix(c,cc*(1.+lit*1.5),k*.8*smoothstep(0.,.25,y));}
float disc=smoothstep(.99955,.99975,md2)*moon;c=mix(c,vec3(.92,.93,.88),disc);
if(y<0.)c=hor;gl_FragColor=vec4(c,1.);}`,
    depthWrite: false,
    depthTest: false,
    side: T.BackSide,
    fog: false,
  });
  const o = new T.Mesh(new T.SphereGeometry(80, 32, 16), m);
  o.renderOrder = -10;
  o.frustumCulled = false;
  return o;
}

// ambience: everything that sets the mood of a place, blended as you walk
const AMB = ['fog', 'key', 'rimA', 'rimB', 'hs', 'hg', 'zen', 'hor', 'cc', 'dust'];
export function amb(o) {
  const a = {};
  for (const k of AMB) a[k] = new T.Color(o[k] ?? '#ffffff');
  for (const k of ['den', 'ki', 'rai', 'rbi', 'hi', 'moon', 'exp']) a[k] = o[k];
  return a;
}

// ---------- the world
const NL = 4; // point lights shared by all fires, so shaders never recompile
export class World {
  constructor(sc, lights) {
    this.sc = sc;
    this.L = lights;
    this.root = new T.Group();
    this.root.matrixAutoUpdate = false;
    sc.add(this.root);
    this.sky = sky();
    sc.add(this.sky);
    this.fx = new Sparks(this.root);
    this.pl = [...Array(NL)].map(() => {
      const l = new T.PointLight('#ff7a34', 0, 9, 1.7);
      sc.add(l);
      return l;
    });
    this.zones = [];
    this.legs = [];
    this.pts = [];
    this.n = 0; // sets made so far
    this.pose = { x: 0, z: 0, h: 0, mx: 1 };
    this.leg = 0;
    this.u = 0;
    this.heat = 0;
    this.t = 0;
    this.H = new T.Matrix4();
    this.Hi = new T.Matrix4();
    this.dust = 0;
    const z0 = this.add(START);
    this.a = {};
    for (const k in z0.amb) this.a[k] = z0.amb[k].clone ? z0.amb[k].clone() : z0.amb[k];
    this.ensure();
    this.place();
  }
  // a set goes on where the last one ended
  add(S) {
    const i = this.n++,
      mx = S.fight || S === START ? 1 : (this.flip = -(this.flip || -1)),
      k = new Kit(1000 + i * 7919);
    const z = S.build(k, i);
    const { x, z: pz, h } = this.pose,
      M = new T.Matrix4()
        .makeTranslation(x, 0, pz)
        .multiply(new T.Matrix4().makeRotationY(h))
        .multiply(new T.Matrix4().makeScale(mx, 1, 1));
    k.g.add(k.b.mesh(stone(z.c, z.mo)));
    k.g.matrixAutoUpdate = false;
    k.g.matrix.copy(M);
    this.root.add(k.g);
    const W = p => V(p[0], p[1] ?? 0, p[2] ?? p[1]).applyMatrix4(M),
      w2 = ([a, b]) => V(a, 0, b).applyMatrix4(M),
      hw = lh => h + mx * lh;
    const zone = {
      i,
      name: z.name,
      g: k.g,
      M,
      Mi: M.clone().invert(),
      rect: z.rect,
      amb: amb(z.amb),
      fires: k.fires.map(f => ({ ...f, w: f.p.clone().applyMatrix4(M) })),
      glows: k.glows.map(f => ({ ...f, w: f.p.clone().applyMatrix4(M) })),
      embers: k.em.map(e => ({ ...e, wa: e.a.clone().applyMatrix4(M), wb: e.b.clone().applyMatrix4(M) })),
      anims: k.anims,
      halos: k.halos,
      upd: z.update,
      cams: (z.cams || []).map(c => ({ ...c, w: W(c.p), lw: c.l ? W(c.l) : null })),
    };
    this.zones.push(zone);
    // route points
    const path = z.path.map(w2);
    let fi = z.fight ? z.path.findIndex(p => p[0] === z.fight[0] && p[1] === z.fight[1]) : -1;
    path.forEach((p, j) => {
      const l = this.pts[this.pts.length - 1];
      if (!l || l.distanceTo(p) > 0.25) this.pts.push(p);
      if (j === fi) {
        const c = new T.CatmullRomCurve3(this.pts, false, 'centripetal');
        const len = c.getLength();
        c.arcLengthDivisions = Math.ceil(len * 24);
        c.updateArcLengths();
        const fh = hw(z.fh || 0),
          F = new T.Matrix4().makeTranslation(p.x, 0, p.z).multiply(new T.Matrix4().makeRotationY(fh));
        this.legs.push({ c, len: c.getLength(), F, fh, zone, title: z.title });
        this.pts = [p];
      }
    });
    const e = z.exit;
    const ex = V(e[0], 0, e[1]).applyMatrix4(M);
    this.pose = { x: ex.x, z: ex.z, h: hw(e[2]) };
    return zone;
  }
  // keep at least two fights ahead, and drop what lies far behind
  ensure() {
    while (this.legs.length < this.leg + 3) {
      const f = this.nf || 0,
        S = f % 8 === 7 ? THRONE : SETS[f % SETS.length];
      if (this.lastF !== undefined) this.add(PASSAGES[(this.np = (this.np || 0) + 1) % PASSAGES.length]);
      this.add(S);
      this.lastF = f;
      this.nf = f + 1;
    }
    const keep = this.legs[Math.max(0, this.leg - 1)].zone.i - 2;
    this.zones = this.zones.filter(z => {
      if (z.i >= keep) return true;
      z.g.removeFromParent();
      z.g.traverse(o => {
        o.geometry && o.geometry.dispose();
        if (o.material) {
          const t = o.material.map;
          t && t !== glowTex && !t.userData.keep && t.dispose();
          o.material.dispose();
        }
      });
      return false;
    });
  }
  // back to the gate: throw the road away and lay it again from the start
  restart(f0 = 0) {
    for (const z of this.zones) {
      z.g.removeFromParent();
      z.g.traverse(o => {
        o.geometry && o.geometry.dispose();
        if (o.material) {
          const t = o.material.map;
          t && t !== glowTex && !t.userData.keep && t.dispose();
          o.material.dispose();
        }
      });
    }
    this.zones = [];
    this.legs = [];
    this.pts = [];
    this.n = 0;
    this.pose = { x: 0, z: 0, h: 0, mx: 1 };
    this.leg = 0;
    this.u = 0;
    this.flip = undefined;
    this.np = this.lastF = undefined;
    this.nf = f0;
    this.add(START);
    this.ensure();
    this.place();
  }
  get cur() {
    return this.legs[this.leg];
  }
  // where the hero is on the route
  at(u = this.u, leg = this.cur) {
    const t = cl(u / leg.len, 0, 1),
      p = leg.c.getPointAt(t),
      d = leg.c.getTangentAt(t);
    let h = Math.atan2(d.x, d.z);
    if (leg.len - u < 1.2) {
      let e = leg.fh - h;
      e = Math.atan2(Math.sin(e), Math.cos(e));
      h += e * ss(1 - (leg.len - u) / 1.2);
    }
    return { p, h };
  }
  place() {
    const { p, h } = this.at();
    this.hx = p;
    this.hh = h;
    this.H.makeTranslation(p.x, 0, p.z).multiply(new T.Matrix4().makeRotationY(h));
    this.Hi.copy(this.H).invert();
    this.root.matrix.copy(this.Hi);
    this.root.matrixWorldNeedsUpdate = true;
    this.root.updateMatrixWorld(true);
    this.sky.quaternion.setFromRotationMatrix(this.Hi);
  }
  // a fight frame seen from where the hero now stands
  frame(leg, out = new T.Matrix4()) {
    return out.multiplyMatrices(this.Hi, leg.F);
  }
  toHero(w, out = V()) {
    return out.copy(w).applyMatrix4(this.Hi);
  }
  update(dt, cam) {
    const t = (this.t += dt),
      h = this.heat;
    // the mood of the place you stand in, blended over doorways
    const hp = this.hx,
      a = this.a;
    let ws = 0;
    const acc = {};
    for (const z of this.zones) {
      const q = hp.clone().applyMatrix4(z.Mi),
        [x0, x1, z0, z1] = z.rect,
        dx = Math.max(x0 - q.x, 0, q.x - x1),
        dz = Math.max(z0 - q.z, 0, q.z - z1),
        d = Math.hypot(dx, dz),
        w = Math.pow(1 - ss(cl(d / 5, 0, 1)), 2) + 1e-4 * Math.exp(-d * 0.05);
      z.near = d;
      if (w < 1e-6) continue;
      ws += w;
      for (const k of AMB) (acc[k] ||= new T.Color(0, 0, 0)).add(z.amb[k].clone().multiplyScalar(w));
      for (const k of ['den', 'ki', 'rai', 'rbi', 'hi', 'moon', 'exp'])
        acc['_' + k] = (acc['_' + k] || 0) + z.amb[k] * w;
    }
    if (ws > 0) {
      const e = 1 - Math.exp(-dt * 3);
      for (const k of AMB) a[k].lerp(acc[k].multiplyScalar(1 / ws), e);
      for (const k of ['den', 'ki', 'rai', 'rbi', 'hi', 'moon', 'exp']) a[k] = lerp(a[k], acc['_' + k] / ws, e);
    }
    const fog = a.fog.clone().lerp(new T.Color('#3a1710'), h),
      sc = this.sc;
    sc.fog.color.copy(fog);
    sc.fog.density = a.den * (envA ? 0.55 : 1); // with real surfaces there is more to see: thinner air
    sc.background.copy(fog);
    const L = this.L;
    L.key.color.copy(a.key).lerp(new T.Color('#ff9a60'), h * 0.6);
    L.key.intensity = a.ki;
    L.rimA.color.copy(a.rimA).lerp(new T.Color('#ff6a30'), h * 0.8);
    L.rimA.intensity = a.rai;
    L.rimB.color.copy(a.rimB);
    L.rimB.intensity = a.rbi;
    L.hemi.color.copy(a.hs);
    L.hemi.groundColor.copy(a.hg);
    L.hemi.intensity = a.hi;
    L.gl.toneMappingExposure = a.exp;
    const u = this.sky.material.uniforms;
    u.zen.value.copy(a.zen).lerp(new T.Color('#2a0a04'), h);
    u.hor.value.copy(fog);
    u.cc.value.copy(a.cc).lerp(new T.Color('#5a2010'), h);
    u.moon.value = a.moon * (1 - h);
    u.t.value = t;
    this.sky.position.copy(cam.position);
    this.fx.u.fd.value = a.den;
    // the zones animate themselves
    for (const z of this.zones) {
      const vis = z.near < 70;
      z.g.visible = vis;
      if (!vis) continue;
      for (const f of z.anims) f(t);
      // glows fade as the camera nears them, so you never fly through one
      for (const q of z.halos) {
        const d = q.sp.getWorldPosition(V()).distanceTo(cam.position);
        q.sp.material.opacity = q.o * ss(cl((d - q.r * 0.4) / (q.r * 1.2), 0, 1));
      }
      z.upd && z.upd(z, t, h);
    }
    // fires: flames into the particle pool, the strongest few get the lights
    const fx = this.fx,
      cand = [];
    const hero = this.hx;
    for (const z of this.zones) {
      if (z.near > 45) continue;
      for (const f of z.fires) {
        const d = f.w.distanceTo(hero);
        if (d > 40) continue;
        f.acc = (f.acc || 0) + dt * (f.t === 't' ? 16 : 26) * Math.min(1.5, f.s + 0.3);
        while (f.acc > 1) {
          f.acc--;
          const r = 0.09 * f.s;
          fx.add(
            V(
              f.w.x + (Math.random() - 0.5) * r * 2,
              f.w.y + Math.random() * 0.05,
              f.w.z + (Math.random() - 0.5) * r * 2,
            ),
            V(
              (Math.random() - 0.5) * 0.12,
              (0.55 + Math.random() * 0.5) * (0.6 + f.s * 0.4) * (1 + h * 0.4),
              (Math.random() - 0.5) * 0.12,
            ),
            0.4 + Math.random() * 0.45,
            0.42 * f.s * (1 + h * 0.3),
            0.06 * f.s,
            FL1,
            FL2,
          );
          if (Math.random() < 0.05)
            fx.add(
              f.w.clone().add(V(0, 0.2 * f.s, 0)),
              V((Math.random() - 0.5) * 0.5, 0.8 + Math.random(), (Math.random() - 0.5) * 0.5),
              1.4 + Math.random(),
              0.035,
              0.02,
              EM1,
              EM2,
              1,
            );
        }
        // judge lights by where the camera looks: near the hero and ahead of him
        const hv = this.toHero(f.w);
        cand.push({ f, s: f.i / (1 + Math.pow(hv.distanceTo(V(0, 1, 2.2)) / f.r, 2) * 3), hv });
      }
      for (const g of z.glows) {
        if (g.w.distanceTo(hero) > 30) continue;
        const k = 0.75 + 0.25 * Math.sin(t * 9 + g.ph) * Math.sin(t * 5.3 + g.ph * 2);
        fx.add(g.w, V(0, 0, 0), dt * 1.01 + 0.001, g.s * k, g.s * k, g.c.clone().multiplyScalar(0.9), null, 2);
      }
      for (const e of z.embers) {
        if (z.near > 25) continue;
        e.acc += dt * e.rate;
        while (e.acc > 1) {
          e.acc--;
          const p = V(
            lerp(e.wa.x, e.wb.x, Math.random()),
            lerp(e.wa.y, e.wb.y, Math.random()),
            lerp(e.wa.z, e.wb.z, Math.random()),
          );
          fx.add(
            p,
            V((Math.random() - 0.5) * 0.3, e.up * (0.6 + Math.random() * 0.8), (Math.random() - 0.5) * 0.3),
            3 + Math.random() * 4,
            0.045,
            0.03,
            e.c,
            EM2,
            1,
          );
        }
      }
    }
    cand.sort((a, b) => b.s - a.s);
    this.pl.forEach((l, i) => {
      const c = cand[i];
      if (!c) {
        l.intensity = lerp(l.intensity, 0, 1 - Math.exp(-dt * 6));
        return;
      }
      const f = c.f,
        fl = 1 + Math.sin(t * 11 + f.ph * 4) * 0.17 + Math.sin(t * 23 + f.ph) * 0.13;
      if (l.userData.f !== f) {
        l.userData.f = f;
        l.intensity *= 0.5;
      }
      l.position.copy(c.hv).add(V(0, 0.35 * f.s, 0));
      l.color.copy(f.c);
      l.distance = f.r;
      l.intensity = lerp(l.intensity, f.i * fl * (1 + h * 0.8), 1 - Math.exp(-dt * 10));
    });
    // motes in the air around the hero
    this.dust += dt * 22;
    while (this.dust > 1) {
      this.dust--;
      const p = this.toHeroInv(V((Math.random() - 0.5) * 7, Math.random() * 3.6, Math.random() * 9 - 2.5));
      fx.add(
        p,
        V((Math.random() - 0.5) * 0.08, 0.04 + Math.random() * 0.1, (Math.random() - 0.5) * 0.08),
        4 + Math.random() * 3,
        0.03,
        0.03,
        a.dust.clone().multiplyScalar(0.35 + h),
        null,
        1,
      );
    }
    fx.update(dt, t);
  }
  toHeroInv(v) {
    return v.applyMatrix4(this.H);
  }
}
const FL1 = new T.Color('#ffc070').multiplyScalar(1.4),
  FL2 = new T.Color('#ff3a08').multiplyScalar(0.7),
  EM1 = new T.Color('#ffb060').multiplyScalar(1.6),
  EM2 = new T.Color('#ff4010');
export const dims = { amb };
