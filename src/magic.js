import * as T from 'three';
import { V, glowTex } from './kit.js';
export const EL = [
  { k: 'ember', a: '#ff6a1c', b: '#ffd27a', d: '#5a1204' },
  { k: 'frost', a: '#58c8ff', b: '#e6fbff', d: '#0c3a5a' },
  { k: 'storm', a: '#7f9cff', b: '#f2f6ff', d: '#1a1c5a' },
  { k: 'dawn', a: '#ffcf6a', b: '#fffbe8', d: '#5a3a0c' },
  { k: 'blood', a: '#ff1f3a', b: '#ff9a9a', d: '#3a0208' },
  { k: 'void', a: '#a050ff', b: '#f0d8ff', d: '#14032a' },
];
const N = [
  ['Coal Band', 'Rime Loop', 'Copper Coil', 'Votive Ring', 'Leech Ring', 'Hollow Band'],
  ['Cinder Signet', 'Icicle Signet', 'Thunder Signet', 'Pilgrim Signet', 'Thorn Signet', 'Whisper Signet'],
  [
    'Ring of Pyres',
    'Ring of Winter Graves',
    'Ring of the Gale',
    'Ring of Pillars',
    'Ring of Impalers',
    'Ring of Open Graves',
  ],
  ['Wrath of Karth', 'Breath of the Marsh', 'Crown of Storms', 'Choir of Ode', 'The Red Rain', 'The Starless Eye'],
  ['Sunfall', 'The Last Winter', "Heaven's Verdict", 'Daybreak', 'Heart of the Tyrant', 'The Unmaking'],
];
const S = [
  [
    'Hurls a fireball',
    'Looses an ice shard',
    'Throws a lightning bolt',
    'Sends a mote of light',
    'Fires a blood dart',
    'Casts a shadow orb',
  ],
  [
    'Five homing embers',
    'Five seeking icicles',
    'Five chained bolts',
    'Five rays of light',
    'Five barbed thorns',
    'Five hungry shades',
  ],
  [
    'Fire erupts along the ground',
    'Ice spikes race to the target',
    'Lightning walks forward',
    'Pillars of light rise in a line',
    'Blood spears burst upward',
    'Rifts tear open in a line',
  ],
  [
    'A rain of fire',
    'A hailstorm of ice spears',
    'A thunderstorm',
    'A hail of holy lances',
    'A downpour of blood blades',
    'A swarm of falling stars',
  ],
  [
    'A falling sun crushes the field',
    'A glacier erupts and shatters',
    'A pillar of endless lightning',
    'A sunrise burns everything away',
    'A blood moon detonates',
    'A black hole devours the target',
  ],
];
export const RINGS = [];
for (let t = 0; t < 5; t++)
  for (let e = 0; e < 6; e++) RINGS.push({ n: N[t][e], d: S[t][e], t, e, time: [0.7, 1.1, 1.6, 2.2, 3][t] });
const R = Math.random,
  add = o => ({ blending: T.AdditiveBlending, transparent: true, depthWrite: false, ...o });
