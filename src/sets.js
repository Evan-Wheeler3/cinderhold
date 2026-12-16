// The set pieces. Each builds itself with a Kit in its own coordinates: the walk comes in at (0,0)
// heading +z, +x is the hero's left. A set returns its route through it, where the fight stands
// (the boss waits 2.12 further along +z), where it lets out, and its mood.
import * as T from 'three';
import { V } from './kit.js';

const PI = Math.PI,
  H = PI / 2;
// the floor everyone walks on: a slab whose top is y = 0
const slab = (k, w, d, x, z, s = 1) => k.box(w, 0.3, d, x, -0.3, z, 0, s);
// a covered way: two walls and a barrel vault from z0 to z1, half-width w
function vault(k, z0, z1, w = 1.7, h = 2.8, o = {}) {
  const L = z1 - z0,
    zc = (z0 + z1) / 2;
  for (const s of [-1, 1]) k.box(0.55, h, L, s * (w + 0.27), 0, zc);
  const g = new T.CylinderGeometry(w + 0.25, w + 0.25, L, 18, 1, true, H, PI).rotateX(H).translate(0, h, zc);
  k.add(g, 5, { ao: 0.7 });
  const g2 = new T.CylinderGeometry(w + 0.8, w + 0.8, L, 18, 1, true, H, PI).rotateX(H).translate(0, h, zc);
  k.add(g2, 5, { ao: 0.7 });
  if (o.floor !== 0) slab(k, w * 2 + 1.1, L, 0, zc);
  // ribs every couple of metres
  for (let z = z0 + 0.4; z < z1; z += o.rib ?? 2.4) k.arch(w - 0.05, 0.22, 0.32, 0, h, z, 0);
}

// ---------- the outer yard: where a run begins, under the moon, before the gate
export const START = {
  build(k) {
    const E = 6; // earth slot
    k.box(40, 0.3, 54, 0, -0.3, 3, 0, E);
    k.box(3.4, 0.06, 30, 0, -0.04, 1, 0, 1);
    // curtain wall, the gate, and its towers
    k.wall(32, 7.4, 2.2, 0, 17.1, 0, [[0, 3.4, 3.0]]);
    k.merlons(31, 7.4, 16.25);
    k.merlons(31, 7.4, 17.95);
    for (const s of [-1, 1]) {
      k.box(4.4, 12, 4.8, s * 4.3, 0, 16.6);
      k.merlons(4.6, 12, 14.4, s * 4.3);
      k.merlons(4.6, 12, 18.8, s * 4.3);
      for (const y of [4.2, 7.6, 10.2]) k.box(0.16, 0.7, 0.05, s * 4.3, y, 14.18, 0, 7);
      k.box(4.8, 0.35, 5.2, s * 4.3, 0, 16.6); // plinth
      k.banner(s * 4.3, 8.8, 14.1, PI, 1.4, 3.6, { bg: '#2a1412', fg: '#9a7a40', e: s > 0 ? 'lion' : 'star' });
      k.brazier(s * 2.7, 14.6, 1.15, 16);
      for (const z of [18.4, 21.4]) k.torch(s * 1.6, 2.2, z, s > 0 ? -H : H, 7);
    }
    // portcullis, raised
    for (let x = -1.5; x <= 1.51; x += 0.3) k.box(0.06, 1.5, 0.06, x, 3.35, 15.85, 0, 0, { edge: 0.4 });
    for (const y of [3.55, 4.1]) k.box(3.2, 0.07, 0.07, 0, y, 15.85, 0, 0);
    vault(k, 16.2, 23.2, 1.55, 3.0, { floor: 0 });
    k.box(3.6, 0.06, 7, 0, -0.04, 19.7, 0, 1);
    // broken outer walls and a fallen tower
    for (const s of [-1, 1]) {
      k.wall(24, 4.6, 0.9, s * 11.5, 4, H, [], 5, k.broken(24, 4.6, 12, 2.4));
      k.wall(9, 2.8, 0.9, s * 8.5, -17, 0, [], 5, k.broken(9, 2.8, 7, 1.8));
      k.box(1.2, k.R(2.6, 4.2), 1.2, s * 3.6, 0, -17);
    }
    k.cyl(2.3, 2.1, 5.2, -9.2, 0, 3.2, 14);
    k.rubble(26, -8.4, 3.6, 2.6, 2.8, 0.15, 0.55);
    k.rubble(18, 0, 6, 7, 8, 0.06, 0.2);
    // the dead, outside the walls
    for (let i = 0; i < 22; i++) {
      const x = (i % 3 ? 1 : -1) * k.R(2.6, 10),
        z = i % 3 ? k.R(-14, 11) : k.R(-14, -4),
        r = k.R(-0.25, 0.25);
      if (k.r() < 0.5) {
        k.box(0.55, k.R(0.55, 0.95), 0.16, x, -0.05, z, r, 5);
      } else {
        k.box(0.13, 1.15, 0.13, x, -0.05, z, r, 5);
        k.box(0.62, 0.13, 0.13, x, 0.72, z, r, 5);
      }
      k.box(0.6, 0.08, 1.4, x, -0.02, z - 0.8, r, E);
    }
    k.tree(6.4, 1.2, 5.4);
    k.tree(-5.6, 10.5, 4.4);
    k.tree(-7.8, -5.5, 3.8);
    k.tree(4.8, -11, 5.2);
    k.tree(-3.4, -14, 4.2);
    k.rubble(16, 0, -16, 9, 1.5, 0.12, 0.5);
    // an overturned cart
    k.box(1.4, 0.5, 2.2, -3.8, 0, 3.6, 0.4, 2);
    k.add(new T.CylinderGeometry(0.5, 0.5, 0.1, 14).rotateZ(H).translate(-4.7, 0.5, 3.2), 2);
    k.mist(0, 0.8, 4, 16, 3.5, PI, '#7d8f9c', 0.22);
    k.mist(2, 1.3, 10, 14, 4, PI, '#7d8f9c', 0.2);
    k.mist(-2, 0.6, -3, 16, 3, PI, '#7d8f9c', 0.2);
    k.backdrop(0, 9, -46, 140, 34, 0, '#1a2430', 'hills');
    k.backdrop(-30, 7, -38, 80, 22, 0.5, '#202c38', 'hills');
    k.mist(0, 0.7, -10, 22, 3, PI, '#7d8f9c', 0.24);
    k.backdrop(0, 15, 48, 90, 34, PI, '#141c24', 'spires');
    return {
      name: 'The Outer Yard',
      c: ['#2c2a28', '#4d4a44', '#3c2c1e', '#d6caa8', '#3a3836', '#55524c', '#3a3128', '#ffb060'],
      rect: [-12, 12, -17, 23.2],
      amb: {
        fog: '#273440',
        den: 0.032,
        key: '#a9bdd6',
        ki: 2.4,
        rimA: '#9fc0dc',
        rai: 2.2,
        rimB: '#ff9a50',
        rbi: 1.4,
        hs: '#6a8094',
        hg: '#262220',
        hi: 0.8,
        exp: 1.22,
        zen: '#05080e',
        cc: '#2c3844',
        moon: 1,
        dust: '#a8bccc',
      },
      path: [
        [0, 0],
        [0, 3],
        [0.3, 8],
        [0, 13],
        [0, 16.2],
        [0, 20],
        [0, 23.2],
      ],
      exit: [0, 23.2, 0],
    };
  },
};

