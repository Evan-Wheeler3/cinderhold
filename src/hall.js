import * as T from 'three';
import { V, forge, glowTex } from './kit.js';
export function stoneGeo(list) {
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
      A.push(b > a && b > c && y < 0.2 ? 0.95 : Math.min(1, 0.4 + y * 0.2), 0, 5, 0);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(N, 3));
  g.setAttribute('duv', new T.Float32BufferAttribute(U, 2));
  g.setAttribute('aux', new T.Float32BufferAttribute(A, 4));
  return g;
}
const R = Math.random;
export function env(gl, sc) {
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
  P(5, 7, 5, 4, -6, '#ffe6cc', 5);
  P(3, 9, -7, 3, -2, '#cfe2e8', 3.4);
  P(8, 9, 0, 2, 9, '#b4c8cc', 3.4);
  P(1.4, 8, 8, 1, 2, '#d8e6ea', 4);
  P(1.4, 8, -8, 1, 3, '#ffb070', 3);
  P(12, 12, 0, -6, 0, '#1c1712', 1);
  P(9, 3, 0, 9, 0, '#7f8f94', 1.6);
  for (let i = 0; i < 7; i++) P(0.8, 9, Math.sin(i * 0.9 + 0.4) * 8, 1, Math.cos(i * 0.9 + 0.4) * 8, '#05070a', 0.1);
  sc.environment = new T.PMREMGenerator(gl).fromScene(s, 0.025).texture;
  sc.environmentIntensity = 0.95;
}
export class Hall {
  constructor(sc) {
    this.sc = sc;
    this.t = 0;
    const L = [],
      box = (w, h, d, x, y, z, ry = 0) => {
        const g = new T.BoxGeometry(w, h, d).translate(0, h / 2, 0);
        if (ry) g.rotateY(ry);
        L.push(g.translate(x, y, z));
      };
    for (const s of [-1, 1])
      for (let i = -2; i <= 4; i++) {
        const z = i * 3.4 + 1.2,
          X = s * 3.5;
        if (s > 0 && i === 2) {
          box(0.95, 1.5, 0.95, X, 0, z);
          box(0.9, 0.9, 0.9, X - 0.5, 0, z - 1.1, 0.5);
          box(0.6, 0.5, 0.7, X - 1.1, 0, z - 0.3, 1.1);
        } else {
          box(0.95, 3.7, 0.95, X, 0, z);
          box(1.2, 0.25, 1.2, X, 3.55, z);
        }
        box(1.3, 0.36, 1.3, X, 0, z);
        box(0.6, 9, 2.6, s * 5.8, 0, z + 1.7);
      }
    for (let i = -2; i <= 4; i++) {
      if (i === 2) continue;
      const z = i * 3.4 + 1.2,
        S = new T.Shape();
      S.moveTo(-3.95, 0);
      S.absarc(0, 0, 3.95, Math.PI, 0, true);
      S.lineTo(3.05, 0);
      S.absarc(0, 0, 3.05, 0, Math.PI, false);
      L.push(
        new T.ExtrudeGeometry(S, { depth: 0.8, bevelEnabled: false, curveSegments: 20 }).translate(0, 3.8, z - 0.4),
      );
    }
    // the throne wall with its broken gate
    {
      const S = new T.Shape();
      S.moveTo(-9, 0);
      S.lineTo(-1.9, 0);
      S.lineTo(-1.9, 3.2);
      S.absarc(0, 3.2, 1.9, Math.PI, 0, true);
      S.lineTo(1.9, 0);
      S.lineTo(9, 0);
      S.lineTo(9, 12);
      S.lineTo(-9, 12);
      S.closePath();
      L.push(new T.ExtrudeGeometry(S, { depth: 1, bevelEnabled: false, curveSegments: 18 }).translate(0, 0, 13.4));
    }
    for (let i = 0; i < 3; i++) box(6 - i * 0.8, 0.18, 3 - i * 0.7, 0, i * 0.18, 11.4 + i * 0.2);
    for (let i = 0; i < 26; i++) {
      const a = R() * 6.28,
        r = 2.9 + R() * 2.4,
        s = 0.1 + R() * 0.22;
      box(s * 1.4, s, s, Math.cos(a) * Math.min(r, 3), 0, Math.sin(a) * r + 2, R() * 3);
    }
    const m = forge(
      { c: ['#000', '#000', '#000', '#000', '#000', '#4c4740'], rust: 0, grime: 0.8 },
      { ex: 9, bump: Array(8).fill(0.55) },
    );
    m.userData.u.uS.value = [1, 1, 1, 1, 1, 0.42, 1, 1];
    const g = new T.Mesh(stoneGeo(L), m);
    g.receiveShadow = true;
    sc.add(g);
    const fm = forge(
      { c: ['#000', '#000', '#000', '#000', '#000', '#48433c'], rust: 0, grime: 0.85 },
      { ex: 9, bump: Array(8).fill(0.45) },
    );
    fm.userData.u.uS.value = [1, 1, 1, 1, 1, 0.5, 1, 1];
    fm.userData.u.uR.value = Array(8).fill(0.44);
    const f = new T.Mesh(stoneGeo([new T.PlaneGeometry(13, 34).rotateX(-Math.PI / 2).translate(0, 0, 4)]), fm);
    f.receiveShadow = true;
    sc.add(f);
    // torn banners
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 320;
    const x = c.getContext('2d');
    x.fillStyle = '#3d100d';
    x.fillRect(0, 0, 128, 320);
    x.strokeStyle = '#8a6a34';
    x.lineWidth = 5;
    x.strokeRect(9, -10, 110, 322);
    x.fillStyle = '#8a6a34';
    x.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * 6.283,
        r = i % 2 ? 18 : 40;
      x.lineTo(64 + Math.sin(a) * r, 110 - Math.cos(a) * r);
    }
    x.fill();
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
    const bt = new T.CanvasTexture(c);
    bt.colorSpace = T.SRGBColorSpace;
    this.bm = new T.MeshStandardMaterial({ map: bt, alphaTest: 0.5, side: T.DoubleSide, roughness: 0.95 });
    this.bm.onBeforeCompile = s => {
      s.uniforms.t = this.bt = { value: 0 };
      s.vertexShader =
        'uniform float t;\n' +
        s.vertexShader.replace(
          '#include <begin_vertex>',
          'vec3 transformed=position;transformed.z+=sin(t*1.5+uv.y*5.+position.x)*.12*(1.-uv.y);',
        );
    };
    for (const [X, z] of [
      [-2.9, 4.6],
      [2.9, 4.6],
      [-2.6, 13.2],
      [2.6, 13.2],
    ]) {
      const b = new T.Mesh(new T.PlaneGeometry(1.0, 2.8, 1, 14), this.bm);
      b.position.set(X, 3.0, z);
      b.rotation.y = Math.PI;
      sc.add(b);
    }
    // braziers
    this.fl = [];
    const iron = new T.MeshStandardMaterial({ color: '#2d2723', metalness: 0.8, roughness: 0.55 });
    this.fires = [];
    for (const [X, z] of [
      [-2.25, 3.3],
      [2.25, 3.3],
      [-1.9, 9.6],
      [1.9, 9.6],
    ]) {
      const p = new T.Mesh(
        new T.LatheGeometry(
          [
            [0.02, 0],
            [0.22, 0.02],
            [0.06, 0.1],
            [0.05, 0.95],
            [0.12, 1.0],
            [0.3, 1.22],
            [0.28, 1.24],
            [0.1, 1.05],
          ].map(p => new T.Vector2(...p)),
          14,
        ),
        iron,
      );
      p.position.set(X, 0, z);
      p.castShadow = true;
      sc.add(p);
      for (let k = 0; k < 6; k++) {
        const s = new T.Sprite(
          new T.SpriteMaterial({
            map: glowTex,
            color: '#ff7a2c',
            blending: T.AdditiveBlending,
            depthWrite: false,
            transparent: true,
          }),
        );
        s.userData = { X, z, o: k / 6 + R() * 0.1 };
        sc.add(s);
        this.fl.push(s);
      }
    }
    for (const X of [-2.1, 2.1]) {
      const l = new T.PointLight('#ff7a34', 14, 9, 1.7);
      l.position.set(X, 1.9, 3.1);
      sc.add(l);
      this.fires.push(l);
    }
    // smoke, gate light
    const q = document.createElement('canvas');
    q.width = q.height = 256;
    const y = q.getContext('2d');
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
    const mt = new T.CanvasTexture(q);
    this.mist = [];
    for (const z of [4.6, 6.8, 9.5, 12])
      for (let k = 0; k < 2; k++) {
        const m = new T.Mesh(
          new T.PlaneGeometry(11, 5).rotateY(Math.PI),
          new T.MeshBasicMaterial({
            map: mt,
            color: '#8fa1a4',
            transparent: true,
            opacity: 0.26,
            depthWrite: false,
            fog: false,
          }),
        );
        m.position.set((k - 0.5) * 3, 1.2 + 0.5 * k, z);
        m.userData = { x: m.position.x, s: 0.12 + 0.1 * k, p: z };
        sc.add(m);
        this.mist.push(m);
      }
    this.gate = new T.Sprite(
      new T.SpriteMaterial({
        map: glowTex,
        color: '#a9bec0',
        transparent: true,
        opacity: 0.38,
        fog: false,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    );
    this.gate.scale.set(11, 12, 1);
    this.gate.position.set(0, 2.6, 15.5);
    sc.add(this.gate);
    const vc = document.createElement('canvas');
    vc.width = 256;
    vc.height = 256;
    {
      const v = vc.getContext('2d'),
        g = v.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, '#5a5a5a');
      g.addColorStop(0.55, '#f4f4f4');
      g.addColorStop(0.75, '#b8b8b8');
      g.addColorStop(1, '#6a6a6a');
      v.fillStyle = g;
      v.fillRect(0, 0, 256, 256);
      for (const [l, al, hh] of [
        [0, 0.25, 70],
        [1, 0.5, 50],
      ]) {
        v.fillStyle = `rgba(30,34,36,${al})`;
        for (let i = 0; i < 13; i++) {
          const X = i * 21 + l * 9,
            w = 7 + R() * 12,
            h = hh + R() * 60;
          v.fillRect(X, 215 - h, w, h + 50);
          v.beginPath();
          v.moveTo(X - 3, 215 - h);
          v.lineTo(X + w / 2, 215 - h - 18 - R() * 26);
          v.lineTo(X + w + 3, 215 - h);
          v.fill();
        }
      }
      const G = v.createLinearGradient(0, 150, 0, 256);
      G.addColorStop(0, 'rgba(200,200,200,0)');
      G.addColorStop(1, 'rgba(190,190,190,.9)');
      v.fillStyle = G;
      v.fillRect(0, 0, 256, 256);
    }
    const vt = new T.CanvasTexture(vc);
    vt.colorSpace = T.SRGBColorSpace;
    const pl = new T.Mesh(
      new T.PlaneGeometry(13, 10).rotateY(Math.PI),
      new T.MeshBasicMaterial({ map: vt, color: '#8fa3a6', fog: false }),
    );
    pl.position.set(0, 4.2, 18);
    sc.add(pl);
    this.pl = pl;
    const n = 110,
      a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) a.set([(R() - 0.5) * 7, R() * 4, R() * 9 - 2], i * 3);
    const dg = new T.BufferGeometry();
    dg.setAttribute('position', new T.BufferAttribute(a, 3));
    this.dust = new T.Points(
      dg,
      new T.PointsMaterial({
        size: 0.035,
        map: glowTex,
        color: '#c8b8a0',
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        opacity: 0.7,
      }),
    );
    sc.add(this.dust);
    this.heat = 0;
  }
  update(dt) {
    const t = (this.t += dt),
      h = this.heat;
    if (this.bt) this.bt.value = t;
    this.fires.forEach(
      (l, i) => (l.intensity = (13 + Math.sin(t * 11 + i * 4) * 2.4 + Math.sin(t * 23 + i) * 1.8) * (1 + h * 0.8)),
    );
    for (const s of this.fl) {
      const d = s.userData,
        k = (t * 1.1 + d.o) % 1,
        z = ((1 - k) * 0.5 + 0.06) * (1 + h * 0.35);
      s.position.set(d.X + Math.sin(t * 5 + d.o * 20) * 0.06 * k, 1.22 + k * 0.85 * (1 + h * 0.4), d.z);
      s.scale.set(z, z * 1.4, 1);
      s.material.opacity = Math.min(1, k * 6) * (1 - k) * 0.8;
    }
    for (const m of this.mist) m.position.x = m.userData.x + Math.sin(t * m.userData.s + m.userData.p) * 1.2;
    const c = new T.Color('#34403f').lerp(new T.Color('#3a1710'), h);
    this.sc.fog.color.copy(c);
    this.sc.background.copy(c);
    this.gate.material.color.set('#a9bec0').lerp(new T.Color('#ff5a24'), h);
    this.pl.material.color.set('#8fa3a6').lerp(new T.Color('#c2401a'), h);
    for (const m of this.mist) m.material.color.set('#8fa1a4').lerp(new T.Color('#a04a30'), h);
    this.dust.material.color.set('#c8b8a0').lerp(new T.Color('#ff6a20'), h);
    this.dust.material.size = 0.035 + 0.02 * h;
    const p = this.dust.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let y = p.getY(i) + dt * (0.08 + (i % 5) * 0.05) * (1 + h * 4);
      if (y > 4.2) y = 0;
      p.setY(i, y);
      p.setX(i, p.getX(i) + Math.sin(t * 0.6 + i) * dt * 0.15);
    }
    p.needsUpdate = true;
  }
}
