// recorded sound set (built by sfxbake.py): variants, small pitch drift, one bus with a hard limiter
let C,
  M,
  muted = false,
  raw = null,
  want = false,
  hallOn = false,
  hn;
const B = {},
  last = {},
  at = {};
fetch('d/snd.json')
  .then(r => r.json())
  .then(j => {
    raw = j;
    if (C) decode();
  })
  .catch(() => {});
const on = () => C && C.state === 'running' && !muted;
async function decode() {
  const R = raw;
  if (!R) return;
  raw = null;
  for (const k of Object.keys(R).sort((a, b) => (a === 'hall') - (b === 'hall'))) {
    B[k] = [];
    for (const s of R[k])
      try {
        const b = Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer,
          a = await new Promise((y, n) => {
            const p = C.decodeAudioData(b, y, n);
            p && p.catch(n);
          }),
          d = a.getChannelData(0);
        let i = 0;
        while (i < d.length && Math.abs(d[i]) < 0.03) i++;
        B[k].push({ a, o: Math.max(0, i / a.sampleRate - 0.001) });
      } catch (e) {}
  }
  wind();
} // o skips encoder padding so hits land on the frame
function wind() {
  if (!hallOn || hn || !B.hall?.[0]) return;
  const a = B.hall[0].a,
    s = C.createBufferSource(),
    g = C.createGain();
  s.buffer = a;
  s.loop = true;
  s.loopStart = 0.1;
  s.loopEnd = Math.min(9.1, a.duration - 0.01);
  g.gain.value = 0;
  g.gain.setTargetAtTime(0.3, C.currentTime, 1.2);
  s.connect(g);
  g.connect(M);
  s.start();
  hn = s;
}
export const audio = {
  start() {
    if (!C) {
      try {
        C = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
        M = C.createGain();
        M.gain.value = muted ? 0 : 0.85;
        const k = C.createDynamicsCompressor();
        k.threshold.value = -15;
        k.ratio.value = 7;
        k.attack.value = 0.002;
        k.release.value = 0.14;
        k.knee.value = 6;
        const g = C.createGain();
        g.gain.value = 1.25;
        M.connect(k);
        k.connect(g);
        g.connect(C.destination);
        decode();
      } catch (e) {
        return;
      }
    }
    if (C.state !== 'running') C.resume().catch(() => {});
  },
  mute(v) {
    muted = v;
    if (M) M.gain.value = v ? 0 : 0.85;
  },
  get n() {
    return Object.keys(B).length;
  },
};
for (const n of ['pointerup', 'click', 'touchend']) addEventListener(n, () => audio.start(), { passive: true });
export const log = [];
function play(n, g = 1, r = 1, dl = 0, j = 0.05) {
  if (navigator.webdriver) log.push(n);
  if (!on() || !B[n]?.length) return;
  const t = C.currentTime;
  if (t - (at[n] || 0) < 0.035 && !dl) return;
  at[n] = t;
  const L = B[n];
  let i = (Math.random() * L.length) | 0;
  if (i === last[n] && L.length > 1) i = (i + 1) % L.length;
  last[n] = i;
  const s = C.createBufferSource(),
    v = C.createGain();
  s.buffer = L[i].a;
  s.playbackRate.value = r * (1 - j + Math.random() * 2 * j);
  v.gain.value = g * (0.92 + Math.random() * 0.16);
  s.connect(v);
  v.connect(M);
  s.start(t + dl, L[i].o);
}
export const sfx = {
  play,
  drone() {
    hallOn = true;
    if (C) wind();
  },
  whoosh(p = 1) {
    play('cut', 0.5, p);
  },
  heavy() {
    play('heavy', 0.85);
  },
  wind(red) {
    red ? play('growl', 0.95) : Math.random() < 0.35 && play('effort', 0.35, 0.92);
  },
  glint() {
    play('glint', 0.5, 1, 0, 0.02);
  },
  clash(p) {
    play(p ? 'perfect' : 'clash', p ? 1 : 0.9);
    play('armor', 0.25, 1, 0.05);
  },
  guard() {
    play('guard', 1);
    play('armor', 0.3, 0.9, 0.06);
  },
  block() {
    play('block', 1);
    play('armor', 0.35, 1, 0.07);
  },
  flesh(c) {
    play(c ? 'hitbig' : 'hit', c ? 1 : 0.95);
  },
  grunt(g = 0.6) {
    play('grunt', g);
  },
  effort(g = 0.5) {
    play('effort', g);
  },
  hurt() {
    play('hurt', 1);
    play('armor', 0.4, 0.85, 0.1);
  },
  brk() {
    play('break', 1);
    play('grunt', 0.8, 0.85, 0.15);
  },
  roar() {
    play('roar', 1);
  },
  slam() {
    play('slam', 1);
  },
  boom() {
    play('boom', 1);
  },
  stab() {
    play('stab', 1);
    play('dying', 0.8, 1, 0.2);
  },
  fall() {
    play('fall', 1);
  },
  die() {
    play('fall', 1, 0.95, 0.25);
    play('drum', 0.9, 0.8);
  },
  magic() {
    play('magic', 0.75);
  },
  combo() {
    play('drum', 0.75, 1.1);
  },
  heart() {
    play('drum', 0.3, 1.5);
    play('drum', 0.22, 1.35, 0.2);
  },
  step(g = 0.35) {
    play('step', g);
  },
  armor(g = 0.3) {
    play('armor', g);
  },
  drum() {
    play('drum', 0.9);
  },
};