// ---------- the hall of pillars, where Oblivion first waits
const HALL = {
  fight: 1,
  build(k) {
    const Z = 12; // the old hall stood with the fight at the origin
    for (const s of [-1, 1])
      for (let i = -2; i <= 3; i++) {
        const z = i * 3.4 + 1.2 + Z,
          X = s * 3.5;
        if (s > 0 && i === 2) {
          k.box(0.95, 1.5, 0.95, X, 0, z);
          k.box(0.9, 0.9, 0.9, X - 0.5, 0, z - 1.1, 0.5);
          k.box(0.6, 0.5, 0.7, X - 1.1, 0, z - 0.3, 1.1);
        } else {
          k.box(0.95, 3.7, 0.95, X, 0, z);
          k.box(1.2, 0.25, 1.2, X, 3.55, z);
        }
        k.box(1.3, 0.36, 1.3, X, 0, z);
        k.box(0.6, 9, 2.6, s * 5.8, 0, z + 1.7);
      }
    for (let i = -2; i <= 3; i++) if (i !== 2) k.arch(3.05, 0.9, 0.8, 0, 3.8, i * 3.4 + 1.2 + Z);
    // entrance wall and its vestibule
    k.wall(13, 9.5, 1, 0, 4.6, 0, [[0, 3, 2.6]]);
    vault(k, 0, 4.1, 1.5, 2.6);
    for (const s of [-1, 1]) k.box(0.6, 9, 2.2, s * 5.8, 0, 5.8);
    // the throne wall with its broken gate, and the way on
    k.wall(18, 12, 1, 0, 25.9, 0, [[0, 3.8, 3.2]]);
    vault(k, 26.4, 29.4, 1.7, 3.1);
    // roof: what is left of the beams
    for (const z of [6.4, 13.1, 19.8]) {
      const b = z !== 13.1 && k.r() < 0.5;
      k.limb(V(-6, 9, z), b ? V(1.5, 7.6, z + 0.4) : V(6, 9, z), 0.16, 0.15, 2);
    }
    k.limb(V(6, 9, 19.2), V(2.2, 0.15, 17.8), 0.15, 0.14, 2); // one fell
    // a ring of candles hangs over the duel
    const cy = 5.9,
      cz = 13.1;
    k.add(new T.TorusGeometry(1.05, 0.05, 6, 28).rotateX(H).translate(0, cy, cz), 0, { edge: 0.5 });
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * PI * 2;
      k.chain(V(Math.cos(a) * 1.05, cy, cz + Math.sin(a) * 1.05), V(0, 9, cz), 0.05, 0.02, 0);
    }
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * PI * 2;
      k.candle(Math.cos(a) * 1.05, cy + 0.04, cz + Math.sin(a) * 1.05, k.R(0.08, 0.2));
    }
    k.chain(V(0, 9, cz), V(0, 9.4, cz), 0, 0.03, 0);
    for (let i = 0; i < 26; i++) {
      const a = k.R(0, 6.28),
        r = k.R(2.9, 5.3),
        s = k.R(0.1, 0.32),
        x = Math.cos(a) * Math.min(r, 3);
      if (Math.abs(x) < 1.7) continue;
      k.box(s * 1.4, s, s, x, 0, Math.sin(a) * r + 2 + Z, k.R(0, 3));
    }
    k.rubble(14, 4.4, 20, 1, 1.5, 0.1, 0.4);
    slab(k, 13, 22, 0, 15.2);
    // the hall's old kings keep watch from between the piers
    for (const s of [-1, 1]) statue(k, s * 4.95, 10.5 + 7 * (s > 0 ? 0 : 1) - 0.0, 1.3, -s * H);
    for (const [X, z] of [
      [-2.9, 4.6],
      [2.9, 4.6],
      [-2.6, 13.2],
      [2.6, 13.2],
    ])
      k.banner(X, 3, z + Z, PI);
    for (const [X, z, l] of [
      [-2.25, 3.3, 14],
      [2.25, 3.3, 14],
      [-1.9, 9.6, 10],
      [1.9, 9.6, 10],
    ])
      k.brazier(X, z + Z, 1, l);
    k.torch(-1.4, 2.0, 25.3, PI, 6);
    k.torch(1.4, 2.0, 25.3, PI, 6);
    const ms = [];
    for (const z of [4.6, 6.8, 9.5, 12])
      for (let j = 0; j < 2; j++) ms.push(k.mist((j - 0.5) * 3, 1.2 + 0.5 * j, z + Z, 11, 5));
    const gate = k.halo(0, 2.6, 27.6, 9, '#a9bec0', 0.3);
    return {
      name: 'The Hall of Pillars',
      title: 'The Hollow Crown',
      c: ['#2d2723', '#48433c', '#4a3624', '#d6caa8', '#3a3633', '#4c4740', '#3a3128', '#ff7a30'],
      rect: [-6.2, 6.2, 0, 29.4],
      amb: {
        fog: '#34403f',
        den: 0.045,
        key: '#ffe0bf',
        ki: 3.3,
        rimA: '#bfe0e6',
        rai: 3.0,
        rimB: '#ffc48a',
        rbi: 1.9,
        hs: '#9fb2b4',
        hg: '#33281f',
        hi: 0.95,
        exp: 1.16,
        zen: '#121819',
        cc: '#3a4446',
        moon: 0.25,
        dust: '#c8b8a0',
      },
      path: [
        [0, 0],
        [0, 4.4],
        [0, 8],
        [0, 10.6],
        [0, 12],
        [0, 12.7],
        [0.95, 13.9],
        [1.2, 15.7],
        [0.6, 18.5],
        [0, 22],
        [0, 25.9],
        [0, 29.4],
      ],
      fight: [0, 12],
      exit: [0, 29.4, 0],
      update(z, t, h) {
        gate.material.color.set('#a9bec0').lerp(new T.Color('#ff5a24'), h);
        for (const m of ms) m.material.color.set('#8fa1a4').lerp(new T.Color('#a04a30'), h);
      },
    };
  },
};

