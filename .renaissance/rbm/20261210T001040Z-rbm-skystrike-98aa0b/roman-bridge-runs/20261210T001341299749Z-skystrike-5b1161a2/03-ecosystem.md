# Ecosystem

## 1. Identity

Public GitHub repository jedisherpa/skystrike. Default branch `main`. Pinned commit `859de126fe7be2b25ac2bac33918abb3ec217f23`. Local checkout was clean at inspection. License field from GitHub is null, and the tree has no license file. Homepage field is `https://skystrike-cyan.vercel.app`. Dispatch run `20261210T001040Z-rbm-skystrike-98aa0b`. Ledger run `20261210T001341299749Z-skystrike-5b1161a2`.

source: 00b-preflight.md, 01-source.md, 02-inventory.json
confidence: observed

## 2. Declared purpose

Root README, verbatim:

"A dependency-free browser arcade game about flying a fighter plane and shooting down enemy aircraft."

"Survive increasingly aggressive enemy waves. Destroy aircraft for points, avoid incoming fire, and collect repair pickups to restore hull integrity."

GitHub description repeats the first sentence. No VISION, PHILOSOPHY, SPEC, ROADMAP, INTENT, CHARTER, or DESIGN file exists in the tree.

source: README.md lines 3 and 25; connector repository description
confidence: observed

## 3. Domain and problem space

This is a single-player arcade air combat page. The player flies a plane drawn on a canvas, aims with a pointer, fires, takes hull damage, and scores points until hull reaches zero. The tree is the game, not a platform for other games.

source: README.md; index.html; game.js
confidence: observed

## 4. Who it is for

End user: one person at a browser. Operator: someone who can open `index.html` or serve the folder. No accounts, roles, or saved profiles appear in the tree. Other software is not a client of this repo.

source: README.md "Play" and "Controls"; index.html overlays
confidence: observed

## 5. Runtime and platform

Helper language table, unchanged:

| Language | Family | Role | Files | Lines | Expert eligible |
| --- | --- | --- | ---: | ---: | --- |
| CSS | markup | support | 1 | 328 | False |
| HTML | markup | support | 1 | 74 | False |
| JavaScript | code | product | 1 | 425 | True |
| Markdown | prose | support | 1 | 25 | False |

No package manifest, bundler, server, or test runner is in the tree. `index.html` loads `style.css` and `game.js` with ordinary tags. `game.js` is one strict-mode function that uses canvas 2D, `requestAnimationFrame`, DOM nodes, and the Web Audio API. The helper's only heuristic entrypoint is `README.md`. The browser entry observed in HTML is `index.html`.

source: 02-inventory.md; index.html lines 9 and 72; game.js lines 1-2 and 402-424
confidence: observed

## 6. Adjacent ecosystem

Direct names in tree or metadata:

- Browser canvas, DOM, and Web Audio. No npm packages.
- `style.css` line 1 imports `https://fonts.googleapis.com` for Barlow Condensed and IBM Plex Mono. The font stack also names Impact.
- README suggests `python3 -m http.server 4173` as one way to serve the folder. That command was not run.
- `.gitignore` contains only `.vercel`.
- GitHub homepage is a vercel.app URL. No `vercel.json` is in the tree.

No protocols, databases, or comparable-product names are declared in the tree.

source: style.css line 1 and line 19; README.md lines 9-13; .gitignore; 02-inventory.json file list
confidence: observed

## 7. Paper trail

Vision walk, cap 200, files inspected: 5 of 5 included regular files. Connector tree `truncated` false.

| path | gist |
| --- | --- |
| README.md | Play instructions, controls, and the survival objective. |
| index.html | Title "Skystrike — Arcade Air Combat", start and game-over copy, HUD labels. |
| game.js | The whole play loop: move, aim, fire, enemies, hull, score. |
| style.css | Layout, type, overlays, and a remote font import. |
| .gitignore | Ignores `.vercel` only. |

Named vision documents: none found. Directories `docs/`, `.github/`, `rfc/`, `adr/`, `architecture/`, `design/`, `planning/`, `product/`, `research/`: none in the inventory. Issue and pull-request templates: none in the tree. Connector issue list and pull-request list, state all, first page: empty.

source: 02-inventory.json; connector tree and issue/pull lists
confidence: observed

## 8. What we did not read

- `.git` was omitted by the helper as metadata and was not entered.
- Homepage URL was not fetched.
- The one reported fork was not opened.
- No product script, test, or browser session ran.
- Inventory did not evaluate `.gitignore` and did not scan for secrets beyond its name filter. No credential-like filename was omitted. Absence of a secret scanner is not a claim that no secret exists; none of the five files is a credential file by name.

source: 02-inventory.md policy lines; 00b-preflight.md
confidence: observed
