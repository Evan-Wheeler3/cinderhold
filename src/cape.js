import * as T from 'three';
import { V } from './kit.js';
// n name, l length, w half width, f flare, sh shape, col collar, p pattern, a/b/c colours, fb fabric layer, e emblem
const C = (n, l, w, f, sh, col, p, a, b, c, o = {}) => ({ n, l, w, f, sh, col, p, a, b, c, ...o });
export const CAPES = [
  C('Burial Shroud', 1.15, 0.17, 0.5, 'tatter', 0, 'plain', '#4a4338', '#2b261f', '#6b6250'),
  C('Road Cloak', 0.95, 0.18, 0.6, 'full', 0, 'hem', '#3b2f22', '#1f1812', '#5a4a34'),
  C('Levy Half-Cape', 0.8, 0.12, 0.5, 'half', 0, 'stripe', '#4d1a15', '#25100d', '#7a6a50'),
  C('Bandit Strips', 1.0, 0.18, 0.5, 'strips', 0, 'plain', '#3a3d34', '#1d1f1a', '#56584a'),
  C('Wolfhide', 0.85, 0.19, 0.5, 'round', 'fur', 'fur', '#4a3b2c', '#241b13', '#7a6750', { fb: 4 }),
  C('Gallows Red', 1.22, 0.18, 0.65, 'tatter', 0, 'plain', '#5a1712', '#210a08', '#7d2a20'),
  C('Mail Mantle', 0.6, 0.2, 0.5, 'round', 0, 'mail', '#6b6f73', '#33363a', '#8a8e92', { fb: 3, m: 1 }),
  C("Tanner's Hide", 1.02, 0.18, 0.45, 'swallow', 'mantle', 'patch', '#4a2f1e', '#24160d', '#6b4a30', { fb: 4 }),
  C('Penitent Cross', 1.2, 0.18, 0.6, 'full', 0, 'emblem', '#2c2b29', '#141312', '#8d8470', { e: 'cross' }),
  C('Bear of Karth', 1.2, 0.2, 0.55, 'tatter', 'fur', 'fur', '#2d231b', '#130e0a', '#5a4836', { fb: 4 }),
  C('Ashfall', 1.28, 0.18, 0.7, 'tatter', 0, 'burn', '#1c1b1e', '#09090a', '#ff5a1c', { g: 1 }),
  C('Raven Feathers', 1.1, 0.2, 0.55, 'round', 'feather', 'feather', '#17181f', '#08080c', '#39405a'),
  C('Split Night', 1.34, 0.18, 0.6, 'split', 0, 'hem', '#131218', '#060608', '#4a4256'),
  C('Bone Banner', 1.25, 0.17, 0.5, 'tatter', 'spikes', 'emblem', '#1d1714', '#0c0908', '#a89a7c', { e: 'skull' }),
  C("Widow's Web", 1.3, 0.18, 0.8, 'lace', 0, 'web', '#1c1524', '#0a070e', '#6a5484'),
  C('Drake Wing', 1.15, 0.21, 0.75, 'wing', 'scale', 'vein', '#2b1512', '#120706', '#6e2c1c', { fb: 4 }),
  C('Blood Oath', 1.36, 0.19, 0.75, 'full', 'mantle', 'rune', '#3b090d', '#150305', '#ff2a3a', { g: 1 }),
  C('Plague Wrap', 1.2, 0.18, 0.5, 'strips', 'hood', 'patch', '#2f3426', '#14170f', '#5b6444'),
  C('Starless', 1.4, 0.2, 0.85, 'full', 'spikes', 'stars', '#0c0d18', '#040409', '#8a8fd0', { g: 1 }),
  C('Dread Pall', 1.42, 0.21, 0.9, 'tatter', 'feather', 'burn', '#0e0c12', '#040306', '#8a5cff', { g: 1 }),
  C('Banneret Blue', 1.1, 0.18, 0.6, 'full', 0, 'hem', '#1d4152', '#0e222c', '#c09a48'),
  C('Vale Checker', 1.2, 0.18, 0.65, 'full', 0, 'check', '#7a1f1a', '#c9bd9c', '#b08a3e'),
  C('Lion Standard', 1.3, 0.19, 0.7, 'full', 'mantle', 'emblem', '#6b1512', '#2c0907', '#d0a24c', { e: 'lion' }),
  C('Storm Pennon', 1.34, 0.18, 0.7, 'split', 0, 'chevron', '#14304a', '#0a1824', '#b9c9d4'),
  C('Tidecaller', 1.3, 0.2, 0.75, 'round', 'scale', 'scale', '#17525a', '#08242a', '#7fd0c8'),
  C('Ermine Mantle', 1.36, 0.2, 0.8, 'full', 'ermine', 'emblem', '#4a0d1c', '#1f050b', '#d8b45c', { e: 'crown' }),
  C('Sunburst', 1.36, 0.2, 0.8, 'full', 'mantle', 'sun', '#8a5a1c', '#4a2c0c', '#f0cf7c'),
  C('Choir White', 1.44, 0.2, 0.95, 'full', 0, 'rune', '#cfc8b4', '#8f8872', '#ffd36a', { g: 1 }),
  C('Seraph Plumes', 1.4, 0.22, 0.9, 'wing', 'feather', 'feather', '#d4cfc0', '#8d8674', '#f4e4b0', { lt: 1 }),
  C('The Last Train', 1.46, 0.23, 1.25, 'full', 'ermine', 'royal', '#3a0d16', '#160408', '#e0b452', {
    g: 1,
    e: 'crown',
  }),
];
const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
export function emblem(x, k, cx, cy, s, col) {
  x.save();
  x.translate(cx, cy);
  x.scale(s, s);
  x.fillStyle = x.strokeStyle = col;
  x.lineWidth = 0.12;
  x.lineCap = 'round';
  x.lineJoin = 'round';
  const P = (...p) => {
    x.beginPath();
    p.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b)));
    x.closePath();
    x.fill();
  };
  if (k === 'cross') {
    P(
      [-0.12, -1],
      [0.12, -1],
      [0.16, -0.25],
      [0.62, -0.32],
      [0.62, -0.02],
      [0.16, -0.08],
      [0.12, 1.1],
      [-0.12, 1.1],
      [-0.16, -0.08],
      [-0.62, -0.02],
      [-0.62, -0.32],
      [-0.16, -0.25],
    );
  }
  if (k === 'skull') {
    x.beginPath();
    x.arc(0, -0.15, 0.62, 0, 7);
    x.fill();
    x.fillRect(-0.34, 0.2, 0.68, 0.55);
    x.fillStyle = x.strokeStyle = '#0c0907';
    for (const d of [-1, 1]) {
      x.beginPath();
      x.arc(d * 0.25, -0.08, 0.17, 0, 7);
      x.fill();
    }
    P([0, 0.12], [0.09, 0.32], [-0.09, 0.32]);
    for (const d of [-0.17, 0, 0.17]) {
      x.lineWidth = 0.05;
      x.beginPath();
      x.moveTo(d, 0.48);
      x.lineTo(d, 0.78);
      x.stroke();
    }
  }
  if (k === 'crown') {
    P([-0.8, 0.45], [-0.9, -0.45], [-0.45, 0], [0, -0.75], [0.45, 0], [0.9, -0.45], [0.8, 0.45]);
    for (const d of [-0.9, 0, 0.9]) {
      x.beginPath();
      x.arc(d, d ? -0.55 : -0.86, 0.12, 0, 7);
      x.fill();
    }
    x.fillRect(-0.8, 0.55, 1.6, 0.16);
  }
  if (k === 'lion') {
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * 6.283;
      P(
        [Math.cos(a - 0.2) * 0.55, Math.sin(a - 0.2) * 0.55],
        [Math.cos(a) * 1.0, Math.sin(a) * 1.0],
        [Math.cos(a + 0.2) * 0.55, Math.sin(a + 0.2) * 0.55],
      );
    }
    x.beginPath();
    x.arc(0, 0, 0.6, 0, 7);
    x.fill();
    x.fillStyle = x.strokeStyle = '#1a0805';
    for (const d of [-1, 1]) P([d * 0.12, -0.12], [d * 0.38, -0.24], [d * 0.34, -0.06]);
    P([-0.14, 0.1], [0.14, 0.1], [0, 0.26]);
    x.lineWidth = 0.06;
    x.beginPath();
    x.moveTo(0, 0.26);
    x.lineTo(0, 0.4);
    x.moveTo(-0.25, 0.42);
    x.quadraticCurveTo(0, 0.56, 0.25, 0.42);
    x.stroke();
  }
  x.restore();
}
export function paint(s, i) {
  const W = 384,
    H = 640,
    c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const e = document.createElement('canvas');
  e.width = W / 2;
  e.height = H / 2;
  const x = c.getContext('2d'),
    r = rng(977 + i * 131);
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, s.a);
  g.addColorStop(0.55, s.a);
  g.addColorStop(1, s.b);
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  const hem = (w, o = 10) => {
    x.strokeStyle = s.c;
    x.lineWidth = w;
    x.strokeRect(o, -40, W - 2 * o, H + 40 - o);
  };
  const row = (n, m, f) => {
    for (let j = n; j >= 0; j--)
      for (let k = -1; k <= m; k++) f(((k + (j % 2 ? 0.5 : 0) + 0.5) / m) * W, (j / n) * H, W / m, H / n, r());
  };
  if (s.p === 'hem') {
    hem(12, 14);
    hem(3, 30);
  }
  if (s.p === 'stripe') {
    x.fillStyle = s.c;
    for (let k = 0; k < 3; k++) x.fillRect(W * (0.2 + 0.28 * k), 0, 14, H);
  }
  if (s.p === 'emblem' || s.p === 'royal') {
    hem(10, 14);
    hem(3, 28);
    emblem(x, s.e, W / 2, H * 0.36, W * 0.24, s.c);
  }
  if (s.p === 'royal') {
    x.globalAlpha = 0.55;
    row(9, 5, (a, b) => {
      if (Math.hypot(a - W / 2, (b - H * 0.36) * 0.9) > W * 0.36) emblem(x, 'cross', a, b, 13, s.c);
    });
    x.globalAlpha = 1;
  }
  if (s.p === 'check') {
    const k = 48;
    for (let a = 0; a < W / k; a++)
      for (let b = 0; b < H / k; b++)
        if ((a + b) % 2) {
          x.fillStyle = s.b;
          x.fillRect(a * k, b * k, k, k);
        }
    hem(12, 8);
  }
  if (s.p === 'chevron') {
    x.strokeStyle = s.c;
    x.lineWidth = 20;
    for (let k = 0; k < 5; k++) {
      x.beginPath();
      x.moveTo(-10, 90 + k * 125);
      x.lineTo(W / 2, 160 + k * 125);
      x.lineTo(W + 10, 90 + k * 125);
      x.stroke();
    }
    hem(5, 8);
  }
  if (s.p === 'fur')
    for (let k = 0; k < 5200; k++) {
      const a = r() * W,
        b = r() * H;
      x.strokeStyle = r() < 0.35 ? s.c : r() < 0.5 ? s.b : s.a;
      x.globalAlpha = 0.55;
      x.lineWidth = 1.4;
      x.beginPath();
      x.moveTo(a, b);
      x.quadraticCurveTo(a + (r() - 0.5) * 8, b + 10, a + (r() - 0.5) * 12, b + 16 + r() * 12);
      x.stroke();
    }
  x.globalAlpha = 1;
  if (s.p === 'mail') {
    x.fillStyle = s.b;
    x.globalAlpha = 0.25;
    x.fillRect(0, 0, W, H);
    x.globalAlpha = 1;
  }
  if (s.p === 'patch')
    for (let k = 0; k < 16; k++) {
      const a = r() * W,
        b = r() * H,
        w = 50 + r() * 80,
        h = 50 + r() * 80;
      x.save();
      x.translate(a, b);
      x.rotate((r() - 0.5) * 0.6);
      x.fillStyle = r() < 0.5 ? s.c : s.b;
      x.globalAlpha = 0.6;
      x.fillRect(-w / 2, -h / 2, w, h);
      x.globalAlpha = 1;
      x.strokeStyle = '#0b0806';
      x.lineWidth = 2.5;
      x.setLineDash([7, 6]);
      x.strokeRect(-w / 2 + 5, -h / 2 + 5, w - 10, h - 10);
      x.restore();
    }
  if (s.p === 'feather') {
    row(13, 8, (a, b, w, h, q) => {
      const G = x.createLinearGradient(a - w / 2, 0, a + w / 2, 0);
      G.addColorStop(0, s.b);
      G.addColorStop(0.5, q < 0.3 ? s.c : s.a);
      G.addColorStop(1, s.b);
      x.fillStyle = G;
      x.beginPath();
      x.moveTo(a - w * 0.46, b - h * 0.4);
      x.quadraticCurveTo(a - w * 0.5, b + h * 0.9, a, b + h * 1.5);
      x.quadraticCurveTo(a + w * 0.5, b + h * 0.9, a + w * 0.46, b - h * 0.4);
      x.fill();
      x.strokeStyle = '#0006';
      x.lineWidth = 2;
      x.stroke();
      x.strokeStyle = s.c;
      x.globalAlpha = 0.6;
      x.beginPath();
      x.moveTo(a, b - h * 0.3);
      x.lineTo(a, b + h * 1.3);
      x.stroke();
      x.globalAlpha = 1;
    });
  }
  if (s.p === 'scale')
    row(20, 10, (a, b, w, h, q) => {
      const G = x.createRadialGradient(a, b, 2, a, b + h * 0.3, w * 0.8);
      G.addColorStop(0, q < 0.2 ? s.c : s.a);
      G.addColorStop(1, s.b);
      x.fillStyle = G;
      x.beginPath();
      x.arc(a, b, w * 0.56, 0, 7);
      x.fill();
      x.strokeStyle = '#0009';
      x.lineWidth = 2;
      x.stroke();
    });
  if (s.p === 'web') {
    x.strokeStyle = s.c;
    x.lineWidth = 3;
    for (let k = 0; k < 14; k++) {
      const a = Math.PI * (k / 13);
      x.beginPath();
      x.moveTo(W / 2, 0);
      x.lineTo(W / 2 + Math.cos(a) * 900, Math.sin(a) * 900);
      x.stroke();
    }
    for (let q = 1; q < 13; q++) {
      x.beginPath();
      for (let k = 0; k < 14; k++) {
        const a = Math.PI * (k / 13),
          R = q * 56 * (k % 1 ? 1 : 1),
          X = W / 2 + Math.cos(a) * R,
          Y = Math.sin(a) * R;
        if (!k) x.moveTo(X, Y);
        else {
          const m = Math.PI * ((k - 0.5) / 13);
          x.quadraticCurveTo(W / 2 + Math.cos(m) * R * 0.86, Math.sin(m) * R * 0.86, X, Y);
        }
      }
      x.stroke();
    }
  }
  if (s.p === 'vein') {
    x.strokeStyle = s.c;
    for (let k = 0; k < 5; k++) {
      x.lineWidth = 12;
      x.beginPath();
      x.moveTo(W / 2 + (k - 2) * 18, 0);
      x.quadraticCurveTo(W * (0.1 + 0.2 * k), H * 0.4, W * (0.02 + 0.24 * k), H);
      x.stroke();
      x.lineWidth = 3;
      for (let q = 0; q < 9; q++) {
        const a = W * (0.08 + 0.21 * k),
          b = H * (0.2 + q * 0.09);
        x.beginPath();
        x.moveTo(a, b);
        x.quadraticCurveTo(a + 30, b + 20, a + 60, b + 50 * r());
        x.stroke();
      }
    }
  }
  if (s.p === 'sun') {
    x.strokeStyle = x.fillStyle = s.c;
    x.save();
    x.translate(W / 2, H * 0.34);
    for (let k = 0; k < 28; k++) {
      const a = (k / 28) * 6.283;
      x.beginPath();
      x.moveTo(Math.cos(a - 0.06) * 62, Math.sin(a - 0.06) * 62);
      x.lineTo(Math.cos(a) * (k % 2 ? 150 : 330), Math.sin(a) * (k % 2 ? 150 : 330));
      x.lineTo(Math.cos(a + 0.06) * 62, Math.sin(a + 0.06) * 62);
      x.fill();
    }
    x.beginPath();
    x.arc(0, 0, 54, 0, 7);
    x.fill();
    x.restore();
    hem(12, 12);
  }
  if (s.p === 'stars') {
    for (let k = 0; k < 240; k++) {
      x.fillStyle = s.c;
      x.globalAlpha = 0.3 + r() * 0.7;
      const z = r() ** 3 * 4 + 1;
      x.fillRect(r() * W, r() * H, z, z);
    }
    x.globalAlpha = 1;
    hem(5, 12);
  }
  const ex = e.getContext('2d');
  ex.fillStyle = '#000';
  ex.fillRect(0, 0, W / 2, H / 2);
  ex.scale(0.5, 0.5);
  const runes = (X, al) => {
    X.strokeStyle = s.c;
    X.globalAlpha = al;
    X.lineWidth = 5;
    const q = rng(55 + i);
    for (const side of [26, W - 26])
      for (let b = 50; b < H - 40; b += 44) {
        X.beginPath();
        for (let k = 0; k < 3; k++) {
          X.moveTo(side + (q() - 0.5) * 24, b + (q() - 0.5) * 28);
          X.lineTo(side + (q() - 0.5) * 24, b + (q() - 0.5) * 28);
        }
        X.moveTo(side, b - 14);
        X.lineTo(side, b + 14);
        X.stroke();
      }
    for (let a = 60; a < W - 50; a += 44) {
      X.beginPath();
      X.moveTo(a, H - 52);
      X.lineTo(a, H - 24);
      for (let k = 0; k < 2; k++) {
        X.moveTo(a + (q() - 0.5) * 24, H - 38 + (q() - 0.5) * 26);
        X.lineTo(a + (q() - 0.5) * 24, H - 38 + (q() - 0.5) * 26);
      }
      X.stroke();
    }
    X.globalAlpha = 1;
  };
  if (s.p === 'rune' || s.p === 'royal') {
    if (s.p === 'rune') runes(x, 1);
    runes(ex, s.p === 'royal' ? 0.0 : 0.85);
  }
  if (s.p === 'stars')
    for (let k = 0; k < 90; k++) {
      ex.fillStyle = s.c;
      const z = r() ** 3 * 5 + 1;
      ex.globalAlpha = r();
      ex.fillRect(r() * W, r() * H, z, z);
    }
  // age it: folds of dirt, damp hem, stains
  const A = s.lt || s.n === 'Choir White' ? 0.35 : 0.75;
  for (let k = 0; k < 60; k++) {
    const a = r() * W,
      b = H * (0.25 + 0.8 * r()),
      z = 20 + r() * 80,
      G = x.createRadialGradient(a, b, 0, a, b, z);
    G.addColorStop(0, `rgba(8,6,4,${0.22 * A})`);
    G.addColorStop(1, 'rgba(8,6,4,0)');
    x.fillStyle = G;
    x.fillRect(0, 0, W, H);
  }
  const D = x.createLinearGradient(0, H * 0.72, 0, H);
  D.addColorStop(0, 'rgba(10,7,5,0)');
  D.addColorStop(1, `rgba(10,7,5,${0.75 * A})`);
  x.fillStyle = D;
  x.fillRect(0, 0, W, H);
  // cut the silhouette and the rips
  x.globalCompositeOperation = 'saturation';
  x.globalAlpha = 0.26;
  x.fillStyle = '#808080';
  x.fillRect(0, 0, W, H);
  x.globalCompositeOperation = 'multiply';
  x.globalAlpha = 1;
  x.fillStyle = s.lt ? '#d6cfc2' : '#ddd5c9';
  x.fillRect(0, 0, W, H);
  x.globalCompositeOperation = 'destination-out';
  x.fillStyle = '#000';
  const cut = f => {
    x.beginPath();
    x.moveTo(-5, H + 5);
    for (let a = 0; a <= W; a += 4) x.lineTo(a, Math.min(H + 4, f(a / W)));
    x.lineTo(W + 5, H + 5);
    x.fill();
  };
  const n1 = rng(31 + i),
    J = [...Array(120)].map(() => n1()),
    nz = (u, k) => {
      const q = u * k,
        f = Math.floor(q),
        t = q - f;
      return J[f % 120] * (1 - t) + J[(f + 1) % 120] * t;
    };
  if (s.sh === 'tatter') cut(u => H * (1 - 0.05 - 0.26 * Math.pow(nz(u, 11), 1.7) - 0.06 * nz(u, 37)));
  if (s.sh === 'round') cut(u => H * (1 - 0.3 * Math.pow(Math.abs(u * 2 - 1), 2.4) - 0.02 * nz(u, 24)));
  if (s.sh === 'swallow') cut(u => H * (1 - 0.3 * (1 - Math.abs(u * 2 - 1))));
  if (s.sh === 'wing') cut(u => H * (1 - 0.2 * Math.abs(Math.sin(u * Math.PI * 4)) ** 1.4 * 0.9 - 0.0));
  if (s.sh === 'lace') cut(u => H * (1 - 0.07 * Math.abs(Math.sin(u * Math.PI * 9))));
  if (s.sh === 'half') cut(u => H * (1 - 0.3 * u - 0.03 * nz(u, 20)));
  if (s.sh === 'split') {
    x.beginPath();
    x.moveTo(W / 2, H * 0.22);
    x.lineTo(W / 2 - 26, H + 5);
    x.lineTo(W / 2 + 26, H + 5);
    x.fill();
  }
  if (s.sh === 'strips') {
    for (let k = 1; k < 7; k++) {
      const a = (W * k) / 7 + (n1() - 0.5) * 16;
      x.beginPath();
      x.moveTo(a, H * (0.16 + 0.22 * n1()));
      x.lineTo(a - 4 - n1() * 10, H + 5);
      x.lineTo(a + 4 + n1() * 10, H + 5);
      x.fill();
    }
    cut(u => H * (1 - 0.28 * J[Math.floor(u * 7) % 120] - 0.05 * nz(u, 30)));
  }
  if (s.sh === 'tatter')
    for (let k = 0; k < 9; k++) {
      const a = n1() * W,
        b = H * (0.5 + 0.42 * n1()),
        z = 4 + n1() * 13;
      x.beginPath();
      x.ellipse(a, b, z * 0.6, z * 1.6, n1() - 0.5, 0, 7);
      x.fill();
    }
  if (s.sh === 'lace') {
    const q = rng(5);
    for (let k = 0; k < 70; k++) {
      x.beginPath();
      x.ellipse(q() * W, H * (0.55 + 0.4 * q()), 5, 9, q() * 3, 0, 7);
      x.fill();
    }
  }
  x.globalCompositeOperation = 'source-over';
  if (s.p === 'burn') {
    const im = x.getImageData(0, 0, W, H),
      d = im.data,
      ea = ex.createImageData ? 0 : 0;
    const at = (a, b) => (a < 0 || b < 0 || a >= W ? 255 : b >= H ? 0 : d[(b * W + a) * 4 + 3]);
    ex.globalCompositeOperation = 'lighter';
    ex.fillStyle = s.c;
    for (let b = 0; b < H; b += 3)
      for (let a = 0; a < W; a += 3)
        if (at(a, b) > 200) {
          let m = 0;
          for (const [q, w] of [
            [5, 0],
            [-5, 0],
            [0, 5],
            [0, -5],
            [3, 3],
            [-3, 3],
            [0, 10],
          ])
            if (at(a + q, b + w) < 100) m++;
          if (m) {
            ex.globalAlpha = Math.min(1, m * 0.3);
            ex.fillRect(a - 1, b - 1, 5, 5);
          }
        }
    ex.globalAlpha = 1;
  }
  const t = new T.CanvasTexture(c),
    te = new T.CanvasTexture(e);
  t.colorSpace = te.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return [t, te];
}
const NX = 15,
  NY = 19;