// ---------- the ember bridge: a duel on a platform over a burning abyss
const BRIDGE = {
  fight: 1,
  build(k) {
    // the gatehouse on the near cliff
    k.wall(8.4, 9, 1, 0, 0.5, 0, [[0, 3, 2.8]]);
    k.merlons(8.2, 9, 0.5);
    vault(k, 0.5, 4.2, 1.5, 2.8);
    for (const s of [-1, 1]) k.box(2.4, 9, 3.7, s * 3, 0, 2.35);
    k.wall(8.4, 9, 0.8, 0, 4.1, 0, [[0, 3, 2.8]]);
    k.box(8.4, 0.5, 4.2, 0, 9, 2.35);
    for (const [x, y, z, r] of [
      [-3, -4, 1.5, 4.6],
      [3.5, -5, 0.5, 5],
      [0, -9, -1, 6],
      [-5, -14, 2, 6],
      [4, -18, 0, 7],
      [0, -2.5, 3.2, 2.6],
    ])
      k.rock(r, x, y, z, 1.3);
    // the deck, its broken parapets, and the piers below
    k.box(3.4, 1.0, 39.6, 0, -1.0, 24.2, 0, 1);
    for (const s of [-1, 1])
      for (let z = 4.4; z < 43.6;) {
        const l = k.R(1.6, 5),
          gap = k.r() < 0.3 ? k.R(0.6, 2.2) : 0;
        const a = z,
          b = Math.min(z + l, 43.8);
        if (!(a < 26.8 && b > 15.2)) {
          k.box(0.34, k.R(0.55, 0.95), b - a, s * 1.86, 0, (a + b) / 2);
          k.box(0.48, 0.12, b - a, s * 1.86, -0.12, (a + b) / 2);
        }
        z = b + gap;
      }
    for (const z of [10, 32]) {
      k.box(2.8, 46, 2.8, 0, -47, z);
      k.box(3.4, 1.2, 3.4, 0, -2.2, z);
    }
    k.arch(2.6, 1.0, 3.0, 0, -3.7, 7.3, H);
    k.arch(4.5, 1.3, 3.0, 0, -6.6, 38, H);
    k.arch(9.6, 1.4, 3.0, 0, -14.6, 21, H, 1.25);
    // the duelling ground
    k.cyl(5.4, 5.4, 1.2, 0, -1.2, 21, 28, 1);
    k.add(new T.CylinderGeometry(5.4, 1.6, 9, 20, 1, true).translate(0, -5.7, 21), 5, { ao: 0.6 });
    k.box(3.2, 40, 3.2, 0, -50, 21);
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * PI * 2 + 0.06;
      if (Math.abs(Math.sin(a)) > 0.9) continue; // the way in and out
      const x = Math.cos(a) * 5.15,
        z = 21 + Math.sin(a) * 5.15;
      if (k.r() < 0.82) k.box(0.5, k.R(0.4, 0.9), 1.0, x, 0, z, -a);
    }
    for (const a of [0.55, 2.55, 3.75, 5.7]) {
      const x = Math.cos(a) * 4.7,
        z = 21 + Math.sin(a) * 4.7;
      k.col(x, z, k.R(2.6, 5.2), 0.32);
      k.rubble(5, x, z, 0.8, 0.8, 0.1, 0.35);
    }
    k.brazier(3.6, 21, 1.15, 15);
    k.brazier(-3.6, 21, 1.15, 15);
    k.chain(V(4.9, -1, 18), V(13, -15, 12), 3, 0.06);
    k.chain(V(-4.9, -1, 24), V(-12, -20, 30), 4, 0.06);
    // the far tower
    k.wall(9, 16, 1.2, 0, 44.6, 0, [[0, 3, 2.9]]);
    k.wall(9, 16, 1.2, 0, 50.4, 0, [[0, 3, 2.9]]);
    for (const s of [-1, 1]) k.box(1.2, 16, 6.9, s * 3.9, 0, 47.5);
    k.merlons(9, 16, 44.4);
    slab(k, 7, 6, 0, 47.5);
    for (const y of [6, 9.5, 12.5]) for (const x of [-2.4, 2.4]) k.box(0.18, 0.8, 0.05, x, y, 43.95, 0, 7);
    k.torch(1.3, 2.3, 44.0, PI, 7);
    k.torch(-1.3, 2.3, 44.0, PI, 7);
    k.torch(1.3, 2.3, 0.0, PI, 7);
    k.torch(-1.3, 2.3, 0.0, PI, 7);
    k.rock(6, 0, -9, 47.5, 1.2);
    k.banner(0, 7.4, 43.9, PI, 1.6, 4.2, { bg: '#1c1018', fg: '#8a5cff', e: 'crown' });
    for (const [x, z] of [
      [-6, 33],
      [6.5, 31],
      [-5.5, 9],
    ])
      k.rock(3, x, -32, z, 6);
    // towers rising out of the dark
    for (const [x, z, h] of [
      [17, 12, 20],
      [-18, 30, 26],
      [-15, 6, 14],
      [21, 38, 30],
    ]) {
      k.box(6, 70, 6, x, -70 + h, z);
      k.merlons(6, h, z - 3, x);
      k.merlons(6, h, z + 3, x);
      for (let y = h - 6; y > h - 24; y -= 5) k.box(0.2, 0.9, 0.05, x, y, z - 3.03, 0, 7);
    }
    k.backdrop(-70, 8, 25, 140, 50, H, '#2a1614', 'spires');
    k.backdrop(70, 6, 25, 140, 44, -H, '#2a1614', 'spires');
    k.backdrop(0, 5, 95, 160, 40, PI, '#2a1614', 'spires');
    // the burning deep
    const g = new T.Mesh(
      new T.CircleGeometry(160, 40).rotateX(-H),
      new T.MeshBasicMaterial({
        map: deep(),
        color: '#c8501e',
        fog: false,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      }),
    );
    g.position.set(0, -60, 24);
    g.renderOrder = -3;
    k.g.add(g);
    const mists = [];
    for (const [y, o] of [
      [-5, 0.28],
      [-13, 0.32],
    ]) {
      const m = new T.Mesh(
        new T.PlaneGeometry(120, 120).rotateX(-H),
        new T.MeshBasicMaterial({
          map: mistDeep(),
          color: '#c06a40',
          transparent: true,
          opacity: o,
          depthWrite: false,
        }),
      );
      m.position.set(0, y, 24);
      k.g.add(m);
      mists.push(m);
    }
    k.embers(-14, 14, -22, 1, 2, 46, 34, { up: 0.9 });
    k.embers(-4, 4, -1, 3, 15, 27, 5, { up: 0.5 });
    return {
      name: 'The Ember Bridge',
      title: 'Keeper of the Span',
      c: ['#2a2420', '#4e4641', '#3a2a1c', '#d6caa8', '#2a2624', '#56504a', '#3a3128', '#ff6a20'],
      rect: [-5.5, 5.5, 0, 50.4],
      amb: {
        fog: '#2b1b17',
        den: 0.026,
        key: '#ffd2a8',
        ki: 2.7,
        rimA: '#ff7a3a',
        rai: 2.8,
        rimB: '#9fb0ff',
        rbi: 1.0,
        hs: '#4a3a40',
        hg: '#7a3418',
        hi: 0.95,
        exp: 1.18,
        zen: '#0a0608',
        cc: '#3a2020',
        moon: 0.25,
        dust: '#ffb080',
      },
      path: [
        [0, 0],
        [0, 4.4],
        [0, 12],
        [0, 18.6],
        [0, 20],
        [0, 20.7],
        [0.95, 21.9],
        [1.05, 23.5],
        [0.35, 25.5],
        [0, 28],
        [0, 40],
        [0, 50.6],
      ],
      fight: [0, 20],
      exit: [0, 50.6, 0],
      cams: [{ p: [-4.5, 2.2, 9], r: 7 }],
      update(z, t) {
        mists[0].position.x = Math.sin(t * 0.05) * 6;
        mists[1].position.x = Math.cos(t * 0.04) * 8;
      },
    };
  },
};

