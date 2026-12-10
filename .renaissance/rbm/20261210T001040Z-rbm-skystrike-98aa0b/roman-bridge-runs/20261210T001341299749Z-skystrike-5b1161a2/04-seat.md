# Seat

One Sanctum seat. One pass. No council and no language expert. Answers use the inventory card, the ecosystem brief, and the context pack.

## Q1 Purpose

What is the core purpose this piece of software is built to achieve?

Skystrike is a browser arcade page whose job is to let one player fly a fighter, shoot enemy aircraft, score points, and keep a hull intact until that hull reaches zero. The README states that job in two sentences, the start screen repeats the fantasy in plain words, and `game.js` contains the matching loop: move, aim, fire, spawn enemies, apply damage, end the round. SUPPORTED as a reading of README.md, index.html, and game.js. NOT_TESTED as watched play.

The same README calls the game "dependency-free." `style.css` line 1 requests fonts from `fonts.googleapis.com`. That word is CONTRADICTED by the stylesheet. The contradiction does not replace the play purpose. It limits the "needs nothing else" claim. The GitHub description repeats the same dependency-free sentence and was not treated as stronger than the file.

## Q2 Finished state

What would this repository's software stack work like in its finished state?

The tree already is the product stack: open `index.html`, which loads `style.css` and `game.js`, and play on one screen until the hull is gone, then start again. There is no server, account, database, or build step in the tree. A finished form of this same system is that page behaving as the README controls and objective describe, including repair pickups and steadily harder enemy pressure, with the brochure and the files no longer disagreeing about outside fonts. Inference: "finished" here is hardening and honesty of this page, not a new architecture. What a deployed URL currently serves is NOT_TESTED.

## Q3 Gap

What is the gap between where we are now and that finished state?

Missing product is not the main gap. The play loop, overlays, scoring, enemy spawn, hull, and pickups are present in source. SUPPORTED.

Pieces that exist and do not yet do the job the labels suggest:

- Altitude is stored, clamped, and shown. The combat checks in the context pack use canvas x,y. Altitude is not an input to hit detection. SUPPORTED.
- Boost changes speed while a meter drains, and the HUD writer in the context pack does not display `player.boost`. SUPPORTED.
- A ram that zeroes an enemy does not use the bullet-kill score path. SUPPORTED.
- The round ends only when hull reaches zero. No victory state is described in the excerpts. SUPPORTED.

Missing polish and operations, not a second product:

- No test files and no CI in the inventory. SUPPORTED.
- No saved score, pause, mute, or touch listeners in the `game.js` excerpt. SUPPORTED as absence from the file that was read in full during the vision walk.
- Remote font import versus the dependency-free sentence. CONTRADICTED.
- Homepage URL and the ignored `.vercel` name do not include a deploy manifest. Whether that URL serves this commit is NOT_TESTED.
- No license file. SUPPORTED as absence. GitHub license null. SUPPORTED as metadata.

The word "waves" matches an enemy cap and spawn delay that change with elapsed time, and mission text that changes at 25 and 60 seconds. There is no separate wave script. Inference: the README is describing that escalation, not a missing campaign file.

## Q4 Child sequence

What would a child with no context need to see and or hear first, then second, then third, in order to understand what this is for?

### First

- See: A dark page with big words "OWN THE OPEN SKY." and a button that says "START ENGINE."
- Hear: This is a game where you fly a plane and try not to get shot down.

### Second

- See: Your plane, other planes, shots, a score, and a hull bar that shrinks when you are hit.
- Hear: You steer, point, and shoot. Hitting their planes gives you points. Their shots hurt your plane. A little cross can fix some of that hurt.

### Third

- See: A screen that says "THE SKY REMEMBERS." with your score and a button to fly again.
- Hear: When your plane is too hurt, the round is over. You can look at your score and start again.

## Evidence

- README.md line 3 — dependency-free browser arcade sentence. Grade for the arcade job: SUPPORTED. Grade for dependency-free: CONTRADICTED by style.css line 1.
- README.md line 25 — survive, points, fire, repair pickups. SUPPORTED as the stated objective and as code present in game.js.
- index.html lines 8, 44-66, 72 — title, both overlays, script tag. SUPPORTED.
- game.js lines cited in the context pack — loop, weapons, hull, spawns, HUD. SUPPORTED as source text. NOT_TESTED as execution.
- 02-inventory.json — five included files, one omission (`.git`), zero errors, JavaScript the only product code file. SUPPORTED.
- style.css lines 1, 19, 325-328 — remote fonts, fallback stack, coarse-pointer rule. SUPPORTED.

## Inferences

- Finished work on this repo means hardening this page — inferred because the play loop is already in the tree and no planning doc asks for a different system. Confirm by human attestation of the AIM.
- Hold-to-fire follows from `pointer.down || Space` calling `fire` — inferred from the call site. Confirm by play. NOT_TESTED.
- A click on START ENGINE is the kind of gesture browsers use to allow sound — inferred from `initAudio` running inside `startGame`. Confirm by play. NOT_TESTED.
- Impact can stand in if the font host is unreachable — inferred from the font stack, not from a failed network request. NOT_TESTED.
- Ramming is a penalty rather than a scored kill — the missing score path is observed; the design intent is inferred.

## What I did not read

- Anything outside the three packets, except the upstream vision walk that filled those packets.
- `.git` objects, the homepage, the fork, and issue bodies. The connector returned no issues or pull requests.
- No test run and no browser session. Expert eligibility on JavaScript was not used. No language expert was commissioned.
