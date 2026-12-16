import * as T from 'three';
import { V, loadTex, unpack, forge, shared, glowTex } from './kit.js';
import { Cape, CAPES } from './cape.js';
import { Magic, RINGS, EL } from './magic.js';
import { audio, sfx, log } from './snd2.js';
import { Body, sample, NP, OF, fatGrip } from './body.js';
import { PL, BO } from './moves.js';
import { env, envScan } from './hall.js';
import { World, loadEnv } from './world.js';
import * as P from './prog.js';
import { Gore, split, freeze, stump, loadFace } from './gore.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
const $ = s => document.querySelector(s),
  cl = (v, a, b) => Math.max(a, Math.min(b, v)),
  lerp = (a, b, t) => a + (b - a) * t,
  R = Math.random,
  pick = a => a[Math.floor(R() * a.length)],
  sm = t => t * t * (3 - 2 * t);
const CAT = [
  ['hero', 'Hero'],
  ['armor', 'Armor'],
  ['helm', 'Helmets'],
  ['sword', 'Swords'],
  ['shield', 'Shields'],
  ['cape', 'Capes'],
  ['ring', 'Rings'],
];
let IDX = {};
const KEY = 'cinderhold.duel1',
  DEMO = new URLSearchParams(location.search).get('demo'); // a demo neither reads nor keeps your save
let S = {
  armor: 4,
  helm: 4,
  sword: 4,
  shield: 9,
  cape: 5,
  ring: 0,
  hints: 1,
  snd: 1,
  gore: 1,
  seen: 0,
  wins: 0,
  best: 0,
};
try {
  if (DEMO === null) S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
} catch (e) {}
P.fresh(S);
const save = () => {
  if (DEMO !== null) {
    S.deep = 0;
    return;
  }
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
};
// ---------- renderer
const gl = new T.WebGLRenderer({
  canvas: $('#gl'),
  antialias: true,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: !!navigator.webdriver,
});
gl.toneMapping = T.ACESFilmicToneMapping;
gl.toneMappingExposure = 1.16;
gl.shadowMap.enabled = true;
gl.shadowMap.type = T.PCFShadowMap;
const sc = new T.Scene(),
  cam = new T.PerspectiveCamera(50, 1, 0.08, 90);
sc.fog = new T.FogExp2('#34403f', 0.045);
sc.background = new T.Color('#34403f');
const rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 }),
  comp = new EffectComposer(gl, rt);