// ---------- the ossuary: a domed crypt walled with the dead, a shaft of moonlight through its eye
const OSSUARY = {
  fight: 1,
  build(k) {
    const C = 13.5,
      Rw = 8.3;
    vault(k, 0, 5.6, 1.5, 2.6);
    vault(k, 21.4, 25.6, 1.5, 2.6);
    slab(k, 17, 17, 0, C);
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * PI * 2,
        x = Math.cos(a) * Rw,
        z = C + Math.sin(a) * Rw;
      if (Math.abs(Math.cos(a)) < 0.2) continue; // the two doors
      const ry = -a + H;
      k.box(2.5, 7.2, 0.8, x, 0, z, ry);
      // shelves of skulls on the inner face
      const n = V(-Math.cos(a), 0, -Math.sin(a));
      for (const y of [0.9, 1.8, 2.7, 3.6]) {
        const sx = x + n.x * 0.45,
          sz = z + n.z * 0.45;
        k.box(2.3, 0.08, 0.36, sx, y - 0.08, sz, ry, 5);
        for (let j = 0; j < 6; j++) {
          const o = (j - 2.5) * 0.36,
            px = sx + Math.cos(ry) * o,
            pz = sz - Math.sin(ry) * o;
          if (k.r() < 0.86) k.skull(px, y, pz, k.R(0.85, 1.1), ry + PI + k.R(-0.4, 0.4));
        }
      }
    }
    // door walls
    for (const s of [-1, 1]) k.wall(5, 7.2, 0.8, 0, C + s * 8.2, 0, [[0, 3, 2.6]]);
    // the dome with its eye
    const d = new T.SphereGeometry(8.7, 28, 10, 0, PI * 2, 0.22, H - 0.22).scale(1, 0.5, 1).translate(0, 7.1, C);
    k.add(d, 5, { ao: 0.6 });
    k.add(new T.TorusGeometry(1.9, 0.18, 6, 24).rotateX(H).translate(0, 7.1 + 4.24, C), 5);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * PI * 2 + PI / 8,
        x = Math.cos(a) * 6.1,
        z = C + Math.sin(a) * 6.1;
      k.col(x, z, 7.1, 0.3);
    }
    // sarcophagi
    for (const a of [0.62, 2.52, 3.76, 5.66]) {
      const x = Math.cos(a) * 4.7,
        z = C + Math.sin(a) * 4.7,
        ry = -a;
      k.box(0.95, 0.75, 2.2, x, 0, z, ry);
      k.box(1.1, 0.16, 2.35, x, 0.75, z, ry);
      k.box(0.12, 0.05, 1.2, x, 0.91, z, ry);
      k.candles(4, x, 0.91, z, 0.3, 0.3);
      k.bones(4, x, 0, z, 1, 1);
    }
    for (let i = 0; i < 8; i++) {
      const a = k.R(0, PI * 2),
        r = k.R(6.6, 7.4);
      if (Math.abs(Math.cos(a)) < 0.3) continue;
      k.bones(6, Math.cos(a) * r, 0, C + Math.sin(a) * r, 0.5, 0.5);
      k.candles(3, Math.cos(a) * (r - 0.4), 0, C + Math.sin(a) * (r - 0.4), 0.3, 0.3);
    }
    // the circle he waits in
    k.add(new T.RingGeometry(2.9, 3.05, 48).rotateX(-H).translate(0, 0.012, C), 7);
    k.add(new T.RingGeometry(3.4, 3.46, 48).rotateX(-H).translate(0, 0.012, C), 7);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * PI * 2;
      k.box(0.08, 0.02, 0.36, Math.cos(a) * 3.22, 0, C + Math.sin(a) * 3.22, -a, 7);
    }
    k.brazier(5.3, C, 1, 12);
    k.brazier(-5.3, C, 1, 12);
    k.torch(-1.2, 2, 5.55, 0, 6);
    k.torch(1.2, 2, 21.45, PI, 6);
    k.shaft(0, 11.3, C, 1.55, 2.9, '#b8cce0', 0.2);
    k.halo(0, 11.3, C, 4, '#c8d8e8', 0.25);
    return {
      name: 'The Ossuary',
      title: 'Warden of the Bones',
      c: ['#2a2724', '#46413b', '#3a2a1c', '#e0d4b4', '#2e2b28', '#4a443d', '#b4a68a', '#b08aff'],
      mo: { l6: 7, s6: 3, r6: 0.7 },
      rect: [-8.5, 8.5, 0, 25.6],
      amb: {
        fog: '#1c1916',
        den: 0.05,
        key: '#d6dee6',
        ki: 2.9,
        rimA: '#ffb070',
        rai: 2.2,
        rimB: '#8090b0',
        rbi: 1.3,
        hs: '#4a4440',
        hg: '#1a1410',
        hi: 0.8,
        exp: 1.22,
        zen: '#0a0c10',
        cc: '#30343a',
        moon: 0.6,
        dust: '#d0d8e0',
      },
      path: [
        [0, 0],
        [0, 4],
        [0, 8.5],
        [0, 11.2],
        [0, 12.4],
        [0, 13.1],
        [0.95, 14.3],
        [1.1, 16],
        [0.4, 18.3],
        [0, 21],
        [0, 25.6],
      ],
      fight: [0, 12.4],
      exit: [0, 25.6, 0],
    };
  },
};

