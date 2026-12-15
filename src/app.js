import * as T from 'three';
import { V, loadTex, unpack, forge, shared, glowTex } from './kit.js';
import { Cape, CAPES } from './cape.js';
import { Magic, RINGS, EL } from './magic.js';
import { snd, sfx } from './sound.js';
import { Body, clip, sample, pack as packP, NP, fatGrip } from './body.js';
import { PL } from './moves.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
const $ = s => document.querySelector(s),
  clamp = (v, a, b) => Math.max(a, Math.min(b, v)),
  lerp = (a, b, t) => a + (b - a) * t;
const CAT = [
  ['armor', 'Armor'],
  ['helm', 'Helmets'],
  ['sword', 'Swords'],
  ['shield', 'Shields'],
  ['cape', 'Capes'],
  ['ring', 'Rings'],
];
let IDX = {};
const KEY = 'cinderhold.forge1';
let S = { armor: 4, helm: 4, sword: 4, shield: 9, cape: 5, ring: 0, pose: 0, flag: {} };
try {
  const o = JSON.parse(localStorage.getItem(KEY));
  if (o) S = { ...S, ...o };
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
};
const gl = new T.WebGLRenderer({
  canvas: $('#gl'),
  antialias: true,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: !!navigator.webdriver,
});
gl.toneMapping = T.ACESFilmicToneMapping;
gl.toneMappingExposure = 1.0;
gl.shadowMap.enabled = true;
gl.shadowMap.type = T.PCFShadowMap;
const sc = new T.Scene(),
  cam = new T.PerspectiveCamera(34, 1, 0.05, 120);
sc.fog = new T.FogExp2('#38464a', 0.042);
sc.background = new T.Color('#38464a');
const rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 }),
  comp = new EffectComposer(gl, rt);
comp.addPass(new RenderPass(sc, cam));
const bloom = new UnrealBloomPass(new T.Vector2(128, 128), 0.24, 0.5, 1.25);
comp.addPass(bloom);
comp.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, t: { value: 0 }, f: { value: 0 } },
  vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:
    'varying vec2 u;uniform sampler2D tDiffuse;uniform float t,f;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec3 c=texture2D(tDiffuse,u).rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.86);c=mix(c*vec3(.93,1.,1.04),c*vec3(1.05,1.,.93),smoothstep(.1,.7,l));c=(c-.5)*1.07+.5;vec2 q=(u-.5);c*=1.-dot(q,q)*.95;c+=(h(u*917.+t)-.5)*.035;gl_FragColor=vec4(c+f,1.);}',
});
comp.addPass(grade);
let W,
  H,
  dpr = Math.min(devicePixelRatio || 1, 2),
  port = true,
  open = true,
  fxOn = true;
function size() {
  W = innerWidth;
  H = innerHeight;
  port = H > W * 0.95;
  gl.setPixelRatio(dpr);
  gl.setSize(W, H, false);
  comp.setPixelRatio(dpr);
  comp.setSize(W, H);
  bloom.setSize(W * dpr * 0.5, H * dpr * 0.5);
  cam.aspect = W / H;
}
addEventListener('resize', size);
// ---------- light and hall
const key = new T.DirectionalLight('#ffe2c4', 3.3);
key.position.set(-2.6, 4.2, 3.4);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -1.7, right: 1.7, top: 2.3, bottom: -1.6, near: 1, far: 11 });
key.shadow.bias = -0.0006;
key.shadow.normalBias = 0.012;
key.shadow.radius = 4;
key.target.position.set(0, 1, 0);
const rimL = new T.DirectionalLight('#bcd8de', 3.4);
rimL.position.set(3.2, 2.6, -3.4);
const rim2 = new T.DirectionalLight('#cfe0e2', 2.2);
rim2.position.set(-3.4, 2.2, -2.6);
const fill = new T.DirectionalLight('#8fa5ae', 0.55);
fill.position.set(2.5, 0.6, 3);
sc.add(key, key.target, rimL, rim2, fill, new T.HemisphereLight('#8fa0a4', '#2a231d', 0.55));
function env() {
  const s = new T.Scene();
  s.background = new T.Color('#1b2123');
  const P = (w, h, x, y, z, c, i) => {
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide }),
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  P(5, 7, -6, 4, 5, '#ffe6cc', 5.5);
  P(2, 9, 7, 2, 2, '#cfe2e8', 3.2);
  P(7, 9, 0, 2, -8, '#c4d6d8', 3.4);
  P(1.4, 8, -8, 1, -2, '#d8e6ea', 4);
  P(12, 12, 0, -6, 0, '#1c1712', 1);
  P(9, 3, 0, 9, 0, '#7f8f94', 1.4);
  P(1.2, 5, 3.4, 3, 7, '#fff0dc', 3.5);
  for (let i = 0; i < 7; i++) P(0.8, 9, Math.sin(i * 0.9 + 0.4) * 8, 1, Math.cos(i * 0.9 + 0.4) * 8, '#05070a', 0.1);
  const p = new T.PMREMGenerator(gl);
  sc.environment = p.fromScene(s, 0.025).texture;
  sc.environmentIntensity = 0.72;
}
function stoneGeo(list) {
  const P = [],
    N = [],
    U = [],
    A = [];
  for (let g of list) {
    g = g.index ? g.toNonIndexed() : g;
    g.computeVertexNormals();
    const p = g.attributes.position,
      n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i),
        a = Math.abs(n.getX(i)),
        b = Math.abs(n.getY(i)),
        c = Math.abs(n.getZ(i));
      P.push(x, y, z);
      N.push(n.getX(i), n.getY(i), n.getZ(i));
      b > a && b > c ? U.push(x, z) : a > c ? U.push(z, y) : U.push(x, y);
      A.push(b > a && b > c && y < 0.2 ? 0.95 : Math.min(1, 0.45 + y * 0.22), 0, 5, 0);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(N, 3));
  g.setAttribute('duv', new T.Float32BufferAttribute(U, 2));
  g.setAttribute('aux', new T.Float32BufferAttribute(A, 4));
  return g;
}
const mist = [],
  half = [];
