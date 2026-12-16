// progression: levels, stats, gold, gear you own and master, and how strong each foe is.
// pure functions over the save object S so the fight code only asks questions.
import { RINGS } from './magic.js';

export const STATS = [
  ['hp', 'Health', 'More life to lose'],
  ['atk', 'Attack', 'Harder cuts'],
  ['sh', 'Shield', 'Blocks drain less'],
  ['mg', 'Magic', 'Rings charge faster and burn hotter'],
];
export const START_GEAR = { armor: 4, helm: 4, sword: 4, shield: 9, cape: 5, ring: 0 };
export const MAXLV = 50;

// a piece's place in the order of quality, 0..1
export function tier(c, i) {
  if (c === 'ring') return RINGS[i].t / 4 + (RINGS[i].e / 5) * 0.08;
  return i < 20 ? i / 19 : 0.3 + ((i - 20) / 9) * 0.7;
}
export function price(c, i) {
  const t = tier(c, i),
    k = { armor: 1, helm: 0.7, sword: 1.1, shield: 0.7, cape: 0.35, ring: 0.9 }[c];
  return Math.round(((100 + 9000 * Math.pow(t, 1.7)) * k) / 10) * 10;
}
// what a piece gives
export function gearStat(c, i) {
  const t = tier(c, i);
  switch (c) {
    case 'armor':
      return { hp: Math.round(10 + 70 * t) };
    case 'helm':
      return { hp: Math.round(5 + 35 * t), mg: Math.round(2 + 10 * t) };
    case 'sword':
      return { atk: Math.round(14 + 60 * t) };
    case 'shield':
      return { sh: Math.round(10 + 60 * t) };
    case 'ring':
      return { mg: Math.round(4 + 26 * t) };
    default:
      return { xp: Math.round(5 + 20 * t) };
  }
}
export const statText = (c, i) =>
  Object.entries(gearStat(c, i))
    .map(([k, v]) => `+${v} ${{ hp: 'health', atk: 'attack', sh: 'shield', mg: 'magic', xp: '% XP' }[k]}`)
    .join(' · ');
export const masterNeed = (c, i) => Math.round((250 + 3200 * tier(c, i)) / 10) * 10;

export function fresh(S) {
  const d = {
    lv: 1,
    xp: 0,
    pts: 0,
    st: { hp: 0, atk: 0, sh: 0, mg: 0 },
    gold: 300,
    own: null,
    mx: {},
    rb: 0, // times you have risen again
    deep: 0, // how far the current run has gone
    far: 0, // the furthest any run went
    kills: 0,
    pot: 1,
  };
  for (const k in d) if (S[k] === undefined) S[k] = d[k];
  if (!S.own) {
    // whatever was worn before progression existed is yours, plus the plainest of each
    S.own = {};
    for (const c in START_GEAR) S.own[c] = [...new Set([START_GEAR[c], S[c] ?? START_GEAR[c]])];
  }
  return S;
}
export const owns = (S, c, i) => S.own[c].includes(i);
export const mastery = (S, c, i) => Math.min(1, (S.mx[c + i] || 0) / masterNeed(c, i));
export const xpNeed = lv => Math.round(220 * Math.pow(lv, 1.55));

// the hero as the gear and points make him
export function hero(S) {
  const g = {};
  for (const c of ['armor', 'helm', 'sword', 'shield', 'ring', 'cape'])
    for (const [k, v] of Object.entries(gearStat(c, S[c]))) g[k] = (g[k] || 0) + v;
  // a mastered piece gives a fifth more
  for (const c of ['armor', 'helm', 'sword', 'shield', 'ring'])
    if (mastery(S, c, S[c]) >= 1) for (const [k, v] of Object.entries(gearStat(c, S[c]))) g[k] += Math.round(v * 0.2);
  return {
    hp: 80 + 14 * S.st.hp + (g.hp || 0),
    atk: (1 + 0.07 * S.st.atk) * (0.35 + (g.atk || 0) / 40),
    sh: 60 + 12 * S.st.sh + (g.sh || 0),
    mg: 1 + 0.1 * S.st.mg + (g.mg || 0) / 40,
    xp: 1 + (g.xp || 0) / 100,
  };
}
// a foe: deeper and in later lives they are stronger
export function foe(S, depth) {
  const lv = Math.max(1, Math.round(1 + depth * 1.6 + S.rb * 1.2 + (S.lv - 1) * 0.35));
  return {
    lv,
    hp: Math.round(1500 * (1 + 0.17 * (lv - 1))),
    dmg: 0.8 + 0.07 * (lv - 1),
    speed: Math.min(1.18, 1 + 0.012 * (lv - 1)), // how much faster he swings
  };
}
// what a fight pays. f: the fight's tally
export function reward(S, f, win) {
  const H = hero(S),
    base = 80 + 55 * f.lv;
  let xp = base * (win ? 1 : 0.35) + f.parry * 8 + f.perf * 14 + f.hits * 3;
  xp = Math.round(xp * H.xp);
  const gold = win ? Math.round(90 + 65 * f.lv + Math.random() * 30 * f.lv) : Math.round(10 * f.lv);
  return { xp, gold };
}
// pay it out. returns what changed for the tally screen
export function pay(S, r) {
  const out = { lv0: S.lv, mastered: [], pts: 0 };
  S.gold += r.gold;
  S.xp += r.xp;
  while (S.lv < MAXLV && S.xp >= xpNeed(S.lv)) {
    S.xp -= xpNeed(S.lv);
    S.lv++;
    S.pts++;
    out.pts++;
  }
  for (const c of ['armor', 'helm', 'sword', 'shield', 'ring']) {
    const k = c + S[c],
      was = mastery(S, c, S[c]);
    if (was >= 1) continue;
    S.mx[k] = (S.mx[k] || 0) + r.xp;
    if (mastery(S, c, S[c]) >= 1) {
      out.mastered.push(c);
      S.pts++;
      out.pts++;
    }
  }
  return out;
}