comp.addPass(new RenderPass(sc, cam));
const bloom = new UnrealBloomPass(new T.Vector2(128, 128), 0.3, 0.55, 1.15);
comp.addPass(bloom);
comp.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, t: { value: 0 }, f: { value: 0 }, h: { value: 0 }, z: { value: 0 } },
  vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec2 u;uniform sampler2D tDiffuse;uniform float t,f,h,z;float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 q=u-.5;vec3 c=texture2D(tDiffuse,u).rgb;if(z>.004){for(int i=1;i<5;i++)c+=texture2D(tDiffuse,u-q*z*float(i)*.06).rgb;c/=5.;}float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.88-h*.45);c=mix(c*vec3(.93,1.,1.04),c*vec3(1.06,1.,.92),smoothstep(.1,.7,l));c=(c-.5)*1.09+.5;float v=dot(q,q);c*=1.-v*1.05;c=mix(c,vec3(.30,.02,.0),h*smoothstep(.12,.5,v)*.8);c+=(n(u*917.+t)-.5)*.035;gl_FragColor=vec4(c+f,1.);}`,
});
comp.addPass(grade);
let W = 1,
  H = 1,
  dpr = Math.min(devicePixelRatio || 1, 2),
  port = true,
  fxOn = true;
function size() {
  W = innerWidth || 1;
  H = innerHeight || 1;
  port = H > W * 0.95;
  gl.setPixelRatio(dpr);
  gl.setSize(W, H, false);
  comp.setPixelRatio(dpr);
  comp.setSize(W, H);
  bloom.setSize(W * dpr * 0.5, H * dpr * 0.5);
  cam.aspect = W / H;
}
addEventListener('resize', size);
const key = new T.DirectionalLight('#ffe0bf', 3.3);
key.position.set(2.8, 5, -2.6);
key.target.position.set(0, 0.9, 1);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -2.4, near: 0.5, far: 13 });
key.shadow.bias = -0.0012;
key.shadow.normalBias = 0.03;
key.shadow.radius = 3;
const rimA = new T.DirectionalLight('#bfe0e6', 3.0);
rimA.position.set(-3.2, 3, 5);
const rimB = new T.DirectionalLight('#ffc48a', 1.9);
rimB.position.set(3.6, 2.4, 5);
const hemi = new T.HemisphereLight('#9fb2b4', '#33281f', 0.95);
sc.add(key, key.target, rimA, rimB, hemi);
// ---------- bodies
let hall, world, hero, boss, mag, tex0, rig;
// the boss, his blood and what is cut from him live on a stage: the frame of the fight he belongs to.
// it is the identity while you duel; on the road it stays with the fallen, or waits at the next fight
const stage = new T.Group();
stage.matrixAutoUpdate = false;
sc.add(stage);
let stageLeg = null,
  won = false,
  swapped = true,
  rose = false,
  fast = false,
  turn = 0,
  lastH = 0,
  here = null;
const cache = new Map(),
  packs = {};
const J = n =>
  fetch('d/' + n + '.json').then(r => {
    if (!r.ok) throw Error(n);
    return r.json();
  });
const pk = n =>
  packs[n] ||
  (packs[n] = J(n).catch(e => {
    delete packs[n];
    throw e;
  }));
async function asset(c, i) {
  const k = c + i;
  if (!cache.has(k)) {
    const p = (async () => {
      const j = c === 'armor' ? await J('fa' + i) : (await pk(c + '_' + ((i / 10) | 0)))[i % 10];
      return { j, g: await unpack(j) };
    })();
    cache.set(k, p);
    p.catch(() => cache.delete(k));
    const a = [...cache.keys()].filter(x => x.startsWith('armor') && x !== 'armor19');
    if (a.length > 4)
      for (const x of a.slice(0, -3)) {
        cache.get(x).then(v => v.g.dispose());
        cache.delete(x);
      }
  }
  return cache.get(k);
}
const FL = OF.lf + 1,
  FR = OF.rf + 1;
// follow-through: the hips lead, the trunk and arms come after, the head settles last.
// each group of channels is sampled a little earlier in the clip than the hips (seconds)
const LAG = {
    spi: 0.014,
    che: 0.028,
    nec: 0.045,
    hea: 0.06,
    lc: 0.03,
    rc: 0.03,
    rh: 0.024,
    rp: 0.03,
    d: 0.024,
    ed: 0.024,
    lh: 0.024,
    lp: 0.03,
    n: 0.03,
  },
  LAGS = [...new Set(Object.values(LAG))].map(l => ({
    l,
    ch: Object.keys(LAG).filter(k => LAG[k] === l),
    buf: new Float32Array(NP),
  }));
const NOLOOK = new Set([
    'kill',
    'die',
    'kneel',
    'impaled',
    'topple',
    'roar',
    'salute',
    'maim',
    'bare',
    'rise',
    'walk',
    'stand',
  ]),
  LK = {
    t: V(),
    p: V(),
    d: V(),
    f: V(),
    q: new T.Quaternion(),
    pq: new T.Quaternion(),
    dq: new T.Quaternion(),
    id: new T.Quaternion(),
  };
class Fighter extends Body {
  constructor(r, s, set, face) {
    super(JSON.parse(JSON.stringify(r)), s);
    this.set = set;
    this.p = new Float32Array(NP);
    this.fr = new Float32Array(NP);
    this.sm = new Float32Array(NP);
    this.on = {};
    this.mats = [];
    sample(set.guard, 0, this.p);
    this.root.rotation.y = face;
    sc.add(this.root);
    this.hist = [];
    this.play('guard', { fade: 0 });
  }
  play(n, o = {}) {
    if (!this.set[n]) throw Error(n);
    this.c = this.set[n];
    this.n = n;
    this.t = o.at || 0;
    this.fd = o.fade ?? 0.1;
    this.sp = o.speed || 1;
    this.warp = o.warp || 0;
    this.then = o.then || null;
    this.tr = 0;
    sample(this.c, this.t, this.sm);
    const I = NP - 1,
      pd = this.pd || 0.016;
    this.ft = 0;
    this.off ||
      ((this.off = new Float32Array(NP)), (this.vel = new Float32Array(NP)), (this.pp = new Float32Array(NP)));
    for (let i = 0; i < NP; i++) {
      this.off[i] = this.p[i] - this.sm[i];
      this.vel[i] = this.ran > 1 && this.fd ? cl((this.p[i] - this.pp[i]) / pd, -700, 700) * 0.8 : 0;
    }
    const tw = this.off[I];
    if (Math.abs(tw) > 180) this.off[I] = tw - 360 * Math.sign(tw);
    this.vel[I] = 0;
  }
  anim(dt) {
    if (dt <= 0) return;
    const c = this.c;
    let d = dt * this.sp;
    if (this.warp && this.t < c.wind) {
      d = (dt * c.wind) / this.warp;
      this.t = this.t + d > c.wind ? c.wind + ((this.t + d - c.wind) * this.warp) / c.wind : this.t + d;
    } else this.t += d;
    if (this.t >= c.len) {
      if (c.loop) this.t %= c.len;
      else if (!c.hold) {
        const f = this.then;
        this.play('guard', { fade: 0.26 });
        f && f();
      }
    }
    this.ft += dt;
    this.pp.set(this.p);
    this.pd = dt;
    this.ran = (this.ran || 0) + 1;
    const tc = Math.min(this.t, this.c.len);
    sample(this.c, tc, this.sm);
    if (this.lag !== 0)
      for (const g of LAGS) {
        let tt = tc - g.l * (this.lag || 1);
        if (tt < 0) tt = this.c.loop ? tt + this.c.len : 0;
        sample(this.c, tt, g.buf);
        for (const k of g.ch) {
          const o = OF[k];
          this.sm[o] = g.buf[o];
          this.sm[o + 1] = g.buf[o + 1];
          this.sm[o + 2] = g.buf[o + 2];
        }
      }
    const w = this.fd ? 5.6 / this.fd : 0,
      e = w ? Math.exp(-w * this.ft) : 0;
    for (let i = 0; i < NP; i++)
      this.p[i] = this.sm[i] + (e > 1e-4 ? e * (this.off[i] + (this.vel[i] + w * this.off[i]) * this.ft) : 0);
    if (this.maim) this.lame();
    this.springs(dt);
    this.solve(this.p);
    this.g.rotation.y = (this.p[NP - 1] * Math.PI) / 180;
    this.root.updateMatrixWorld(true);
    this.look(dt);
    for (const k of [FL, FR]) {
      const y = this.p[k];
      if (y > 0.118) this['u' + k] = 1;
      else if (this['u' + k] && y < 0.095) {
        this['u' + k] = 0;
        this.foot && this.foot();
      }
    }
  }
  // eyes on the enemy: neck and head turn toward the other fighter's face, within what a neck can do.
  // it lets go in moments that own the head (a finisher, a fall, a roar to the sky)
  look(dt) {
    const o = this.foe;
    if (!o) return;
    const w = NOLOOK.has(this.n) ? 0 : 1;
    this.lw = (this.lw ?? w) + (w - (this.lw ?? w)) * Math.min(1, dt * 7);
    if (this.lw < 0.02) return;
    const B = this.b;
    o.b.head.getWorldPosition(LK.t);
    for (const [k, share, lim] of [
      ['neck', 0.4, 0.45],
      ['head', 1, 0.6],
    ]) {
      const b = B[k];
      b.getWorldPosition(LK.p);
      b.getWorldQuaternion(LK.q);
      LK.f.set(0, 0, 1).applyQuaternion(LK.q);
      LK.d.subVectors(LK.t, LK.p).normalize();
      LK.dq.setFromUnitVectors(LK.f, LK.d);
      const a = 2 * Math.acos(Math.min(1, Math.abs(LK.dq.w)));
      if (a < 1e-4) continue;
      // turn a share of the way, never past the limit
      const k2 = (Math.min(a, lim) / a) * share * this.lw * 0.85;
      LK.dq.slerp(LK.id, 1 - k2);
      LK.q.premultiply(LK.dq);
      b.parent.getWorldQuaternion(LK.pq);
      b.quaternion.copy(LK.pq.invert().multiply(LK.q));
      b.updateMatrixWorld(true);
    }
  }
  toHit() {
    const c = this.c;
    return this.t < c.wind && this.warp ? ((c.wind - this.t) / c.wind) * this.warp + (c.hit - c.wind) : c.hit - this.t;
  }
  // one arm left: the sword goes to the right hand, the stump swings as a counterweight
  lame() {
    const p = this.p,
      o = OF;
    p[o.two] = 0;
    p[o.che + 2] += 4;
    if (this.c.own && this.ft > 0.1) return;
    const k = this.c.own ? this.ft * 10 : 1,
      rh = o.rh,
      L = [0.47 - (p[rh] + 0.24) * 0.18, 1.12 + (p[rh + 1] - 1.06) * 0.28, 0.04 - (p[rh + 2] - 0.3) * 0.75],
      P = [0.7, -0.35, -0.55],
      N = [1, 0, 0.3];
    for (let i = 0; i < 3; i++) {
      p[o.lh + i] = lerp(L[i], p[o.lh + i], this.c.own ? k : 0);
      p[o.lp + i] = P[i];
      p[o.n + i] = N[i];
    }
  }
  at(b, y = 0) {
    const p = V();
    this.b[b].getWorldPosition(p);
    p.y += y;
    return p;
  }
  blade(f) {
    const p = V(0, 0.078 + f * this.len, 0);
    return this.sword.localToWorld(p);
  }
  skin(g, m, sh) {
    const o = new T.SkinnedMesh(g, m);
    o.frustumCulled = false;
    o.castShadow = !!sh;
    o.receiveShadow = true;
    this.g.add(o);
    o.bind(this.skel, new T.Matrix4());
    return o;
  }
  async wear(c, i, tint) {
    const tk = (this.on['_' + c] = (this.on['_' + c] || 0) + 1);
    const v = await asset(c, i);
    if (tk !== this.on['_' + c]) return;
    const j = tint ? { ...v.j, ...tint(v.j) } : v.j,
      m = forge(j);
    let o;
    if (j.sk) o = this.skin(v.g, m, c === 'helm');
    else {
      o = new T.Mesh(c === 'sword' && !v.g.userData.fat ? ((v.g.userData.fat = 1), fatGrip(v.g)) : v.g, m);
      o.castShadow = o.receiveShadow = true;
      o.frustumCulled = false;
      (c === 'sword' ? this.sword : this.shield).add(o);
    }
    if (this.on[c]) {
      this.on[c].removeFromParent();
      this.on[c].material.dispose();
    }
    this.on[c] = o;
    o.userData.j = j;
    if (c === 'sword') {
      v.g.computeBoundingBox();
      this.len = v.g.boundingBox.max.y - 0.078;
    }
    if (c === 'shield') this.mountShield(j);
  }
}
// ---------- blade trails
class Trail {
  constructor(col) {
    this.N = 44;
    const n = this.N,
      g = new T.BufferGeometry();
    this.P = new Float32Array(n * 6);
    this.C = new Float32Array(n * 6);
    g.setAttribute('position', new T.BufferAttribute(this.P, 3));
    g.setAttribute('color', new T.BufferAttribute(this.C, 3));
    const x = [];
    for (let i = 0; i < n - 1; i++) x.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    g.setIndex(x);
    this.m = new T.Mesh(
      g,
      new T.MeshBasicMaterial({
        vertexColors: true,
        blending: T.AdditiveBlending,
        side: T.DoubleSide,
        transparent: true,
        depthWrite: false,
      }),
    );
    this.m.frustumCulled = false;
    sc.add(this.m);
    this.h = [];
    this.col = new T.Color(col);
    this.k = 0;
  }
  step(f, on, dt) {
    const o = f.blade(0),
      d = f.blade(1).sub(o),
      len = d.length();
    d.normalize();
    this.k = lerp(this.k, on ? 1 : 0, 1 - Math.exp(-dt * (on ? 45 : 16)));
    const l = this.h[0],
      put = (o, d, k) =>
        this.h.unshift([
          o.clone().addScaledVector(d, len * 0.35),
          o.clone(),
          o.clone().addScaledVector(d, len),
          k,
          d.clone(),
        ]);
    if (l) {
      const an = l[4].angleTo(d),
        st = Math.min(14, Math.ceil(an / 0.1)),
        ax = V().crossVectors(l[4], d);
      if (ax.lengthSq() > 1e-8) {
        ax.normalize();
        for (let i = 1; i < st; i++) {
          const u = i / st;
          put(l[1].clone().lerp(o, u), l[4].clone().applyAxisAngle(ax, an * u), this.k);
        }
      }
    }
    put(o, d, this.k);
    this.acc = (this.acc || 0) + dt;
    while (this.acc > 1 / 60) {
      this.acc -= 1 / 60;
      if (this.h.length > 3 && !on) this.h.length = Math.max(2, this.h.length - 3);
    }
    this.h.length = Math.min(this.h.length, this.N);
    const c = this.col;
    for (let i = 0; i < this.N; i++) {
      const q = this.h[Math.min(i, this.h.length - 1)],
        k = i >= this.h.length ? 0 : q[3] * Math.pow(1 - i / this.N, 1.6) * 0.62;
      q[0].toArray(this.P, i * 6);
      q[2].toArray(this.P, i * 6 + 3);
      this.C.set([0, 0, 0, c.r * k, c.g * k, c.b * k], i * 6);
    }
    this.m.geometry.attributes.position.needsUpdate = this.m.geometry.attributes.color.needsUpdate = true;
  }
}
let trH, trB;
// ---------- sparks: streaks of hot metal and black ash
const SN = 320,
  sg = new T.BufferGeometry(),
  sP = new Float32Array(SN * 6),
  sC = new Float32Array(SN * 6),
  sp = [...Array(SN)].map(() => ({ l: 0, p: V(), v: V(), c: new T.Color(), m: 1 }));
sg.setAttribute('position', new T.BufferAttribute(sP, 3));
sg.setAttribute('color', new T.BufferAttribute(sC, 3));
const sl = new T.LineSegments(
  sg,
  new T.LineBasicMaterial({ vertexColors: true, blending: T.AdditiveBlending, transparent: true, depthWrite: false }),
);
sl.frustumCulled = false;
sc.add(sl);
let si = 0;
function sparks(p, n, col, s, dir, g = 9) {
  const c = new T.Color(col);
  for (let i = 0; i < n; i++) {
    const q = sp[(si = (si + 1) % SN)];
    q.l = q.m = 0.22 + R() * 0.5;
    q.g = g;
    q.p.copy(p);
    q.v
      .set(R() - 0.5, R() - 0.3, R() - 0.5)
      .normalize()
      .multiplyScalar(s * (0.25 + R()));
    if (dir) q.v.addScaledVector(dir, s * (0.4 + R() * 0.8));
    q.c.copy(c).multiplyScalar(1.5 + R() * 2.5);
  }
}
function stepSparks(dt) {
  for (let i = 0; i < SN; i++) {
    const q = sp[i],
      j = i * 6;
    if (q.l > 0) {
      q.l -= dt;
      q.v.y -= q.g * dt;
      q.p.addScaledVector(q.v, dt);
      if (q.p.y < 0.015) {
        q.p.y = 0.015;
        q.v.y *= -0.35;
        q.v.x *= 0.6;
        q.v.z *= 0.6;
      }
      const k = Math.max(0, q.l / q.m);
      sP.set([q.p.x, q.p.y, q.p.z, q.p.x - q.v.x * 0.028, q.p.y - q.v.y * 0.028, q.p.z - q.v.z * 0.028], j);
      sC.set([q.c.r * k, q.c.g * k, q.c.b * k, q.c.r * k * 0.1, q.c.g * k * 0.06, q.c.b * k * 0.04], j);
    } else if (sC[j]) sC.fill(0, j, j + 6);
  }
  sg.attributes.position.needsUpdate = sg.attributes.color.needsUpdate = true;
}
const fls = [];
function flash(p, s, col, t = 0.14) {
  let f = fls.find(f => f.l <= 0);
  if (!f) {
    f = {
      s: new T.Sprite(
        new T.SpriteMaterial({
          map: glowTex,
          blending: T.AdditiveBlending,
          depthWrite: false,
          depthTest: false,
          transparent: true,
        }),
      ),
    };
    sc.add(f.s);
    fls.push(f);
  }
  f.s.position.copy(p);
  f.s.material.color.set(col);
  f.l = f.m = t;
  f.z = s;
  f.s.visible = true;
}
const ash = (p, n, d) => {
  for (let i = 0; i < n; i++)
    mag.puff(
      p.clone().add(V((R() - 0.5) * 0.2, (R() - 0.5) * 0.2, (R() - 0.5) * 0.2)),
      V((R() - 0.5) * 1.4, 0.3 + R() * 1.3, (R() - 0.5) * 1.4).add(d || V()),
      R() < 0.5 ? '#ff7a30' : '#ffb468',
      0.028 + 0.035 * R(),
      0.5 + R() * 0.6,
      1.2,
      1.5,
    );
};
// ---------- fight state
const DIST = 2.12;
let mode = 'load',
  G = null,
  tm = 0,
  stopT = 0,
  slowT = 0,
  slowK = 1,
  shake = 0,
  kick = V(),
  roll = 0,
  zoomB = 0,
  paused = false;
const buzz = n => {
  try {
    navigator.vibrate && S.snd && navigator.vibrate(n);
  } catch (e) {}
};
const PAT = [
  [['L'], ['R'], ['D'], ['L', 'R'], ['kick'], ['U', 'D'], ['L', 'R', 'D']],
  [
    ['L', 'R', 'L'],
    ['R', 'U', 'R'],
    ['L', 'lunge'],
    ['U', 'spin'],
    ['R', 'kick', 'L'],
    ['lunge', 'L', 'R'],
  ],
  [
    ['L', 'R', 'L', 'R'],
    ['lunge', 'R', 'lunge'],
    ['spin', 'L', 'R'],
    ['D', 'U', 'D'],
    ['R', 'lunge', 'spin'],
    ['U', 'D', 'lunge'],
    ['kick', 'D', 'L'],
  ],
];
const WT = [
    [1.12, 0.86],
    [1.0, 0.76],
    [0.9, 0.68],
  ],
  CUE = 0.42,
  EARLY = 0.54,
  PERF = 0.15,
  CAP = [6, 6, 5],
  WARD = [2, 2, 1],
  OPEN = [1.75, 1.6, 1.5],
  NEED = { L: 'L', R: 'R', D: 'U', U: 'D' },
  REC = { L: 'parried', R: 'recR', D: 'recD', U: 'recU' };
const HMAX = 100,
  BMAX = 2200,
  GMAX = 100,
  COMBOS = [
    { s: 'LRL', n: 'Crosswind', m: 1.8 },
    { s: 'RLR', n: 'Riptide', m: 1.8 },
    { s: 'UDU', n: 'Hammerfall', m: 2.1 },
    { s: 'LRD', n: 'Guillotine', m: 2.4 },
    { s: 'RLU', n: 'Skybreaker', m: 2.4 },
    { s: 'LRUD', n: 'Requiem', m: 3.4 },
  ];
const msg = (t, c = '', d = 900) => {
    const e = $('#msg');
    e.textContent = t;
    e.className = 'on ' + c;
    clearTimeout(msg.t);
    msg.t = setTimeout(() => (e.className = ''), d);
  },
  hint = t => {
    const e = $('#hint');
    if (t && e.textContent !== t) e.textContent = t;
    e.classList.toggle('on', !!t);
  };
const proj = p => {
  const q = p.clone().project(cam);
  return [(q.x * 0.5 + 0.5) * W, (-q.y * 0.5 + 0.5) * H];
};
function num(p, t, c = '') {
  const [x, y] = proj(p),
    e = document.createElement('b');
  e.className = 'num ' + c;
  e.textContent = t;
  e.style.left = cl(x + (R() - 0.5) * 60, 44, W - 44) + 'px';
  e.style.top = cl(y - 20 - R() * 36, 70, H - 200) + 'px';
  $('#nums').append(e);
  setTimeout(() => e.remove(), 900);
}
function reset(keep) {
  const Hs = P.hero(S),
    F = P.foe(S, S.deep);
  F.hp = Math.round(F.hp * (who.hp || 1));
  G = {
    H: Hs,
    F,
    hmax: Hs.hp,
    gmax: Hs.sh,
    bmax: F.hp,
    hp: Hs.hp,
    g: Hs.sh,
    mg: 0.35,
    bhp: F.hp,
    ph: 0,
    poise: 0,
    st: 'intro',
    t: 0,
    q: [],
    at: null,
    dodge: -9,
    block: false,
    lock: 0,
    par: null,
    seq: '',
    seqT: 0,
    next: null,
    busy: 0,
    blk: 0,
    oh: 0,
    def: 0,
    push: 0,
    parry: 0,
    perf: 0,
    hits: 0,
    took: 0,
    time: 0,
    last: null,
  };
  F.speed *= who.sp;
  F.dmg *= who.dm;
  $('#top b').textContent = who.n + ', ' + (who.t || stageLeg?.title || 'The Hollow Crown').replace(/^The /, 'the ');
  $('#lvb').textContent = 'Level ' + F.lv;
  hero.root.position.set(0, 0, 0);
  boss.root.position.set(0, 0, DIST);
  for (const f of [hero, boss]) {
    f.add.forEach(v => v.set(0, 0, 0));
    f.av.forEach(v => v.set(0, 0, 0));
  }
  if (!keep) {
    hero.play('guard', { fade: 0 });
    boss.play('guard', { fade: 0 });
  }
  ignite(false);
  hall.heat = 0;
  heatT = 0;
  whole();
  hud();
}
let heatT = 0,
  lit = false;
// ---------- what can be cut
let shots = [],
  sh0 = null; // cut-ins: each holds its own speed and lens. [seconds, speed, fov, camera(u), target(u)]
const play3 = L => {
  shots = L;
  sh0 = null;
  nextShot();
  $('#hud').classList.add('cine');
};
function nextShot() {
  const s = shots.shift();
  if (!s) {
    sh0 = null;
    if (mode === 'fight') $('#hud').classList.remove('cine');
    return;
  }
  sh0 = { d: s[0], k: s[1], f: s[2], c: s[3], l: s[4], on: s[5], t: 0, new: 1 };
  s[5] && s[5]();
}
let gore,
  K = null,
  evT = 0,
  ev = '';
const JL = { add: o => o };
const prep = async () => {
  const b = boss,
    arms = ['lfa', 'lha', ...[1, 2, 3, 4, 5].flatMap(f => [1, 2, 3].map(k => `lf${f}${k}`))],
    bl = b.l;
  const F = await loadFace();
  K = {
    arm: split(b.on.armor.geometry, bl, arms),
    armFull: b.on.armor.geometry,
    helmG: b.on.helm.geometry,
    px: split(b.prox.geometry, bl, arms),
    pxFull: b.prox.geometry,
  };
  K.pxHead = split(b.prox.geometry, bl, ['head']);
  K.face = b.skin(F.g, F.m, true);
  K.faceHead = split(F.g, bl, ['head']);
  K.face.visible = false;
  K.st = stump(0.05, 3);
  const df = b.L.larm.df;
  K.st.position.copy(df).multiplyScalar(0.03);
  K.st.quaternion.setFromUnitVectors(V(0, 1, 0), df);
  b.b.lfa.add(K.st);
  K.nk = stump(0.058, 5, 0.2);
  K.nk.position.set(0, 0.045, 0.002);
  b.b.neck.add(K.nk);
  K.st.visible = K.nk.visible = false;
};
function whole() {
  if (!K) return;
  gore.reset();
  shots = [];
  sh0 = null;
  boss.maim = 0;
  boss.on.armor.geometry = K.armFull;
  boss.on.helm.visible = true;
  boss.prox.geometry = K.pxFull;
  K.face.visible = K.st.visible = K.nk.visible = false;
  K.face.geometry = K.faceFull || (K.faceFull = K.face.geometry);
  soak();
  bossBl = heroBl = swBl = 0;
  ev = '';
  evT = 0;
}
const glowOf = o => o.material.userData.u.uC.value[7],
  elbow = () => boss.b.lfa.localToWorld(boss.L.larm.df.clone().multiplyScalar(0.05)),
  outw = () => boss.L.larm.df.clone().transformDirection(boss.b.lfa.matrixWorld);
function loseArm(quiet) {
  if (boss.maim) return;
  const o = boss.on.armor,
    at = elbow(),
    dir = outw(),
    m = forge(o.userData.j);
  m.userData.u.uC.value[7].set('#050308');
  m.userData.u.uBl.value = S.gore ? 0.5 : 0;
  const c = freeze(o, K.arm.cut, at, m),
    cap = stump(0.047, 9);
  cap.quaternion.setFromUnitVectors(V(0, 1, 0), dir.clone().negate());
  cap.scale.setScalar(1.22);
  c.add(cap);
  boss.maim = 1;
  boss.on.armor.geometry = K.arm.keep;
  boss.prox.geometry = K.px.keep;
  K.st.visible = true;
  gore.chunk(c, at, quiet ? V(-0.6, 1, 0) : V(-1.5, 3.1, -0.9), quiet ? V(2, 1, 3) : V(-5, 3, 9), {
    r: 0.075,
    axis: dir,
    bleed: 1,
    snd: 'fall',
    cut: dir.clone().multiplyScalar(-0.02),
  });
  gore.emit(
    () => boss.b.lfa.localToWorld(boss.L.larm.df.clone().multiplyScalar(0.06)),
    330,
    quiet ? 1.2 : 3.4,
    2.7,
    () => outw().add(V(0, 0.25, -0.1)),
  );
  if (!quiet) {
    const ck = gore.chunks[gore.chunks.length - 1],
      cu = () => ck.o.localToWorld(ck.cut.clone());
    gore.sinew(elbow, cu, 0.045, 12);
    gore.spray(at, 150, V(-0.4, 0.5, -0.35), 2.6, 1.2);
    gore.spray(at, 14, V(-0.4, 0.8, -0.2), 2.0, 3.2);
    gore.emit(elbow, 900, 0.5, 2.4, () => outw().add(V(0, 0.5, -0.1)));
    const mid = () => elbow().lerp(cu(), 0.45);
    play3([
      [2.3, 0.085, 30, u => at.clone().add(V(-0.5 + 0.12 * u, 0.2 - 0.08 * u, -1.12 + 0.16 * u)), mid],
      [1.5, 0.26, 36, u => ck.o.position.clone().add(V(-0.62, 0.26, -1.0)), () => ck.o.position],
      [
        1.7,
        0.55,
        36,
        u => elbow().add(V(-0.42 + 0.1 * u, -0.02, -1.12)),
        () => elbow().lerp(boss.at('head', 0.02), 0.4),
      ],
    ]);
    bossBl = Math.max(bossBl, 0.42);
    heroBl += 0.12;
  }
}
function loseHelm(quiet) {
  if (!boss.on.helm.visible) return;
  const o = boss.on.helm,
    at = boss.at('head', 0.09),
    m = forge(o.userData.j);
  const c = freeze(o, o.geometry, at, m);
  o.visible = false;
  K.face.visible = true;
  gore.chunk(c, at, quiet ? V(0.9, 1.2, 0.4) : V(1.9, 3.4, 0.5), quiet ? V(1, 2, 3) : V(3, 4, -11), {
    r: 0.13,
    bleed: 0,
    snd: 'helm',
  });
  if (!quiet) {
    const ck = gore.chunks[gore.chunks.length - 1],
      hd = () => boss.at('head', 0.08);
    gore.spray(at.clone().add(V(0, 0.02, -0.1)), 70, V(0.7, 0.5, -0.3), 2.4, 0.9);
    gore.emit(
      () => hd().add(V(0, 0.02, -0.12)),
      300,
      0.5,
      1.4,
      () => V(0.6, 0.4, -0.4),
    );
    play3([
      [
        1.9,
        0.09,
        30,
        u => at.clone().add(V(-0.62 + 0.16 * u, 0.02, -1.1)),
        () => hd().lerp(ck.o.position, Math.max(0.12, 0.45 - sh0.t * 0.2)),
      ],
      [1.5, 0.3, 38, u => ck.o.position.clone().add(V(-0.6, 0.14, -0.95)), () => ck.o.position],
    ]);
  }
}
function loseHead() {
  const at = boss.at('head', 0.06);
  K.face.updateMatrixWorld(true);
  const c = freeze(K.face, K.faceHead.cut, at, K.face.material),
    cap = stump(0.056, 13, 0.2);
  cap.position.set(0, -0.085, 0.0);
  cap.rotation.x = Math.PI;
  cap.scale.setScalar(1.2);
  c.add(cap);
  K.face.geometry = K.faceHead.keep;
  boss.prox.geometry = K.pxHead.keep;
  K.nk.visible = true;
  gore.chunk(c, at, V(0.85, 1.75, -0.5), V(-2.5, 2, -5), { r: 0.115, bleed: 1, snd: 'step', cut: V(0, -0.09, 0) });
  const ck = gore.chunks[gore.chunks.length - 1],
    nk = () => boss.b.neck.localToWorld(V(0, 0.055, 0.002)),
    cu = () => ck.o.localToWorld(ck.cut.clone());
  gore.sinew(nk, cu, 0.06, 14);
  gore.spray(nk(), 150, V(0.6, 0.4, -0.15), 2.6, 1.2);
  gore.spray(nk(), 14, V(0.5, 0.8, 0), 1.8, 3.2);
  gore.emit(nk, 900, 0.5, 2.4, () => V(0.25, 1, -0.1));
  play3([
    [
      2.7,
      0.075,
      30,
      u => nk().add(V(-0.86 + 0.18 * u, 0.16 - 0.06 * u, -0.84)),
      () =>
        nk()
          .lerp(cu(), 0.5)
          .add(V(0, 0.03, 0)),
    ],
    [1.7, 0.26, 36, u => ck.o.position.clone().add(V(-0.66, 0.05, -0.8)), () => ck.o.position],
    [1.9, 0.9, 50, u => V(-1.9, 0.95, 0.15), () => V(0.05, 0.55, DIST - 0.25)],
    [
      2.2,
      1,
      30,
      u => ck.o.position.clone().add(V(0.98 - 0.12 * u, 0.2, 0.36)),
      () => ck.o.position.clone().add(V(0, 0.02, 0)),
    ],
  ]);
  gore.emit(
    () => boss.b.neck.localToWorld(V(0, 0.07, 0)),
    320,
    2.6,
    3.0,
    () => V(0, 1, 0.1).transformDirection(boss.b.neck.matrixWorld),
  );
  sfx.play('sever', 1, 0.95);
}
let bossBl = 0,
  heroBl = 0,
  swBl = 0;
function soak() {
  const g = S.gore ? 1 : 0,
    u = (f, k, v) => {
      const o = f.on[k];
      if (o) o.material.userData.u.uBl.value = v * g;
    };
  u(boss, 'armor', Math.min(0.8, bossBl));
  u(boss, 'helm', Math.min(0.6, bossBl * 0.8));
  u(boss, 'sword', Math.min(0.7, (G ? G.took : 0) * 0.09));
  u(hero, 'armor', Math.min(0.55, heroBl * 0.8));
  u(hero, 'helm', Math.min(0.45, heroBl * 0.5));
  u(hero, 'sword', Math.min(0.85, swBl));
  u(hero, 'shield', Math.min(0.4, heroBl * 0.5));
}
const bleed = (p, n, dv, big) => {
  if (!S.gore) return;
  gore.spray(p, n, dv.clone().normalize(), big ? 4.4 : 3.1, big ? 1.15 : 0.85);
  bossBl = Math.min(0.8, bossBl + (big ? 0.035 : 0.014));
  swBl = Math.min(0.85, swBl + 0.045);
  heroBl = Math.min(0.7, heroBl + 0.008);
  soak();
  sfx.play('gore', big ? 0.8 : 0.5);
};
// ---------- who waits at each fight
const ROSTER = {
  'The Hollow Crown': { n: 'Oblivion', g: [19, 19, 19, 19], glow: '#8a5cff', trail: '#b9a8e8', sp: 1, dm: 1 },
  'Keeper of the Span': {
    n: 'Vharun',
    g: [15, 15, 15, 15],
    glow: '#ff7a24',
    trail: '#ffc08a',
    sp: 1.05,
    dm: 1,
    pat: [
      [['lunge'], ['L', 'lunge']],
      [
        ['lunge', 'lunge'],
        ['spin', 'R'],
      ],
      [['lunge', 'spin', 'lunge']],
    ],
  },
  'Warden of the Bones': {
    n: 'Mordeth',
    g: [12, 12, 13, 12],
    glow: '#6fe8c0',
    trail: '#b8f0dc',
    sp: 0.93,
    dm: 1.18,
    size: 1.09,
    pat: [
      [
        ['D', 'D'],
        ['kick', 'D'],
      ],
      [
        ['U', 'D', 'kick'],
        ['D', 'U', 'D'],
      ],
      [
        ['kick', 'D', 'D'],
        ['D', 'spin'],
      ],
    ],
  },
  'The Unhallowed': {
    n: 'Sereth',
    g: [17, 17, 18, 17],
    glow: '#ff2a54',
    trail: '#ff9ab0',
    sp: 1.1,
    dm: 0.92,
    size: 0.95,
    pat: [
      [['L', 'R', 'L']],
      [
        ['R', 'L', 'R', 'L'],
        ['L', 'R', 'U'],
      ],
      [
        ['L', 'R', 'L', 'R', 'D'],
        ['R', 'L', 'U', 'D'],
      ],
    ],
  },
};
// the second time round they come back in other armor; the eighth fight is the king of the hold
const RISEN = {
  'The Hollow Crown': [16, 16, 16, 16],
  'Keeper of the Span': [13, 13, 14, 13],
  'Warden of the Bones': [10, 10, 10, 10],
  'The Unhallowed': [18, 18, 17, 18],
};
const KING = {
  n: 'Ashkar',
  t: 'The Cinder King',
  g: [29, 29, 29, 29],
  glow: '#ffb020',
  trail: '#ffe0a0',
  sp: 1.12,
  dm: 1.2,
  size: 1.1,
  hp: 1.6,
  king: 1,
  pat: [
    [
      ['L', 'lunge'],
      ['R', 'spin'],
    ],
    [
      ['L', 'R', 'lunge', 'spin'],
      ['kick', 'D', 'U'],
    ],
    [
      ['L', 'R', 'L', 'R', 'lunge'],
      ['spin', 'D', 'U', 'D'],
    ],
  ],
};
function whoFor(leg) {
  const b = ROSTER[leg.title] || ROSTER['The Hollow Crown'];
  if (S.deep % 8 === 7) return KING;
  if (Math.floor(S.deep / 4) % 2 === 1) return { ...b, g: RISEN[leg.title] || b.g, t: (leg.title || '') + ', Risen' };
  return b;
}
let who = ROSTER['The Hollow Crown'],
  worn = null;
const dark = glow => j => ({
  c: ['#54525a', '#a08a60', '#241c1a', '#241412', '#48474d', '#6a5846', '#000000', glow],
  rust: 0.1,
  grime: 0.45,
});
// dress the boss for this fight; the cut-away parts are cut again from the new armor
async function rearm(w) {
  const k = w.g.join();
  if (worn === k) return;
  worn = k;
  await Promise.all([
    boss.wear('armor', w.g[0], dark(w.glow)),
    boss.wear('helm', w.g[1], dark(w.glow)),
    boss.wear('sword', w.g[2], dark(w.glow)),
  ]);
  if (worn !== k) return;
  boss.cape.set(w.g[3]);
  if (K) {
    const arms = ['lfa', 'lha', ...[1, 2, 3, 4, 5].flatMap(f => [1, 2, 3].map(k => `lf${f}${k}`))];
    K.armFull = boss.on.armor.geometry;
    K.arm = split(K.armFull, boss.l, arms);
    K.helmG = boss.on.helm.geometry;
  }
  ignite(lit);
  edge(0);
}
function ignite(v) {
  lit = v;
  const c = v ? '#ff5a18' : who.glow;
  for (const k of ['armor', 'helm', 'sword'])
    boss.on[k]?.material.userData.u.uC.value[7].set(c).multiplyScalar(v ? 3.4 : 2.2);
  trB.col.set(v ? '#ff7a30' : who.trail);
}
function hud() {
  if (!G) return;
  $('#hp i').style.width = cl((G.hp / G.hmax) * 100, 0, 100) + '%';
  $('#gd i').style.width = cl((G.g / G.gmax) * 100, 0, 100) + '%';
  $('#bhp i').style.width = $('#bhp u').style.width = cl((G.bhp / G.bmax) * 100, 0, 100) + '%';
  $('#bpo i').style.width = cl((G.poise / 8) * 100, 0, 100) + '%';
  const pt = $('#bPot');
  pt.dataset.n = S.pot;
  pt.classList.toggle('off', !S.pot);
  const m = $('#bMag');
  m.style.setProperty('--k', G.mg);
  m.classList.toggle('rdy', G.mg >= 1);
}
function show(id) {
  for (const s of ['hud', 'menu', 'end']) $('#' + s).hidden = s !== id;
}
// a fresh boss kneels at the fight of this leg
function wait(leg) {
  stageLeg = leg;
  whole();
  boss.root.position.set(0, 0, DIST);
  boss.add.forEach(v => v.set(0, 0, 0));
  boss.av.forEach(v => v.set(0, 0, 0));
  ignite(false);
  boss.play('kneel', { fade: 0, at: BO.kneel.len });
  placeStage();
  boss.anim(1 / 60);
  boss.root.updateMatrixWorld(true);
  boss.cape.reset();
  who = whoFor(leg);
  // each has his own build: the cloth hangs to suit
  const z = 1.22 * (who.size || 1);
  boss.root.scale.setScalar(z);
  boss.s = z;
  if (boss.cape) boss.cape.k = z;
  $('#name h2').textContent = who.n;
  $('#name p').textContent = who.t || leg.title || 'The Hollow Crown';
  if (boss.on.armor) boss.ready = rearm(who);
}
function placeStage() {
  if (!stageLeg) return;
  world.frame(stageLeg, stage.matrix);
  stage.matrixWorldNeedsUpdate = true;
  stage.updateMatrixWorld(true);
}
// set out along the road to the next duel
function walk() {
  if (world.u >= world.cur.len - 0.01) {
    world.leg++;
    world.u = Math.max(0, hero.root.position.z);
    world.ensure();
  }
  hero.root.position.set(0, 0, 0);
  world.place();
  placeStage();
  mode = 'walk';
  tm = 0;
  won = false;
  G = null;
  show('hud');
  $('#hud').classList.add('cine');
  hint('');
  msg('', '', 1);
  hero.play('walk', { fade: 0.45, speed: 0.01 });
  layChest(world.cur);
  swapped = stageLeg === world.cur;
  rose = false;
  gore.em = [];
  for (const q of gore.sn) q.o.removeFromParent();
  gore.sn = [];
  sfx.drone(0);
}
function arrive() {
  const L = world.cur;
  world.u = L.len;
  world.place();
  placeStage();
  save();
  reset(true);
  mode = 'intro';
  tm = 0.5;
  hero.play('guard', { fade: 0.5 });
  if (boss.n === 'kneel') boss.play('rise', { fade: 0.2 });
  $('#hud').classList.add('cine');
  $('#name').className = '';
  sfx.drone(4);
}
function start() {
  save();
  show('hud');
  const L = world.cur;
  if (stageLeg !== L) wait(L);
  world.u = L.len;
  world.place();
  placeStage();
  won = false;
  reset();
  mode = 'intro';
  tm = 0;
  $('#hud').classList.add('cine');
  msg('', '', 1);
  $('#name').className = '';
  sfx.drone(4);
}
function begin() {
  if (mode !== 'intro') return;
  mode = 'fight';
  tm = 0;
  $('#hud').classList.remove('cine');
  $('#name').className = '';
  boss.n === 'roar' || boss.play('guard', { fade: 0.3 });
  G.st = 'idle';
  G.t = 0.9;
  cut = 0.35;
  G.t = 1.1;
  if (!S.seen) hint('A slash of light shows which way to swipe.');
}
let cut = 0;
// ---------- the boss decides
function combo(rip) {
  const P = PAT[G.ph].concat(who.pat?.[G.ph] || [], who.pat?.[G.ph] || []);
  let p;
  do p = pick(P);
  while (p === G.last && P.length > 1);
  G.last = p;
  G.q = [...p];
  G.first = 1;
  G.rip = rip;
  G.blk = 0;
  G.fl = 0;
  if (!S.seen && G.parry < 2) G.q = [pick(['L', 'R'])];
  attack();
}
function attack() {
  if (!G.q.length) return;
  const n = G.q.shift(),
    c = BO[n],
    w = (WT[G.ph][G.first && !G.rip ? 0 : 1] * (c.red ? 1.15 : 1) * (S.seen ? 1 : 1.2)) / G.F.speed;
  G.first = G.rip = 0;
  G.at = n;
  G.red = !!c.red;
  G.par = null;
  G.st = 'wind';
  G.fired = G.gl = G.ex = 0;
  G.wt = w + (c.hit - c.wind);
  boss.play(n, { warp: w, fade: 0.24 });
  cueOn(n, c.red);
  sfx.wind(c.red);
  sfx.armor();
  edge(c.red);
}
// after his blow: press on, or if it was the last and you dealt with it, he pays for it
function after(stagger) {
  cueOff();
  edge(0);
  hud();
  if (G.poise >= 8) return breakB();
  if (G.q.length) {
    G.st = 'rec';
    G.t = stagger ? 0.3 : 0.16;
    if (G.red) G.t = Math.max(0.12, BO[G.at].len - boss.t - 0.55);
    return;
  }
  if (!G.def) {
    G.st = 'idle';
    G.t = [0.75, 0.5, 0.35][G.ph];
    G.settle = 1;
    return;
  }
  const k = G.def,
    n = k === 'dodge' ? (G.at === 'slam' || G.at === 'D' ? 'stuck' : 'over') : 're' + (REC[G.at] ? G.at : 'D');
  openUp(
    n,
    OPEN[G.ph] + (k === 'perf' ? 0.45 : k === 'parry' ? 0.1 : k === 'dodge' ? 0.15 : -0.45),
    k === 'dodge' ? 0.14 : 0.05,
  );
}
function openUp(n, t, f = 0.08) {
  G.st = 'open';
  G.t = t;
  G.oh = 0;
  G.blk = 0;
  boss.play(n, { fade: f });
  if (!S.seen) hint('Off balance! Swipe to strike!');
}
// he has had enough: blade back up, and the next cut meets steel
function regain() {
  hint('');
  G.st = 'idle';
  G.t = 0.8 - G.ph * 0.1;
  G.blk = WARD[G.ph] - 1;
  G.settle = 0;
  boss.play('regain', { fade: 0.12 });
  sfx.effort(0.45);
  sfx.armor(0.35);
  if (G.parry >= 3 && !S.seen) {
    S.seen = 1;
    save();
  }
}
function breakB(txt = 'Guard broken') {
  G.poise = 0;
  G.q = [];
  G.st = 'broken';
  G.t = 3.6;
  cueOff();
  edge(0);
  boss.play('broken', { fade: 0.06 });
  sfx.brk();
  msg(txt, 'good', 1200);
  slow(0.5, 0.3);
  shake = 0.5;
  zoomB = 1;
  flash(boss.at('chest'), 3.4, '#ffd9a0', 0.3);
  hud();
}
const edgeC = new T.Color();
function edge(r) {
  edgeC.set(r ? '#ff2008' : lit ? '#ff5a18' : who.glow);
  boss.on.sword?.material.userData.u.uC.value[7].copy(edgeC).multiplyScalar(r ? 6 : lit ? 3.4 : 2.2);
  trB.col.set(r ? '#ff4020' : lit ? '#ff7a30' : who.trail);
  $('#hud').classList.toggle('dng', !!r);
}
const slow = (t, k) => {
  slowT = t;
  slowK = k;
};
const mid = () => boss.blade(0.45).lerp(hero.blade(0.6), 0.5);
function impact() {
  const c = BO[G.at],
    dm = (c.red ? (G.at === 'slam' ? 21 : 18) : 11 + G.ph * 1.25) * G.F.dmg,
    dir = boss
      .blade(0.8)
      .sub(trB.h[3]?.[2] || boss.blade(0.8))
      .normalize();
  G.fired = 1;
  G.def = 0;
  if (tm - G.dodge < 0.5 && tm - G.dodge >= 0.03) {
    G.def = 'dodge';
    G.poise += 0.8;
    G.mg = Math.min(1, G.mg + 0.04);
    num(hero.at('head', 0.2), 'Dodged', 'soft');
    if (tm - G.dodge < 0.2) {
      slow(0.28, 0.35);
      G.poise += 0.6;
    }
    return after();
  }
  if (G.par && !c.red) {
    const q = G.par.perf,
      m = mid();
    G.def = q ? 'perf' : 'parry';
    cueHit(1);
    G.parry++;
    q && G.perf++;
    G.poise += q ? 2.3 : 1.35;
    G.mg = Math.min(1, G.mg + (q ? 0.12 : 0.07));
    sparks(m, q ? 80 : 46, q ? '#ffe3a0' : '#ffb066', q ? 8 : 6);
    flash(m, q ? 2.2 : 1.3, q ? '#fff0c8' : '#ffb27a', 0.13);
    mag.flashAt(m, { a: '#ffc080' }, q ? 34 : 20);
    sfx.clash(q);
    stopT = q ? 0.1 : 0.055;
    shake = q ? 0.42 : 0.28;
    zoomB = q ? 0.7 : 0.35;
    buzz(q ? [18, 20, 22] : 16);
    num(m, q ? 'Perfect' : 'Parry', q ? 'crit' : '');
    const s = { L: 1, R: -1, D: 0, U: 0 }[G.at];
    hero.knock(-60, s * 70, s * -40, q ? 0.5 : 1);
    kick.set(-s * 0.05, 0.02, -0.03);
    boss.play(REC[G.at], { fade: 0.05 });
    if (q) slow(0.22, 0.4);
    return after(1);
  }
  if (G.block && G.g > 0 && !c.red) {
    G.def = 'block';
    G.g -= 24 * G.F.dmg;
    G.hp -= dm * 0.08;
    G.poise += 0.45;
    hero.play('blockHit', { fade: 0.03, then: () => G.block && hero.play('block', { fade: 0.05 }) });
    const m = hero.shield.getWorldPosition(V()).add(V(0, 0, 0.14));
    sparks(m, 36, '#ffcf9a', 5, V(0, 0.2, -0.3));
    flash(m, 1.2, '#ffc890');
    sfx.block();
    stopT = 0.05;
    shake = 0.36;
    buzz(18);
    kick.set(0, -0.03, -0.07);
    G.busy = 0.22;
    if (G.g <= 0) {
      G.def = 0;
      G.g = 0;
      G.block = false;
      hero.play('hurt', { fade: 0.05 });
      G.busy = 0.8;
      msg('Shield thrown wide', 'bad');
      $('#bBlk').classList.remove('dn');
    }
    return after();
  }
  G.hp -= dm;
  G.took++;
  G.seq = '';
  G.next = null;
  G.block = false;
  $('#bBlk').classList.remove('dn');
  const p = hero.at('chest');
  num(p, '-' + Math.round(dm), 'bad');
  sfx.hurt();
  cueHit(0);
  sparks(p, 14, '#ffb070', 5, dir);
  S.gore &&
    gore.spray(
      p,
      20,
      dir
        .clone()
        .multiplyScalar(0.6)
        .add(V(0, 0.3, 0.2)),
      2.8,
      0.8,
    );
  heroBl = Math.min(0.7, heroBl + 0.05);
  soak();
  flash(p, 1.6, '#ff6a3a');
  stopT = 0.08;
  shake = 0.62;
  buzz(50);
  const s = { L: 1, R: -1 }[G.at] || 0;
  hero.knock(-180 * (0.8 + R() * 0.4), s * 160 * (0.8 + R() * 0.4), s * 90 * (0.8 + R() * 0.4), 1, 0.4 + R() * 0.5);
  kick.set(-s * 0.12, 0, -0.12);
  hurtV = 1;
  hero.play('hurt', { fade: 0.04, speed: 1.15 });
  G.busy = 0.46;
  if (G.hp <= 0) return die();
  after();
}
let hurtV = 0;
// ---------- the player acts
function swipe(d) {
  if (sh0) return;
  if (mode === 'kneel') return finish();
  if (mode !== 'fight') return;
  audio.start();
  if (G.st === 'wind') {
    if (G.lock > tm || G.block || G.par) return;
    const to = boss.toHit();
    if (G.red) {
      G.lock = tm + 0.3;
      num(hero.at('head', 0.2), 'Dodge it', 'soft');
      return;
    }
    if (to < 0.015) return;
    const ok = d === NEED[G.at];
    if (ok && to <= EARLY) {
      G.par = { perf: to < PERF };
      hero.play('p' + d, { fade: 0.07, speed: cl(0.07 / Math.max(0.03, to), 0.3, 1.6) });
      G.busy = 0.2;
      sfx.whoosh(1.2);
    } else {
      hero.play(d, { fade: 0.07, speed: 1.25 });
      sfx.whoosh(1.05);
      G.lock = tm + 0.3;
      G.busy = 0.34;
      num(hero.at('head', 0.2), ok ? 'Too early' : 'Wrong way', 'soft');
    }
    return;
  }
  if (G.block) return;
  if (G.busy > 0.1) {
    if (G.busy < 0.34) G.next = d;
    return;
  }
  cutNow(d);
}
function cutNow(d) {
  G.next = null;
  hero.play(d, { fade: hero.n === 'guard' ? 0.08 : 0.11, speed: 1.18 });
  G.busy = 0.37;
  G.land = d;
  sfx.whoosh(1);
  if (G.st === 'idle' && boss.maim && d === 'L' && !G.fl) {
    G.fl = 1;
    G.st = 'open';
    G.t = 0.5;
    G.oh = CAP[G.ph] - 2;
    boss.play('gR', { fade: 0.16 });
  } else if (G.st === 'idle' && boss.n !== 'roar') {
    G.st = 'ward';
    G.t = 0.62;
    boss.play('g' + d, { fade: 0.09 });
    sfx.armor(0.25);
  }
}
function land(d) {
  G.land = null;
  if (!['idle', 'rec', 'ward', 'open', 'broken'].includes(G.st)) return;
  const open = G.st === 'open' || G.st === 'broken',
    dv = { L: V(1, 0.1, 0.2), R: V(-1, 0.1, 0.2), D: V(0, -0.8, 0.2), U: V(0, 1, 0.2) }[d];
  if (!open) {
    const at =
      G.st === 'ward'
        ? boss.blade(0.42).lerp(hero.blade(0.75), 0.5)
        : boss.at('chest', 0.05).lerp(hero.blade(0.8), 0.45);
    sfx.guard();
    sparks(at, 48, '#ffc890', 6, V(0, 0.2, -0.8));
    flash(at, 1.2, '#ffcf98', 0.1);
    hero.play('bounce', { fade: 0.04 });
    hero.knock(-70, 0, 0);
    G.busy = 0.34;
    G.next = null;
    stopT = 0.05;
    shake = 0.3;
    buzz(14);
    kick.set(0, 0.01, -0.05);
    G.seq = '';
    G.push += 0.05;
    num(at, 'Blocked', 'soft');
    if (G.st === 'ward') {
      G.blk++;
      if (G.blk >= WARD[G.ph]) G.t = 0.16;
      if (!S.seen) hint('It is blocking. Wait for its swing, then parry!');
    }
    return;
  }
  const at = boss.at('chest', 0.05).lerp(hero.blade(0.8), 0.45);
  if (tm - G.seqT > 1.2) G.seq = '';
  G.seqT = tm;
  G.seq = (G.seq + d).slice(-4);
  const cb = COMBOS.filter(c => G.seq.endsWith(c.s)).sort((a, b) => b.s.length - a.s.length)[0],
    crit = R() < 0.1;
  let m = (cb ? cb.m : 1) * (crit ? 1.7 : 1) * (G.st === 'broken' ? 1.4 : 1);
  const bare = G.ph === 2 && d === 'D';
  if (bare) m *= 1.6;
  if (cb) {
    msg(cb.n, 'combo', 850);
    G.seq = '';
    sfx.combo();
  }
  G.hits++;
  G.oh++;
  const big = cb || crit;
  bleed(at, big ? 46 : 18, dv.clone().add(V(0, 0.15, -0.35)), big);
  if (bare) {
    const f = boss.at('head', 0.08);
    gore.spray(f, S.gore ? 16 : 0, V(0, 0.3, -1), 2.6, 0.7);
  }
  stopT = big ? 0.09 : 0.045;
  shake = big ? 0.5 : 0.26;
  zoomB = big ? 0.6 : 0.2;
  buzz(big ? 28 : 10);
  sfx.flesh(big);
  (big || R() < 0.4) && sfx.grunt(big ? 0.8 : 0.5);
  sparks(at, big ? 34 : 13, lit ? '#ff9a4a' : '#ffd2a0', big ? 8 : 5.5, dv);
  S.gore || ash(at, big ? 34 : 14, dv.clone().multiplyScalar(1.6));
  flash(at, big ? 1.8 : 0.9, '#ffdcb0', 0.1);
  // the blow goes through his whole body
  boss.play(G.st === 'broken' ? 'k' + d : big ? 'stum' : 'h' + d, { fade: 0.045 });
  const s = { L: -1, R: 1 }[d] || 0,
    v = { D: 120, U: -140 }[d] || -40;
  // no two blows land alike: where the blade met him and a little chance shape the recoil
  const py = boss.at('pelvis').y,
    hy = boss.at('head').y,
    h = Math.max(0, Math.min(1, (at.y - py) / (hy - py || 1))),
    j = () => 0.8 + R() * 0.4;
  boss.knock(v * j(), s * 120 * j(), (s || (R() < 0.5 ? -1 : 1) * 0.5) * -60 * j(), big ? 1.2 : 0.8, h);
  G.push += big ? 0.16 : 0.07;
  kick.set(s * 0.03, d === 'D' ? -0.03 : d === 'U' ? 0.03 : 0, 0.05);
  G.mg = Math.min(1, G.mg + 0.022);
  if (G.st === 'open') {
    G.t = Math.max(G.t, 0.42);
    if (G.oh >= CAP[G.ph]) G.t = big ? 0.5 : 0.26;
  }
  hitB(17 * m * G.H.atk * (0.92 + R() * 0.16), at, big || bare ? 'crit' : '');
}
function hitB(d, at, c) {
  if (mode !== 'fight') return;
  G.bhp -= d;
  num(at, Math.max(1, Math.round(d)), c);
  hud();
  if (G.bhp <= 0) {
    G.bhp = 0;
    hud();
    loseArm(1);
    loseHelm(1);
    mode = 'kneel';
    tm = 0;
    cueOff();
    edge(0);
    boss.play('kneel', { fade: 0.08 });
    sfx.brk();
    slow(0.8, 0.25);
    shake = 0.5;
    msg('Finish it', 'good', 1600);
    hint('Swipe any way to end it');
    hero.play('guard', { fade: 0.3 });
    return;
  }
  const ph = G.bhp < G.bmax * 0.34 ? 2 : G.bhp < G.bmax * 0.67 ? 1 : 0;
  if (ph > G.ph) {
    G.ph = ph;
    G.q = [];
    G.st = 'roar';
    G.t = 2.5;
    G.poise = 0;
    G.shout = 0;
    cueOff();
    edge(0);
    hint('');
    G.busy = Math.min(G.busy, 0.3);
    if (ph === 1) {
      loseArm();
      boss.play('maim', { fade: 0.05 });
      ev = 'arm';
      evT = 0;
      sfx.play('sever', 1);
      sfx.play('grunt', 1, 0.72, 0.12);
      msg('Arm severed', 'bad', 1700);
    } else {
      loseArm(1);
      loseHelm();
      boss.play('bare', { fade: 0.05 });
      ev = 'helm';
      evT = 9;
      sfx.play('perfect', 0.9, 0.8);
      sfx.play('sever', 0.6, 1.2);
      msg('');
    }
    G.t = boss.c.len - 0.15;
    stopT = 0;
    shake = 0.25;
    zoomB = 0.3;
    buzz([30, 40, 60]);
  }
}
function dodge(s) {
  if (sh0 || mode !== 'fight' || G.busy > 0.16 || tm - G.dodge < 0.55) return;
  audio.start();
  if (G.block) block(false);
  G.dodge = tm;
  G.busy = 0.5;
  G.next = null;
  G.land = null;
  hero.play(s < 0 ? 'dL' : 'dR', { fade: 0.04, speed: 1.08 });
  sfx.whoosh(0.8);
  sfx.armor(0.4);
  buzz(6);
}
function block(v) {
  if (mode !== 'fight' || !G || v === G.block) return;
  if (v && (G.g <= 4 || G.busy > 0.22)) return;
  G.block = v;
  $('#bBlk').classList.toggle('dn', v);
  hero.play(v ? 'block' : 'guard', { fade: v ? 0.07 : 0.14 });
  v && sfx.armor();
}
// a draught: drink it when he gives you room
function drink() {
  if (sh0 || mode !== 'fight' || !S.pot || G.busy > 0.2 || G.st === 'wind' || G.hp >= G.hmax) return;
  if (G.block) block(false);
  S.pot--;
  save();
  G.heal = G.hmax * 0.4;
  G.busy = 0.6;
  hero.play('cast', { fade: 0.08, speed: 1.4 });
  sfx.magic();
  const p = hero.at('chest');
  sparks(p, 30, '#8affb0', 3, V(0, 1, 0));
  flash(p, 1.2, '#7dffa8', 0.3);
  num(p, '+' + Math.round(G.heal), 'heal');
  hud();
}
function cast() {
  if (sh0 || mode !== 'fight' || G.mg < 1 || G.busy > 0.2 || ['roar'].includes(G.st)) return;
  if (G.block) block(false);
  G.mg = 0;
  G.busy = 0.95;
  G.cast = 0;
  hero.play('cast', { fade: 0.07 });
  mag.begin(RINGS[S.ring]);
  sfx.magic();
  hud();
}
const fist = () => (hero.hand ? hero.b.lha.localToWorld(hero.hand.l.ctr.clone()).add(V(0, 0.05, 0.1)) : V());
function finish() {
  if (mode !== 'kneel' || tm < 0.35) return;
  mode = 'kill';
  tm = 0;
  hint('');
  $('#hud').classList.add('cine');
  hero.play('kill', { fade: 0.12 });
  killed = 0;
  sfx.whoosh(0.6);
}
let killed = 0;
function die() {
  mode = 'dead';
  tm = 0;
  hud();
  cueOff();
  edge(0);
  hint('');
  hero.play('die', { fade: 0.06 });
  boss.play('guard', { fade: 0.4 });
  sfx.die();
  slow(1.1, 0.35);
  $('#hud').classList.add('cine');
}
function end(win) {
  mode = 'end';
  show('end');
  const t = Math.round(G.time),
    lv = G.F.lv;
  if (win) {
    S.wins++;
    S.kills++;
    S.seen = 1;
    if (!S.best || t < S.best) S.best = t;
  }
  const r = P.reward(S, { lv, parry: G.parry, perf: G.perf, hits: G.hits }, win),
    king = win && who.king;
  if (king) {
    r.xp = Math.round(r.xp * 2.5);
    r.gold = Math.round(r.gold * 2.5);
  }
  const xp0 = S.xp,
    lv0 = S.lv,
    out = P.pay(S, r);
  if (win) {
    S.deep++;
    S.far = Math.max(S.far, S.deep);
  }
  save();
  $('#end h2').textContent = king ? 'The King falls' : win ? 'Victory' : 'You fell';
  $('#sub').textContent = win
    ? `Won in ${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')} · Level ${lv} foe`
    : `It had ${Math.ceil((G.bhp / G.bmax) * 100)}% left. You rise again at the gate, stronger.`;
  $('#stats').innerHTML = [
    ['Parries', G.parry],
    ['Perfect', G.perf],
    ['Hits landed', G.hits],
    ['Hits taken', G.took],
  ]
    .map(([a, b]) => `<div><b>${b}</b><span>${a}</span></div>`)
    .join('');
  const ms = out.mastered.map(c => `<p class="mst">${nm(c, S[c])} mastered · +1 point</p>`).join('');
  $('#gain').innerHTML =
    `<div class="gl"><span>+${r.xp} XP</span><span class="gold">+${r.gold} gold</span></div>` +
    `<div class="xb"><i style="width:${(xp0 / P.xpNeed(lv0)) * 100}%"></i></div>` +
    `<p class="lvl">Level <b>${S.lv}</b>${S.lv > lv0 ? ' <em>Level up!</em>' : ''}</p>` +
    ms +
    (S.pts ? `<p class="pts">${S.pts} point${S.pts > 1 ? 's' : ''} to spend</p>` : '');
  const xb = $('#gain .xb i');
  setTimeout(() => {
    xb.style.width = (S.lv > lv0 ? 100 : (S.xp / P.xpNeed(S.lv)) * 100) + '%';
    if (S.lv > lv0)
      setTimeout(
        () => (
          (xb.style.transition = 'none'),
          (xb.style.width = '0'),
          setTimeout(() => ((xb.style.transition = ''), (xb.style.width = (S.xp / P.xpNeed(S.lv)) * 100 + '%')), 40)
        ),
        900,
      );
  }, 250);
  won = !!win && !king;
  if (king)
    $('#sub').textContent =
      'The hold is yours, until the fires wake it again. A new age begins, and they return stronger.';
  $('#again').textContent = king ? 'Begin a new age' : win ? 'Onward' : 'Rise again';
  $('#toMenu').textContent = S.pts ? 'Spend points & gear' : 'Change gear';
}
// you fell: the run starts over at the gate. what you learned and own stays with you
function rebirth() {
  S.rb++;
  S.deep = 0;
  save();
  world.restart();
  wait(world.cur);
  won = false;
  menu();
}
// ---------- demo: one fight, straight in; with ?demo=auto a bot fights it, and it starts again when done
const bot = { k: null, ok: 1, w: 0.1, t: 0 };
function autoplay(dt) {
  if (DEMO !== 'auto') return;
  bot.t += dt;
  if (mode === 'intro' && tm > 3.2) begin();
  if (mode === 'kneel' && tm > 0.8) finish();
  if (mode === 'end' && bot.t > 4) {
    bot.t = 0;
    start();
  }
  if (mode !== 'end') bot.t = Math.min(bot.t, 0);
  if (mode !== 'fight') return;
  if (G.st === 'wind') {
    const t = boss.toHit(),
      key = G.wt + G.parry * 9 + G.took * 99;
    if (bot.k !== key) {
      bot.k = key;
      bot.ok = R() < 0.85;
      bot.w = 0.06 + R() * 0.22;
    }
    if (bot.ok && t < bot.w && t > 0.03) {
      if (G.red) t < 0.2 && dodge(R() < 0.5 ? 1 : -1);
      else if (!G.par) swipe(NEED[G.at]);
    }
  } else if ((G.st === 'open' || G.st === 'broken') && G.busy < 0.1 && R() < dt * 9) swipe('LRUD'[(R() * 4) | 0]);
}
// ---------- step
let TT = 0;
function step(raw) {
  let dt = Math.min(raw, 0.05);
  boss.root.visible = mode !== 'menu';
  trB.m.visible = mode !== 'menu' && mode !== 'walk';
  boss.cape.show(mode !== 'menu');
  if (stopT > 0) {
    stopT -= raw;
    dt *= 0.03;
  }
  if (slowT > 0) {
    slowT -= raw;
    dt *= slowK;
  }
  if (sh0) {
    stopT = slowT = 0;
    const a = Math.min(1, sh0.t / 0.1);
    dt = Math.min(raw, 0.05) * sh0.k;
  }
  tm += dt;
  TT += dt;
  if (G && mode === 'fight') {
    G.time += dt;
    G.busy = Math.max(0, G.busy - dt);
    G.mg = Math.min(1, G.mg + dt * 0.022 * G.H.mg);
    if (G.heal > 0) {
      const h = Math.min(G.heal, dt * G.hmax * 0.4);
      G.heal -= h;
      G.hp = Math.min(G.hmax, G.hp + h);
      hud();
    }
    if (!G.block) G.g = Math.min(G.gmax, G.g + dt * 9 * (G.gmax / 100));
  }
  hero.anim(dt);
  boss.anim(dt);
  if (mode === 'intro') {
    if (tm > 1.7 && !G.r1) {
      G.r1 = 1;
      boss.play('roar', { fade: 0.3 });
    }
    if (tm > 2.5 && !G.r2) {
      G.r2 = 1;
      sfx.roar();
      shake = 0.7;
      $('#name').className = 'on';
    }
    if (tm > 4.6) begin();
  }
  if (mode === 'fight') think(dt);
  if (mode === 'kill') {
    if (!killed && hero.t >= PL.kill.hit) {
      killed = 1;
      const p = boss.at('chest', -0.05);
      boss.play('impaled', { fade: 0.04 });
      S.gore && gore.spray(boss.at('chest', -0.05), 50, V(0, 0.1, 1), 4, 1);
      S.gore && gore.spray(boss.at('chest', -0.05), 16, V(0, 0.2, -1), 2.5, 0.8);
      swBl = 0.85;
      heroBl = Math.min(0.7, heroBl + 0.12);
      soak();
      sfx.stab();
      sparks(p, 90, '#ffb060', 7, V(0, 0.3, 1.2));
      S.gore || ash(p, 60, V(0, 0.5, 2));
      flash(p, 2.6, '#ffd0a0', 0.2);
      shake = 0.4;
      stopT = 0;
      play3([
        [
          1.7,
          0.14,
          32,
          u => boss.at('chest', -0.02).add(V(-1.22 + 0.16 * u, 0.12, -0.62)),
          () => boss.at('chest', -0.04).add(V(0, 0, -0.1)),
        ],
      ]);
      buzz(60);
    }
    if (killed === 1 && hero.t > 1.45) {
      killed = 2;
      gore.emit(
        () => boss.at('chest', -0.05).add(V(0, 0, -0.16)),
        260,
        1.0,
        1.6,
        () => V(-0.3, 0.2, -1),
      );
      const p = boss.at('chest');
      sfx.play('grunt', 0.8, 0.75, 0.1);
      sparks(p, 16, '#ffc890', 5, V(-1, 0.4, -0.4));
      S.gore || ash(p, 50, V(-1, 0.6, -0.6));
      sfx.play('hit', 0.9, 0.8);
    }
    if (killed === 2 && hero.t >= PL.kill.cut) {
      killed = 2.5;
      boss.play('topple', { fade: 0.05 });
      loseHead();
      sfx.play('hitbig', 0.8, 0.8);
      shake = 0.3;
      buzz([40, 30, 70]);
    }
    if (killed === 2.5 && boss.t > 1.4) {
      killed = 3;
      if (S.gore) {
        const n = boss.b.neck.localToWorld(V(0, 0.1, 0));
        gore.splat(n.x, n.z, 1.1, 6);
        gore.splat(n.x + 0.2, n.z - 0.12, 0.8, 8);
        gore.splat(n.x - 0.15, n.z + 0.1, 0.7, 7);
      }
      sfx.fall();
      sfx.play('slam', 0.6);
      shake = 0.6;
      heatT = 0;
      ignite(false);
      for (const k of ['armor', 'helm', 'sword']) boss.on[k].material.userData.u.uC.value[7].set('#1a0a06');
      for (let i = 0; i < 40; i++)
        mag.puff(
          V((R() - 0.5) * 1, 0.05, DIST - 0.4 + (R() - 0.5) * 1.6),
          V((R() - 0.5) * 1.5, 0.4 + R(), (R() - 0.5) * 1.5),
          '#8a7a68',
          0.22,
          1.1,
          0.3,
          1.5,
        );
    }
    if (killed === 3 && !sh0) end(true);
  }
  if (mode === 'dead' && tm > 2.1) end(false);
  if (G && (mode === 'fight' || mode === 'kneel' || mode === 'kill' || mode === 'intro')) {
    const op = mode === 'fight' && (G.st === 'open' || G.st === 'broken'),
      z = mode === 'kill' ? 0.5 : mode === 'kneel' ? 0.16 : op ? 0.3 : 0;
    G.push = Math.min(G.push, op ? 0.42 : 0.2);
    G.push *= Math.exp(-dt * (op ? 0.7 : mode === 'fight' ? 2.4 : 7));
    boss.root.position.z = lerp(boss.root.position.z, DIST + G.push, 1 - Math.exp(-dt * 16));
    hero.root.position.z = lerp(
      hero.root.position.z,
      z + (op ? G.push * 0.9 : 0),
      1 - Math.exp(-dt * (mode === 'kill' ? 9 : 6.5)),
    );
  }
  if (G && G.cast != null) {
    const b = G.cast;
    G.cast += dt;
    const h = fist();
    if (mag.c) mag.charge(dt, cl(G.cast / 0.36, 0, 1), h, hero.root.position.clone());
    if (b < 0.4 && G.cast >= 0.4) {
      const t = boss.root.position.clone();
      t.y = 0;
      mag.release(h, t);
      const big = RINGS[S.ring].t;
      G.cw = [0.35, 0.5, 0.7, 1.3, 2.4][big];
      shake = 0.3;
    }
    if (G.cw != null && G.cast > 0.4 + G.cw) {
      const w = G.cw;
      G.cw = null;
      G.cast = null;
      if (mode === 'fight') {
        const d = [90, 120, 155, 190, 250][RINGS[S.ring].t] * G.H.mg * (G.bmax / 2200) * 1.4;
        boss.knock(-240, 60, 0, 1.3);
        hitB(d, boss.at('chest', 0.2), 'crit');
        if (mode === 'fight' && G.st !== 'broken' && G.st !== 'roar') {
          G.q = [];
          cueOff();
          edge(0);
          openUp('stum', 1.9, 0.05);
          sfx.grunt(0.8);
          G.push += 0.2;
        }
      }
    }
  }
  trH.step(
    hero,
    ['L', 'R', 'D', 'U', 'kill'].includes(hero.n) && hero.n !== 'kill' && hero.t > 0.14 && hero.t < 0.36,
    dt,
  );
  const bt = boss.t - (boss.c.wind || 9);
  trB.step(boss, bt > 0 && bt < 0.4, dt);
  if (lit && R() < dt * 60)
    mag.puff(
      boss.blade(R()),
      V((R() - 0.5) * 0.3, 0.5 + R() * 0.8, (R() - 0.5) * 0.3),
      R() < 0.6 ? '#ff6a1c' : '#ffc070',
      0.09 + 0.1 * R(),
      0.45,
      -0.6,
    );
  hero.cape.update(dt);
  boss.cape.update(dt);
  hall.heat = lerp(hall.heat, heatT, 1 - Math.exp(-raw * 1.4));
  if (mode === 'walk') roam(dt);
  autoplay(dt);
  chestStep(dt);
  placeStage();
  hall.update(dt, cam);
  shared.glow.value = 0.9 + 0.25 * Math.sin(TT * 2.4);
  mag.update(dt);
  stepSparks(dt);
  gore.on = !!S.gore;
  gore.eye = sh0 ? cam.position : null;
  bloom.strength = sh0 ? 0.1 : 0.3;
  gore.update(dt);
  if (boss.maim && S.gore && mode === 'fight' && R() < dt * 9) {
    gore.drop(elbow(), outw().multiplyScalar(0.4), 0.5 + R() * 0.6);
    R() < 0.25 && sfx.play('spurt', 0.18);
  }
  if (evT > 0) {
    evT -= raw;
    if (ev === 'arm' && evT <= 0) ev = '';
  }
  for (const f of fls)
    if (f.l > 0) {
      f.l -= raw;
      const k = f.l / f.m;
      // a flash near the lens is kept small so it never whites out the view
      const d = f.s.position.distanceTo(cam.position);
      f.s.scale.setScalar(f.z * 0.8 * Math.min(1, d / 2.6) * (1.25 - k * 0.5));
      f.s.material.opacity = k * k * 0.7;
      f.s.visible = f.l > 0;
    }
  camera(raw);
  world.sky.position.copy(cam.position);
  tele();
  grade.uniforms.t.value = TT % 7;
  hurtV *= Math.exp(-raw * 3.2);
  const low = G && mode === 'fight' && G.hp < 30;
  if (low) {
    G.hb = (G.hb || 0) - raw;
    if (G.hb < 0) {
      G.hb = 1;
      sfx.heart();
    }
  }
  grade.uniforms.h.value = Math.max(hurtV, low ? 0.28 + 0.12 * Math.sin(TT * 6) : 0);
  grade.uniforms.f.value = mag.flash * 0.16;
  grade.uniforms.z.value = Math.max(0, zoomB - 0.32) * 0.85;
}
const WALK = PL.walk.speed;
// ---------- a chest by the road
const chest = (() => {
  const g = new T.Group(),
    wt = (() => {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const x = c.getContext('2d');
      x.fillStyle = '#86593a';
      x.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 260; i++) {
        x.fillStyle = `rgba(${R() < 0.5 ? '20,10,4' : '120,80,45'},${0.08 + R() * 0.15})`;
        x.fillRect(0, R() * 128, 128, 1 + R() * 2);
      }
      for (let y = 0; y < 128; y += 32) {
        x.fillStyle = '#1a0e06';
        x.fillRect(0, y, 128, 2);
      }
      const t = new T.CanvasTexture(c);
      t.colorSpace = T.SRGBColorSpace;
      return t;
    })(),
    wood = new T.MeshStandardMaterial({ map: wt, roughness: 0.8 }),
    iron = new T.MeshStandardMaterial({ color: '#3a3836', roughness: 0.45, metalness: 0.85 }),
    gold = new T.MeshStandardMaterial({
      color: '#d6a640',
      emissive: '#c08020',
      emissiveIntensity: 0.6,
      roughness: 0.3,
      metalness: 1,
    }),
    B = (w, h, d, m, x, y, z, p = g) => {
      const o = new T.Mesh(new T.BoxGeometry(w, h, d), m);
      o.position.set(x, y, z);
      o.castShadow = true;
      p.add(o);
      return o;
    };
  B(0.72, 0.4, 0.46, wood, 0, 0.2, 0);
  for (const x of [-0.3, 0.3]) B(0.05, 0.42, 0.48, iron, x, 0.2, 0);
  B(0.66, 0.06, 0.4, gold, 0, 0.39, 0);
  const lid = new T.Group();
  lid.position.set(0, 0.4, -0.24);
  g.add(lid);
  B(0.74, 0.13, 0.49, wood, 0, 0.065, 0.24, lid);
  for (const x of [-0.3, 0.3]) B(0.05, 0.15, 0.51, iron, x, 0.065, 0.24, lid);
  B(0.1, 0.13, 0.03, gold, 0, 0.0, 0.5, lid);
  const glow = new T.Sprite(
    new T.SpriteMaterial({
      map: glowTex,
      color: '#ffc35a',
      blending: T.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      opacity: 0,
    }),
  );
  glow.scale.setScalar(1.6);
  glow.position.y = 0.5;
  g.add(glow);
  g.visible = false;
  return { g, lid, glow, u: -1, open: 0, t: 0, side: 1 };
})();
function layChest(L) {
  const c = chest;
  c.open = 0;
  c.t = 0;
  c.lid.rotation.x = 0;
  c.g.visible = false;
  c.u = -1;
  if (!L || L.len < 14) return;
  c.u = L.len * (0.4 + R() * 0.15);
  c.side = -c.side;
  const { p, h } = world.at(c.u, L),
    sx = Math.cos(h),
    sz = -Math.sin(h);
  c.g.position.set(p.x + sx * 1.05 * c.side, 0, p.z + sz * 1.05 * c.side);
  c.g.rotation.y = h - (c.side * Math.PI) / 2;
  world.root.add(c.g);
  c.g.visible = true;
}
function openChest() {
  const c = chest;
  if (mode !== 'walk' || c.open || c.u < 0 || Math.abs(world.u - c.u) > 3.2) return;
  c.open = 1;
  c.t = 0;
  audio.start();
  const p = c.g.getWorldPosition(V()).add(V(0, 0.55, 0)),
    roll = R();
  let got;
  // most chests hold gold; some a draught, now and then a piece of gear you do not have
  const cap = Math.min(29, 3 + S.far * 2 + S.rb),
    kinds = ['armor', 'helm', 'sword', 'shield', 'cape', 'ring'],
    c0 = kinds[Math.floor(R() * kinds.length)],
    free = [...Array(30).keys()].filter(i => !P.owns(S, c0, i) && P.tier(c0, i) <= cap / 29 + 0.05);
  if (roll < 0.14 && free.length) {
    const i = free[Math.floor(R() * free.length)];
    S.own[c0].push(i);
    got = 'Found ' + nm(c0, i);
    msg(got, 'good', 2200);
  } else if (roll < 0.36 && S.pot < 3) {
    S.pot++;
    got = '+1 draught';
  } else {
    const g = Math.round((40 + 28 * P.foe(S, S.deep).lv) * (0.8 + R() * 0.5));
    S.gold += g;
    got = '+' + g + ' gold';
  }
  save();
  sparks(p, 60, '#ffd070', 5, V(0, 1, 0));
  flash(p, 1.6, '#ffd890', 0.25);
  num(p, got, 'crit');
  sfx.combo();
  sfx.play('perfect', 0.5, 1.4);
  buzz([12, 30, 12]);
  $('#bChest').hidden = true;
}
function chestStep(dt) {
  const c = chest;
  if (!c.g.visible) return;
  c.t += dt;
  if (c.open) c.lid.rotation.x = -1.9 * sm(cl(c.t / 0.45, 0, 1));
  const d = world.u - c.u,
    near = mode === 'walk' && !c.open && Math.abs(d) < 3.2;
  c.glow.material.opacity = c.open ? Math.max(0, 0.9 - c.t) : 0.35 + 0.2 * Math.sin(TT * 5);
  $('#bChest').hidden = !near;
}
function roam(dt) {
  const L = world.cur,
    left = L.len - world.u,
    k0 = sm(cl(tm / 0.9, 0, 1)),
    k1 = Math.min(1, Math.sqrt(Math.max(0, left) / 1.6)),
    sp = Math.max(0.14, k0 * k1) * (fast && left > 3 ? 1.45 : 1);
  hero.sp = lerp(hero.sp, sp, 1 - Math.exp(-dt * 8));
  world.u = Math.min(L.len, world.u + WALK * hero.sp * dt);
  world.place();
  let dh = world.hh - lastH;
  dh = Math.atan2(Math.sin(dh), Math.cos(dh));
  lastH = world.hh;
  turn = lerp(turn, cl(dh / Math.max(dt, 1e-3), -1.2, 1.2), 1 - Math.exp(-dt * 3));
  // the fallen are left behind; once out of sight he waits again, further on
  if (!swapped) {
    const c = V(0, 0, DIST).applyMatrix4(stage.matrix);
    if ((c.length() > 16 && c.z < -1) || left < 26) {
      swapped = true;
      wait(L);
    }
  }
  if (swapped && !rose && left < 4.6) {
    rose = true;
    boss.play('rise', { fade: 0.25 });
    sfx.armor();
  }
  // name the places you walk into
  const z = world.zones.find(z => z.near < 0.01);
  if (z && z !== here) {
    here = z;
    if (tm > 0.5) msg(z.name, 'place', 2600);
  }
  if (left <= 0.002) arrive();
}
function think(dt) {
  if (G.land && hero.n === G.land && hero.t >= PL[G.land].hit) land(G.land);
  if (mode !== 'fight') return;
  if (G.next && G.busy <= 0.1) cutNow(G.next);
  G.t -= dt;
  if (G.st === 'idle') {
    if (G.settle && boss.t >= boss.c.len - 0.5 && !boss.c.loop) {
      G.settle = 0;
    }
    if (G.t <= 0) combo(G.blk > 0);
  } else if (G.st === 'ward') {
    if (G.t <= 0) {
      if (G.blk >= WARD[G.ph]) {
        sfx.effort(0.6);
        combo(1);
      } else {
        G.st = 'idle';
        G.t = 0.45 - G.ph * 0.1;
      }
    }
  } else if (G.st === 'wind') {
    const n = G.at,
      c = BO[n],
      to = boss.toHit();
    if (!G.wh && boss.t >= c.wind) {
      G.wh = 1;
      sfx.heavy();
    }
    if (!G.gl && to <= CUE && !c.red) {
      G.gl = 1;
      sfx.glint();
      flash(boss.blade(0.8), 0.55, '#fff1d0', 0.22);
      sparks(boss.blade(0.8), 10, '#fff0d0', 2.2);
    }
    if (!G.ex && to < 0.3) {
      G.ex = 1;
      R() < 0.6 && sfx.effort(0.4);
    }
    if (!S.seen && !c.red && to < CUE - 0.03 && to > 0.03 && !G.par && G.parry < 3) {
      slow(0.03, 0.25);
      hint('Swipe now, along the slash!');
    }
    if (c.red && !S.seen) hint('Red blade: it can’t be blocked. Tap a dodge button!');
    if (boss.t >= c.hit && !G.fired) {
      G.wh = 0;
      impact();
    }
  } else if (G.st === 'rec') {
    if (G.t <= 0) attack();
  } else if (G.st === 'open' || G.st === 'broken') {
    if (G.t <= 0) {
      if (G.st === 'broken') {
        boss.play('rise', { fade: 0.12 });
        G.st = 'idle';
        G.t = 0.85;
        G.blk = WARD[G.ph] - 1;
      } else regain();
    }
  } else if (G.st === 'roar') {
    if (ev === 'helm' && boss.t > 0.95 && !G.look) {
      G.look = 1;
      sfx.play('growl', 0.5, 1.1);
      sfx.play('drum', 0.6, 0.8);
    }
    if (!G.shout && boss.t >= boss.c.hit) {
      G.shout = 1;
      ev = '';
      sfx.roar();
      shake = 1;
      zoomB = 1;
      heatT = G.ph === 2 ? 0.6 : 0.2;
      msg(G.ph === 2 ? who.n + ', unmasked' : 'He fights on', 'bad', 1500);
      hero.knock(-120, 0, 0);
      if (!G['h' + G.ph]) {
        G['h' + G.ph] = 1;
        hint(G.ph === 2 ? 'His head is bare: swipe down at it' : 'No arm, no guard: swipe left');
        setTimeout(() => hint(''), 5200);
      }
      if (S.gore) gore.spray(elbow(), 30, outw(), 3, 1);
    }
    if (G.t <= 0) {
      G.st = 'idle';
      G.t = 0.4;
    }
  }
  const c = BO[boss.n];
  if (c?.slam && boss.t >= c.slam && !boss.tr && (boss.n === 'slam' || boss.n === 'D')) {
    boss.tr = 1;
    const p = boss.root.position.clone().add(V(0, 0.02, boss.n === 'slam' ? -1.75 : -1.6)),
      b = boss.n === 'slam';
    if (b || (boss.n === 'D' && G.st !== 'broken')) {
      sfx.slam();
      shake = Math.max(shake, b ? 0.85 : 0.4);
      mag.shock(p, lit ? EL[0] : { a: '#c8b090' }, b ? 2.6 : 1.2, 0.6);
      sparks(p.clone().setY(0.06), b ? 70 : 30, '#ffc080', b ? 7 : 5);
      for (let i = 0; i < (b ? 26 : 10); i++)
        mag.puff(
          p.clone().add(V((R() - 0.5) * 0.6, 0.05, (R() - 0.5) * 0.6)),
          V((R() - 0.5) * 3, 0.5 + R() * 1.6, (R() - 0.5) * 3),
          '#6b6157',
          0.2 + 0.15 * R(),
          0.8,
          1.5,
          2,
        );
      if (b && lit)
        for (let i = 0; i < 7; i++)
          mag.column(
            p.clone().add(V((i - 3) * 0.42, 0, -0.1 - Math.abs(i - 3) * 0.1)),
            EL[0],
            1.5,
            0.22,
            0,
            (i % 4) * 0.05,
            0.8,
          );
    }
  }
}
// ---------- camera: close over the right shoulder, always leaning into the blow
const cp = V(0, 1.4, -3),
  ct = V(0, 1.3, 2),
  dP = V(),
  dT = V();
