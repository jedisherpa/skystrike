# Preflight

- retrieval_bound: connector reads in this run, corroborated by read-only git inspection at 2026-12-10T00:13:41Z
- access_method: existing local git checkout, plus authenticated GitHub connector metadata and tree reads
- access_result: success
- visibility: public
- private: false
- default_branch: main
- requested_ref: none; main used
- resolved_commit: 859de126fe7be2b25ac2bac33918abb3ec217f23
- license_from_github: null
- description: "A dependency-free browser arcade game about flying a fighter plane and shooting down enemy aircraft."
- homepage: https://skystrike-cyan.vercel.app
- language_field: JavaScript
- created_at: 2026-07-24T19:25:20Z
- pushed_at: 2026-07-24T22:51:09Z
- archived: false
- has_discussions: false
- open_issues_count: 0
- forks_count: 1
- stargazers_count: 0

## Connector calls

- `get_repository` jedisherpa/skystrike: repository object returned, default branch `main`.
- `get_commit` ref `main`: sha `859de126fe7be2b25ac2bac33918abb3ec217f23`, message `Ignore local Vercel metadata`, author date `2026-07-24T22:51:08Z`, parent `410e10bca91240387c08e3b77a24155246182f11`, verification unsigned.
- `list_commits` sha `main`: two commits. Parent commit `410e10bca91240387c08e3b77a24155246182f11`, message `Build Skystrike arcade flight game`, author date `2026-07-24T17:50:48Z`, no parent.
- `get_git_tree` recursive on `859de126fe7be2b25ac2bac33918abb3ec217f23`: `truncated` false. Five blobs: `.gitignore`, `README.md`, `game.js`, `index.html`, `style.css`. Blob shas match local `git ls-tree -r HEAD`.
- `list_issues` state `all`, per_page 5: empty array.
- `list_pull_requests` state `all`, per_page 5: empty array.

## Local inspection

Read-only. This run did not checkout, reset, clean, pull, or fetch.

- HEAD: `859de126fe7be2b25ac2bac33918abb3ec217f23`
- origin/main: `859de126fe7be2b25ac2bac33918abb3ec217f23`
- branch already checked out: `renaissance/rbm/20261210T001040Z-rbm-skystrike-98aa0`
- `git -c core.fsmonitor=false status --porcelain=v1 --untracked-files=all`: empty at 2026-12-10T00:13:41Z
- `git diff --stat`: empty

Remote URLs are not copied here because the configured origin contains credentials.

## Result

Exact target resolved and readable. Not a 404. No substitute repository was used. The fork count is metadata only; the fork was not opened.

Homepage URL was recorded and not fetched. Grade for "the homepage serves this commit": NOT_TESTED.