function hall() {
  const L = [],
    box = (w, h, d, x, y, z) => L.push(new T.BoxGeometry(w, h, d).translate(x, y + h / 2, z));
  for (const s of [-1, 1])
    for (let i = -3; i <= 3; i++) {
      const z = i * 3.1 + 1.5;
      box(0.8, 3.1, 0.8, s * 2.5, 0, z);
      box(1.1, 0.32, 1.1, s * 2.5, 0, z);
      box(1.05, 0.22, 1.05, s * 2.5, 2.98, z);
      box(0.5, 8, 2.4, s * 4.4, 0, z + 1.55);
    }
  for (let i = -3; i <= 3; i++) {
    const z = i * 3.1 + 1.5,
      S = new T.Shape();
    S.moveTo(-2.9, 0);
    S.absarc(0, 0, 2.9, Math.PI, 0, true);
    S.lineTo(2.1, 0);
    S.absarc(0, 0, 2.1, 0, Math.PI, false);
    L.push(
      new T.ExtrudeGeometry(S, { depth: 0.7, bevelEnabled: false, curveSegments: 18 }).translate(0, 3.2, z - 0.35),
    );
  }
  const gm = forge(
    { c: ['#000', '#000', '#000', '#000', '#000', '#4a463f'], rust: 0, grime: 0.8 },
    { ex: 9, bump: Array(8).fill(0.55) },
  );
  gm.userData.u.uS.value = [1, 1, 1, 1, 1, 0.42, 1, 1];
  const cz = g => {
    g.computeBoundingBox();
    return (g.boundingBox.min.z + g.boundingBox.max.z) / 2;
  };
  for (const s of [-1, 1]) {
    const g = new T.Mesh(stoneGeo(L.filter(q => (cz(q) > 0 ? 1 : -1) === s)), gm);
    g.receiveShadow = true;
    sc.add(g);
    half.push([g, s]);
  }
  const f = new T.Mesh(
    stoneGeo([new T.PlaneGeometry(12, 30).rotateX(-Math.PI / 2)]),
    forge(
      { c: ['#000', '#000', '#000', '#000', '#000', '#4d4841'], rust: 0, grime: 0.85 },
      { ex: 9, bump: Array(8).fill(0.4) },
    ),
  );
  f.material.userData.u.uS.value = [1, 1, 1, 1, 1, 0.62, 1, 1];
  f.material.userData.u.uR.value = [0.5, 0.5, 0.5, 0.5, 0.5, 0.42, 0.5, 0.5];
  f.receiveShadow = true;
  sc.add(f);
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  for (let i = 0; i < 46; i++) {
    const a = 40 + Math.random() * 176,
      b = 70 + Math.random() * 120,
      r = 24 + Math.random() * 52,
      q = x.createRadialGradient(a, b, 0, a, b, r);
    q.addColorStop(0, 'rgba(255,255,255,.09)');
    q.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = q;
    x.fillRect(0, 0, 256, 256);
  }
  const t = new T.CanvasTexture(c);
  for (const z of [-1.9, -3.6, -6, -9, 2.6 + 3, 9])
    for (let k = 0; k < 2; k++) {
      const m = new T.Mesh(
        new T.PlaneGeometry(9, 4.2),
        new T.MeshBasicMaterial({
          map: t,
          color: '#93a5a8',
          transparent: true,
          opacity: 0.22,
          depthWrite: false,
          fog: false,
          side: T.DoubleSide,
        }),
      );
      m.position.set((k - 0.5) * 3, 1 + 0.4 * k, z - k * 0.4);
      m.userData = { x: m.position.x, s: 0.12 + 0.1 * k, p: z };
      sc.add(m);
      mist.push(m);
      half.push([m, Math.sign(z)]);
    }
  for (const z of [-11.5, 11.5]) {
    const s = new T.Sprite(
      new T.SpriteMaterial({
        map: glowTex,
        color: '#93a9ab',
        transparent: true,
        opacity: 0.75,
        fog: false,
        depthWrite: false,
      }),
    );
    s.scale.set(13, 13, 1);
    s.position.set(0, 3, z);
    sc.add(s);
    half.push([s, Math.sign(z)]);
  }
}
// ---------- knight
const rig = {};
let bones, skel, handR, shieldN, body, root, cape, mag;
const cur = new Float32Array(NP),
  aim = new Float32Array(NP),
  SH = [PL.stand, 0],
  POS = [
    [PL.stand, 0],
    [
      clip(
        [
          [
            0,
            {
              root: [0, 0, 0],
              pel: [0, 0, 0],
              spi: [0, 0, 0],
              che: [0, 0, 0],
              nec: [0, 0, 0],
              hea: [0, 0, 0],
              lf: [0.16, 0.077, 0],
              rf: [-0.16, 0.077, 0],
              lt: [0, 6, 0],
              rt: [0, -6, 0],
              lfp: [0.05, 0, 1],
              rfp: [-0.05, 0, 1],
              rh: [-0.8, 1.5, 0.05],
              d: [-0.05, 0.98, 0.2],
              rp: [0, -0.2, -1],
              lh: [0.8, 1.5, 0.05],
              lp: [0, -0.2, -1],
              n: [0, 0.15, 1],
            },
            1,
          ],
          [1, {}, 1],
        ],
        packP({}),
      ),
      0,
    ],
    [PL.guard, 0],
    [PL.D, 0.13],
    [
      clip(
        [
          [
            0,
            {
              root: [0, -0.085, 0.03],
              pel: [0, -20, 0],
              spi: [0, -6, 0],
              che: [3, -12, 0],
              nec: [0, 14, 0],
              hea: [0, 18, 0],
              lc: [0, -8, 5],
              lf: [0.16, 0.077, 0.3],
              rh: [-0.5, 1.05, -0.04],
              d: [-0.42, -0.4, 0.6],
              rp: [-0.8, 0.1, -0.7],
              lh: [0.2, 1.53, 0.6],
              lp: [0.6, -0.9, 0],
              n: [0.25, 0.75, 0.45],
              open: 1,
            },
            1,
          ],
          [1, {}, 1],
        ],
        packP({}),
      ),
      0,
    ],
  ];
