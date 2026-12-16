import * as T from 'three';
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
// reflections from a photographed castle (Poly Haven, CC0): steel shows real stone and light
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
export async function envScan(gl, sc, url = 'd/refl.hdr', k = 0.75) {
  const t = await new HDRLoader().loadAsync(url);
  t.mapping = T.EquirectangularReflectionMapping;
  const pm = new T.PMREMGenerator(gl);
  sc.environment = pm.fromEquirectangular(t).texture;
  sc.environmentIntensity = k;
  sc.environmentRotation = new T.Euler(0, 2.2, 0);
  t.dispose();
  pm.dispose();
}
