let C,
  M,
  nb,
  on = true;
export const snd = {
  start() {
    if (!C) {
      try {
        C = new (window.AudioContext || window.webkitAudioContext)();
        M = C.createGain();
        const k = C.createDynamicsCompressor();
        M.connect(k);
        k.connect(C.destination);
        M.gain.value = on ? 0.8 : 0;
        nb = C.createBuffer(1, C.sampleRate, C.sampleRate);
        const d = nb.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      } catch (e) {}
    }
    C && C.state !== 'running' && C.resume().catch(() => {});
  },
  toggle() {
    on = !on;
    if (M) M.gain.value = on ? 0.8 : 0;
    return on;
  },
};
const ok = () => C && on && C.state === 'running';
const tone = (f, t, v, ty = 'sine', to) => {
  if (!ok()) return;
  const n = C.currentTime,
    o = C.createOscillator(),
    g = C.createGain();
  o.type = ty;
  o.frequency.setValueAtTime(f, n);
  to && o.frequency.exponentialRampToValueAtTime(to, n + t);
  g.gain.setValueAtTime(v, n);
  g.gain.exponentialRampToValueAtTime(0.0001, n + t);
  o.connect(g);
  g.connect(M);
  o.start();
  o.stop(n + t);
};
const noise = (t, v, f, to, q = 0.7) => {
  if (!ok()) return;
  const n = C.currentTime,
    s = C.createBufferSource(),
    b = C.createBiquadFilter(),
    g = C.createGain();
  s.buffer = nb;
  s.loop = true;
  b.type = 'bandpass';
  b.Q.value = q;
  b.frequency.setValueAtTime(f, n);
  to && b.frequency.exponentialRampToValueAtTime(to, n + t);
  g.gain.setValueAtTime(v, n);
  g.gain.exponentialRampToValueAtTime(0.0001, n + t);
  s.connect(b);
  b.connect(g);
  g.connect(M);
  s.start(n, Math.random() * 0.5);
  s.stop(n + t);
};
let hum;
export const sfx = {
  equip() {
    const k = 0.9 + Math.random() * 0.25;
    for (const [m, v] of [
      [1, 0.07],
      [2.7, 0.05],
      [5.2, 0.03],
    ])
      tone(330 * k * m, 0.35, v, 'triangle');
    noise(0.08, 0.28, 2600);
  },
  cloth() {
    noise(0.22, 0.25, 900, 300);
  },
  boom(s, e) {
    tone(95 / (0.6 + s * 0.4), 0.4 + s * 0.5, Math.min(0.8, 0.35 * s), 'sine', 28);
    noise(
      0.25 + s * 0.45,
      Math.min(0.8, 0.32 * s),
      [700, 3200, 5200, 2400, 500, 260][e],
      [90, 900, 700, 500, 80, 60][e],
    );
  },
  cast(t, e) {
    noise(0.35 + t * 0.1, 0.35, [900, 2600, 4200, 1800, 600, 400][e], [2600, 700, 900, 4000, 150, 90][e]);
    tone(220 + e * 40, 0.5, 0.1, 'triangle', 440 + t * 60);
  },
  hum(k, e) {
    if (!ok()) {
      return;
    }
    if (k < 0) {
      if (hum) {
        hum.g.gain.setTargetAtTime(0, C.currentTime, 0.05);
        hum.o.forEach(o => o.stop(C.currentTime + 0.4));
        hum = null;
      }
      return;
    }
    if (!hum) {
      const g = C.createGain();
      g.gain.value = 0;
      g.connect(M);
      const o = [1, 1.5, 2.01].map(m => {
        const o = C.createOscillator();
        o.type = 'sawtooth';
        const f = C.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = 700;
        o.connect(f);
        f.connect(g);
        o.m = m;
        o.start();
        return o;
      });
      hum = { g, o };
    }
    hum.g.gain.setTargetAtTime(0.02 + 0.06 * k, C.currentTime, 0.05);
    hum.o.forEach(o => o.frequency.setTargetAtTime((55 + e * 7) * o.m * (1 + k * 1.1), C.currentTime, 0.05));
  },
};