let cf = 50,
  camX = 0;
function camera(dt) {
  let k = 7,
    f = port ? 56 : 44;
  const hx = hero.p[0],
    hz = hero.root.position.z;
  if (mode === 'menu' || mode === 'load') {
    const a = 0.35 + Math.sin(TT * 0.12) * 0.25,
      sd = port ? 0 : 1;
    const D = port ? 5.9 : 4.0;
    dP.set(Math.sin(a) * D, 1.35, Math.cos(a) * D);
    dT.set(0, 0.97, 0);
    f = port ? 42 : 34;
    const ph = $('#sheet').getBoundingClientRect();
    cam.setViewOffset(W, H, port ? 0 : W * 0.2, port ? ph.height * 0.5 - 10 : 0, W, H);
    k = 4;
  } else {
    cam.clearViewOffset();
    if (mode === 'intro') {
      const q = sm(cl(tm / 4.4, 0, 1));
      dP.set(lerp(1.9, -0.8, q), lerp(0.45, 1.95, q), lerp(DIST - 1.9, -2.5, q));
      dT.set(lerp(0, -0.05, q), lerp(1.75, 1.35, q), DIST - 0.2);
      f = port ? 50 : 40;
      k = 5;
    } else if (mode === 'walk') {
      const L = world.cur,
        left = L.len - world.u;
      // leaving a duel the camera swings wide round the hero rather than through him
      const out = 1 - sm(cl(tm / 1.8, 0, 1));
      dP.set(-0.62 - turn * 0.6 - out * 1.6, 1.8 + out * 0.5, -2.6 + out * 1.2);
      dT.set(0.08 + turn * 1.8, 1.34, 3.2);
      f = port ? 58 : 46;
      k = 2.2;
      // set cameras the hero walks past
      for (const z of world.zones)
        for (const c of z.cams) {
          const p = world.toHero(c.w),
            d = Math.hypot(p.x, p.z);
          if (d < c.r) {
            const q = sm(1 - d / c.r);
            dP.lerp(p, q);
            dT.lerp(V(0, 1.15, 0.6), q);
          }
        }
      // and the next duel comes into view
      if (swapped && left < 11) {
        const q = sm(cl((11 - left) / 8, 0, 1));
        dP.lerp(V(2.15, 1.15, -1.7 + q * 0.6), q);
        dT.lerp(V(0, 1.75, left + DIST), q);
        f = lerp(f, port ? 52 : 40, q);
      }
    } else if (mode === 'kill') {
      const q = sm(cl(tm / 3.6, 0, 1));
      dP.set(lerp(-2.3, -2.2, q), lerp(1.15, 1.3, q), lerp(0.6, -0.25, q));
      dT.set(lerp(0, -0.15, q), lerp(1.15, 0.62, q), lerp(1.55, 1.45, q));
      f = port ? 58 : 42;
      k = 5;
    } else if (mode === 'dead' || (mode === 'end' && G.hp <= 0)) {
      dP.set(-1.7, 0.75, -1.5);
      dT.set(0, 0.7, 0.7);
      k = 1.8;
      f = port ? 58 : 44;
    } else if (mode === 'end') {
      dP.set(-1.5, 1.3, 2.9);
      dT.set(0, 1.2, 0.3);
      k = 1.4;
      f = port ? 54 : 40;
    } else {
      const y = boss.at('head').y;
      // the lens leans with the hero's footwork but does not chase it: the duel stays framed
      camX = lerp(camX, hx, 1 - Math.exp(-dt * 2.2));
      dP.set(-0.8 + camX * 0.5, 1.92, -2.35 + hz * 0.5);
      dT.set(-0.02 + camX * 0.22, 1.22 + (y - 1.9) * 0.16, 1.5);
      if (G.st === 'wind') {
        const c = BO[G.at],
          u = cl(boss.t / (c.wind || 1), 0, 1);
        dP.z += 0.16 * u;
        dP.y -= 0.06 * u;
        if (G.at === 'slam' || G.at === 'D') dT.y += 0.14 * u;
      }
      if (ev === 'arm') {
        const e = elbow();
        dP.set(-1.3, 1.6, -0.75);
        dT.set(lerp(0, e.x, 0.55), lerp(1.5, e.y, 0.5), DIST - 0.15);
        f -= 10;
        k = 11;
      } else if (ev === 'helm' && boss.t > 0.5) {
        const h = boss.at('head', 0.08);
        dP.set(h.x - 0.4, h.y + 0.02, h.z - 1.02);
        dT.set(h.x + 0.03, h.y - 0.05, h.z);
        f = port ? 42 : 30;
        k = 4.2;
      } else if (G.st === 'open' || G.st === 'broken' || mode === 'kneel') {
        dP.z += 0.16;
        dP.x -= 0.36;
        dP.y -= 0.1;
        dT.x -= 0.02;
        f -= 2;
      }
    }
  }
  if (sh0) {
    const s = sh0;
    s.t += dt;
    const u = sm(cl(s.t / s.d, 0, 1));
    dP.copy(s.c(u));
    dP.y = Math.max(dP.y, 0.1);
    dT.copy(s.l(u));
    f = s.f * (port ? 1.22 : 1) - 3 * u;
    if (s.new) {
      s.new = 0;
      cp.copy(dP);
      ct.copy(dT);
      cf = f;
    }
    k = 9;
    if (s.t >= s.d) {
      nextShot();
      if (!sh0) cf = 60;
    }
  }
  const e = 1 - Math.exp(-dt * k);
  cp.lerp(dP, e);
  ct.lerp(dT, e);
  cf = lerp(cf, f - zoomB * 3.2, 1 - Math.exp(-dt * 14));
  zoomB *= Math.exp(-dt * 7);
  kick.multiplyScalar(Math.exp(-dt * 9));
  shake = Math.max(0, shake - dt * 1.5);
  const s = (shake * shake + mag.shake * mag.shake * 0.5) * 0.07;
  cam.position
    .copy(cp)
    .add(kick)
    .add(V(Math.sin(TT * 71) * s, Math.sin(TT * 83 + 1) * s, Math.sin(TT * 67 + 2) * s * 0.5))
    .add(V(Math.sin(TT * 0.9) * 0.012, Math.sin(TT * 1.3) * 0.01, 0));
  roll = lerp(roll, mode === 'fight' ? hero.p[0] * -0.05 + kick.x * 0.5 : 0, 1 - Math.exp(-dt * 9));
  cam.up.set(Math.sin(roll), Math.cos(roll), 0);
  cam.lookAt(ct);
  hero.root.visible = !(sh0 && mode === 'fight');
  cam.fov = cf;
  cam.updateProjectionMatrix();
  mag.pts.material.uniforms.h.value = world.fx.u.sc.value = (H * dpr) / (2 * Math.tan((cam.fov * Math.PI) / 360));
}
// one sword-stroke of light. it runs along the cut you should make and arrives as the blade glints: that is the moment
const cue = { a: 0, on: 0, p: 0 };
const ANG = { L: Math.PI, R: 0, U: -Math.PI / 2, D: Math.PI / 2 };
function cueOn(n, red) {
  cue.on = !red && S.hints;
  cue.red = red;
  cue.d = NEED[n];
  cue.p = 0;
  cue.now = 0;
  cue.nt = 0;
  cue.f = 0;
  if (cue.on) cue.a = 0;
}
function cueOff() {
  cue.on = 0;
}
function cueHit(ok) {
  if (S.hints && !cue.red) {
    cue.f = 1;
    cue.ok = ok;
    cue.on = 0;
  }
}
function tele() {
  if (G && G.st === 'wind' && mode === 'fight') {
    const to = boss.toHit();
    cue.p = cl(1 - (to - CUE) / Math.max(0.1, G.wt - CUE), 0, 1);
    cue.now = to <= CUE;
    cue.to = to;
    if (G.par) cue.now = 2;
  }
  const [x, y] = proj(boss.at('chest', 0.02));
  if (cue.x == null || cue.a < 0.05) {
    cue.x = x;
    cue.y = y;
  } else {
    cue.x = lerp(cue.x, x, 0.12);
    cue.y = lerp(cue.y, y, 0.12);
  }
}
function stroke(c, a, b, w, L) {
  const N = 26,
    top = [],
    bot = [];
  for (let i = 0; i <= N; i++) {
    const u = a + ((b - a) * i) / N,
      h = w * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.78)), 0.85) * (0.45 + 0.55 * u),
      x = (u - 0.5) * L,
      y = -Math.sin(Math.PI * u) * L * 0.085;
    top.push([x, y - h * 0.62]);
    bot.push([x, y + h * 0.38]);
  }
  c.beginPath();
  top.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p)));
  for (const p of bot.reverse()) c.lineTo(...p);
  c.closePath();
}
function drawCue(c, raw) {
  cue.a = cl(cue.a + (cue.on ? raw / 0.14 : -raw / 0.12), 0, 1);
  if (cue.now) cue.nt += raw;
  if (cue.f > 0) cue.f -= raw / 0.26;
  if (cue.a <= 0 && cue.f <= 0) return false;
  const L = Math.min(W, H) * (port ? 0.62 : 0.58),
    w = L * 0.052,
    A = cue.a * cue.a * (3 - 2 * cue.a);
  c.save();
  c.translate(cue.x, cue.y);
  c.rotate(ANG[cue.d]);
  if (cue.d === 'L') c.scale(1, -1);
  const gr = (a, b, s) => {
    const g = c.createLinearGradient((a - 0.5) * L, 0, (b - 0.5) * L, 0);
    for (const [k, v] of s) g.addColorStop(k, v);
    return g;
  };
  if (cue.f > 0) {
    const k = cue.f,
      e = 1 - k;
    c.globalAlpha = k * k;
    if (cue.ok) {
      c.fillStyle = 'rgba(255,214,140,.35)';
      stroke(c, 0, 1, w * (2.2 + e * 4), L * (1 + e * 0.5));
      c.fill();
      c.fillStyle = '#fffaf0';
      stroke(c, e * 0.6, 1, w * (1.3 - e * 0.7), L * (1 + e * 0.5));
      c.fill();
    } else {
      c.fillStyle = '#7d1a10';
      stroke(c, 0, 1, w * 1.2, L);
      c.fill();
    }
  } else {
    const p = 0.04 + 0.96 * cue.p,
      n = cue.now ? Math.min(1, cue.nt / 0.07) : 0;
    c.globalAlpha = A;
    c.fillStyle = 'rgba(8,7,6,.50)';
    stroke(c, 0, 1, w * 2.1, L * 1.04);
    c.fill();
    c.fillStyle = 'rgba(224,216,200,.30)';
    stroke(c, 0, 1, w, L);
    c.fill();
    if (p > 0.05) {
      c.fillStyle = gr(Math.max(0, p - 0.75), p, [
        [0, 'rgba(196,186,168,0)'],
        [0.6, 'rgba(226,216,196,.75)'],
        [1, '#fff6e2'],
      ]);
      stroke(c, 0, p, w * 1.05, L);
      c.fill();
    }
    if (n) {
      const q = Math.max(0, 1 - cue.nt / 0.3);
      c.globalAlpha = A * 0.45 * q;
      c.fillStyle = '#ffcf7a';
      stroke(c, 0, 1, w * (1.6 + (1 - q) * 4.5), L * (1 + (1 - q) * 0.16));
      c.fill();
      c.globalAlpha = A * n;
      c.fillStyle = 'rgba(255,190,96,.35)';
      stroke(c, 0, 1, w * 2.3, L * 1.03);
      c.fill();
      c.fillStyle = gr(0, 1, [
        [0, 'rgba(255,200,120,.10)'],
        [0.5, '#ffd78c'],
        [1, '#fffdf6'],
      ]);
      stroke(c, 0, 1, w * 1.25, L);
      c.fill();
    }
    const hx = (p - 0.5) * L,
      hy = -Math.sin(Math.PI * p) * L * 0.085,
      r = w * (n ? 3.4 : 2.1);
    c.globalAlpha = A * (n ? 1 : 0.85);
    const g = c.createRadialGradient(hx, hy, 0, hx, hy, r);
    g.addColorStop(0, 'rgba(255,250,236,.95)');
    g.addColorStop(0.25, 'rgba(255,220,150,.45)');
    g.addColorStop(1, 'rgba(255,190,100,0)');
    c.fillStyle = g;
    c.fillRect(hx - r, hy - r, r * 2, r * 2);
  }
  c.restore();
  return true;
}
// ---------- input
let pt = null,
  tps = [];
