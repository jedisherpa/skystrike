# Intake

- dispatch_run_id: 20261210T001040Z-rbm-skystrike-98aa0b
- ledger_run_id: 20261210T001341299749Z-skystrike-5b1161a2
- created_utc: 2026-12-10T00:13:41.299749+00:00
- skill: roman-bridge-method-bot 1.1.0
- skill_source: jedisherpa/renaissance-skills @ a95caa2
- skill_md_sha256: 9964141ec0302ca74062b2e16f4c2a05831f889cc71c06d57d355d3cf9bbcf52
- target: jedisherpa/skystrike
- requested_ref: none supplied; default branch used
- scope: repository root
- mode: sanctum
- publish: pr-branch
- publish_consent: yes, bounded to research documents on the named non-default branch and a draft pull request
- output_directory: .renaissance/rbm/20261210T001040Z-rbm-skystrike-98aa0b/
- supersedes: null

## Request

Governed Roman Bridge Method research of jedisherpa/skystrike. Research only. No product-code edits. Stop at the human gate.

## Normalized target

`scripts/normalize_target.py` on `jedisherpa/skystrike` returned kind `github`, full_name `jedisherpa/skystrike`, url `https://github.com/jedisherpa/skystrike`, access_verified false, ref_verified false. The normalizer does not prove access. Access is recorded in `00b-preflight.md`.

## Mode choices

- Sanctum is the skill default. Full mode was not requested. One seat, not four agents.
- Language experts were not commissioned.
- Publication is pr-branch only: research pages on `renaissance/rbm/20261210T001040Z-rbm-skystrike-98aa0` and a draft pull request. No issue, discussion, merge, deploy, or assignment.

## Deviations disclosed

- The dispatch writes the ledger export into the researched repository. The skill's default is not to write into the researched repository. The explicit pr-branch consent in the dispatch is the authority for that export. Product source, manifests, and CI were not modified.
- `inventory.py` refuses an output directory inside the source root. The ledger was initialized at `/tmp/rbm-work/roman-bridge-runs/20261210T001341299749Z-skystrike-5b1161a2` and exported into the dispatch directory after the pages existed. This is helper compliance, not a second target.
- `ledger.py init` mints its own run id. The dispatch id is recorded beside it and is not a substitute for `run.json`.
- Skill files were read through the authenticated GitHub contents API at ref `a95caa2`. An anonymous `git clone` and `gh repo view` both returned repository-not-found. That read is not a clone. Script bytes were checked against `PACKAGE_MANIFEST.json` before execution.
- No browser, product script, test command, or dependency install was run.

## Human gate

Agents do not ratify. Open human choices are listed in `15-handoff.md` and `gates/G7.md`.