// ---------- the burning chapel: roof fallen in, a red sky, a rose window over the altar
const CHAPEL = {
  fight: 1,
  build(k) {
    const Hn = 11; // nave height
    slab(k, 12.8, 37, 0, 20);
    k.wall(13.2, 15, 1, 0, 2, 0, [
      [0, 3.2, 3.4, 1.4],
      [0, 2.6, 9.4, 1.5, 7],
    ]);
    // the east end and its rose
    {
      const S = new T.Shape();
      S.moveTo(-6.6, 0);
      S.lineTo(6.6, 0);
      S.lineTo(6.6, 13);
      S.lineTo(0, 17.5);
      S.lineTo(-6.6, 13);
      S.closePath();
      const P = new T.Path();
      P.absarc(0, 10, 3.0, 0, PI * 2, true);
      S.holes.push(P);
      k.add(new T.ExtrudeGeometry(S, { depth: 1, bevelEnabled: false, curveSegments: 28 }).translate(0, 0, 38), 5);
      k.add(new T.TorusGeometry(3.0, 0.16, 6, 36).translate(0, 10, 38), 5);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * PI * 2;
        k.limb(V(0, 10, 38.1), V(Math.cos(a) * 3, 10 + Math.sin(a) * 3, 38.1), 0.06, 0.06, 5, 5);
      }
      const rose = new T.Mesh(new T.CircleGeometry(3.05, 36), new T.MeshBasicMaterial({ map: roseTex(), fog: false }));
      rose.position.set(0, 10, 38.7);
      rose.rotation.y = PI;
      k.g.add(rose);
      k.halo(0, 10, 37.6, 11, '#ff7a3a', 0.35);
    }
    // altar
    k.box(5, 0.25, 3, 0, 0, 35.6);
    k.box(4, 0.25, 2.4, 0, 0.25, 35.8);
    k.box(2.4, 1.0, 1, 0, 0.5, 36.2);
    k.candles(9, 0, 1.5, 36.2, 1.1, 0.35);
    // arcades, clerestory, aisle walls
    const cols = [6, 10, 14, 18, 22, 26, 30, 34];
    for (const s of [-1, 1]) {
      for (const z of cols) k.col(s * 3.6, z, 5.2, 0.36);
      for (let i = 0; i < cols.length - 1; i++) k.arch(1.6, 0.4, 0.55, s * 3.6, 5.0, cols[i] + 2, H, 1.4);
      const hl = [];
      for (let z = 8; z < 34; z += 4) hl.push([20 - z, 1.2, 1.5, 1.4, 0.5]);
      const ch = Hn - 7.6;
      k.wall(
        30,
        ch,
        0.6,
        s * 3.6,
        20,
        H,
        hl,
        5,
        k.broken(30, ch, 14, 1.2).map(([x, y]) => [x, Math.max(y, 2.7)]),
        7.6,
      );
      const ws = [];
      for (let z = 6; z < 36; z += 4) if (s > 0 || Math.abs(z - 26) > 1.5) ws.push([20 - z, 1.5, 4.6, 1.4, 1.6]);
      if (s < 0) ws.push([-6, 2.6, 2.6, 1.4]);
      k.wall(36, 7.4, 0.8, s * 6.4, 20, H, ws);
      k.box(2.8, 0.4, 36, s * 5.0, 7.0, 20, 0, 2);
    }
    // the ribs that still stand, and the beams that do not
    for (const z of [10, 30]) k.arch(3.4, 0.38, 0.5, 0, Hn - 0.4, z, 0, 1.6);
    k.limb(V(-3.6, Hn, 14.5), V(1.5, 1.6, 15.4), 0.2, 0.18, 2);
    k.limb(V(3.6, Hn - 1, 25), V(4.8, 0.2, 21), 0.18, 0.16, 2);
    // a column lies across the left aisle
    k.add(new T.CylinderGeometry(0.36, 0.36, 4.6, 10).rotateZ(H).rotateY(0.5).translate(4.6, 0.36, 12.2), 5);
    k.rubble(22, 4.8, 12, 1.4, 2, 0.12, 0.5);
    k.rubble(16, -4.6, 31, 1.2, 1.6, 0.12, 0.45);
    // pews, some thrown down
    for (const s of [-1, 1])
      for (const z0 of [6, 23])
        for (let i = 0; i < 4; i++) {
          const z = z0 + i * 1.6 + k.R(-0.1, 0.1),
            x = s * 2.1,
            r = k.r() < 0.25 ? k.R(-0.6, 0.6) : k.R(-0.05, 0.05);
          if (k.r() < 0.15) continue;
          k.box(2.0, 0.08, 0.42, x, 0.42, z, r, 2);
          k.box(2.0, 0.5, 0.07, x, 0.5, z + 0.22, r, 2);
          for (const e of [-0.92, 0.92]) k.box(0.07, 0.46, 0.42, x + Math.cos(r) * e, 0, z - Math.sin(r) * e, r, 2);
        }
    for (const [x, z, s] of [
      [4.8, 9, 1.1],
      [-4.6, 31.5, 0.9],
      [-1.8, 34, 0.6],
      [4.4, 26.5, 0.7],
    ]) {
      k.rubble(6, x, z, 0.5, 0.5, 0.1, 0.25, 2);
      k.fire(x, 0.25, z, { s, i: 13 * s, r: 9 });
    }
    k.torch(-1.4, 2.3, 2.6, 0, 6);
    k.torch(1.4, 2.3, 2.6, 0, 6);
    for (const z of [12, 28])
      for (const s of [-1, 1])
        k.banner(s * 3.25, 7.4, z, s * -H, 1.1, 3.2, { bg: '#5a1a14', fg: '#d0a24c', e: 'cross' });
    // the side door and the porch beyond
    slab(k, 3.6, 3.2, -8, 26);
    k.embers(-6, 6, 0, 10, 4, 36, 24, { up: 0.7 });
    k.embers(-6, 6, 9, 12, 4, 36, 10, { up: -0.3, c: '#ffa050' });
    k.backdrop(0, 18, 80, 140, 50, PI, '#3a1412', 'spires');
    return {
      name: 'The Burning Chapel',
      title: 'The Unhallowed',
      c: ['#2a2420', '#4c443d', '#3a2616', '#e6dcc0', '#2a2624', '#58504a', '#3a3128', '#ff7a30'],
      rect: [-6.5, 6.5, 0, 38],
      amb: {
        fog: '#3a201a',
        den: 0.03,
        key: '#ffbe8a',
        ki: 3.0,
        rimA: '#ff6a3a',
        rai: 2.6,
        rimB: '#9ab0ff',
        rbi: 1.4,
        hs: '#7a4a40',
        hg: '#2a1612',
        hi: 0.9,
        exp: 1.15,
        zen: '#14060a',
        cc: '#6a2416',
        moon: 0.4,
        dust: '#ffb890',
      },
      path: [
        [0, 0],
        [0, 2.4],
        [0, 8],
        [0, 16.8],
        [0, 18],
        [0, 18.7],
        [-0.95, 19.9],
        [-1.6, 21.6],
        [-2.8, 24.2],
        [-4.6, 26],
        [-6.4, 26],
        [-9.6, 26],
      ],
      fight: [0, 18],
      exit: [-9.6, 26, -H],
    };
  },
};