function makeRig(r) {
  body = new Body(r);
  bones = body.b;
  skel = body.skel;
  root = body.g;
  sc.add(body.root);
  handR = body.sword;
  shieldN = body.shield;
  setPose(S.pose, true);
}
function setPose(i, now) {
  S.pose = i;
  sample(POS[i][0], POS[i][1], aim);
  if (now) cur.set(aim);
  body.solve(cur);
  body.root.updateMatrixWorld(true);
}
function animate(dt, t) {
  const k = 1 - Math.exp(-dt * (mag && mag.c ? 9 : 6.5));
  for (let i = 0; i < NP; i++) cur[i] += (aim[i] - cur[i]) * k;
  const p = cur.slice();
  if (S.pose !== 1) p[12] += Math.sin(t * 1.5) * 0.9;
  body.solve(p);
  body.root.updateMatrixWorld(true);
}
const packs = {},
  pack = n =>
    packs[n] ||
    (packs[n] = fetch('d/' + n + '.json')
      .then(r => r.json())
      .catch(e => {
        delete packs[n];
        throw e;
      }));
const cache = new Map();
async function get(k) {
  if (cache.has(k)) return cache.get(k);
  const p = (async () => {
    const m = k.match(/^(helm|sword|shield)(\d+)$/),
      j = m
        ? (await pack(m[1] + '_' + Math.floor(m[2] / 10)))[m[2] % 10]
        : await (await fetch('d/' + k + '.json')).json();
    return { j, g: await unpack(j) };
  })();
  cache.set(k, p);
  p.catch(() => cache.delete(k));
  const a = [...cache.keys()].filter(x => x.startsWith('armor'));
  if (a.length > 5)
    for (const x of a.slice(0, a.length - 5))
      if (x !== 'armor' + S.armor && x !== k) {
        cache.get(x).then(v => v.g.dispose());
        cache.delete(x);
      }
  return p;
}
const on = {};
function skinned(g, m) {
  const o = new T.SkinnedMesh(g, m);
  o.frustumCulled = false;
  o.castShadow = o.receiveShadow = true;
  root.add(o);
  o.bind(skel, new T.Matrix4());
  return o;
}
const ringG = new T.Group();
let ringM;
async function equip(c, i, quiet) {
  S[c] = i;
  save();
  const tk = (on[c + 'T'] = (on[c + 'T'] || 0) + 1);
  if (c === 'cape') {
    cape.set(i);
    quiet || sfx.cloth();
    return;
  }
  if (c === 'ring') {
    ringG.clear();
    const r = RINGS[i],
      e = EL[r.e],
      t = r.t,
      M = (c, q = 0.3) => new T.MeshStandardMaterial({ color: c, metalness: 1, roughness: q }),
      metal = M(['#6b4a30', '#85888b', '#b88c3c', '#33343a', '#cfae58'][t], [0.5, 0.36, 0.3, 0.34, 0.24][t]),
      dark = M('#2a2624', 0.5);
    const gem = (ringM = new T.MeshStandardMaterial({
        color: e.a,
        emissive: e.a,
        emissiveIntensity: 0.28,
        roughness: 0.1,
        metalness: 0.45,
        flatShading: true,
      })),
      add = (g, m, x = 0, y = 0, z = 0) => {
        const o = new T.Mesh(g, m);
        o.position.set(x, y, z);
        ringG.add(o);
        return o;
      },
      TO = (R, q, y = 0, m = metal, n = 6) => add(new T.TorusGeometry(R, q, n, 30).rotateX(Math.PI / 2), m, 0, y),
      S = (R, h, a, m = metal, w = 0.0017) => {
        const o = add(new T.ConeGeometry(w, h, 5), m, Math.sin(a) * R, 0, Math.cos(a) * R);
        o.quaternion.setFromUnitVectors(V(0, 1, 0), V(Math.sin(a), 0, Math.cos(a)));
        return o;
      };
    if (t === 0) TO(0.0128, 0.0022);
    if (t === 1) {
      const P = [];
      for (let k = 0; k <= 80; k++) {
        const a = (k / 80) * 6.283,
          b = a * 9;
        P.push(
          V(
            Math.sin(a) * (0.013 + 0.0011 * Math.cos(b)),
            0.0013 * Math.sin(b),
            Math.cos(a) * (0.013 + 0.0011 * Math.cos(b)),
          ),
        );
      }
      for (const f of [0, Math.PI]) {
        const g = new T.TubeGeometry(
          new T.CatmullRomCurve3(
            P.map((p, k) => {
              const a = (k / 80) * 6.283,
                b = a * 9 + f;
              return V(
                Math.sin(a) * (0.013 + 0.0011 * Math.cos(b)),
                0.0013 * Math.sin(b),
                Math.cos(a) * (0.013 + 0.0011 * Math.cos(b)),
              );
            }),
          ),
          90,
          0.0012,
          5,
        );
        add(g, f ? dark : metal);
      }
    }
    if (t === 2) {
      TO(0.0128, 0.0016, 0.0024);
      TO(0.0128, 0.0016, -0.0024);
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * 6.283;
        add(new T.CylinderGeometry(0.0007, 0.0007, 0.005, 4), dark, Math.sin(a) * 0.0128, 0, Math.cos(a) * 0.0128);
      }
    }
    if (t === 3) {
      TO(0.013, 0.0026, 0, metal, 4);
      for (let k = 2; k < 13; k++) S(0.0145, 0.0055, (k / 15) * 6.283 + 0.2);
    }
    if (t === 4) {
      TO(0.013, 0.003, 0, metal, 8);
      TO(0.0146, 0.0009, 0.0026);
      TO(0.0146, 0.0009, -0.0026);
      for (const s of [-1, 1])
        for (let k = 1; k < 4; k++)
          add(
            new T.OctahedronGeometry(0.0021 - 0.0003 * k),
            gem,
            Math.sin(s * k * 0.42) * 0.0166,
            0,
            Math.cos(s * k * 0.42) * 0.0166,
          );
    }
    const z = 0.0052 + 0.0011 * t,
      G = [
        () => new T.ConeGeometry(z * 0.8, z * 1.9, 5).rotateX(Math.PI / 2),
        () => new T.CylinderGeometry(z * 0.25, z * 0.62, z * 1.7, 6).rotateX(Math.PI / 2),
        () => new T.OctahedronGeometry(z * 1.0).scale(0.62, 1.3, 0.8),
        () => new T.IcosahedronGeometry(z * 0.85, 1),
        () => new T.TetrahedronGeometry(z * 1.15).rotateX(0.6),
        () => new T.BoxGeometry(z * 1.15, z * 1.15, z * 1.15).rotateX(0.8).rotateY(0.8),
      ][r.e]();
    add(new T.CylinderGeometry(z * 0.95, z * 0.7, 0.0022, 10).rotateX(Math.PI / 2), metal, 0, 0, 0.015);
    add(G, gem, 0, 0, 0.0168 + z * 0.45);
    for (let k = 0; k < 3 + t; k++) {
      const a = (k / (3 + t)) * 6.283 + 0.5,
        o = add(
          new T.ConeGeometry(0.0011, z * 1.5, 4),
          metal,
          Math.cos(a) * z * 0.85,
          Math.sin(a) * z * 0.85,
          0.0165 + z * 0.35,
        );
      o.quaternion.setFromUnitVectors(V(0, 1, 0), V(-Math.cos(a) * 0.35, -Math.sin(a) * 0.35, 1).normalize());
    }
    quiet || sfx.equip();
    return;
  }
  load(1);
  let v;
  try {
    v = await get(c + i);
  } catch (e) {
    load(-1);
    toast('That piece did not load. Tap it again.');
    return;
  }
  load(-1);
  if (tk !== on[c + 'T']) return;
  const m = forge(v.j);
  let o;
  if (v.j.sk) o = skinned(v.g, m);
  else {
    if (c === 'sword' && !v.g.userData.fat) {
      v.g.userData.fat = 1;
      fatGrip(v.g);
    }
    o = new T.Mesh(v.g, m);
    o.castShadow = o.receiveShadow = true;
    o.frustumCulled = false;
    (c === 'sword' ? handR : shieldN).add(o);
  }
  if (on[c]) {
    on[c].removeFromParent();
    on[c].material.dispose();
  }
  on[c] = o;
  if (c === 'shield') body.mountShield(v.j);
  if (c === 'helm') ((on.head.visible = true), (on.face = v.j.face));
  quiet || sfx.equip();
}
let ld = 0;
const load = d => {
  ld += d;
  $('#spin').classList.toggle('on', ld > 0);
};
const toast = t => {
  const e = $('#toast');
  e.textContent = t;
  e.className = 'on';
  clearTimeout(toast.t);
  toast.t = setTimeout(() => (e.className = ''), 1900);
};
// ---------- training dummy
const dum = new T.Group();
async function dummy() {
  const w = forge({ c: ['#777', '#777', '#33211a', '#777', '#777', '#4a3726', '#000'], rust: 0, grime: 0.7, wood: 1 });
  const bx = [
    new T.CylinderGeometry(0.07, 0.09, 1.5, 10).translate(0, 0.75, 0),
    new T.CylinderGeometry(0.045, 0.045, 1.1, 8).rotateZ(Math.PI / 2).translate(0, 1.28, 0),
    new T.CylinderGeometry(0.23, 0.19, 0.62, 14).translate(0, 1.13, 0),
  ];
  const m = new T.Mesh(stoneGeo(bx), w);
  m.castShadow = true;
  dum.add(m);
  dum.position.set(0.15, 0, 5.2);
  sc.add(dum);
  dum.visible = false;
  const v = await get('helm5');
  const h = new T.Mesh(v.g.clone().deleteAttribute('skinIndex').deleteAttribute('skinWeight'), forge(v.j));
  h.position.y = -0.1;
  h.rotation.y = Math.PI;
  h.castShadow = true;
  h.position.z = 0.06;
  dum.add(h);
}
// ---------- camera
let tab = 'armor',
  yaw = -0.28,
  pit = 0.04,
  zoom = 1,
  cst = 0,
  cy = -0.28,
  cp = 0.04,
  cz = 1;