const ui = e => e.target.closest('button,.panel,dialog');
addEventListener(
  'pointerdown',
  e => {
    audio.start();
    if (ui(e)) return;
    if (mode === 'intro' && tm > 0.4) {
      begin();
      return;
    }
    if (mode === 'walk') fast = true;
    pt = { x: e.clientX, y: e.clientY, id: e.pointerId, last: null };
    tps = [[e.clientX, e.clientY, performance.now()]];
  },
  { passive: true },
);
addEventListener(
  'pointermove',
  e => {
    if (!pt || e.pointerId !== pt.id) return;
    tps.push([e.clientX, e.clientY, performance.now()]);
    const dx = e.clientX - pt.x,
      dy = e.clientY - pt.y;
    if (Math.hypot(dx, dy) > Math.min(W, H) * 0.085) {
      const d = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : dy > 0 ? 'D' : 'U';
      if (d !== pt.last) {
        pt.last = d;
        swipe(d);
      }
      pt.x = e.clientX;
      pt.y = e.clientY;
    }
  },
  { passive: true },
);
for (const n of ['pointerup', 'pointercancel'])
  addEventListener(n, e => {
    if (pt && e.pointerId === pt.id) pt = null;
    fast = false;
  });
document.addEventListener(
  'touchmove',
  e => {
    if (!e.target.closest('.scr')) e.preventDefault();
  },
  { passive: false },
);
document.addEventListener('contextmenu', e => e.preventDefault());
const tr = $('#trail'),
  tx = tr.getContext('2d');