// a stone knight, hands on the pommel of a sword stood point-down: s is his scale, he faces +z turned by ry
function statue(k, x, z, s, ry, kk = 1) {
  k.push(x, z, ry);
  const L = (a, b, r0, r1) =>
    k.limb(V(a[0] * s, a[1] * s, a[2] * s), V(b[0] * s, b[1] * s, b[2] * s), r0 * s, r1 * s, kk, 8);
  k.box(1.5 * s, 0.5 * s, 1.3 * s, 0, 0, 0, 0, kk);
  k.box(1.25 * s, 0.25 * s, 1.05 * s, 0, 0.5 * s, 0, 0, 0);
  const y0 = 0.75;
  for (const sd of [-1, 1]) {
    L([sd * 0.2, y0, -0.05], [sd * 0.22, y0 + 0.9, 0], 0.13, 0.16);
    L([sd * 0.22, y0 + 0.9, 0], [sd * 0.18, y0 + 1.75, 0.02], 0.16, 0.19);
    k.box(0.26 * s, 0.12 * s, 0.4 * s, sd * 0.2 * s, y0 * s, 0.05 * s, 0, kk);
  }
  k.box(0.62 * s, 0.6 * s, 0.4 * s, 0, (y0 + 1.6) * s, 0, 0, kk);
  k.box(0.72 * s, 0.62 * s, 0.44 * s, 0, (y0 + 2.15) * s, 0, 0, kk);
  k.box(0.9 * s, 0.14 * s, 0.5 * s, 0, (y0 + 2.7) * s, 0, 0, kk);
  for (const sd of [-1, 1]) {
    k.cyl(0.2 * s, 0.24 * s, 0.26 * s, sd * 0.46 * s, (y0 + 2.6) * s, 0, 10, kk);
    L([sd * 0.46, y0 + 2.65, 0], [sd * 0.3, y0 + 2.05, 0.34], 0.1, 0.12);
    L([sd * 0.3, y0 + 2.05, 0.34], [sd * 0.06, y0 + 1.95, 0.5], 0.09, 0.1);
  }
  k.cyl(0.17 * s, 0.17 * s, 0.32 * s, 0, (y0 + 2.86) * s, 0, 10, kk);
  k.cyl(0.18 * s, 0.13 * s, 0.12 * s, 0, (y0 + 3.18) * s, 0, 10, kk);
  // the sword, point down before him
  k.box(0.12 * s, 1.9 * s, 0.04 * s, 0, 0.6 * s, 0.5 * s, 0, 0);
  k.box(0.6 * s, 0.07 * s, 0.08 * s, 0, 2.5 * s, 0.5 * s, 0, 0);
  k.cyl(0.035 * s, 0.035 * s, 0.4 * s, 0, 2.57 * s, 0.5 * s, 6, 0);
  k.pop();
}

// ---------- the throne room: where the king of the hold waits, at the end of a circuit
const THRONE = {
  fight: 1,
  build(k) {
    slab(k, 15, 42, 0, 20);
    // the doors in and out
    k.wall(16, 13, 1.1, 0, 0.6, 0, [[0, 3.2, 3]]);
    k.wall(16, 13, 1.1, 0, 39.6, 0, [[0, 3, 2.8, 1]]);
    for (const s of [-1, 1]) k.box(0.9, 13, 40, s * 7.6, 0, 20);
    // the nave: paired columns and pointed arches, a clerestory above
    for (let z = 4; z <= 36; z += 4) {
      for (const s of [-1, 1]) k.col(s * 4.4, z, 7.6, 0.42, { seg: 12 });
      if (z < 36) for (const s of [-1, 1]) k.arch(1.55, 0.35, 0.6, s * 4.4, 7.3, z + 2, H, 5, 1);
    }
    for (let z = 4; z <= 36; z += 4) k.arch(3.95, 0.4, 0.7, 0, 7.3, z, 0, 5, 1);
    k.box(15, 0.6, 40, 0, 12.4, 20);
    // the carpet down the middle, gold-edged
    k.box(2.2, 0.02, 25, 0, 0, 14.5, 0, 3);
    for (const s of [-1, 1]) k.box(0.1, 0.025, 25, s * 1.12, 0, 14.5, 0, 0);
    // the dais and the throne
    k.box(6.4, 0.25, 8.4, 0, 0, 31.2);
    k.box(5.6, 0.25, 7.6, 0, 0.25, 31.4);
    k.box(4.8, 0.25, 6.4, 0, 0.5, 31.8, 0, 0);
    k.box(1.7, 0.6, 1.3, 0, 0.75, 32.4);
    k.box(1.8, 3.6, 0.35, 0, 0.75, 33.1);
    for (const s of [-1, 1]) {
      k.box(0.25, 1.1, 1.3, s * 0.85, 0.75, 32.4, 0, 0);
      k.cyl(0.14, 0.1, 0.9, s * 0.8, 4.3, 33.1, 8, 0);
    }
    k.arch(0.55, 0.12, 0.4, 0, 4.15, 33.1, 0, 0, 1);
    // stone kings stand along the nave and over the throne
    for (const z of [8, 20]) for (const s of [-1, 1]) statue(k, s * 6.1, z, 1.55, -s * H);
    for (const s of [-1, 1]) statue(k, s * 5.7, 33.5, 1.9, -s * 0.5 + PI);
    // light: braziers on the dais, fires down the nave, the forge-glow behind the throne
    for (const s of [-1, 1]) k.brazier(s * 2.2, 29.6, 1.15, 16);
    for (const z of [6, 14, 22]) for (const s of [-1, 1]) k.brazier(s * 3.3, z, 0.95, 11);
    for (let z = 4; z <= 36; z += 8) for (const s of [-1, 1]) k.torch(s * 4.0, 3.4, z, s > 0 ? -H : H, 5);
    k.wall(4.6, 9, 0.4, 0, 39.0, 0, [[0, 2.2, 4.5, 1, 4.5]]);
    const win = k.halo(0, 8, 39.4, 9, '#ff8a3a', 0.45);
    k.shaft(0, 9, 34, 1.2, 3.6, '#ffb070', 0.12);
    for (const z of [10, 18, 26])
      for (const s of [-1, 1])
        k.banner(s * 7.0, 7.5, z, s > 0 ? -H : H, 1.4, 5, { bg: '#4a0e08', fg: '#c8962e', e: 'crown' });
    k.banner(0, 7.6, 33.3, PI, 1.6, 3.6, { bg: '#3a0a06', fg: '#d8a63a', e: 'crown' });
    k.candles(26, 0, 0.75, 30.6, 2.2, 0.5);
    k.rubble(10, -5.6, 26, 1.2, 4, 0.1, 0.4);
    k.bones(10, 3.6, 0, 12, 1.5, 5);
    k.embers(-6, 6, 0.2, 9, 2, 38, 28);
    const ms = [];
    for (const z of [10, 18, 26, 34]) ms.push(k.mist(0, 1.4, z, 13, 5, PI, '#a0563a', 0.18));
    return {
      name: 'The Throne of Cinders',
      title: 'The Cinder King',
      c: ['#a07a34', '#3e3732', '#3a2414', '#7a1a10', '#2a2624', '#5a524a', '#3a3128', '#ffa030'],
      rect: [-7.6, 7.6, 0.6, 40],
      amb: {
        fog: '#3a1e14',
        den: 0.028,
        key: '#ffc890',
        ki: 3.4,
        rimA: '#ff8a40',
        rai: 2.8,
        rimB: '#ffd8a0',
        rbi: 1.8,
        hs: '#8a5a40',
        hg: '#2a1610',
        hi: 0.95,
        exp: 1.18,
        zen: '#120604',
        cc: '#7a2a10',
        moon: 0.1,
        dust: '#ffc890',
      },
      path: [
        [0, 0],
        [0, 3],
        [0, 9],
        [0, 15],
        [0, 16],
        [0, 16.7],
        [0.95, 17.9],
        [2.6, 21],
        [3.0, 26],
        [3.0, 34],
        [1.4, 37.6],
        [0, 39.6],
        [0, 41.4],
      ],
      fight: [0, 16],
      exit: [0, 41.4, 0],
      update(z, t, h) {
        win.material.opacity = 0.4 + 0.08 * Math.sin(t * 1.3);
      },
    };
  },
};

