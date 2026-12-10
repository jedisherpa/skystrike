# Source identity

- source_kind: local-git
- owner/repo: jedisherpa/skystrike
- requested_ref: unspecified; default branch `main`
- resolved_commit: 859de126fe7be2b25ac2bac33918abb3ec217f23
- resolved_commit_subject: Ignore local Vercel metadata
- tree_sha: cf85fab33585c1fe9219e6773470669085bc8944
- prior_commit: 410e10bca91240387c08e3b77a24155246182f11 (Build Skystrike arcade flight game)
- dirty: no, at inspection 2026-12-10T00:13:41Z, before any ledger export
- connector_role: corroboration of metadata, history, and tree. File bytes for the inventory were read from the local checkout, not from a connector file dump.
- not_claimed: this checkout is not described as a clone performed by this run. The workspace was already present.

## Ref check

Local HEAD equals local `origin/main` equals the connector commit returned for `main`. The requested ref was the repository default. G1 is not blocked.

`02-inventory.json` sets `git_ref_verified` to false and `source_kind` to `bounded-local-snapshot`. That is the helper's own label for a filesystem fingerprint. It does not cancel the git identity check on this page. The snapshot fingerprint is not a commit SHA.

## Tree agreement

Local `git ls-tree -r HEAD` and the connector tree list the same five blobs:

| path | git blob sha |
| --- | --- |
| .gitignore | e985853ed84acf10f62f639a4733083229c5a55d |
| README.md | 2260e8bba29ba4e7777ea230193c28a104f99960 |
| game.js | 6031591fe0e7ab250702fb017be4355b558d357c |
| index.html | 3fa92f8900fbc86630664a5873810e503bafa09a |
| style.css | c715bcaf52a8c393a06cd644bea653b37dd013da |

## Commands not used

No checkout, reset, clean, pull, hook, dependency install, product script, or test command.