const NOI = `float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}float fb(vec3 p){return n3(p)*.55+n3(p*2.1)*.3+n3(p*4.3)*.15;}`;
function sigil(tier, seed) {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const x = c.getContext('2d');
  x.translate(256, 256);
  x.strokeStyle = x.fillStyle = '#fff';
  let s = seed * 77 + 13;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const ci = (a, w) => {
    x.lineWidth = w;
    x.beginPath();
    x.arc(0, 0, a, 0, 7);
    x.stroke();
  };
  ci(244, 5);
  ci(212, 2);
  ci(120, 3);
  const n = [3, 4, 5, 6, 8][tier],
    st = n > 4 ? 2 : 1;
  for (const k of n === 6 ? [0, 1] : [0]) {
    x.lineWidth = 4;
    x.beginPath();
    for (let i = 0; i <= n; i++) {
      const a = ((i * st + k) / n) * 6.283 - 1.57;
      x[i ? 'lineTo' : 'moveTo'](Math.cos(a) * 212, Math.sin(a) * 212);
    }
    x.stroke();
  }
  for (let i = 0; i < n * 4; i++) {
    x.save();
    x.rotate((i / (n * 4)) * 6.283);
    x.translate(0, -228);
    x.lineWidth = 3;
    x.beginPath();
    for (let k = 0; k < 3; k++) {
      x.moveTo((r() - 0.5) * 18, (r() - 0.5) * 20);
      x.lineTo((r() - 0.5) * 18, (r() - 0.5) * 20);
    }
    x.stroke();
    x.restore();
  }
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283 - 1.57;
    x.beginPath();
    x.arc(Math.cos(a) * 166, Math.sin(a) * 166, 18, 0, 7);
    x.lineWidth = 3;
    x.stroke();
  }
  return new T.CanvasTexture(c);
}
export class Magic {
  constructor(scene, sfx) {
    this.s = scene;
    this.sfx = sfx;
    this.live = [];
    const n = (this.n = 900);
    this.P = [...Array(n)].map(() => ({ l: 0, p: V(), v: V() }));
    this.i = 0;
    const g = (this.g = new T.BufferGeometry());
    for (const [k, z] of [
      ['position', 3],
      ['color', 3],
      ['size', 1],
    ])
      g.setAttribute(k, new T.BufferAttribute(new Float32Array(n * z), z).setUsage(T.DynamicDrawUsage));
    this.pts = new T.Points(
      g,
      new T.ShaderMaterial(
        add({
          uniforms: { m: { value: glowTex }, h: { value: 600 } },
          vertexShader:
            'attribute float size;attribute vec3 color;varying vec3 c;uniform float h;void main(){c=color;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=size*h/max(.1,-p.z);}',
          fragmentShader:
            'uniform sampler2D m;varying vec3 c;void main(){gl_FragColor=vec4(c*pow(texture2D(m,gl_PointCoord).r,1.5),1.);}',
        }),
      ),
    );
    this.pts.frustumCulled = false;
    scene.add(this.pts);
    this.light = new T.PointLight('#fff', 0, 9, 1.6);
    scene.add(this.light);
    this.shake = 0;
    this.flash = 0;
    this.lv = 0;
    this.z = 1;
    this.b = 1;
  }
  puff(p, v, col, size, life, grav = 0, drag = 0) {
    const q = this.P[(this.i = (this.i + 1) % this.n)];
    q.p.copy(p);
    q.v.copy(v);
    q.l = q.m = life;
    q.s = size * this.z;
    q.g = grav;
    q.k = drag;
    q.c = col;
    q.to = null;
    return q;
  }
  burst(p, n, c, sp, size = 0.12, life = 0.7, g = 2, up = 0.2) {
    for (let i = 0; i < n; i++)
      this.puff(
        p,
        V(R() - 0.5, R() - 0.5 + up, R() - 0.5)
          .normalize()
          .multiplyScalar(sp * (0.3 + R())),
        i % 3 ? c.a : c.b,
        size * (0.4 + R()),
        life * (0.5 + R() * 0.7),
        g,
        1.5,
      );
  }
  fx(dur, up, end) {
    const f = { t: 0, d: dur, up, end, o: new T.Group() };
    this.s.add(f.o);
    this.live.push(f);
    return f;
  }
  orb(c, dark) {
    return new T.Mesh(
      new T.SphereGeometry(1, 28, 18),
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: !!dark,
        blending: dark ? T.NormalBlending : T.AdditiveBlending,
        uniforms: {
          a: { value: new T.Color(c.a) },
          b: { value: new T.Color(c.b) },
          t: { value: 0 },
          k: { value: 1 },
          dk: { value: dark ? 1 : 0 },
        },
        vertexShader:
          'varying vec3 n,p,w;void main(){p=position;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);w=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',
        fragmentShader:
          NOI +
          'varying vec3 n,p,w;uniform vec3 a,b;uniform float t,k,dk;void main(){float f=1.-abs(dot(normalize(n),w));if(!(f<2.))discard;float q=fb(p*3.2+vec3(0,-t*1.6,t*.5));vec3 c=mix(a,b,smoothstep(.45,.75,q)*1.0)*(1.2+q*2.2);if(dk>.5){float r=smoothstep(.45,1.,f);gl_FragColor=vec4(mix(vec3(0.),c*2.4,r*r),k);}else gl_FragColor=vec4(c*k*(1.1-f*.7),1.);}',
      }),
    );
  }
  beam(c, r) {
    return new T.Mesh(
      new T.CylinderGeometry(1, 1, 1, 24, 1, true).translate(0, 0.5, 0),
      new T.ShaderMaterial(
        add({
          side: T.DoubleSide,
          uniforms: {
            a: { value: new T.Color(c.a) },
            b: { value: new T.Color(c.b) },
            t: { value: 0 },
            k: { value: 1 },
          },
          vertexShader:
            'varying vec2 u;varying float f;void main(){u=uv;vec3 n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);f=abs(dot(n,normalize(-q.xyz)));gl_Position=projectionMatrix*q;}',
          fragmentShader:
            NOI +
            'varying vec2 u;varying float f;uniform vec3 a,b;uniform float t,k;void main(){float q=fb(vec3(u.x*9.,u.y*5.-t*5.,t));float m=pow(max(f,1e-4),1.6)*(.5+q);if(!(m<50.))discard;gl_FragColor=vec4(mix(a,b,f*f)*m*k*1.5*(1.-smoothstep(.7,1.,u.y)),1.);}',
        }),
      ),
    );
  }
  ring(c) {
    return new T.Mesh(
      new T.PlaneGeometry(2, 2).rotateX(-Math.PI / 2),
      new T.ShaderMaterial(
        add({
          side: T.DoubleSide,
          uniforms: { a: { value: new T.Color(c.a) }, k: { value: 1 } },
          vertexShader:
            'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
          fragmentShader:
            'varying vec2 u;uniform vec3 a;uniform float k;void main(){float r=length(u);float m=smoothstep(.55,.96,r)*(1.-smoothstep(.96,1.,r));gl_FragColor=vec4(a*m*k*2.4,1.);}',
        }),
      ),
    );
  }
  shock(p, c, r, d = 0.7) {
    const f = this.fx(d, (t, k) => {
      m.scale.setScalar(0.2 + r * (1 - (1 - k) ** 2.4));
      m.material.uniforms.k.value = (1 - k) ** 1.5;
    });
    const m = this.ring(c);
    f.o.add(m);
    m.position.copy(p).setY(0.03);
  }
  bolt(a, b, c, w = 0.02, d = 0.18, j = 0.16) {
    const f = this.fx(d, (t, k) => {
      if (f.n !== Math.floor(t * 28)) {
        f.n = Math.floor(t * 28);
        f.o.clear();
        for (let q = 0; q < 2; q++) {
          const P = [],
            n = 13;
          for (let i = 0; i <= n; i++) {
            const u = i / n,
              o = Math.sin(u * Math.PI) * j * a.distanceTo(b) * 0.28;
            P.push(
              a
                .clone()
                .lerp(b, u)
                .add(V((R() - 0.5) * o * 2, (R() - 0.5) * o * 2, (R() - 0.5) * o * 2)),
            );
          }
          const g = new T.TubeGeometry(new T.CatmullRomCurve3(P, false, 'catmullrom', 0.02), 26, w * (q ? 0.5 : 1), 4);
          f.o.add(
            new T.Mesh(g, new T.MeshBasicMaterial(add({ color: new T.Color(q ? c.a : c.b).multiplyScalar(2.6) }))),
          );
        }
      }
      f.o.children.forEach(m => (m.material.opacity = 1 - k * k));
    });
  }
  spike(p, c, h, r, e, delay = 0, life = 1.2, tilt = 0.25) {
    const g = new T.ConeGeometry(r, h, e === 4 ? 7 : 5, 5).translate(0, h / 2, 0),
      P = g.attributes.position;
    for (let i = 0; i < P.count; i++) {
      const y = P.getY(i) / h;
      P.setX(i, P.getX(i) * (1 + (R() - 0.5) * 0.3) + (e === 4 ? Math.sin(y * 2.2) * 0.16 * h : 0));
      P.setZ(i, P.getZ(i) * (1 + (R() - 0.5) * 0.3));
    }
    g.computeVertexNormals();
    const m = new T.Mesh(
      g,
      new T.MeshStandardMaterial({
        color: e === 1 ? '#9fd8f0' : e === 4 ? '#4a0410' : c.d,
        emissive: c.a,
        emissiveIntensity: e === 1 ? 0.35 : 0.6,
        roughness: 0.12,
        metalness: 0.1,
        flatShading: true,
        transparent: true,
      }),
    );
    const f = this.fx(life + delay, t => {
      const u = t - delay;
      m.visible = u > 0;
      if (u > 0) {
        if (!f.hit) {
          f.hit = 1;
          this.burst(p.clone().setY(0.1), 7, c, 2.2, 0.12, 0.5, 4, 0.6);
        }
        const q = Math.min(1, u / 0.1);
        m.scale.set(q, 1 - (1 - q) ** 3, q);
        m.material.opacity = Math.min(1, (life - u) * 4);
        m.material.emissiveIntensity = 0.35 + 1.6 * Math.max(0, 1 - u * 4);
      }
    });
    m.rotation.set((R() - 0.5) * tilt * 2, R() * 6, (R() - 0.5) * tilt * 2);
    m.position.copy(p).setY(-0.05);
    m.castShadow = true;
    f.o.add(m);
  }
  column(p, c, h, r, e, delay = 0, life = 1) {
    const m = this.beam(c),
      f = this.fx(life + delay, t => {
        const u = t - delay;
        m.visible = u > 0;
        if (u > 0) {
          if (!f.hit) {
            f.hit = 1;
            this.burst(p.clone().setY(0.1), e === 0 ? 20 : 8, c, e === 0 ? 3.5 : 2, 0.2, 0.6, -1, 1);
            this.shake = Math.max(this.shake, 0.12);
          }
          if (e === 0 && R() < 0.7)
            this.puff(
              p.clone().add(V((R() - 0.5) * r, R() * 0.4, (R() - 0.5) * r)),
              V((R() - 0.5) * 0.6, 2.5 + R() * 3, (R() - 0.5) * 0.6),
              R() < 0.5 ? c.a : c.b,
              0.35 + R() * 0.3,
              0.5,
              -1,
              0,
            );
          const k = Math.max(0, 1 - u / life),
            q = Math.min(1, u / 0.12);
          m.scale.set(r * (0.5 + 0.5 * k), Math.max(0.001, h * q), r * (0.5 + 0.5 * k));
          m.material.uniforms.k.value = k * k * 1.6 * this.b;
          m.material.uniforms.t.value = t;
        }
      });
    m.position.copy(p).setY(0);
    f.o.add(m);
  }
  impact(p, c, e, s = 1) {
    this.burst(p, Math.round(34 * s), c, 4 * s, 0.16 * s, 0.7);
    this.shock(p, c, 1.3 * s);
    this.shake = Math.max(this.shake, 0.16 * s);
    this.flashAt(p, c, 26 * s);
    this.sfx.boom(s, e);
    if (e === 2)
      for (let i = 0; i < 4; i++)
        this.bolt(
          p,
          p.clone().add(V((R() - 0.5) * 1.8 * s, (R() - 0.3) * 1.4 * s, (R() - 0.5) * 1.8 * s)),
          c,
          0.012,
          0.22,
        );
    if (e === 1)
      for (let i = 0; i < 5 * s; i++)
        this.spike(
          p.clone().add(V((R() - 0.5) * 0.7 * s, 0, (R() - 0.5) * 0.7 * s)),
          c,
          0.35 * s + R() * 0.3 * s,
          0.07 * s,
          1,
          0,
          0.9,
          0.5,
        );
  }
  flashAt(p, c, i) {
    i *= this.b;
    this.light.position.copy(p).add(V(0, 0.4, -0.5));
    this.light.color.set(c.a);
    this.lv = Math.max(this.lv, i);
  }
  proj(from, to, c, e, size, speed, arc, delay = 0, cb) {
    const m =
      e === 1
        ? new T.Mesh(
            new T.ConeGeometry(0.32, 3.4, 6).rotateX(Math.PI / 2),
            new T.MeshStandardMaterial({
              color: '#bfe8f8',
              emissive: c.a,
              emissiveIntensity: 0.9,
              roughness: 0.1,
              flatShading: true,
            }),
          )
        : e === 4
          ? new T.Mesh(
              new T.ConeGeometry(0.34, 3.6, 5).rotateX(Math.PI / 2),
              new T.MeshStandardMaterial({
                color: '#50040e',
                emissive: c.a,
                emissiveIntensity: 1.1,
                roughness: 0.2,
                flatShading: true,
              }),
            )
          : this.orb(c, e === 5);
    const d = from.distanceTo(to) / speed,
      pr = from.clone();
    const f = this.fx(
      d + delay,
      t => {
        const u = (t - delay) / d;
        m.visible = u > 0;
        if (u <= 0) return;
        const q = from
          .clone()
          .lerp(to, u)
          .add(arc.clone().multiplyScalar(Math.sin(u * Math.PI)));
        m.position.copy(q);
        m.lookAt(q.clone().add(q.clone().sub(pr)));
        pr.copy(q);
        if (m.material.uniforms) m.material.uniforms.t.value = t * 3;
        for (let i = 0; i < 2; i++)
          this.puff(
            q.clone().add(V((R() - 0.5) * size, (R() - 0.5) * size, (R() - 0.5) * size)),
            V((R() - 0.5) * 0.5, (R() - 0.5) * 0.5 + (e === 0 ? 0.8 : 0), (R() - 0.5) * 0.5),
            R() < 0.6 ? c.a : c.b,
            size * 2.2 * (0.4 + R()),
            0.35 + R() * 0.3,
          );
        this.flashAt(q, c, 9);
      },
      () => cb(to),
    );
    m.scale.setScalar(size);
    if (e === 2) m.visible = false;
    f.o.add(m);
  }
  begin(ring) {
    this.stopCharge();
    const c = EL[ring.e];
    this.c = {
      ring,
      c,
      k: 0,
      o: this.orb(c, ring.e === 5),
      g: new T.Sprite(new T.SpriteMaterial(add({ map: glowTex, color: c.a }))),
    };
    this.s.add(this.c.o, this.c.g);
    if (ring.t > 0) {
      const s = (this.c.s = new T.Mesh(
        new T.PlaneGeometry(2, 2).rotateX(-Math.PI / 2),
        new T.MeshBasicMaterial(add({ map: sigil(ring.t, ring.e + 1), color: new T.Color(c.a).multiplyScalar(1.5) })),
      ));
      s.position.y = 0.012;
      this.s.add(s);
    }
    if (ring.t > 2) {
      const s = (this.c.s2 = new T.Mesh(new T.PlaneGeometry(2, 2), this.c.s.material.clone()));
      this.s.add(s);
    }
  }
  stopCharge() {
    const c = this.c;
    if (!c) return;
    for (const m of [c.o, c.g, c.s, c.s2]) m && m.removeFromParent();
    this.c = null;
  }
  charge(dt, k, hand, feet) {
    const c = this.c;
    if (!c) return;
    c.k = k;
    const t = c.ring.t,
      r = (0.035 + 0.055 * t * 0.6) * (0.25 + k * 0.95);
    c.o.position.copy(hand);
    c.o.scale.setScalar(r * (1 + 0.06 * Math.sin(this.T * 30)));
    c.o.material.uniforms.t.value = this.T * 2;
    c.g.position.copy(hand);
    c.g.scale.setScalar(r * (7 + k * 3));
    c.g.material.opacity = 0.5 + 0.4 * k;
    this.flashAt(hand, c.c, (3 + t * 3) * k + 1);
    const n = 1 + Math.round(k * (1 + t * 1.1));
    for (let i = 0; i < n; i++) {
      const a = V(R() - 0.5, R() - 0.5, R() - 0.5)
          .normalize()
          .multiplyScalar(0.35 + R() * (0.4 + t * 0.22)),
        q = this.puff(hand.clone().add(a), V(), R() < 0.65 ? c.c.a : c.c.b, 0.035 + 0.03 * R() + 0.008 * t, 0.45);
      q.to = hand.clone();
      q.sp = R() < 0.5 ? 1 : -1;
    }
    if (c.ring.e === 2 && R() < 0.12 + k * 0.3)
      this.bolt(
        hand,
        hand.clone().add(V(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(0.4 + 0.3 * t)),
        c.c,
        0.006,
        0.12,
      );
    if (c.s) {
      const z = (0.55 + 0.32 * t) * Math.min(1, k * 1.5);
      c.s.position.copy(feet).setY(0.012);
      c.s.scale.setScalar(Math.max(0.01, z));
      c.s.rotation.y = this.T * (0.5 + t * 0.15);
      c.s.material.opacity = k * 0.9;
    }
    if (c.s2) {
      c.s2.position.copy(hand).add(V(0, 0, 0.16));
      c.s2.scale.setScalar(0.05 + 0.36 * k);
      c.s2.rotation.z = -this.T * 1.4;
      c.s2.material.opacity = k;
    }
    if (t > 1 && R() < k * 0.7)
      this.puff(
        feet.clone().add(V((R() - 0.5) * 1.6, 0.02, (R() - 0.5) * 1.6)),
        V(0, 0.8 + R() * 1.5 * k, 0),
        c.c.a,
        0.05 + 0.04 * R(),
        0.9,
        -0.5,
      );
  }
  release(hand, tg) {
    const ch = this.c;
    if (!ch) return;
    const { ring, c } = ch,
      k = ch.k,
      t = ring.t,
      e = ring.e;
    this.stopCharge();
    this.burst(hand, 16 + t * 8, c, 2 + t * 0.5, 0.09, 0.5, 0);
    this.sfx.cast(t, e);
    const mid = tg.clone().setY(1.15),
      pw = 0.45 + 0.55 * k;
    const go = (a, b, sz, arc = V(), dl = 0, s = 1) => {
      if (e === 2) {
        const f = this.fx(
          dl + 0.02,
          () => {},
          () => {
            this.bolt(a, b, c, 0.022 * s, 0.28, 0.2);
            this.impact(b, c, e, s);
          },
        );
      } else this.proj(a, b, c, e, sz, 7.5, arc, dl, p => this.impact(p, c, e, s));
    };
    if (t === 0) go(hand, mid, 0.1 * pw + 0.03, V(), 0, 0.7 + 0.3 * k);
    if (t === 1) {
      const n = Math.max(2, Math.round(5 * k));
      for (let i = 0; i < n; i++) {
        const a = (i / (n - 1 || 1) - 0.5) * 2;
        go(
          hand,
          mid.clone().add(V(a * 0.25, (i % 2) * 0.3 - 0.1, 0)),
          0.085,
          V(a * 1.1, 0.7 - Math.abs(a) * 0.4, 0),
          i * 0.1,
          0.55,
        );
      }
    }
    if (t === 2) {
      const n = Math.round(4 + 6 * k),
        a = hand.clone().setY(0);
      for (let i = 1; i <= n; i++) {
        const p = a
            .clone()
            .lerp(tg, i / n)
            .add(V((R() - 0.5) * 0.35, 0, 0)),
          s = 0.6 + (0.7 * i) / n;
        if (e === 1 || e === 4)
          for (let q = 0; q < 3; q++)
            this.spike(
              p.clone().add(V((R() - 0.5) * 0.4, 0, (R() - 0.5) * 0.3)),
              c,
              (0.8 + R() * 0.7) * s,
              0.11 * s,
              e,
              i * 0.06 + q * 0.02,
              1.3,
            );
        else if (e === 2) {
          const f = this.fx(
            i * 0.07,
            () => {},
            () => {
              this.bolt(p.clone().setY(5.5), p, c, 0.028, 0.25, 0.1);
              this.impact(p.clone().setY(0.1), c, 2, 0.5);
            },
          );
        } else if (e === 5) {
          const m = this.orb(c, 1),
            f = this.fx(i * 0.06 + 0.8, u => {
              const w = u - i * 0.06;
              m.visible = w > 0;
              if (w > 0) m.scale.setScalar(0.42 * s * Math.sin(Math.min(1, w / 0.8) * Math.PI));
              m.material.uniforms.t.value = u * 3;
              if (w > 0 && R() < 0.5)
                this.puff(p.clone().setY(0.4), V((R() - 0.5) * 2, 1.5 + R() * 2, (R() - 0.5) * 2), c.a, 0.14, 0.5);
            });
          m.position.copy(p).setY(0.35);
          f.o.add(m);
        } else this.column(p, c, 2.4 * s + (e === 3 ? 3 : 0), 0.26 * s, e, i * 0.06, e === 3 ? 1 : 0.8);
      }
      const f = this.fx(
        n * 0.065,
        () => {},
        () => this.impact(mid, c, e, 1.2),
      );
    }
    if (t === 3) {
      const n = Math.round(8 + 16 * k),
        s = new T.Mesh(
          new T.PlaneGeometry(5, 5).rotateX(-Math.PI / 2),
          new T.MeshBasicMaterial(add({ map: sigil(3, e + 1), color: new T.Color(c.a).multiplyScalar(1.4) })),
        );
      const f = this.fx(n * 0.11 + 1, (u, q) => {
        s.rotation.y = u;
        s.material.opacity = Math.min(1, u * 4) * Math.min(1, (1 - q) * 5);
      });
      s.position.copy(tg).setY(0.015);
      f.o.add(s);
      const s2 = s.clone();
      s2.position.y = 5.2;
      f.o.add(s2);
      for (let i = 0; i < n; i++) {
        const a = R() * 6.28,
          r = Math.sqrt(R()) * 1.7,
          p = tg.clone().add(V(Math.cos(a) * r, 0, Math.sin(a) * r)),
          u = p.clone().add(V(-0.8, 5.4, -1.2));
        const d = 0.25 + i * 0.11;
        if (e === 2) {
          this.fx(
            d,
            () => {},
            () => {
              this.bolt(u, p, c, 0.035, 0.26, 0.12);
              this.impact(p.clone().setY(0.1), c, 2, 0.6);
            },
          );
        } else if (e === 3)
          (this.column(p, c, 6, 0.16, 3, d, 0.7),
            this.fx(
              d,
              () => {},
              () => this.sfx.boom(0.4, 3),
            ));
        else
          this.proj(u, p.clone().setY(0.1), c, e, e === 0 ? 0.16 : 0.13, 11, V(), d, q => {
            this.impact(q, c, e, 0.55);
            if (e === 0) this.column(q, c, 1.3, 0.3, 0, 0, 0.5);
          });
      }
    }
    if (t === 4) this.ultimate(tg, c, e, k);
  }
  ultimate(tg, c, e, k) {
    const s = 0.65 + 0.35 * k,
      up = tg.clone().setY(6.5),
      g = tg.clone().setY(0.1);
    const big = d =>
      this.fx(
        d,
        () => {},
        () => {
          this.flash = 1;
          this.shake = 0.9 * s;
          for (let i = 0; i < 3; i++)
            this.fx(
              i * 0.12,
              () => {},
              () => this.shock(g, c, 3 + i * 1.6, 1.1),
            );
          this.burst(g.clone().setY(0.6), 190, c, 10 * s, 0.22, 1.3, 3, 0.3);
          this.flashAt(g.clone().setY(1.4), c, 120);
          this.sfx.boom(2.4, e);
        },
      );
    if (e === 0 || e === 4) {
      const m = this.orb(c),
        G = new T.Sprite(new T.SpriteMaterial(add({ map: glowTex, color: c.a }))),
        hover = e === 4 ? 1.5 : 1.1,
        f = this.fx(hover + 0.45, u => {
          const w = Math.max(0, (u - hover) / 0.45),
            y = e === 4 ? 3.6 - 0.6 * w : 6.2 - 5.6 * w * w,
            z =
              (e === 4
                ? Math.min(1, u / 1.2) * 0.9 * (1 - 0.55 * w) * (1 + 0.08 * Math.sin(u * 18 * (1 + u)))
                : 0.5 + Math.min(1, u) * 0.65) * s;
          m.position.copy(tg).setY(y);
          m.scale.setScalar(Math.max(0.01, z));
          m.material.uniforms.t.value = u * 1.5;
          G.position.copy(m.position);
          G.scale.setScalar(z * 6);
          this.flashAt(m.position, c, 30 + u * 20);
          this.shake = Math.max(this.shake, 0.08 + u * 0.06);
          for (let i = 0; i < 5; i++) {
            if (e === 4) {
              const q = this.puff(tg.clone().add(V((R() - 0.5) * 5, R() * 0.5, (R() - 0.5) * 5)), V(), c.a, 0.16, 0.7);
              q.to = m.position.clone();
              q.sp = 1;
            } else
              this.puff(
                m.position.clone().add(V((R() - 0.5) * z * 1.6, (R() - 0.5) * z, (R() - 0.5) * z * 1.6)),
                V(R() - 0.5, 1.5 + R() * 2, R() - 0.5),
                R() < 0.6 ? c.a : c.b,
                0.4,
                0.7,
                -1,
              );
          }
        });
      f.o.add(m, G);
      big(hover + 0.45);
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * 6.28,
          p = g.clone().add(V(Math.cos(a) * (1 + R()), 0, Math.sin(a) * (1 + R())));
        e === 0
          ? this.column(p, c, 2.5 + R() * 2, 0.35, 0, hover + 0.5 + R() * 0.35, 1.1)
          : this.spike(p, c, 1.8 + R() * 1.4, 0.16, 4, hover + 0.5 + R() * 0.2, 1.7, 0.5);
      }
    }
    if (e === 1) {
      for (let i = 0; i < 46; i++) {
        const a = R() * 6.28,
          r = Math.sqrt(R()) * 2,
          h = (3.6 - r * 1.25) * (0.7 + 0.5 * R()) * s;
        this.spike(
          g.clone().add(V(Math.cos(a) * r, 0, Math.sin(a) * r)),
          c,
          h,
          0.13 + h * 0.07,
          1,
          0.2 + r * 0.32,
          2.3 - r * 0.32,
          0.16 + r * 0.12,
        );
      }
      for (let i = 0; i < 60; i++)
        this.fx(
          R() * 1.6,
          () => {},
          () =>
            this.puff(g.clone().add(V((R() - 0.5) * 5, R() * 3.5, (R() - 0.5) * 5)), V(0.8, -0.3, 0.3), c.b, 0.07, 1.4),
        );
      big(2.45);
    }
    if (e === 2) {
      for (let i = 0; i < 26; i++)
        this.fx(
          0.1 + i * 0.085,
          () => {},
          () => {
            const a = R() * 6.28,
              r = i % 3 ? R() * 1.9 : 0,
              p = g.clone().add(V(Math.cos(a) * r, 0, Math.sin(a) * r));
            this.bolt(up.clone().add(V((R() - 0.5) * 1.4, 0, (R() - 0.5) * 1.4)), p, c, 0.03 + i * 0.0016, 0.24, 0.1);
            this.impact(p, c, 2, 0.35);
            this.flash = Math.max(this.flash, 0.3);
          },
        );
      const b = this.beam(c),
        f = this.fx(3.3, u => {
          const q = Math.max(0, u - 2.3);
          b.visible = q > 0;
          b.scale.set(Math.max(0.001, 0.75 * s * (1 - q)), 8, Math.max(0.001, 0.75 * s * (1 - q)));
          b.material.uniforms.t.value = u * 2;
          b.material.uniforms.k.value = 2.6 * (1 - q) * this.b;
        });
      b.position.copy(g);
      f.o.add(b);
      big(2.35);
    }
    if (e === 3) {
      const b = this.beam(c),
        b2 = this.beam(c),
        G = new T.Sprite(new T.SpriteMaterial(add({ map: glowTex, color: c.b }))),
        f = this.fx(3.4, u => {
          const q = u < 1.7 ? Math.min(1, u / 1.2) : 1,
            o = u > 2.3 ? Math.max(0, 1 - (u - 2.3) / 1.1) : 1,
            w = u < 1.7 ? 0.1 + 0.1 * u : 0.28 + 1.1 * Math.min(1, (u - 1.7) / 0.18);
          for (const [m, z] of [
            [b, 1],
            [b2, 0.45],
          ]) {
            m.position.copy(g);
            m.scale.set(Math.max(0.001, w * z * s), 8, Math.max(0.001, w * z * s));
            m.material.uniforms.t.value = u * (z > 0.9 ? 1 : 1.7);
            m.material.uniforms.k.value = o * q * 0.75 * this.b;
          }
          G.position.copy(g).setY(1.3);
          G.scale.setScalar(Math.max(0.001, (1 + w * 4) * q));
          G.material.opacity = o * 0.8;
          if (R() < 0.8)
            this.puff(
              g.clone().add(V((R() - 0.5) * 2 * w * 2, R() * 0.3, (R() - 0.5) * 2)),
              V(0, 3 + R() * 3, 0),
              c.b,
              0.1,
              1,
              -1,
            );
          this.flashAt(g.clone().setY(1.5), c, (u < 1.7 ? 16 : 90) * o);
        });
      f.o.add(b, b2, G);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * 6.28;
        this.column(
          g.clone().add(V(Math.cos(a) * 1.7, 0, Math.sin(a) * 1.7)),
          c,
          6,
          0.14,
          3,
          0.2 + i * 0.11,
          2 - i * 0.06,
        );
      }
      big(1.75);
    }
    if (e === 5) {
      const m = this.orb(c, 1),
        d = new T.Mesh(
          new T.RingGeometry(1.25, 2.7, 64, 1),
          new T.ShaderMaterial(
            add({
              side: T.DoubleSide,
              uniforms: {
                t: { value: 0 },
                k: { value: 1 },
                a: { value: new T.Color(c.a) },
                b: { value: new T.Color(c.b) },
              },
              vertexShader:
                'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
              fragmentShader:
                NOI +
                'varying vec2 p;uniform float t,k;uniform vec3 a,b;void main(){float r=length(p),g=atan(p.y,p.x);float q=fb(vec3(cos(g-t*5./r)*3.,sin(g-t*5./r)*3.,r*3.));gl_FragColor=vec4(mix(a,b,(1.-smoothstep(1.25,1.9,r)))*q*2.8*k*(1.-smoothstep(1.7,2.7,r))*smoothstep(1.2,1.35,r),1.);}',
            }),
          ),
        ),
        f = this.fx(3.0, u => {
          const z = (u < 2.4 ? 0.15 + 0.62 * Math.min(1, u / 1.6) : 0.77 * Math.max(0, 1 - (u - 2.4) / 0.18)) * s;
          m.position.copy(tg).setY(1.9);
          m.scale.setScalar(Math.max(0.001, z));
          m.material.uniforms.t.value = u;
          d.position.copy(m.position);
          d.scale.setScalar(Math.max(0.001, z));
          d.rotation.set(-1.15, 0.25, 0);
          d.material.uniforms.t.value = u;
          this.shake = Math.max(this.shake, 0.1 + u * 0.1);
          for (let i = 0; i < 7 && u < 2.4; i++) {
            const a = R() * 6.28,
              q = this.puff(
                m.position.clone().add(V(Math.cos(a) * (2 + R() * 2), (R() - 0.5) * 2, Math.sin(a) * (2 + R() * 2))),
                V(),
                R() < 0.6 ? c.a : c.b,
                0.1,
                0.9,
              );
            q.to = m.position.clone();
            q.sp = 2.5;
          }
          this.flashAt(m.position, c, 24);
        });
      f.o.add(m, d);
      big(2.58);
    }
  }
  update(dt) {
    this.T = (this.T || 0) + dt;
    this.shake *= Math.exp(-dt * 3.4);
    this.flash *= Math.exp(-dt * 5);
    this.lv *= Math.exp(-dt * 7);
    this.light.intensity = this.lv;
    for (const f of [...this.live]) {
      f.t += dt;
      f.up(f.t, Math.min(1, f.t / f.d));
      if (f.t >= f.d) {
        f.end && f.end();
        f.o.traverse(m => {
          if (m.geometry && !m.isSprite) m.geometry.dispose();
          if (m.material) m.material.dispose();
        });
        f.o.removeFromParent();
        this.live.splice(this.live.indexOf(f), 1);
      }
    }
    const P = this.g.attributes.position.array,
      C = this.g.attributes.color.array,
      S = this.g.attributes.size.array,
      cc = this.cc || (this.cc = {});
    this.P.forEach((q, i) => {
      if (q.l > 0) {
        q.l -= dt;
        if (q.to) {
          const d = q.to.clone().sub(q.p),
            l = d.length();
          const k = 1 - Math.max(0, q.l / q.m);
          q.v
            .copy(d)
            .multiplyScalar(5 * k + 1.5)
            .add(V(-d.z, 0, d.x).multiplyScalar(q.sp * 2.2));
        } else {
          q.v.y -= q.g * dt;
          if (q.k) q.v.multiplyScalar(Math.exp(-q.k * dt));
        }
        q.p.addScaledVector(q.v, dt);
        const k = Math.max(0, q.l / q.m),
          c = cc[q.c] || (cc[q.c] = new T.Color(q.c));
        P[i * 3] = q.p.x;
        P[i * 3 + 1] = q.p.y;
        P[i * 3 + 2] = q.p.z;
        const kk = k * this.b;
        C[i * 3] = c.r * kk;
        C[i * 3 + 1] = c.g * kk;
        C[i * 3 + 2] = c.b * kk;
        S[i] = q.s * (0.5 + 0.5 * k);
      } else S[i] = 0;
    });
    for (const k of ['position', 'color', 'size']) this.g.attributes[k].needsUpdate = true;
  }
}