// ---------- passages: the walk between duels
const CLOISTER = {
  build(k) {
    const E = 6;
    slab(k, 4.4, 13.4, 0, 6.4);
    slab(k, 12, 4.4, 7.5, 10.8);
    k.box(12, 0.3, 10, 7.8, -0.32, 3.6, 0, E);
    // outer walls
    k.box(0.6, 4.8, 13.6, -2.4, 0, 6.5);
    k.box(15.6, 4.8, 0.6, 5.6, 0, 13.3);
    // the arcade onto the garth
    const zc = [0.4, 2.6, 4.8, 7.0],
      xc = [4.2, 6.4, 8.6, 10.8, 13];
    for (const z of zc) k.col(2.1, z, 3.4, 0.2, { seg: 8 });
    for (const x of xc) k.col(x, 8.6, 3.4, 0.2, { seg: 8 });
    k.col(2.1, 8.6, 3.4, 0.24);
    for (let i = 0; i < zc.length; i++) {
      const z0 = zc[i],
        z1 = zc[i + 1] ?? 8.6;
      k.arch((z1 - z0) / 2 - 0.2, 0.22, 0.4, 2.1, 3.2, (z0 + z1) / 2, H);
      k.box(0.36, 0.6, z1 - z0 - 0.4, 2.1, 0, (z0 + z1) / 2);
    }
    for (let i = 0; i < xc.length; i++) {
      const x0 = i ? xc[i - 1] : 2.1,
        x1 = xc[i];
      k.arch((x1 - x0) / 2 - 0.2, 0.22, 0.4, (x0 + x1) / 2, 3.2, 8.6, 0);
      k.box(x1 - x0 - 0.4, 0.6, 0.36, (x0 + x1) / 2, 0, 8.6);
    }
    k.box(0.5, 0.6, 9.6, 2.1, 3.4, 4.2);
    k.box(11.4, 0.6, 0.5, 7.6, 3.4, 8.6);
    // a lean-to roof, broken in places
    for (let z = -0.6; z < 13; z += 1.2) {
      if (k.r() < 0.18) continue;
      k.limb(V(-2.2, 4.8, z), V(2.4, 4.0, z), 0.08, 0.08, 2, 5);
      k.box(4.8, 0.06, 1.1, 0.1, 4.45, z, 0, 2);
    }
    for (let x = 2.6; x < 13.4; x += 1.2) {
      if (k.r() < 0.18) continue;
      k.limb(V(x, 4.8, 13.1), V(x, 4.0, 8.4), 0.08, 0.08, 2, 5);
    }
    // the garth: a well and a dead tree
    k.cyl(0.85, 0.85, 0.8, 8.4, 0, 2.8, 14);
    k.add(new T.TorusGeometry(0.85, 0.12, 6, 18).rotateX(H).translate(8.4, 0.8, 2.8), 5);
    k.limb(V(7.6, 0.8, 2.8), V(7.6, 2.4, 2.8), 0.05, 0.05, 2);
    k.limb(V(9.2, 0.8, 2.8), V(9.2, 2.4, 2.8), 0.05, 0.05, 2);
    k.limb(V(7.5, 2.4, 2.8), V(9.3, 2.4, 2.8), 0.05, 0.05, 2);
    k.tree(5.6, 4.4, 4.6);
    k.rubble(14, 9, 5, 3, 3, 0.08, 0.3, E);
    k.torch(-2.08, 2.2, 3.2, H, 7);
    k.torch(-2.08, 2.2, 9.8, H, 6);
    k.torch(7.2, 2.2, 12.98, PI, 7);
    k.mist(8, 0.8, 3, 9, 3, PI, '#8094a0', 0.2);
    k.backdrop(8, 14, -40, 90, 34, 0, '#1a2228', 'spires');
    return {
      name: 'The Cloister',
      c: ['#2a2622', '#4a463f', '#3e2e20', '#d6caa8', '#3a3633', '#524d46', '#33302a', '#ff7a30'],
      rect: [-2.6, 13.6, -0.5, 13.6],
      amb: {
        fog: '#28322f',
        den: 0.045,
        key: '#c8d4dc',
        ki: 2.2,
        rimA: '#b0ccd8',
        rai: 2.0,
        rimB: '#ffb070',
        rbi: 1.6,
        hs: '#7a8c90',
        hg: '#2a241c',
        hi: 0.85,
        exp: 1.2,
        zen: '#080c10',
        cc: '#30393c',
        moon: 0.8,
        dust: '#b8c4c8',
      },
      path: [
        [0, 0],
        [0, 5],
        [0.4, 8.4],
        [2.6, 10.5],
        [6, 10.8],
        [13.6, 10.8],
      ],
      exit: [13.6, 10.8, H],
    };
  },
};
const CRYPT = {
  build(k) {
    const a = 0.45;
    vault(k, 0, 8.4, 1.5, 2.6);
    k.push(0, 8.2, a);
    vault(k, 0, 9, 1.5, 2.6);
    for (const s of [-1, 1])
      for (let z = 1; z < 8.6; z += 2.2) {
        k.box(0.36, 0.06, 1.6, s * 1.5, 1.1, z, 0, 2);
        k.bones(3, s * 1.48, 1.14, z, 0.08, 0.6);
        if (k.r() < 0.7) k.candle(s * 1.45, 1.14, z + k.R(-0.6, 0.6), k.R(0.08, 0.2));
      }
    k.torch(-1.53, 2.0, 5, H, 5);
    k.pop();
    k.box(0.9, 2.6, 1.2, -1.95, 0, 8.7); // the pier at the turn
    for (const s of [-1, 1])
      for (let z = 1.2; z < 7.6; z += 2.2) {
        k.box(0.36, 0.06, 1.6, s * 1.5, 1.1, z, 0, 2);
        k.bones(3, s * 1.48, 1.14, z, 0.08, 0.6);
        if (k.r() < 0.7) k.candle(s * 1.45, 1.14, z + k.R(-0.6, 0.6), k.R(0.08, 0.2));
      }
    k.torch(1.53, 2.0, 3.5, -H, 5);
    // the iron gate stands open
    k.push(-1.4, 0.3, -1.9);
    for (let x = 0.1; x < 1.5; x += 0.22) k.box(0.05, 2.4, 0.05, x, 0, 0, 0, 0, { edge: 0.4 });
    for (const y of [0.3, 1.2, 2.2]) k.box(1.5, 0.06, 0.06, 0.75, y, 0, 0, 0);
    k.pop();
    const end = V(Math.sin(a) * 9, 0, 8.2 + Math.cos(a) * 9);
    return {
      name: 'The Crypt Stair',
      c: ['#2a2622', '#3e3a34', '#3a2a1c', '#e0d4b4', '#2a2624', '#44403a', '#b4a68a', '#ff7a30'],
      mo: { l6: 7, s6: 3, r6: 0.7 },
      rect: [-1.8, 5.5, 0, 16.5],
      amb: {
        fog: '#15120f',
        den: 0.07,
        key: '#c9a888',
        ki: 1.2,
        rimA: '#ffb070',
        rai: 1.4,
        rimB: '#8a6a50',
        rbi: 0.6,
        hs: '#3a3028',
        hg: '#140e0a',
        hi: 0.6,
        exp: 1.28,
        zen: '#050404',
        cc: '#15120f',
        moon: 0,
        dust: '#d8b890',
      },
      path: [
        [0, 0],
        [0, 4],
        [0, 7.4],
        [Math.sin(a) * 1.2, 8.2 + Math.cos(a) * 1.2],
        [Math.sin(a) * 5, 8.2 + Math.cos(a) * 5],
        [end.x, end.z],
      ],
      exit: [end.x, end.z, a],
    };
  },
};

