# Evidence index — 20261210T001341299749Z-skystrike-5b1161a2

Dispatch run: 20261210T001040Z-rbm-skystrike-98aa0b. Grades follow references/evidence.md. Inference is named in the notes, not given a fake SUPPORTED grade.

| id | claim | label | source | notes |
| --- | --- | --- | --- | --- |
| E-001 | Target is public repo jedisherpa/skystrike, default branch main, commit 859de126fe7be2b25ac2bac33918abb3ec217f23 | SUPPORTED | 00b-preflight.md; 01-source.md | Local HEAD matches connector `main` |
| E-002 | Checkout was clean before the ledger export | SUPPORTED | 01-source.md | porcelain empty at 2026-12-10T00:13:41Z |
| E-003 | Inventory coverage complete_with_declared_exclusions, exit 0, zero errors, five files, `.git` omitted | SUPPORTED | 02-inventory.json; 02-inventory.md | Fingerprint 802d8490c36cd0114ab135761508b3261f8aa2b0736131569a5752a3d0ab1a54 is not a git SHA |
| E-004 | Helper languages are CSS, HTML, JavaScript, Markdown as printed in 02-inventory.md | SUPPORTED | 02-inventory.md | Table not rewritten |
| E-005 | README states a browser arcade about flying and shooting enemy aircraft | SUPPORTED | README.md line 3 | |
| E-006 | README says the game is dependency-free | CONTRADICTED | README.md line 3; style.css line 1 | Stylesheet imports fonts.googleapis.com. No package.json is a separate fact, E-007 |
| E-007 | No package manifest, test file, CI file, license file, or vercel.json is in the tree | SUPPORTED | 02-inventory.json file list | Absence in the enumerated tree |
| E-008 | Objective text names waves, points, incoming fire, and repair pickups | SUPPORTED | README.md line 25 | |
| E-009 | Controls in the README match listeners and keys in game.js | SUPPORTED | README.md lines 17-21; game.js lines 160-182 and 408-422 | Runtime NOT_TESTED |
| E-010 | Round ends when player health reaches 0 and the game-over overlay is shown | SUPPORTED | game.js lines 136-147; index.html lines 59-66 | Source text. Play NOT_TESTED |
| E-011 | Enemy cap and spawn delay change with elapsed time; elites after 45s; mission strings at 25s and 60s | SUPPORTED | game.js lines 113, 191-194, 288 | No separate wave file. "Waves" as that escalation is Inference |
| E-012 | Altitude is updated and displayed and is not read by hit tests in the inspected functions | SUPPORTED | game.js lines 179-181 and 209-258 and 281-288 | |
| E-013 | Boost changes acceleration and is not written by updateHud | SUPPORTED | game.js lines 165-176 and 281-288 | |
| E-014 | Bullet kills add score and kills; a ram zeroes the enemy and damages the player without that score path | SUPPORTED | game.js lines 216-222 and 245-247 | Intent of the ram is Inference |
| E-015 | Pickups restore 25 hull and add 150 score, chance 0.13 on kill | SUPPORTED | game.js lines 221 and 270-275 | |
| E-016 | No localStorage, fetch, pause, mute, or touch listeners in game.js | SUPPORTED | full read of game.js, 425 lines | Absence claim limited to that file |
| E-017 | Coarse-pointer CSS hides the crosshair; game.js has no touch listeners | SUPPORTED | style.css lines 325-328; game.js lines 407-422 | Touch play NOT_TESTED |
| E-018 | Opening the page and playing a round succeeds | NOT_TESTED | README.md lines 7-13 | Browser and http.server were not run |
| E-019 | Homepage serves this commit | NOT_TESTED | connector homepage field | URL not fetched. No vercel.json in tree |
| E-020 | GitHub license is null and no license file is present | SUPPORTED | 00b-preflight.md; 02-inventory.json | |
| E-021 | No issues and no pull requests on the first all-state page | SUPPORTED | connector list_issues and list_pull_requests | Empty arrays. Not a full history audit beyond that page |
| E-022 | Skill scripts executed match PACKAGE_MANIFEST.json sha256 values | SUPPORTED | local hash check before inventory | Skill ref a95caa2. Not a clone |
| E-023 | Full four-seat council ran | NOT_RUN | mode sanctum | Not requested. One seat only |
| E-024 | Two materially different repos have proved skill reuse | NOT_RUN | this run only | Do not claim reuse proof |
| E-025 | Human attestation of the AIM | UNKNOWN | 12-aim.md | Left open on purpose |