const cpos = V(0, 1.2, 5),
  ctg = V(0, 1, 0);
const VW = {
  armor: [0.97, 2.62, 0],
  helm: [1.76, 0.82, 0],
  sword: [1.08, 2.5, 0],
  shield: [1.1, 2.45, 0],
  cape: [0.95, 2.75, Math.PI],
  ring: [1.1, 2.5, 0],
};
function camera(dt) {
  const v = VW[tab];
  let d, t;
  const k = 1 - Math.exp(-dt * 6);
  cy += (yaw - cy) * k;
  cp += (pit - cp) * k;
  cz += (zoom - cz) * k;
  const asp = port ? 1 : 0.82;
  const f = port ? Math.max(1, 0.5 / (W / H)) : 1;
  if (cst > 0) {
    t = V(0.25, 1.25, 3.1);
    d = V(-2.3, 2.15, -2.6);
    if (port) {
      d.set(-1.9, 2.5, -3.9);
      t.set(0.25, 1.35, 3.6);
    }
  } else {
    const y =
      tab === 'helm' || zoom < 0.6 ? lerp(v[0], tab === 'helm' ? v[0] : 1.35, clamp((0.9 - cz) * 2, 0, 1)) : v[0];
    let hx = 0,
      hy = 0,
      hz = 0;
    if (tab === 'helm') {
      const h = V().setFromMatrixPosition(bones.head.matrixWorld);
      hx = h.x;
      hz = h.z;
      hy = h.y - 1.703;
    } else if (S.pose === 3 || (S.pose === 1 && !port)) hy = 0.1;
    t = V(hx, y + hy, hz);
    const R =
      v[1] *
      cz *
      (port ? lerp(1.78, 2.55, camera.o ?? 1) : 1.55) *
      f *
      asp *
      (S.pose === 1 && tab !== 'helm' ? (port ? 1.28 : 1) : 1) *
      (S.pose === 3 && tab !== 'helm' ? 1.12 : 1);
    d = V(Math.sin(cy) * Math.cos(cp), Math.sin(cp), Math.cos(cy) * Math.cos(cp))
      .multiplyScalar(R)
      .add(t);
    d.y = Math.max(0.06, d.y);
  }
  cpos.lerp(d, k);
  ctg.lerp(t, k);
  cam.position.copy(cpos);
  if (mag.shake > 0.01) {
    const s = mag.shake * 0.06;
    cam.position.add(V((Math.random() - 0.5) * s, (Math.random() - 0.5) * s, (Math.random() - 0.5) * s));
  }
  cam.lookAt(ctg);
  for (const [m, s] of half) m.visible = !(cam.position.z * s > 1.2);
  const sh = open && !cst ? 1 : 0;
  camera.o = (camera.o ?? sh) + (sh - (camera.o ?? sh)) * k;
  cam.fov = cst ? (port ? 58 : 44) : 34;
  const pan = $('#pan').getBoundingClientRect();
  cam.setViewOffset(W, H, port ? 0 : camera.o * W * 0.2, port ? camera.o * (pan.height * 0.5 - 14) : 0, W, H);
  cam.updateProjectionMatrix();
  mag.pts.material.uniforms.h.value = (H * dpr) / (2 * Math.tan((cam.fov * Math.PI) / 360));
}
// ---------- casting
let chg = -1,
  cT = 0,
  back = 0;
