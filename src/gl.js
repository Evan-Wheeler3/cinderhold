import { Body, clip, sample, pack, NP, fatGrip, CH } from './body.js';
import * as T from 'three';
import { V, loadTex, unpack, forge } from './kit.js';
import * as M from './moves.js';
const gl = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
gl.setPixelRatio(1);
document.body.append(gl.domElement);
gl.toneMapping = T.ACESFilmicToneMapping;
gl.toneMappingExposure = 1.5;
gl.shadowMap.enabled = true;
const sc = new T.Scene();
sc.background = new T.Color('#4a5456');
const k = new T.DirectionalLight('#fff0dd', 3.5);
k.position.set(-2, 4, 3);
k.castShadow = true;
Object.assign(k.shadow.camera, { left: -2.5, right: 2.5, top: 3, bottom: -2 });
const r2 = new T.DirectionalLight('#cfe', 2.5);
r2.position.set(3, 2, -4);
sc.add(k, r2, new T.HemisphereLight('#cde', '#a98', 2.6));
const fl = new T.Mesh(
  new T.PlaneGeometry(12, 12).rotateX(-Math.PI / 2),
  new T.MeshStandardMaterial({ color: '#4b4842', roughness: 1 }),
);
fl.receiveShadow = true;
sc.add(fl);
sc.add(new T.GridHelper(12, 24, '#222', '#39372f').translateY(0.002));
const cam = new T.PerspectiveCamera(30, 1, 0.05, 50);
(async () => {
  await loadTex();
  const rig = await (await fetch('d/rig.json')).json(),
    J = async n => (await fetch('d/' + n + '.json')).json();
  const mk = async (a, h, s, sh, sc2) => {
    const b = new Body(JSON.parse(JSON.stringify(rig)), sc2);
    const sk = async j => {
      const o = new T.SkinnedMesh(await unpack(j), forge(j));
      o.frustumCulled = false;
      o.castShadow = o.receiveShadow = true;
      b.g.add(o);
      o.bind(b.skel, new T.Matrix4());
    };
    await sk(await J('armor' + a));
    await sk((await J('helm_' + ((h / 10) | 0)))[h % 10]);
    const j = (await J('sword_' + ((s / 10) | 0)))[s % 10];
    b.sword.add(new T.Mesh(fatGrip(await unpack(j)), forge(j)));
    b.sword.children[0].castShadow = true;
    if (sh != null) {
      const q = (await J('shield_' + ((sh / 10) | 0)))[sh % 10];
      b.shield.add(new T.Mesh(await unpack(q), forge(q)));
      b.shield.children[0].castShadow = true;
      b.mountShield(q);
    }
    sc.add(b.root);
    return b;
  };
  const A = { p: await mk(4, 4, 4, 9, 1), b: await mk(19, 19, 19, null, 1.22) };
  const buf = new Float32Array(NP);
  window.__m = {
    M,
    A,
    shot(who, name, t, view, w = 300, h = 380) {
      for (const x in A) A[x].root.visible = x === who;
      const b = A[who],
        m = M[who === 'p' ? 'PL' : 'BO'],
        c = m[name];
      if (!c) throw Error(name);
      sample(c, t, buf);
      b.ang = { l: 0, r: 0 };
      b.solve(buf);
      b.root.updateMatrixWorld(true);
      gl.setSize(w, h);
      cam.aspect = w / h;
      const s = b.s,
        v = { f: [0.9, 1.4, 4.6], s: [-4.6, 1.4, 0.9], b: [-1.6, 2.1, -4.3], t: [0, 6, 0.1], g: [-0.9, 0.5, 0.8] }[
          view
        ] || [0, 1, 1];
      cam.position.set(...v).multiplyScalar(s);
      cam.lookAt(0, 0.98 * s, 0.1);
      if ('hl'.includes(view[0])) {
        const n = view[0] === 'h' ? 'rha' : 'lha',
          p = V().setFromMatrixPosition(b.b[n].matrixWorld);
        cam.position
          .copy(p)
          .add(
            { h: V(-0.5, 0.2, 0.45), h2: V(0.5, 0.2, 0.35), l: V(0.25, 0.55, -0.45), l2: V(), l3: V() }[
              view
            ].multiplyScalar(s),
          );
        cam.lookAt(p);
        if (view[0] === 'l' && b.shield.children.length) {
          const q = b.shield.getWorldQuaternion(new T.Quaternion()),
            o = V().setFromMatrixPosition(b.shield.matrixWorld),
            d = { l: V(-0.15, 0.1, -1), l2: V(1, 0.15, -0.25), l3: V(0.1, 1, -0.35) }[view];
          cam.position.copy(o).add(
            d
              .normalize()
              .multiplyScalar(view === 'l' ? 1.3 : 1.0)
              .applyQuaternion(q),
          );
          cam.lookAt(o);
        }
      }
      cam.updateProjectionMatrix();
      gl.render(sc, cam);
      return gl.domElement.toDataURL('image/jpeg', 0.85);
    },
  };
  document.title = 'ok';
})().catch(e => {
  console.error(e.stack);
  document.title = 'ok';
});
