# Canon — jedisherpa/skystrike @ 859de126fe7be2b25ac2bac33918abb3ec217f23

## Purpose

Skystrike is a single browser page that lets one player fly a fighter, shoot enemy aircraft, score points, take hull damage, pick up repairs, and lose the round when the hull reaches zero. The README, the start screen, and `game.js` describe that same job.

Purpose test: Skystrike is built so one person can open a browser page, fly a fighter plane, and shoot down enemy aircraft until their own hull fails.

The README also says the game is dependency-free. `style.css` line 1 imports fonts from `fonts.googleapis.com`. That claim is CONTRADICTED. The play purpose still stands. Runtime play is NOT_TESTED.

## Finished state

A person opens `index.html`. The page loads `style.css` and `game.js`. They press Start, fly with the keys, aim with the pointer, fire, boost, and play until the hull is gone, then fly again. No server or build is in the tree. A finished version of this same page is that loop, with the brochure no longer claiming freedom from outside services the stylesheet requests. Inference, not a new product.

## Gap

The game loop is in the tree. The gap is proof, honesty, and a few instruments.

- Play was not run. NOT_TESTED.
- No tests or CI files. SUPPORTED by the five-file inventory.
- "Dependency-free" versus the Google Fonts import. CONTRADICTED.
- Altitude is shown and updated, and the hit checks do not read it. SUPPORTED.
- Boost changes speed and is not drawn in the HUD writer. SUPPORTED.
- No saved score, pause, mute, or touch handlers in `game.js`. SUPPORTED as absence from that file.
- No win state. The round ends when hull hits zero. SUPPORTED.
- Homepage `https://skystrike-cyan.vercel.app` was not opened. No `vercel.json` is in the tree. NOT_TESTED.
- No license file. SUPPORTED as absence.

Enemy pressure does rise with time: higher cap, shorter spawn delay, elites after 45 seconds, mission text at 25 and 60 seconds. Inference: that is what the README means by waves. There is no separate wave file to invent.

## Child sequence

### First

- See: Big words "OWN THE OPEN SKY." and a button "START ENGINE."
- Hear: This is a game where you fly a plane and try not to get shot down.

### Second

- See: Your plane, other planes, shots, a score, and a hull bar.
- Hear: You steer, point, and shoot. Hitting their planes gives you points. Their shots hurt your plane. A little cross can fix some of that hurt.

### Third

- See: "THE SKY REMEMBERS." with your score and a button to fly again.
- Hear: When your plane is too hurt, the round is over. You can look at your score and start again.

## Evidence

- README.md line 3 — arcade purpose and the dependency-free wording.
- README.md lines 17-25 — controls and objective.
- index.html lines 8, 44-66, 72 — title, overlays, script.
- game.js — reset, fire, spawn, damage, boost, altitude, score, HUD, input. See `04-seat.md` and `03-context-pack.md`.
- style.css line 1 — remote font import.
- 02-inventory.json — coverage `complete_with_declared_exclusions`, fingerprint `802d8490c36cd0114ab135761508b3261f8aa2b0736131569a5752a3d0ab1a54`, five files, `.git` omitted, zero errors.
- Commit `859de126fe7be2b25ac2bac33918abb3ec217f23` on `main`, clean checkout at inspection.

## Inferences

- This repo is already the product, so completion is hardening and a human yes — inferred from a complete small tree with no contrary plan. Confirm by attesting `12-aim.md`.
- Fallback fonts and audio-on-gesture may work when the network or browser is strict — inferred from the font stack and `startGame`. NOT_TESTED.
- A ram is unscored — the code path is observed; calling it a design choice is inferred.

## What we did not read

`.git` internals, the homepage, the fork, and any issue text (none returned). No browser and no tests. JavaScript was marked expert-eligible by the helper and no language expert was asked to sit.

## Next ring

- Full mode only when requested and separate execution is available. Not requested. Council pages NOT_RUN.
- Language experts only after G5 and an explicit commission. NOT_RUN.
- Publish only the explicitly authorized mode and content; never merge or write to default. Authorized mode is a draft pull request of these research pages on the dispatch branch.
