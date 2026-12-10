# Context pack

Budgeted excerpts for the Sanctum seat. Quotes are short. The inventory card is `02-inventory.md`. The ecosystem card is `03-ecosystem.md`.

## Inspection limit

Vision walk inspected all 5 included files, in full. Cap was 200. Omission recorded by the helper: `.git` only. No package manifest exists.

## README.md

Lines 3:

"A dependency-free browser arcade game about flying a fighter plane and shooting down enemy aircraft."

Lines 7-13, gist: open `index.html` in a browser, or run `python3 -m http.server 4173` and visit `http://localhost:4173`.

Lines 17-21, controls: WASD or arrow keys fly; mouse aims; click or Space fires; Shift boosts; Enter starts or restarts.

Lines 25:

"Survive increasingly aggressive enemy waves. Destroy aircraft for points, avoid incoming fire, and collect repair pickups to restore hull integrity."

## index.html

Line 8: title `Skystrike — Arcade Air Combat`.

Lines 16-36: HUD labels MISSION, SCORE, ALT, SPD, HULL, RADAR.

Lines 44-55: start overlay. Eyebrow `SQUADRON 07 / SCRAMBLE ORDER`. Heading `OWN THE OPEN SKY.` Line 46: "Fly hard. Lead your shots. Don’t let them box you in." Button `START ENGINE` with `ENTER`. Control captions FLY, AIM, FIRE, BOOST.

Lines 59-66: game-over overlay. Eyebrow `AIRCRAFT LOST / MISSION REPORT`. Heading `THE SKY REMEMBERS.` Final score and confirmed count. Button `FLY AGAIN`.

Line 72: `<script src="game.js"></script>`. Line 9: stylesheet `style.css`.

## game.js structure the seat may use

- Lines 44-57: `reset` sets score, kills, a player with health 100, altitude 1200, boost 100, and spawns three enemies.
- Lines 59-65: `startGame` starts audio, resets, sets `playing` true, hides both overlays.
- Lines 84-103: `fire` aims from the pointer, pushes one bullet, sets `fireWait` to 0.09, plays a short tone.
- Lines 105-120: `spawnEnemy`. Elite when `elapsed > 45` and a random check passes. Elite health 4, otherwise 2.
- Lines 136-148: `damage`. At health 0, `playing` becomes false and the game-over overlay is shown.
- Lines 165-181: Shift boost changes acceleration and max speed while `player.boost` remains. Altitude changes with vertical input and is clamped between 350 and 4200. Position is clamped to the canvas.
- Lines 182 and 191-194: holding the pointer or Space calls `fire`. Enemy cap is `min(12, 4 + floor(elapsed / 16))`.
- Lines 216-222: a bullet hit adds 35 to score; a kill adds 1200 (elite) or 500, increments `kills`, and with probability 0.13 drops a pickup.
- Lines 245-247: overlap with an enemy sets that enemy's health to 0 and calls `damage(20)` without the kill-score path.
- Lines 270-275: a pickup adds 25 health, capped at 100, and 150 score.
- Lines 281-288: HUD writes score, hull, a speed figure `210 + speed * 0.72`, altitude, and mission text that changes after 25 seconds and after 60 seconds. `player.boost` is not written to the HUD here.
- Lines 402-424: animation loop and listeners for keyboard, mouse, blur, and the two buttons. No touch listeners in this file.

## style.css

Line 1 imports Google Fonts (Barlow Condensed and IBM Plex Mono).

Line 19 sets the font stack to those families, then Impact, then sans-serif. Line 21 sets `cursor: none`.

Lines 312-328: a max-width 700px layout. Lines 325-328: coarse pointers hide `#crosshair` and restore `cursor: auto`.

## Manifests and planning docs

None found. No `package.json`, test file, CI workflow, license, or `vercel.json`.

## Disagreement already visible in these excerpts

The README's "dependency-free" sentence and `style.css` line 1 do not match. The ALT / SPD labels and the altitude update do not show altitude being read by collision or firing. Those points are for Q1 and Q3. Do not complete them into a different product.