const palm = () => {
  bones.lha.updateWorldMatrix(true, false);
  const f = V().setFromMatrixPosition(bones.lf31.matrixWorld),
    h = V().setFromMatrixPosition(bones.lha.matrixWorld);
  return f.lerp(h, 0.35).add(V(0, 0.02, 0.13));
};
function castDown() {
  snd.start();
  if (chg >= 0 || (cst && cT > 0 && cT < 0.5)) return;
  back = cst ? back : S.pose;
  setPose(4);
  cst = 1;
  chg = 0;
  cT = 0;
  dum.visible = true;
  mag.begin(RINGS[S.ring]);
  document.body.classList.add('cast');
  clearTimeout(castDown.t);
}
function castUp() {
  if (chg < 0) return;
  const r = RINGS[S.ring];
  if (chg < 0.28) {
    chg = Math.max(chg, 0.001);
    castUp.q = 1;
    return;
  }
  castUp.q = 0;
  sfx.hum(-1);
  mag.release(palm(), dum.position.clone().setY(0));
  chg = -1;
  cT = 0.01;
  clearTimeout(castDown.t);
  castDown.t = setTimeout(() => {
    if (chg >= 0) return;
    cst = 0;
    cT = 0;
    dum.visible = false;
    document.body.classList.remove('cast');
    setPose(back);
    draw();
  }, [2200, 2400, 2700, 4600, 5200][r.t]);
}
// ---------- loop
let last = 0,
  TT = 0,
  acc = 0,
  fr = 0,
  stop = false;