let dl = 0;
function drawTrail() {
  const n = performance.now(),
    raw = Math.min(0.05, (n - dl) / 1000);
  dl = n;
  const q = Math.min(2, devicePixelRatio || 1);
  tps = tps.filter(p => n - p[2] < 170);
  if ((tr.width !== W * q) | 0 || (tr.height !== H * q) | 0) {
    tr.width = (W * q) | 0;
    tr.height = (H * q) | 0;
  }
  tx.setTransform(1, 0, 0, 1, 0, 0);
  if (drawTrail.d) tx.clearRect(0, 0, tr.width, tr.height);
  tx.setTransform(q, 0, 0, q, 0, 0);
  drawTrail.d = mode === 'fight' && !paused ? drawCue(tx, raw) : false;
  if (tps.length > 2) {
    drawTrail.d = true;
    for (const [wd, al, c] of [
      [11, 0.16, '255,190,120'],
      [4.5, 0.75, '255,244,226'],
    ]) {
      const A = [],
        B = [];
      for (let i = 0; i < tps.length; i++) {
        const a = tps[Math.max(0, i - 1)],
          b = tps[Math.min(tps.length - 1, i + 1)],
          dx = b[0] - a[0],
          dy = b[1] - a[1],
          l = Math.hypot(dx, dy) || 1,
          k = 1 - (n - tps[i][2]) / 170,
          h = wd * k * Math.min(1, (tps.length - 1 - i) / 2 + 0.15);
        A.push([tps[i][0] - (dy / l) * h, tps[i][1] + (dx / l) * h]);
        B.push([tps[i][0] + (dy / l) * h, tps[i][1] - (dx / l) * h]);
      }
      tx.fillStyle = `rgba(${c},${al})`;
      tx.beginPath();
      A.forEach((p, i) => (i ? tx.lineTo(...p) : tx.moveTo(...p)));
      for (const p of B.reverse()) tx.lineTo(...p);
      tx.fill();
    }
  }
}
const dn = (s, f, u) => {
  const b = $(s);
  b.addEventListener('pointerdown', e => {
    f();
    if (u)
      try {
        b.setPointerCapture(e.pointerId);
      } catch (_) {}
  });
  if (u) for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, u);
};
dn('#bL', () => dodge(-1));
dn('#bR', () => dodge(1));
dn(
  '#bBlk',
  () => block(true),
  () => block(false),
);
dn('#bMag', cast);
dn('#bPot', drink);
addEventListener('keydown', e => {
  if (e.repeat) return;
  const k = e.key.toLowerCase();
  if (k === 'a') dodge(-1);
  if (k === 'd') dodge(1);
  if (k === 's') block(true);
  if (k === 'e') cast();
  if (k === 'q') drink();
  if (k === 'escape') pause(!paused);
  const a = { arrowup: 'U', arrowdown: 'D', arrowleft: 'L', arrowright: 'R' }[k];
  if (a && G && mode !== 'menu') {
    e.preventDefault();
    swipe(a);
  }
});
addEventListener('keyup', e => {
  if (e.key.toLowerCase() === 's') block(false);
});
function pause(v) {
  if (!['fight', 'kneel', 'intro'].includes(mode)) return;
  paused = v;
  v ? $('#pause').showModal() : $('#pause').close();
  block(false);
}
$('#bPause').onclick = () => pause(true);
$('#resume').onclick = () => pause(false);
$('#pause').addEventListener('cancel', () => (paused = false));
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause(true);
});
$('#quit').onclick = () => {
  pause(false);
  menu();
};
$('#bChest').onclick = openChest;
$('#again').onclick = () => (won ? walk() : rebirth());
$('#toMenu').onclick = () => (won || mode !== 'end' ? menu() : rebirth());
$('#go').onclick = () => {
  audio.start();
  unpeek();
  won || stageLeg !== world.cur || world.u < world.cur.len - 0.01 ? walk() : start();
};
const tg = () => {
  for (const b of document.querySelectorAll('[data-o=gore]')) b.textContent = S.gore ? 'Blood on' : 'Blood off';
  for (const b of document.querySelectorAll('[data-o=hints]'))
    b.textContent = S.hints ? 'Parry cue on' : 'Parry cue off';
  for (const b of document.querySelectorAll('[data-o=snd]')) b.textContent = S.snd ? 'Sound on' : 'Sound off';
};
document.addEventListener('click', e => {
  const o = e.target.dataset?.o;
  if (!o) return;
  S[o] = S[o] ? 0 : 1;
  if (o === 'gore' && G) soak();
  if (o === 'snd') {
    audio.start();
    audio.mute(!S.snd);
  }
  save();
  tg();
});
// ---------- gear
let tab = 'armor';
const nm = (c, i) => (c === 'cape' ? CAPES[i].n : c === 'ring' ? RINGS[i].n : IDX[c][i]);
function menu() {
  mode = 'menu';
  G = null;
  won || whole();
  if (S.pts) tab = 'hero';
  show('menu');
  $('#hud').classList.remove('cine');
  boss.root.visible = false;
  hero.root.position.set(0, 0, 0);
  hero.play('stand', { fade: 0.2 });
  heatT = 0;
  boss.cape.show(false);
  trB.m.visible = false;
  draw();
  sfx.drone(0);
}
let peek = null; // a piece tried on but not owned
function unpeek() {
  if (peek) {
    const [c] = peek;
    peek = null;
    gear(c, S[c]);
  }
}
function info(c, i) {
  const own = P.owns(S, c, i),
    m = P.mastery(S, c, i),
    st = P.statText(c, i) + (c === 'ring' ? ' · ' + RINGS[i].d : '');
  $('#nm').textContent = nm(c, i);
  $('#sb').innerHTML = own
    ? `${st}<br><span class="mb"><i style="width:${m * 100}%"></i></span> ${m >= 1 ? '<b class="ms">Mastered</b>' : 'Mastery ' + Math.floor(m * 100) + '%'}`
    : `${st}<br><button id="buy" class="${S.gold >= P.price(c, i) ? '' : 'no'}">Buy · ${P.price(c, i)} gold</button>`;
}
function heroPane() {
  const H = P.hero(S),
    need = P.xpNeed(S.lv);
  $('#nm').textContent = `Level ${S.lv}`;
  $('#sb').innerHTML = `<span class="gold">${S.gold} gold</span> · Life ${S.rb + 1} · Deepest ${S.far}`;
  $('#grid').innerHTML =
    `<div class="hp"><div class="xb"><i style="width:${(S.xp / need) * 100}%"></i></div><p>${S.xp} / ${need} XP${S.pts ? ` · <b>${S.pts} point${S.pts > 1 ? 's' : ''} to spend</b>` : ''}</p>` +
    P.STATS.map(
      ([k, n, d]) =>
        `<div class="st"><div><b>${n}</b> <span>${S.st[k]}</span><small>${d}</small></div><button data-s="${k}" ${S.pts ? '' : 'disabled'} aria-label="Raise ${n}">+</button></div>`,
    ).join('') +
    `<p class="sum">Health ${H.hp} · Attack ${Math.round(H.atk * 100)} · Shield ${H.sh} · Magic ${Math.round(H.mg * 100)}</p></div>`;
}
function draw() {
  $('#tabs').innerHTML = CAT.map(
    ([k, n]) =>
      `<button role="tab" aria-selected="${k === tab}" data-t="${k}">${n}${k === 'hero' && S.pts ? ' <i class="dot"></i>' : ''}</button>`,
  ).join('');
  $('#go').textContent = S.deep ? 'Onward' : S.rb ? 'Rise and enter' : 'Enter the hall';
  if (tab === 'hero') return heroPane();
  info(tab, peek ? peek[1] : S[tab]);
  $('#grid').innerHTML = [...Array(30)]
    .map((_, i) => {
      const own = P.owns(S, tab, i),
        m = P.mastery(S, tab, i);
      return `<button class="it${i === S[tab] ? ' on' : ''}${own ? '' : ' lk'}${peek && peek[1] === i ? ' pk' : ''}" data-i="${i}" aria-label="${nm(tab, i)}" style="background-image:url(d/th_${tab}.webp);background-position:${((i % 10) / 9) * 100}% ${(Math.floor(i / 10) / 2) * 100}%">${own ? (m >= 1 ? '<em>★</em>' : m > 0 ? `<u style="width:${m * 100}%"></u>` : '') : `<s>${P.price(tab, i)}</s>`}</button>`;
    })
    .join('');
}
async function gear(c, i) {
  if (c === 'cape') {
    hero.cape.set(i);
    return;
  }
  if (c === 'ring') return;
  try {
    await hero.wear(c, i);
  } catch (e) {
    msg('That piece did not load. Tap it again.', 'bad', 1600);
    return;
  }
  if (c === 'helm') hero.on.head.visible = true;
}
$('#tabs').onclick = e => {
  const t = e.target.closest('[data-t]')?.dataset.t;
  if (!t) return;
  unpeek();
  tab = t;
  draw();
  $('#grid').scrollTop = 0;
  $('#grid .on')?.scrollIntoView({ block: 'nearest' });
  $('#tabs [aria-selected=true]').scrollIntoView({ inline: 'center', block: 'nearest' });
};
$('#grid').onclick = e => {
  const sb = e.target.closest('[data-s]');
  if (sb) {
    if (S.pts > 0) {
      S.pts--;
      S.st[sb.dataset.s]++;
      save();
      sfx.combo();
      draw();
    }
    return;
  }
  const b = e.target.closest('.it');
  if (!b) return;
  const i = +b.dataset.i;
  if (!P.owns(S, tab, i)) {
    // try it on before you pay
    peek = [tab, i];
    gear(tab, i);
    sfx.armor(0.5);
    draw();
    return;
  }
  peek = null;
  S[tab] = i;
  save();
  gear(tab, S[tab]);
  sfx.armor();
  draw();
};
$('#hd').onclick = e => {
  if (e.target.id !== 'buy' || !peek) return;
  const [c, i] = peek,
    p = P.price(c, i);
  if (S.gold < p) {
    msg('Not enough gold', 'bad', 1100);
    return;
  }
  S.gold -= p;
  S.own[c].push(i);
  S[c] = i;
  peek = null;
  save();
  sfx.combo();
  msg('Bought ' + nm(c, i), 'good', 1200);
  draw();
};
// ---------- loop
let last = 0,
  acc = 0,
  fr = 0,
  stop = false;