export class Cape {
  constructor(scene, tex, bones, o = {}) {
    this.k = o.k || 1;
    this.f = o.f || 1;
    this.q = o.q || 7;
    this.b = bones;
    this.tex = tex;
    const n = NX * NY;
    this.p = new Float32Array(n * 3);
    this.o = new Float32Array(n * 3);
    const g = (this.g = new T.BufferGeometry());
    g.setAttribute('position', new T.BufferAttribute(this.p, 3).setUsage(T.DynamicDrawUsage));
    g.setAttribute('normal', new T.BufferAttribute(new Float32Array(n * 3), 3));
    const u = [],
      ix = [];
    for (let j = 0; j < NY; j++)
      for (let i = 0; i < NX; i++) {
        u.push(i / (NX - 1), 1 - j / (NY - 1));
        if (i < NX - 1 && j < NY - 1) {
          const a = j * NX + i;
          ix.push(a, a + NX, a + 1, a + 1, a + NX, a + NX + 1);
        }
      }
    g.setAttribute('uv', new T.Float32BufferAttribute(u, 2));
    g.setIndex(ix);
    // cloth catches light along its folds: a soft sheen, as wool and velvet do
    this.m = new T.MeshPhysicalMaterial({
      sheen: 0.55,
      sheenRoughness: 0.5,
      sheenColor: new T.Color('#403830'),
      side: T.DoubleSide,
      roughness: 0.94,
      alphaTest: 0.5,
      emissive: '#fff',
      emissiveIntensity: 1.6,
    });
    this.u = { uT: { value: tex }, uF: { value: 5 }, uK: { value: new T.Vector2(5, 8) } };
    this.m.onBeforeCompile = s => {
      Object.assign(s.uniforms, this.u);
      s.fragmentShader = s.fragmentShader
        .replace(
          '#include <common>',
          '#include <common>\nprecision highp sampler2DArray;uniform sampler2DArray uT;uniform float uF;uniform vec2 uK;',
        )
        .replace(
          '#include <map_fragment>',
          '#include <map_fragment>\nvec3 dt=texture(uT,vec3(vMapUv*uK,uF)).rgb;diffuseColor.rgb*=mix(.55,1.3,dt.b);',
        )
        .replace(
          '#include <normal_fragment_maps>',
          '{vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(vMapUv),s1=dFdy(vMapUv);vec3 a=cross(q1,normal),b=cross(normal,q0);vec3 tg=a*s0.x+b*s1.x,bt=a*s0.y+b*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float sc=dm==0.?0.:inversesqrt(dm);vec3 n=dt*2.-1.;vec3 nn=tg*n.x*sc*.45+bt*n.y*sc*.45+normal;float nl=dot(nn,nn);if(nl>1e-6&&nl<1e6)normal=nn*inversesqrt(nl);}',
        );
    };
    this.mesh = new T.Mesh(g, this.m);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    scene.add(this.mesh);
    this.col = new T.Group();
    bones.chest.add(this.col);
    this.t = 0;
    this.cache = {};
  }
  anchor(i, out) {
    const s = this.s,
      u = (i / (NX - 1)) * 2 - 1,
      half = s.sh === 'half';
    const x = half ? 0.03 + (0.185 * (u + 1)) / 2 : 0.205 * u;
    const k = Math.abs(x) / 0.205;
    out.set(
      x,
      1.552 - 0.05 * k * k,
      -0.132 + 0.072 * k * k * k + (half ? 0.012 : 0.02) * Math.cos((i * Math.PI) / 2 + 0.5) * (1 - 0.4 * k),
    );
    return out.sub(this.c0).applyMatrix4(this.b.chest.matrixWorld);
  }
  set(i) {
    const s = (this.s = CAPES[i]);
    this.c0 = this.b.chest.userData.rest;
    if (!this.cache[i]) this.cache[i] = paint(s, i);
    const [a, b] = this.cache[i];
    this.m.map = a;
    this.m.emissiveMap = b;
    this.m.emissiveIntensity = s.g ? 1.7 : 0;
    this.m.metalness = s.m ? 0.35 : 0;
    this.m.roughness = s.m ? 0.72 : 0.94;
    this.m.sheenColor.set(s.a).multiplyScalar(1.5);
    this.u.uF.value = s.fb || 5;
    this.u.uK.value.set(s.fb === 3 ? 5 : s.fb ? 3 : 7, s.fb === 3 ? 10 : s.fb ? 5 : 12);
    this.m.needsUpdate = true;
    this.reset();
    this.collar(s);
  }
  restW(j) {
    const s = this.s,
      v = j / (NY - 1);
    return (
      (((s.sh === 'half' ? 0.195 : (0.43 * s.w) / 0.18) * (1 + 0.28 * Math.min(1, v * 3) + s.f * v)) / (NX - 1)) *
      this.k
    );
  }
  reset() {
    const a = V();
    this.b.chest.updateWorldMatrix(true, false);
    for (let j = 0; j < NY; j++)
      for (let i = 0; i < NX; i++) {
        this.anchor(i, a);
        const v = j / (NY - 1),
          k = (j * NX + i) * 3,
          u = (i / (NX - 1)) * 2 - 1;
        this.p[k] = a.x + u * 0.1 * this.s.f * v;
        this.p[k + 1] = Math.max(0.02, a.y - this.s.l * this.k * v);
        this.p[k + 2] = a.z - (0.1 + 0.22 * v) * this.f + Math.cos((i * Math.PI) / 2 + 0.5) * (0.02 + 0.05 * v);
        this.o.set(this.p.subarray(k, k + 3), k);
      }
    for (let n = 0; n < 50; n++) this.step(1 / 60);
  }
  step(dt) {
    const { p, o, s } = this,
      a = V();
    this.t += dt;
    const n = NX * NY,
      g = -9.8 * dt * dt,
      t = this.t,
      B = this.b;
    const W = k => V().setFromMatrixPosition(B[k].matrixWorld);
    const pel = W('pelvis'),
      ch = W('chest'),
      nk = W('neck'),
      lc = W('lpd'),
      rc = W('rpd');
    const caps = [
      [pel.clone().setY(pel.y - 0.08), ch, 0.185],
      [ch, nk.clone().setY(nk.y - 0.08), 0.185],
      [lc, rc, 0.125],
    ];
    for (const q of 'lr') {
      caps.push(
        [W(q + 'th'), W(q + 'sh'), 0.13],
        [W(q + 'sh'), W(q + 'ft'), 0.1],
        [W(q + 'ua'), W(q + 'fa'), 0.098],
        [W(q + 'fa'), W(q + 'ha'), 0.082],
      );
    }
    for (const c of caps) c[2] *= this.k;
    this.fit();
    const skin = this.sp && this.sp.length;
    if (skin) this.place();
    const wind = 0.35 + 0.3 * Math.sin(t * 0.7) + 0.2 * Math.sin(t * 1.9);
    for (let k = NX * 3; k < n * 3; k += 3) {
      const i = (k / 3) % NX,
        j = (k / 3 / NX) | 0;
      const vx = (p[k] - o[k]) * 0.965,
        vy = (p[k + 1] - o[k + 1]) * 0.965,
        vz = (p[k + 2] - o[k + 2]) * 0.965;
      o[k] = p[k];
      o[k + 1] = p[k + 1];
      o[k + 2] = p[k + 2];
      p[k] += vx + Math.sin(t * 1.3 + j * 0.4) * 0.35 * dt * dt * wind;
      p[k + 1] += vy + g;
      p[k + 2] += vz - this.f * (1.1 * wind + 0.5 * Math.sin(t * 2.3 + i * 0.7 - j * 0.5)) * dt * dt;
    }
    const sy = (s.l * this.k) / (NY - 1);
    const link = (a, b, r, st) => {
      const x = p[b] - p[a],
        y = p[b + 1] - p[a + 1],
        z = p[b + 2] - p[a + 2],
        d = Math.sqrt(x * x + y * y + z * z) || 1e-6,
        f = ((d - r) / d) * st;
      const A = a < NX * 3 ? 0 : b < NX * 3 ? 1 : 0.5,
        C = b < NX * 3 ? 0 : a < NX * 3 ? 1 : 0.5;
      p[a] += x * f * A;
      p[a + 1] += y * f * A;
      p[a + 2] += z * f * A;
      p[b] -= x * f * C;
      p[b + 1] -= y * f * C;
      p[b + 2] -= z * f * C;
    };
    for (let i = 0; i < NX; i++) {
      this.anchor(i, a);
      p[i * 3] = a.x;
      p[i * 3 + 1] = a.y;
      p[i * 3 + 2] = a.z;
    }
    const ab = V(),
      q = V();
    for (let it = 0; it < this.q; it++) {
      for (let j = 0; j < NY; j++) {
        const rw = this.restW(j);
        for (let i = 0; i < NX; i++) {
          const k = (j * NX + i) * 3;
          if (j < NY - 1) link(k, k + NX * 3, sy, 1);
          if (i < NX - 1 && j) link(k, k + 3, rw, 0.9);
          if (j < NY - 2) link(k, k + NX * 6, sy * 2, 0.18);
          if (i < NX - 2 && j) link(k, k + 6, rw * 2, 0.22);
        }
      }
      if (it % 2 === 0 || it === this.q - 1)
        for (let k = NX * 3; k < n * 3; k += 3) {
          for (const [A, Bq, r] of caps) {
            ab.subVectors(Bq, A);
            q.set(p[k] - A.x, p[k + 1] - A.y, p[k + 2] - A.z);
            const h = Math.max(0, Math.min(1, q.dot(ab) / ab.lengthSq()));
            const x = q.x - ab.x * h,
              y = q.y - ab.y * h,
              z = q.z - ab.z * h,
              d = Math.sqrt(x * x + y * y + z * z);
            if (d < r) {
              const f = (r - d) / (d || 1);
              p[k] += x * f;
              p[k + 1] += y * f;
              p[k + 2] += z * f;
            }
          }
          if (skin && it >= this.q - 2) this.skinPush(k, it === this.q - 1);
          if (p[k + 1] < 0.008) {
            p[k + 1] = 0.008;
            o[k] = p[k] - (p[k] - o[k]) * 0.4;
            o[k + 2] = p[k + 2] - (p[k + 2] - o[k + 2]) * 0.4;
          }
        }
    }
  }
  update(dt) {
    if (!this.s || !this.mesh.visible) return;
    this.acc = Math.min(0.05, (this.acc || 0) + dt);
    while (this.acc >= 1 / 60) {
      this.step(1 / 60);
      this.acc -= 1 / 60;
    }
    this.g.attributes.position.needsUpdate = true;
    this.g.computeVertexNormals();
  }
  collar(s) {
    this.col.clear();
    if (!s.col) return;
    const r = rng(9),
      c0 = this.c0,
      pos = [];
    const R = (u, k) => {
      const x = Math.sin(u) * (0.15 + 0.1 * k),
        z = -0.01 - Math.cos(u) * (0.148 + 0.045 * k);
      return V(x, 1.592 - 0.072 * k - 0.1 * k * k * Math.abs(Math.sin(u)) * 0.5, z - 0.0);
    };
    const add = (geo, mat, list) => {
      const m = new T.InstancedMesh(geo, mat, list.length),
        q = new T.Quaternion(),
        M = new T.Matrix4();
      list.forEach(([p, d, l, w], i) => {
        q.setFromUnitVectors(V(0, 1, 0), d.normalize());
        M.compose(p.sub(c0), q, V(w, l, w));
        m.setMatrixAt(i, M);
        if (m.userData) 0;
        m.setColorAt(i, new T.Color(s.a).lerp(new T.Color(s.c), r() * 0.7).multiplyScalar(0.7 + r() * 0.6));
      });
      m.castShadow = true;
      m.frustumCulled = false;
      this.col.add(m);
    };
    const mat = (o = {}) => new T.MeshStandardMaterial({ roughness: 0.9, side: T.DoubleSide, ...o }),
      cone = new T.ConeGeometry(1, 1, 4, 1, true).translate(0, 0.5, 0),
      L = [];
    const sp = 2.35;
    if (s.col === 'fur' || s.col === 'ermine') {
      for (let i = 0; i < 900; i++) {
        const u = (r() * 2 - 1) * sp,
          k = r(),
          p = R(u, k),
          d = V(Math.sin(u) + (r() - 0.5) * 0.7, 0.15 - 0.9 * k + (r() - 0.5) * 0.6, -Math.cos(u) + (r() - 0.5) * 0.7);
        L.push([p, d, 0.045 + 0.045 * r(), 0.006 + 0.004 * r()]);
      }
      if (s.col === 'ermine') {
        const a = s.a,
          c = s.c;
        s = { ...s, a: '#cfc6b2', c: '#f1ead8' };
        add(cone, mat(), L);
        const K = [];
        for (let i = 0; i < 46; i++) {
          const u = (r() * 2 - 1) * sp,
            k = 0.2 + 0.7 * r();
          K.push([
            R(u, k).add(V(Math.sin(u) * 0.03, 0.0, -Math.cos(u) * 0.03)),
            V(Math.sin(u) * 0.4, -1, -Math.cos(u) * 0.4),
            0.045,
            0.008,
          ]);
        }
        s = { ...s, a: '#0c0a09', c: '#0c0a09' };
        add(cone, mat(), K);
      } else add(cone, mat(), L);
    }
    if (s.col === 'feather') {
      const f = new T.ConeGeometry(1, 1, 2, 1, true).scale(1, 1, 0.25).translate(0, 0.5, 0);
      for (let i = 0; i < 150; i++) {
        const k = Math.floor(i / 30) / 5,
          u = ((((i % 30) + 0.5 * ((k * 5) % 2)) / 29) * 2 - 1) * sp;
        L.push([
          R(u, k * 0.9),
          V(Math.sin(u) * 0.8, -0.1 - 0.9 * k + (r() - 0.5) * 0.15, -Math.cos(u) * 0.8),
          0.1 + 0.03 * r(),
          0.022,
        ]);
      }
      add(f, mat({ roughness: 0.6 }), L);
    }
    if (s.col === 'scale') {
      const f = new T.ConeGeometry(1, 1, 4, 1).scale(1, 1, 0.3).translate(0, 0.5, 0);
      for (let i = 0; i < 132; i++) {
        const k = Math.floor(i / 33) / 4,
          u = ((((i % 33) + 0.5 * ((k * 4) % 2)) / 32) * 2 - 1) * sp;
        L.push([R(u, k), V(Math.sin(u) * 0.6, -0.9, -Math.cos(u) * 0.6), 0.062, 0.018]);
      }
      add(f, mat({ roughness: 0.4, metalness: 0.5 }), L);
    }
    if (s.col === 'spikes') {
      for (let i = 0; i < 15; i++) {
        const u = ((i / 14) * 2 - 1) * 2.0;
        L.push([R(u, 0.15), V(Math.sin(u) * 0.45, 1, -Math.cos(u) * 0.45), 0.11 + 0.07 * Math.cos(u * 0.5), 0.011]);
      }
      add(new T.ConeGeometry(1, 1, 6).translate(0, 0.5, 0), mat({ metalness: 0.9, roughness: 0.4 }), L);
    }
    if (
      s.col === 'mantle' ||
      s.col === 'hood' ||
      s.col === 'spikes' ||
      s.col === 'fur' ||
      s.col === 'ermine' ||
      s.col === 'feather' ||
      s.col === 'scale'
    ) {
      const P = [],
        ix = [],
        n = 28,
        m = 5;
      for (let j = 0; j <= m; j++)
        for (let i = 0; i <= n; i++) {
          const u = ((i / n) * 2 - 1) * sp,
            p = R(u, j / m).sub(c0);
          p.x += Math.sin(u) * 0.004;
          p.y += 0.006 * Math.sin(i * 1.9) * (j / m);
          P.push(p.x, p.y, p.z);
          if (i < n && j < m) {
            const a = j * (n + 1) + i;
            ix.push(a, a + n + 1, a + 1, a + 1, a + n + 1, a + n + 2);
          }
        }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
      g.setIndex(ix);
      g.computeVertexNormals();
      const q = new T.Mesh(g, mat({ color: s.col === 'mantle' && !s.g ? s.c : s.a, roughness: 0.9 }));
      if (s.col === 'mantle') q.material.color.multiplyScalar(0.7);
      q.castShadow = true;
      this.col.add(q);
    }
    if (s.col === 'hood') {
      const g = new T.SphereGeometry(0.135, 18, 10, Math.PI * 0.95, Math.PI * 1.1, 0.5, 1.5).scale(1.05, 0.75, 0.9);
      const q = new T.Mesh(g, mat({ color: s.a }));
      q.position.copy(V(0, 1.565, -0.115).sub(c0));
      q.rotation.x = 0.5;
      q.castShadow = true;
      this.col.add(q);
    }
  }
  // the armour as the cloth feels it: points on its outer surface, each riding its main bone.
  // this.surf() names the skinned meshes; they are sampled again whenever they change
  fit() {
    const ms = (this.surf && this.surf()) || [],
      key = ms.map(m => m.id).join();
    if (key === this.fk) return;
    this.fk = key;
    const cell = 0.032,
      seen = new Map(),
      P = V(),
      N = V(),
      A = V(),
      Bv = V(),
      ab = V();
    for (const m of ms) {
      const g = m.geometry,
        pos = g.attributes.position,
        nor = g.attributes.normal,
        si = g.attributes.skinIndex,
        sw = g.attributes.skinWeight,
        bones = m.skeleton.bones,
        inv = m.skeleton.boneInverses;
      if (!nor || !si) continue;
      for (let i = 0; i < pos.count; i++) {
        P.fromBufferAttribute(pos, i);
        // the cape hangs behind and beside the body: the chest and belly never meet it
        if (P.z > 0.07 || P.y < 0.04 || P.y > 1.62) continue;
        let bi = si.getX(i),
          bw = sw.getX(i);
        for (let j = 1; j < 4; j++)
          if (sw.getComponent(i, j) > bw) ((bw = sw.getComponent(i, j)), (bi = si.getComponent(i, j)));
        N.fromBufferAttribute(nor, i);
        // outer skin only: the normal must face away from its bone
        const b = bones[bi],
          ch = b.children.find(c => c.isBone);
        A.copy(b.userData.rest);
        Bv.copy(ch ? ch.userData.rest : A);
        ab.subVectors(Bv, A);
        const h = ab.lengthSq() ? Math.max(0, Math.min(1, P.clone().sub(A).dot(ab) / ab.lengthSq())) : 0;
        if (N.dot(P.clone().sub(A.addScaledVector(ab, h))) <= 0) continue;
        const k = `${Math.round(P.x / cell)},${Math.round(P.y / cell)},${Math.round(P.z / cell)},${bi}`;
        if (seen.has(k)) continue;
        seen.set(k, [m, bi, P.clone().applyMatrix4(inv[bi]), N.clone().transformDirection(inv[bi])]);
      }
    }
    this.sp = [...seen.values()];
    this.sw = new Float32Array(this.sp.length * 6);
  }
  // move the surface points to where the bones are now and file them in a grid of 6 cm cells
  place() {
    const { sp, sw } = this,
      p = V(),
      n = V(),
      G = (this.grid = new Map());
    for (let i = 0; i < sp.length; i++) {
      const [m, bi, lp, ln] = sp[i],
        M = m.skeleton.bones[bi].matrixWorld;
      p.copy(lp).applyMatrix4(M);
      n.copy(ln).transformDirection(M);
      sw.set([p.x, p.y, p.z, n.x, n.y, n.z], i * 6);
      const k =
        (((p.x / 0.06) | 0) * 73856093) ^ ((((p.y + 4) / 0.06) | 0) * 19349663) ^ (((p.z / 0.06) | 0) * 83492791);
      let c = G.get(k);
      if (!c) G.set(k, (c = []));
      c.push(i);
    }
  }
  // push one particle out to the nearest armour point's surface, plus the cloth's own thickness
  skinPush(k, damp) {
    const { p, o, sw, grid } = this,
      x = p[k],
      y = p[k + 1],
      z = p[k + 2],
      gx = (x / 0.06) | 0,
      gy = ((y + 4) / 0.06) | 0,
      gz = (z / 0.06) | 0;
    let bd = 0.05 * 0.05 * this.k * this.k,
      bi = -1;
    for (let a = -1; a < 2; a++)
      for (let b = -1; b < 2; b++)
        for (let c = -1; c < 2; c++) {
          const L = grid.get(((gx + a) * 73856093) ^ ((gy + b) * 19349663) ^ ((gz + c) * 83492791));
          if (L)
            for (const i of L) {
              const dx = x - sw[i * 6],
                dy = y - sw[i * 6 + 1],
                dz = z - sw[i * 6 + 2],
                d = dx * dx + dy * dy + dz * dz;
              if (d < bd) ((bd = d), (bi = i));
            }
        }
    if (bi < 0) return;
    const j = bi * 6,
      e = (x - sw[j]) * sw[j + 3] + (y - sw[j + 1]) * sw[j + 4] + (z - sw[j + 2]) * sw[j + 5],
      m = 0.022 * this.k;
    if (e >= m) return;
    const f = m - e;
    p[k] += sw[j + 3] * f;
    p[k + 1] += sw[j + 4] * f;
    p[k + 2] += sw[j + 5] * f;
    // cloth dragged over armour does not bounce off it
    if (damp) {
      o[k] += sw[j + 3] * f;
      o[k + 1] += sw[j + 4] * f;
      o[k + 2] += sw[j + 5] * f;
    }
  }
  show(v) {
    this.mesh.visible = v;
    this.col.visible = v;
  }
}
