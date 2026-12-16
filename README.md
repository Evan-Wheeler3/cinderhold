# Cinderhold

A 3D sword-duel game for phones, in the spirit of the original Infinity Blade: one-on-one swipe combat against towering bosses, with lots of armor to wear. It runs in a mobile browser with [three.js](https://threejs.org).

Contains stylized but graphic violence. Blood can be turned off in the menu.

## What's here

| Folder | What it is |
| --- | --- |
| `duel/` | The game: walk a chain of set pieces and duel Oblivion in each (built page) |
| `pub/` | The armory: 180 pieces of gear to try on. `pub/d/` holds the models, textures and sounds both games share |
| `src/` | Source for the duel and the armory |
| `gen/` | Python scripts that generate every model, texture and sound |
| `tests/` | Headless browser checks and a bot that plays full fights |
| `v1/` | The first, cartoon-style prototype |

## Run it

Needs Python 3. The built files are included, so there is nothing to compile.

```sh
npm run duel      # http://localhost:8125
npm run armory    # http://localhost:8124
npm run v1        # http://localhost:8123
```

`duel/d` is a symlink to `pub/d`. On Windows, turn on symlink support in git before cloning, or copy `pub/d` to `duel/d`.

## Build

```sh
npm install
npm run build     # or build:duel, build:armory, build:v1
```

## Source map

| File | Role |
| --- | --- |
| `src/fight.js` | The duel: boss decisions, parries, combos, phases, camera, HUD, cut-in shots |
| `src/moves.js` | Every animation, as keyframes for the player (`PL`) and the boss (`BO`) |
| `src/body.js` | Skeleton, inverse kinematics, hit springs, how hands hold gear |
| `src/gore.js` | Blood, severed pieces, the boss's face |
| `src/prog.js` | Progression: levels, stats, gear prices and mastery, foe scaling, rewards |
| `src/world.js` | The world: the route, the treadmill that moves it under the hero, set-piece kit, firelight, particles, sky, mood blending |
| `src/sets.js` | The set pieces: the yard, the hall of pillars, the ember bridge, the ossuary, the burning chapel, the throne of cinders, and the cloister and crypt between them |
| `src/hall.js` | The reflection environment |
| `src/kit.js` | Mesh loading and the armor material (rust, grime, engraving, blood) |
| `src/magic.js`, `src/cape.js` | The 30 ring spells, and the capes |
| `src/snd2.js` | Sound playback |
| `src/app.js` | The armory screen |
| `src/gl.js` | Pose test page used by `tests/film.py` |

## How the world works

The fight code assumes the hero stands at the origin facing +z. The hero never leaves it: the world is moved under him (`World.root` is the inverse of his pose on the route). The boss, his blood and severed pieces live on a stage group that is the identity during a duel; on the road it stays with the fallen boss, then jumps to the next duel once that is out of sight, where a fresh boss kneels and rises as you arrive.

Each set in `src/sets.js` builds itself with a `Kit` in its own coordinates (enter at the origin heading +z, +x is the hero's left) and returns its route, where the duel stands, where it lets out and its mood (fog, light colours, sky). Sets chain end to end; passages between duels turn left and right alternately. Mood blends as you cross doorways. Four point lights are shared out to the nearest fires so shaders never recompile.

To add a set: write a builder like `HALL`, add it to `SETS` (duels) or `PASSAGES`.

## Tuning the fight

Near the top of `src/fight.js`:

- `WT` sets the wind-up time of boss attacks in each phase
- `CUE`, `EARLY`, `PERF` set the parry windows, in seconds before impact
- `PAT` lists the attack strings for each phase
- `CAP` is how many hits an opening allows before he recovers
- `HMAX`, `BMAX` are player and boss health

## Regenerating the assets

Only needed to change a model, texture or sound. Run everything from the repo root.

```sh
pip install bpy numpy scipy pillow matplotlib opencv-python   # plus ffmpeg for sounds
python3 gen/tex.py                           # material textures
python3 gen/suits.py                         # armor
python3 gen/helms.py && python3 gen/arms.py  # helmets, swords and shields
python3 gen/pack.py                          # bundle them
python3 gen/rig.py && python3 gen/grip.py    # skeleton. grip.py must run after rig.py
node gen/lod.mjs                             # lighter armor for the fight
python3 gen/proxy.py                         # shadow body
python3 gen/face.py && python3 gen/facetex.py
python3 gen/sfxbake.py
```

Two scripts need source libraries that are too big to keep here:

```sh
git clone --depth 1 https://github.com/makehumancommunity/makehuman vendor/makehuman        # face.py
git clone --depth 1 https://github.com/Robj1925/free-sfx-library vendor/free-sfx-library    # sfxbake.py
```

`v1/prep.mjs` needs the three KayKit packs in `vendor/`.

## Tests

```sh
pip install playwright && playwright install chromium
npm run duel &  npm run armory &
python3 tests/bot.py         # plays whole fights at several skill levels
python3 tests/walk.py        # walks the route through three duels, contact sheet in walk.png
python3 tests/live.py        # real swipes, strict security headers
python3 tests/cinematics.py  # contact sheet of the dismemberment shots
```

## The game loop

- Each win pays XP and gold. A level-up gives a point to spend on Health, Attack, Shield or Magic (the Hero tab).
- Gear is bought in the menu: tap a piece to try it on, then buy it. Each piece gives stats; wearing it in fights masters it, which adds a fifth to its stats and gives a point.
- Chests stand by the road between duels: tap to open for gold, a draught or a piece of gear. Draughts heal 40% mid-fight.
- Foes level up the deeper you go, the higher your own level, and each time you rise again.
- Four bosses, one per set (Oblivion, Vharun, Mordeth, Sereth), each with its own armor, glow, habits and pace. The second circuit brings them back risen in other armor. Every eighth fight is Ashkar, the Cinder King, in the Throne of Cinders; beating him begins a new, harder age.
- Fall and you rise again at the gate with your level, gold and gear kept; the run starts over.
- All of it lives in `src/prog.js` (formulas) and `src/fight.js` (roster, chests, menu).

## Where it stands

- Done: armory, the fight with three phases, gore, sound.
- Done: a walkable world: six set pieces and two passages, chained endlessly, with no cuts.
- Done: the game loop above.
- Next: more enemy body types, smoother fight animation, statues and props in the older sets, testing on a real iPhone.

See [CREDITS.md](CREDITS.md) for third-party assets.