const render = () => (fxOn ? comp.render() : gl.render(sc, cam));
function frame(n) {
  if (stop) return;
  requestAnimationFrame(frame);
  const raw = (n - last) / 1000;
  last = n;
  if (!paused) {
    step(Math.min(0.05, raw || 0.016));
    render();
  }
  drawTrail();
  if (!document.hidden && raw < 0.5) {
    acc += raw;
    if (++fr >= 70) {
      const a = acc / fr;
      acc = fr = 0;
      if (a > 1 / 40) {
        if (dpr > 1.25) {
          dpr -= 0.25;
          size();
        } else if (fxOn && a > 1 / 32) fxOn = false;
        else if (dpr > 0.9) {
          dpr = 0.85;
          size();
        } else if (gl.shadowMap.enabled && a > 1 / 26) {
          gl.shadowMap.enabled = false;
          key.castShadow = false;
          sc.traverse(o => o.material && (o.material.needsUpdate = true));
        }
      }
    }
  }
}
window.__d = {
  Ray: T.Raycaster,
  get sh() {
    return sh0;
  },
  gore: () => gore,
  get K() {
    return K;
  },
  loseArm,
  loseHelm,
  loseHead,
  set bl(v) {
    bossBl = heroBl = swBl = v;
    soak();
  },
  log,
  audio,
  cue,
  drawTrail,
  openUp,
  CUE,
  step: (n = 1, d = 1 / 60) => {
    for (let i = 0; i < n; i++) step(d);
  },
  render: () => render(),
  get G() {
    return G;
  },
  get mode() {
    return mode;
  },
  S,
  swipe,
  dodge,
  block,
  cast,
  start,
  begin,
  menu,
  finish,
  get hero() {
    return hero;
  },
  get boss() {
    return boss;
  },
  NEED,
  stop() {
    stop = true;
  },
  BO,
  PL,
  gl,
  attackN(n) {
    G.q = [n];
    attack();
  },
  hitB,
  set ph(v) {
    G.ph = v;
  },
  ignite,
  heat(v) {
    heatT = v;
    hall.heat = v;
  },
  gear,
  cam,
  walk,
  get world() {
    return world;
  },
  show(v) {
    boss.root.visible = v;
    boss.cape.show(v);
    trB.m.visible = v;
  },
};
(async () => {
  try {
    size();
    env(gl, sc);
    envScan(gl, sc).catch(e => console.warn('refl', e));
    const bar = v => ($('#load i').style.width = v + '%');
    [rig, IDX, tex0] = await Promise.all([
      J('rig'),
      J('index'),
      loadTex(DEMO !== null ? 'd/tex2.webp' : 'd/tex.webp'),
      loadEnv().catch(e => console.warn('env', e)),
    ]);
    bar(30);
    hall = world = new World(sc, { key, rimA, rimB, hemi, gl });
    if (S.deep) world.restart(S.deep);
    hero = new Fighter(rig, 1, PL, 0);
    boss = new Fighter(rig, 1.22, BO, Math.PI);
    stage.add(boss.root);
    hero.len = boss.len = 1;
    hero.foot = () => (mode === 'fight' || mode === 'walk') && sfx.step(mode === 'walk' ? 0.16 : 0.22);
    boss.foot = () => mode !== 'menu' && (sfx.step(0.5), (shake = Math.max(shake, 0.1)));
    mag = new Magic(sc, sfx);
    mag.z = 0.62;
    mag.b = 0.27;
    mag.sfx = { boom: (s, e) => sfx.boom(), cast: () => sfx.magic(), hum() {} };
    trH = new Trail('#dfe9ee');
    trB = new Trail('#b9a8e8');
    const px = await J('proxy'),
      hd = await J('head');
    for (const f of [hero, boss]) {
      const g = await unpack(px),
        m = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }),
        o = f.skin(g, m, true);
      o.receiveShadow = false;
      o.renderOrder = -5;
      f.prox = o;
    }
    gore = new Gore(stage, sfx);
    hero.on.head = hero.skin(await unpack(hd), forge(hd, { ex: 8, skin: 1 }));
    hero.solve(hero.p);
    boss.solve(boss.p);
    hero.root.updateMatrixWorld(true);
    boss.root.updateMatrixWorld(true);
    hero.cape = new Cape(sc, tex0, hero.b);
    boss.cape = new Cape(sc, tex0, boss.b, { k: 1.22, f: -1, q: 4 });
    // the cloth lies over the armour actually worn, not over a rough stand-in
    hero.foe = boss;
    boss.foe = hero;
    for (const f of [hero, boss]) f.cape.surf = () => f.g.children.filter(o => o.isSkinnedMesh && o.visible);
    bar(45);
    let n = 0;
    await Promise.all(
      [
        ...['armor', 'helm', 'sword', 'shield'].map(c => gear(c, S[c])),
        boss.wear('armor', 19, dark(who.glow)),
        boss.wear('helm', 19, dark(who.glow)),
        boss.wear('sword', 19, dark(who.glow)),
      ].map(p => p.then(() => bar(45 + 7 * ++n))),
    );
    hero.cape.set(S.cape);
    boss.cape.set(19);
    worn = who.g.join();
    audio.mute(!S.snd);
    tg();
    await prep();
    wait(world.cur);
    K.face.visible = K.st.visible = K.nk.visible = true;
    gl.setRenderTarget(rt);
    gl.compile(sc, cam);
    gl.setRenderTarget(null);
    menu();
    for (let i = 0; i < 40; i++) camera(0.1);
    $('#load').remove();
    if (DEMO !== null) {
      S.seen = 1;
      start();
    }
    requestAnimationFrame(frame);
  } catch (e) {
    console.error(e.stack || e);
    $('#load p').textContent = 'This device could not start the 3D view. Close other tabs and reload.';
  }
})();