function step(dt) {
  TT += dt;
  if (cT) cT += dt;
  shared.glow.value = 0.85 + 0.25 * Math.sin(TT * 2.1);
  animate(dt, TT);
  cape.show(true);
  cape.update(dt);
  const hid = S.pose === 4;
  shieldN.visible = !hid;
  if (body.arme) body.arme.visible = !hid;
  if (chg >= 0) {
    const r = RINGS[S.ring];
    chg = Math.min(1, chg + dt / r.time);
    mag.charge(dt, chg, palm(), V());
    sfx.hum(chg, r.e);
    $('#cast i').style.width = chg * 100 + '%';
    if (castUp.q) castUp();
  } else $('#cast i').style.width = 0;
  if (ringM) ringM.emissiveIntensity = 0.35 + Math.sin(TT * 3) * 0.15 + (chg > 0 ? chg * 8 : 0);
  mag.update(dt);
  for (const m of mist) {
    m.position.x = m.userData.x + Math.sin(TT * m.userData.s + m.userData.p) * 1.1;
  }
  camera(dt);
  grade.uniforms.t.value = TT % 7;
  grade.uniforms.f.value = mag.flash * 0.55;
}
function frame(n) {
  if (stop) return;
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (n - last) / 1000 || 0.016);
  const raw = (n - last) / 1000;
  last = n;
  step(dt);
  render();
  if (!document.hidden && raw < 0.5) {
    acc += raw;
    if (++fr >= 70) {
      const a = acc / fr;
      acc = fr = 0;
      if (a > 1 / 38) {
        if (dpr > 1.3) {
          dpr -= 0.25;
          size();
        } else if (fxOn && a > 1 / 30) {
          fxOn = false;
        } else if (a > 1 / 24 && key.shadow.mapSize.x > 1024) {
          key.shadow.mapSize.set(1024, 1024);
          key.shadow.map?.dispose();
          key.shadow.map = null;
        } else if (dpr > 1) {
          dpr = 1;
          size();
        }
      }
    }
  }
}
const render = () => (fxOn ? comp.render() : gl.render(sc, cam));
// ---------- interface
const pts = new Map();
let pd = 0;
const cvs = $('#gl');
cvs.addEventListener('pointerdown', e => {
  snd.start();
  cvs.setPointerCapture(e.pointerId);
  pts.set(e.pointerId, [e.clientX, e.clientY]);
  pd = 0;
});
cvs.addEventListener('pointermove', e => {
  const p = pts.get(e.pointerId);
  if (!p) return;
  if (pts.size === 1) {
    yaw -= (e.clientX - p[0]) * 0.009;
    pit = clamp(pit + (e.clientY - p[1]) * 0.005, -0.28, 0.75);
  }
  pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pts.size === 2) {
    const [a, b] = [...pts.values()],
      d = Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (pd) zoom = clamp((zoom * pd) / d, 0.32, 1.5);
    pd = d;
  }
});
for (const n of ['pointerup', 'pointercancel'])
  cvs.addEventListener(n, e => {
    pts.delete(e.pointerId);
    pd = 0;
  });