export const SETS = [HALL, BRIDGE, OSSUARY, CHAPEL];
export { THRONE };
export const PASSAGES = [CLOISTER, CRYPT];

// ---------- painted textures
function deep() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d'),
    g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,190,120,1)');
  g.addColorStop(0.15, 'rgba(255,110,40,.8)');
  g.addColorStop(0.5, 'rgba(120,30,10,.35)');
  g.addColorStop(1, 'rgba(20,4,2,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 60; i++) {
    x.strokeStyle = `rgba(255,${140 + Math.random() * 80},60,${Math.random() * 0.35})`;
    x.lineWidth = 1 + Math.random() * 3;
    x.beginPath();
    let px = 128 + (Math.random() - 0.5) * 160,
      py = 128 + (Math.random() - 0.5) * 160;
    x.moveTo(px, py);
    for (let j = 0; j < 6; j++) x.lineTo((px += (Math.random() - 0.5) * 30), (py += (Math.random() - 0.5) * 30));
    x.stroke();
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}
function mistDeep() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  for (let i = 0; i < 70; i++) {
    const a = Math.random() * 256,
      b = Math.random() * 256,
      r = 20 + Math.random() * 60,
      h = x.createRadialGradient(a, b, 0, a, b, r);
    h.addColorStop(0, 'rgba(255,255,255,.3)');
    h.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = h;
    x.fillRect(0, 0, 256, 256);
  }
  const g = x.createRadialGradient(128, 128, 60, 128, 128, 128);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,1)');
  x.globalCompositeOperation = 'destination-out';
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 256);
  return new T.CanvasTexture(c);
}
function roseTex() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const x = c.getContext('2d'),
    C = 256,
    cols = ['#ff5a2a', '#ffb040', '#c02818', '#ff8a3a', '#7a1a40', '#ffd070'];
  x.fillStyle = '#180604';
  x.fillRect(0, 0, 512, 512);
  for (let ring = 0; ring < 3; ring++) {
    const n = [6, 12, 24][ring],
      r0 = [40, 110, 180][ring],
      r1 = [100, 170, 250][ring];
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2,
        a1 = ((i + 1) / n) * Math.PI * 2,
        m = (a0 + a1) / 2;
      x.fillStyle = cols[(i + ring * 2) % cols.length];
      x.globalAlpha = 0.65 + Math.random() * 0.35;
      x.beginPath();
      x.arc(C + Math.cos(m) * (r0 + r1) * 0.5, C + Math.sin(m) * (r0 + r1) * 0.5, (r1 - r0) * 0.42, 0, 7);
      x.fill();
    }
  }
  x.globalAlpha = 1;
  x.fillStyle = '#ffd070';
  x.beginPath();
  x.arc(C, C, 34, 0, 7);
  x.fill();
  x.strokeStyle = '#140504';
  x.lineWidth = 9;
  for (const r of [38, 106, 176, 250]) {
    x.beginPath();
    x.arc(C, C, r, 0, 7);
    x.stroke();
  }
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    x.beginPath();
    x.moveTo(C + Math.cos(a) * (i % 2 ? 106 : 38), C + Math.sin(a) * (i % 2 ? 106 : 38));
    x.lineTo(C + Math.cos(a) * 250, C + Math.sin(a) * 250);
    x.stroke();
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}