cvs.addEventListener(
  'wheel',
  e => {
    e.preventDefault();
    zoom = clamp(zoom * (1 + e.deltaY * 0.001), 0.32, 1.5);
  },
  { passive: false },
);
const nameOf = (c, i) => (c === 'cape' ? CAPES[i].n : c === 'ring' ? RINGS[i].n : IDX[c][i]);
const tier = i => (i < 10 ? 'Grim steel' : i < 20 ? 'Black iron' : 'Gilded');
const sub = (c, i) => (c === 'ring' ? `${RINGS[i].d}. Charges in\u00a0${RINGS[i].time}\u00a0sec` : tier(i));
function tabs() {
  $('#tabs').innerHTML = CAT.map(
    ([k, n]) => `<button role="tab" aria-selected="${k === tab}" data-t="${k}">${n}</button>`,
  ).join('');
}
function grid() {
  $('#grid').innerHTML = [...Array(30)]
    .map(
      (_, i) =>
        `<button class="it" data-i="${i}" aria-label="${nameOf(tab, i).replace(/"/g, '')}" style="background-image:url(d/th_${tab}.webp);background-position:${((i % 10) / 9) * 100}% ${(Math.floor(i / 10) / 2) * 100}%"></button>`,
    )
    .join('');
}
function draw() {
  const i = S[tab],
    k = tab + i;
  $('#nm').textContent = nameOf(tab, i);
  $('#sb').textContent = sub(tab, i);
  $('#no').textContent = `${i + 1} of 30`;
  const f = S.flag[k];
  $('#flag').classList.toggle('on', !!f);
  $('#flag span').textContent = f ? 'Flagged' : 'Flag';
  for (const b of $('#grid').children) {
    const n = +b.dataset.i;
    b.classList.toggle('on', n === i);
    b.classList.toggle('fl', !!S.flag[tab + n]);
  }
  const n = Object.values(S.flag).filter(Boolean).length;
  $('#rev').textContent = n ? `Review (${n})` : 'Review';
  $('#cast').hidden = tab !== 'ring';
  document.querySelectorAll('#pose button').forEach((b, q) => b.setAttribute('aria-pressed', q === S.pose));
}
$('#tabs').onclick = e => {
  const t = e.target.dataset.t;
  if (!t) return;
  tab = t;
  zoom = 1;
  yaw = t === 'cape' ? Math.PI - 0.35 : t === 'shield' ? 0.25 : t === 'sword' ? -0.45 : -0.28;
  pit = 0.04;
  cy = ((((cy + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;
  tabs();
  grid();
  draw();
  $('#grid').scrollTop = 0;
  $('#grid .on')?.scrollIntoView({ block: 'nearest' });
  $('#tabs [aria-selected=true]').scrollIntoView({ inline: 'center', block: 'nearest' });
};
$('#grid').onclick = e => {
  const b = e.target.closest('.it');
  if (!b) return;
  snd.start();
  equip(tab, +b.dataset.i);
  draw();
};
$('#pose').innerHTML = ['Stand', 'T-pose', 'Guard', 'Strike', 'Cast']
  .map((n, i) => `<button data-p="${i}">${n}</button>`)
  .join('');
$('#pose').onclick = e => {
  const p = e.target.dataset.p;
  if (p === undefined || cst) return;
  setPose(+p);
  save();
  draw();
};
$('#rnd').onclick = () => {
  snd.start();
  for (const [c] of CAT) equip(c, Math.floor(Math.random() * 30), c !== 'armor');
  draw();
};
$('#hide').onclick = () => {
  open = !open;
  document.body.classList.toggle('closed', !open);
  $('#hide').textContent = open ? 'Hide panel' : 'Show panel';
};
$('#snd').onclick = e => {
  snd.start();
  e.target.textContent = snd.toggle() ? 'Sound on' : 'Sound off';
};
$('#flag').onclick = () => {
  const k = tab + S[tab];
  if (S.flag[k]) {
    delete S.flag[k];
    save();
    draw();
    return;
  }
  $('#note').value = '';
  $('#fl h2').textContent = nameOf(tab, S[tab]);
  $('#fl').showModal();
};
$('#fs').onclick = () => {
  S.flag[tab + S[tab]] = $('#note').value.trim() || 'Needs work';
  save();
  $('#fl').close();
  draw();
  toast('Flagged');
};
$('#fc').onclick = () => $('#fl').close();
const text = () => {
  const L = Object.entries(S.flag).map(([k, v]) => {
    const c = k.replace(/\d+$/, ''),
      i = +k.slice(c.length);
    return `- ${CAT.find(x => x[0] === c)[1]} ${i + 1}, ${nameOf(c, i)}: ${v}`;
  });
  return `Cinderhold armory review\nMy favorite build: ${CAT.map(([c]) => nameOf(c, S[c])).join(', ')}\n${L.length ? 'Change these:\n' + L.join('\n') : 'Nothing flagged.'}`;
};
$('#rev').onclick = () => {
  $('#rt').textContent = text();
  $('#rv').showModal();
};
$('#rc').onclick = async () => {
  try {
    await navigator.clipboard.writeText(text());
    toast('Copied. Paste it in the chat.');
  } catch (e) {
    const r = document.createRange();
    r.selectNodeContents($('#rt'));
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    toast('Select and copy the text');
  }
  $('#rv').close();
};
$('#rx').onclick = () => $('#rv').close();
const cb = $('#cast');
cb.addEventListener('pointerdown', e => {
  try {
    cb.setPointerCapture(e.pointerId);
  } catch (_) {}
  castDown();
});
for (const n of ['pointerup', 'pointercancel']) cb.addEventListener(n, castUp);
cb.addEventListener('keydown', e => {
  if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) castDown();
});
cb.addEventListener('keyup', castUp);
document.addEventListener('contextmenu', e => e.preventDefault());
window.__f = {
  T,
  ringG,
  EL2: EL,
  sc,
  cam,
  gl,
  comp,
  step: (n = 1, d = 1 / 60) => {
    for (let i = 0; i < n; i++) step(d);
  },
  render: () => render(),
  S,
  equip,
  setPose,
  stop() {
    stop = true;
  },
  get mode() {
    return ready;
  },
  on,
  get bones() {
    return bones;
  },
  get root() {
    return root;
  },
  setTab(t) {
    document.querySelector(`[data-t=${t}]`).click();
  },
  view(a, b, z) {
    yaw = cy = a;
    pit = cp = b;
    zoom = cz = z;
    for (let i = 0; i < 60; i++) camera(0.1);
  },
  castDown,
  castUp,
  palm,
  mag: () => mag,
  cape: () => cape,
  get,
  forge,
  RINGS,
  EL,
  CAPES,
  key,
  fill,
  size,
  fx(v) {
    fxOn = v;
  },
  fog(v) {
    sc.fog.density = v ? 0.042 : 0;
  },
  mist,
};
let ready = false;
(async () => {
  try {
    size();
    env();
    const [r, ix] = await Promise.all([
      fetch('d/rig.json').then(r => r.json()),
      fetch('d/index.json').then(r => r.json()),
      loadTex().then(t => (tex0 = t)),
    ]);
    IDX = ix;
    $('#load i').style.width = '35%';
    hall();
    makeRig(r);
    mag = new Magic(sc, sfx);
    cape = new Cape(sc, tex0, bones);
    const hd = await get('head');
    on.head = skinned(hd.g, forge(hd.j, { ex: 8, skin: 1 }));
    bones.lf31.add(ringG);
    const a = bones.lf31,
      b = bones.lf32.position;
    ringG.position.copy(b).multiplyScalar(0.5);
    ringG.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().normalize());
    ringG.rotateY(0);
    {
      const d = b.clone().normalize(),
        dn = V(...[0.61, 0.78, 0.13]),
        z = dn.sub(d.clone().multiplyScalar(dn.dot(d))).normalize(),
        x = new T.Vector3().crossVectors(d, z);
      ringG.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, d, z));
    }
    $('#load i').style.width = '50%';
    let n = 0;
    await Promise.all(
      CAT.map(async ([c]) => {
        await equip(c, S[c], true);
        $('#load i').style.width = 50 + 8 * ++n + '%';
      }),
    );
    await dummy();
    tabs();
    grid();
    draw();
    for (let i = 0; i < 40; i++) camera(0.1);
    $('#load').remove();
    ready = true;
    requestAnimationFrame(frame);
  } catch (e) {
    console.error(e);
    $('#load p').textContent = 'This device could not start the 3D view. Close other tabs and reload.';
  }
})();
let tex0;
