# AGENTS.md

These instructions apply to every AI coding agent in this repository. Read them before editing, committing, pushing, opening a PR, merging, or syncing branches.

This repository has one integration branch, `dev`, and one stable branch, `main`. All work must reach `main` through `dev`. There are exactly two lanes, and they form one chain:

```text
Lane A (preferred):  work on dev          -> PR dev -> main            (CI here)
Lane B (forced):     work on agent branch -> merge into dev -> PR dev -> main   (CI here)
Lane C (platform-locked): agent branch -> PR to main (forced, DO NOT MERGE) -> owner/automation retargets PR to dev -> merge into dev -> PR dev -> main   (CI here)
Never:               agent branch merged into main, by any method
```

Lane A is the default. Lane B exists only for agent platforms that genuinely force a per-task branch (for example `copilot/*`, `codex/*`, or a platform worktree branch) and will not let the agent work on or push to `dev`. A forced agent branch is a temporary transport branch into `dev`, not a feature-branch workflow and never a shortcut around `dev`.

Merging the agent branch into `dev` is the normal, pre-authorized completion of Lane B. It does not need a PR and it does not need CI. **CI is applied only when `dev` makes a PR to `main`.** That `dev -> main` PR is the single CI gate for both lanes, and merging it into `main` still requires explicit user authorization.

Verification has an equally strict default: **test through the `dev -> main` PR CI, not by installing packages, SDKs, or toolchains in the agent environment.** In Lane B, that means merge into `dev` first, then open or update the draft `dev -> main` PR to get CI. Do not open an `agent branch -> dev` PR just to get CI, do not wait for CI on the agent branch, and do not report missing CI there as a blocker: none is expected.

## Non-Negotiable Branch Rules

1. **Prefer `dev`. Do not voluntarily create a branch.** No feature, fix, task, experiment, hotfix, or worktree branch for organization, isolation, parallelism, or cleanliness. If you can switch to `dev` and push `origin/dev` within the task endpoint, you must use Lane A.
2. **Lane B only when genuinely forced.** An agent branch is allowed only when at least one is true: the platform created the branch before you could choose; the platform's system rules require a per-task branch; or permissions/platform behavior prevent working on or pushing to `dev`. A template, habit, or preference for branch-per-task is not forced. Report the platform, branch name, and what prevented Lane A. One temporary agent branch per task, never a stack of agent branches unless the user explicitly asks.
3. **An agent branch merges into `dev`, only `dev`.** Directly merge it into `dev` and push `dev` when you are able to. If the platform will not let you push `dev` but will let you merge a PR, merge an `agent branch -> dev` PR instead. If the platform auto-created a PR against `main`, retarget it to `dev` immediately if you are able. If the platform also prevents retargeting (Lane C), leave that PR draft and unmerged for the owner or retarget automation to move to `dev`; creating it under platform compulsion is not a violation, merging it into `main` is. Never merge an agent branch into `main` by any method: no direct merge, no PR, no cherry-pick, no auto-merge.
4. **NEVER commit or push to `main` directly.** `main` receives changes only through a merged PR from `dev`.
5. **Only one PR direction is required:** `dev -> main`. An `agent branch -> dev` PR is only a fallback for platforms that cannot push `dev` or whose endpoint is a PR; it is not a review gate and not a CI gate. No `agent branch -> main` and no `agent branch -> agent branch` PRs. A fork agent branch, if the platform forces a fork, still merges into this repository's `dev`.
6. **Base the agent branch on `dev` when you can.** Create it from latest `origin/dev` if you create it. If the platform created it from `main`, merge `origin/dev` into it before editing when possible, so you are working with current integration code. This is about working on the right code, not about CI: the final merge into `dev` is what integrates it either way.
7. **Merging into `dev` is pre-authorized; merging into `main` is not.** As part of an implement/fix/test task, merge the agent branch into `dev` and push `dev` without asking for separate merge permission, unless the user said PR-only, review-only, do not merge, or do not integrate yet. Merging into `dev` means "integrate and test", not "ready for `main`": unfinished work may be merged into `dev` to reach CI through a draft `dev -> main` PR, exactly as unfinished Lane A work sits on `dev`, but it must not be marked ready or merged into `main`.
8. **After merging into `dev`, continue the chain.** Verify `origin/dev` contains the work, then open or update the `dev -> main` PR so CI runs. Work is not "in `main`" until that PR merges. Delete the temporary agent branch once it is merged and no longer needed for CI fixes (see "After the Agent Branch Is Merged into `dev`").
9. **After `dev -> main` merges, sync `dev` to the latest `main`** before starting any new task.
10. **NEVER force-push `main` or an agent branch.** Force-push `dev` only in the exact squash/rebase sync case below, with an explicit `--force-with-lease` value. Update an agent branch by merging `origin/dev` into it, not by rebasing and force-pushing it, because the platform may be tracking that branch.
11. **NEVER bypass** branch protection, required checks, hooks, reviews, or permission errors. The `dev -> main` CI checks are required; there are no required checks on the agent branch to bypass or wait for.
12. **NEVER install packages to test.** Do not install dependencies, SDKs, runtimes, compilers, or other toolchains in the local/agent environment just to build, test, lint, type-check, or run the project. A missing tool, a missing dependency, or a `command not found` error is a signal to use CI, not a reason to install anything. Running the offline Python suite in `support/scripts/tests/` is not installing and is allowed: `support/scripts/` is Python 3 standard library only, so that suite never needs `pip install` (see "Python suite in `support/scripts/tests/`"). Installing a package so a script can run is still prohibited, as is installing a JDK, Android SDK, Gradle dependencies, Deno, or the Supabase CLI to run the Kotlin or Edge Function tests locally; those are CI gates.
13. **Test via the `dev -> main` PR.** When verification is needed, get the work onto `dev` (directly in Lane A, by merging the agent branch in Lane B), push `dev`, and open or update the `dev -> main` PR early (draft is fine). CI runs on that PR. Read the logs, fix, push `dev` again, and repeat until CI is green. The `support/scripts/tests/` Python suite supplements CI for specific offline tests; it never replaces CI (in particular it does not verify the Kotlin/Gradle build) and must not delay merging into `dev` or opening the PR.

These rules override defaults, templates, and habits that create a branch per task or install a local environment before testing. They do not pretend a platform restriction does not exist: if the platform truly forces a branch, use Lane B instead of stopping or silently PRing to `main`. A README or CONTRIBUTING setup section describing how a human installs dependencies does not override Rule 12.

Only other branch creations allowed:

- Recreating `dev` from `main` if `dev` was deleted.
- Creating local `dev` tracking existing `origin/dev` when local `dev` is missing.
- In Lane B, creating the single platform-required agent branch from `origin/dev`, if the platform requires you to create it yourself.

Fetching remote-tracking refs such as `origin/dev` is not creating a working branch. Do not work on a remote-tracking ref or in detached HEAD.

Terminology used below: **working branch** means `dev` in Lane A and the agent branch in Lane B, until the Lane B merge into `dev`, after which fixes normally go on `dev`. Where a step names `dev` or `main` exactly, it means that branch exactly, in both lanes.

If the user appears to request a one-time exception, confirm they intend to override this workflow first. Treat it as one-time, report it, and do not edit this file unless they ask to change the workflow permanently. Nested `AGENTS.md` files may add scoped rules but must not weaken this workflow.

## Task Endpoint and Authorization

This file controls **where** work happens. It does not authorize every publishing or destructive action.

- **Explain, review, investigate, plan:** inspect only. Do not edit, switch, stash, commit, push, merge, or open a PR unless asked. Being placed on a platform branch for a read-only task does not authorize editing or merging it.
- **Edit, fix, implement:** edit on the working branch (`dev`, or the forced agent branch in Lane B). Commit and push as requested or clearly expected by the established task workflow or platform. In Lane B, merging the agent branch into `dev` and pushing `dev` is part of completing the task and is pre-authorized, unless the user said PR-only, review-only, do not merge, or do not integrate yet. **Exception for testing:** committing, pushing, merging into `dev` in Lane B, and opening or updating a **draft** `dev -> main` PR solely so CI can test the changes is pre-authorized and is the expected way to verify work. Do not ask for separate permission for that draft PR or for the merge into `dev`, and do not install packages instead. This exception does not apply if the user said local-only, do not push, or do not open a PR.
- **Test, verify, check if it builds/passes:** run the relevant offline Python tests in `support/scripts/tests/` locally (standard library only, no installs), and use `dev -> main` PR CI for the Kotlin/Gradle suite, the build, and the Supabase Edge Function tests, as described in "Verification: PR CI First, No Local Installs". In Lane B that means merging into `dev` first if integration is within the endpoint; if it is not, report that CI cannot run until the work reaches `dev`. Do not set up a local environment or install packages, a JDK/Android SDK, Deno, or the Supabase CLI to answer this.
- **Commit:** working branch only, plus merge commits on `dev` when merging the agent branch in. **Push:** `origin dev` in Lane A; in Lane B, `origin <agent-branch>` while working and `origin dev` after merging into `dev`. Never push `main`.
- **PR:** `dev -> main` is the required PR. `agent branch -> dev` only as a platform fallback (cannot push `dev`, or platform endpoint is a PR), never as a CI step.
- **Merge into `dev`:** pre-authorized in Lane B as above. No CI, approval, or separate permission is required for this merge.
- **Merge into `main` or enable auto-merge on `dev -> main`:** explicit user authorization only. Wording such as "merge it through to main" or "ship it" authorizes the full sequence only if the `dev -> main` PR is complete, CI-green for its current head SHA, and otherwise mergeable. Finishing work, merging into `dev`, or passing CI is not authorization to merge into `main`.
- **Delete the agent branch:** pre-authorized after it is verified merged into `dev` and no longer needed for CI fixes or platform follow-up. Never delete `dev` or `main`.
- **Sync after merge:** required after a verified `dev -> main` merge, using the decision tree below. Stop if the safe path is ambiguous.
- **Change settings, delete any other branch, rewrite shared history:** explicit authorization only.

If the endpoint is unclear and the next step would publish to `main`, delete, reset, or rewrite history, stop at a safe state and ask or report the decision needed. Merging into `dev` and opening a draft `dev -> main` PR for CI are not in that category. If a platform's normal endpoint is "open a PR and stop" and it cannot merge into `dev` itself, that PR must target `dev`; report that merging into `dev` and then the `dev -> main` CI stage still remain.

## Branch Model

| Branch | Role |
| :--- | :--- |
| `main` | Stable / production. Protected. Never commit directly to it. Receives changes only from `dev`, through a PR. |
| `dev` | Integration branch. The preferred working branch, the branch every agent branch merges into, and the only branch that PRs into `main`. CI runs on that PR. |
| `<agent-branch>` | Temporary, Lane B only. Exists only because the platform forces it. One per task, based on `dev` when possible, merged directly into `dev`, deleted after merging. No PR or CI required. |

```text
Lane A: work on dev -> commit -> push dev -> draft PR (dev -> main) -> CI -> fix on dev -> ready -> merge to main (explicit authorization only) -> sync dev to main

Lane B: work on agent branch -> commit -> push agent branch -> merge agent branch into dev -> push dev -> draft PR (dev -> main) -> CI -> fix on dev -> ready -> merge to main (explicit authorization only) -> sync dev to main
```

Invariants:

- After fetching, `origin/main` and `origin/dev` are the authoritative shared states. Reconcile local `dev` with `origin/dev` before relying on it or merging into it. In Lane B, also reconcile the agent branch with its remote if one exists.
- `dev` is shared. Assume another person or agent may push while you work. Several agent branches may merge into `dev`; each merge must start from latest `origin/dev` so conflicts are resolved during that merge and reviewed before pushing `dev`.
- What an agent branch adds to `dev` should be only this task. Inspect it against `dev` before merging: `git diff origin/dev...<agent-branch>`. If it contains unrelated work, report it instead of merging it silently.
- A `dev -> main` PR contains **every** commit and change `dev` has ahead of `main`, not only the current task and not only what just arrived from an agent branch. Inspect all of it before creating, updating, or merging that PR.
- Unfinished or unrelated work on `dev` will ship if the `dev -> main` PR merges. Merging into `dev` is integration, not release: use a draft `dev -> main` PR for CI on unfinished work, and do not mark it ready or merge it to `main`.
- CI runs only on the `dev -> main` PR. No CI is expected on the agent branch, and none is required before merging into `dev`. The `dev -> main` CI result is the verification of record for both lanes.
- Other branches, if any exist, do not change this model. Ignore them unless the user explicitly asks or one is your forced agent branch. Do not merge them into `dev` or `main` on your own.
- Do not create tags or releases unless asked or required by a documented process. Release tags belong on merged `main`, not unmerged `dev` or an agent branch, unless that process says otherwise.

## Agent Branch Lane (Lane B)

Use this lane only under Rule 2. The goal is that a platform restriction changes where you type, not where the work lands.

### 1. Prove Lane A is unavailable, then name the branch

Before editing, record: platform, current branch, whether you can switch to `dev`, and whether you can push `origin/dev`. If Lane A is available, use it and do not create or keep using an agent branch just because the platform suggested one. If the platform already created the branch or its system rules require one, that branch is your working branch; do not create a second one. If you must create it, create exactly one from latest `origin/dev`, using the platform's required prefix if any:

```bash
git fetch origin --prune
git switch -c <agent-branch> origin/dev
git branch --show-current   # MUST print: <agent-branch>, not dev, not main
```

### 2. Bring `dev` into the agent branch when you can

Platforms often branch from the default branch, which may be `main`. If `dev` has unmerged work, working without it means working on stale code. Merge `origin/dev` into the agent branch before editing when possible:

```bash
git fetch origin --prune
git merge-base --is-ancestor origin/dev HEAD && echo "agent branch contains dev" || git merge --no-edit origin/dev
```

Resolve conflicts preserving both intents and review the diff. Do not rebase onto `origin/dev` and force-push a branch the platform created or is tracking. If you cannot do this (for example the platform locks the branch state), it is not a blocker: the merge into `dev` in step 3 integrates both sides, and conflicts are resolved there. Report which happened. If `origin/dev` does not contain `origin/main` (a `dev -> main` merge has not been synced back yet), report that state; sync `dev` first if you are able to push `dev`, otherwise say the sync is pending. Do not quietly absorb a large `main` sync into the task without reporting it.

### 3. Merge directly into `dev`

This is the normal finish of Lane B. No PR, no CI, and no separate merge permission are required, unless the user said PR-only, review-only, do not merge, or do not integrate yet.

If you can switch to and push `dev`, merge directly:

```bash
git fetch origin --prune
git diff --stat origin/dev...<agent-branch>   # inspect: only this task
git switch dev
git merge --ff-only origin/dev                # local dev must match origin/dev first; reconcile if not
git merge --no-ff --no-edit <agent-branch>
git push origin dev
git fetch origin --prune
git rev-parse dev origin/dev                  # MUST match, unless someone else pushed meanwhile
```

Resolve any merge conflicts on `dev`, review the full diff, and only then push. Use a real merge, not a squash and not cherry-picks, so the agent branch commits become ancestors of `dev` and any platform PR for that branch can be recognised as merged. Never merge the agent branch into `main`, and never force-push `dev` to the agent branch SHA.

If you cannot push `dev` but can merge a PR, use a PR as the transport instead: create or retarget a PR with base `dev`, head `<agent-branch>`, and merge it. Do not wait for CI on it and do not treat it as a review gate; CI happens later on `dev -> main`.

```bash
gh pr create --base dev --head <agent-branch> --title "<title>" --body "<summary>"
gh pr merge <number> --merge
```

If the platform already opened a PR against `main`, retarget it to `dev` before anything else. Never mark it ready against `main`, enable auto-merge against `main`, or merge it into `main`:

```bash
gh pr edit <number> --base dev
gh pr view <number> --json state,isDraft,baseRefName,headRefName,headRefOid,url
# baseRefName MUST be: dev
```

If you can neither push `dev` nor merge a PR (the platform endpoint is opening a PR), leave that PR targeting `dev`, ready for the user to merge, and report plainly: work is on the agent branch, not yet in `dev`, and the `dev -> main` CI stage has not happened. Do not describe it as merged or shipped. Do not close it and open a duplicate PR unless the user approves, because the platform may be tracking the original PR.

### 4. Lane C: platform also forces the PR base to `main`

Some platforms restrict the agent to its own branch **and** only allow a PR into `main`, and do not let the agent retarget it, push `dev`, or merge anything. This file cannot override that platform restriction, and the agent must not try to hack around it with another token, a fork PR, or a settings change.

In Lane C the agent's job ends at a safe handoff:

- Work only on the forced agent branch. Merge `origin/dev` into it before editing if the platform allows reading/fetching `dev`, so the work is based on current integration code even though the PR will initially point at `main`.
- Leave the forced PR **draft and unmerged** if you control its state. Never mark it ready against `main`, enable auto-merge, or merge it.
- If you can edit the PR title or body, put this at the top: `DO NOT MERGE TO MAIN: retarget base to dev, merge into dev, then PR dev -> main for CI.`
- Report exactly: platform restriction, agent branch name, head SHA, PR link and its current base `main`, whether the branch contains `origin/dev`, changed files, and that CI has not run because the work is not on `dev` yet.
- The next step belongs to the owner or automation, not the agent: retarget the PR base from `main` to `dev`, merge it into `dev`, delete the agent branch, then open or update the `dev -> main` PR where CI runs. A different agent with Lane A/B permissions may do this handoff if the user assigns it.

Owner-side fixes that prevent or automate Lane C are listed in "Recommended Repository Settings for the Owner". The agent must not change those settings itself unless explicitly asked.

### 5. Then the `dev -> main` PR and CI

After the merge into `dev` is verified on `origin/dev`, open or update the `dev -> main` PR, as a draft if work is incomplete or CI has not passed yet. This is where CI runs, for the combined `dev`. Fix CI failures on `dev` and push `dev` so the same PR reruns. Only if the platform still restricts you to the agent branch should fixes go on the agent branch and be merged into `dev` again; in that case keep the agent branch until CI is green.

## Forbidden Actions

Except for the allowed creations in Rules 1-2 and the `dev` exceptions above, never run or call:

```bash
git checkout -b <anything>                 # voluntary branch creation; Lane B creation from origin/dev is the only exception
git switch -c <anything>                   # same exception only
git branch <new-branch>
git worktree add -b <anything> <path>      # unless the platform itself forces that worktree branch, which then becomes the Lane B branch
git push origin main
git push origin <anything-other-than-dev-or-your-agent-branch>
git push --force origin dev                # Case C uses explicit --force-with-lease only
git push --force origin <agent-branch>
gh pr create --base main --head <anything-other-than-dev>
gh pr create --base <anything-other-than-dev-or-main>
gh pr edit <number> --base main            # never retarget an agent PR to main
```

Allowed PR creations, and only these:

```bash
gh pr create --draft --base main --head dev              # the required PR; CI runs here
gh pr create --base dev --head <agent-branch>            # Lane B fallback only, when direct merge into dev is impossible; no CI gate
```

Also forbidden **in the local/agent environment, when the purpose is to build, test, lint, type-check, or run the project** (this list is illustrative, not exhaustive; equivalents through any package manager, API, web UI, or platform setting are equally forbidden):

```bash
apt install <anything>          # also: apt-get install, brew install, apk add, dnf install, pacman -S
pip install <anything>          # also: pip3 install, python -m pip install, creating a venv to install into
npm install                     # also: npm ci, yarn install, pnpm install, bun install
cargo install <anything>        # also: go install, gem install, composer install, dotnet tool install
sdkmanager <anything>           # also: installing a JDK, Node, Python, Android SDK, Gradle, or any runtime/toolchain
docker pull / docker build      # when used to create a local test environment
```

Running a command that you know, or should expect, will download or resolve dependencies in order to test (for example a build/test command when dependencies are not already present) counts as installing. Editing a dependency manifest as part of the task (for example `package.json`, `build.gradle`, `requirements.txt`) is a code change and is allowed; installing that dependency locally to test it is not. Let CI resolve and test it. Writing or editing a CI workflow file that installs dependencies inside CI is also allowed; running those install steps locally is not.

Also forbidden: voluntarily creating a branch through an API, web UI, or platform setting; merging an agent branch into `main` directly, or cherry-picking it into `dev` or `main` as a substitute for a real merge into `dev`; committing, cherry-picking, reverting, or resetting directly on `main`; rewriting pushed `dev` history outside the exact sync or approved recovery cases below; deleting `dev`, `main`, a stash, or another branch without explicit authorization (deleting your own agent branch after its verified merge into `dev` is the one pre-authorized deletion); closing and reopening a PR to refresh it; using `--no-verify` or weakening checks, reviews, or protection; printing credentials, tokens, private keys, `.env` contents, or a remote URL that may contain a token.

## Before Every Task: Preflight

For tasks that edit, commit, push, open a PR, merge, or sync, complete preflight before editing, even for small tasks. For read-only tasks, inspect only and do not mutate the repository to satisfy preflight.

### 0. Determine your lane

Decide Lane A or Lane B before editing, and state it in your report. Lane A if you can switch to `dev` and push `origin/dev` within the endpoint. Lane B only if the platform already placed you on an agent branch, its system rules require one, or it blocks working on/pushing `dev`. If you are already on an agent branch but Lane A is actually available and no work exists on the agent branch yet, switch to `dev` instead of using Lane B out of convenience. If work already exists on the agent branch, stay in Lane B for that work; do not move it by cherry-pick without user approval.

### 1. Inspect without mutating

```bash
git status --porcelain=v1 --branch
git branch --show-current
git remote
git worktree list
git rev-parse --is-shallow-repository
```

- **Empty current branch:** detached HEAD. Record `git rev-parse HEAD` immediately. Do not edit or commit there.
- **Dirty, staged, or untracked changes:** identify whether they belong to this task, the user, or an unknown source. Never discard, stash, overwrite, or commit unknown changes.
- **Merge, rebase, cherry-pick, or revert in progress:** finish or abort only if it is clearly yours and the resolution is clear. Otherwise stop and report.
- **`dev` checked out in another worktree:** use that existing worktree if it is the intended workspace. Do not create a branch to bypass Git's one-checkout-per-branch rule. If the platform itself created a worktree on an agent branch and that is your only workspace, that is Lane B; use that branch and target `dev`.
- **Shallow clone:** ancestry and sync decisions may be unreliable. Run `git fetch --unshallow origin` before any reset, force-push, or sync decision if the environment allows it.
- **CI checkout:** a detached PR merge commit is for verification only. Do not commit or push from CI unless a documented workflow explicitly designs for that, and then push only the PR head branch (`dev` or your agent branch), never `main`.

Do not print `git remote -v` output if the URL might contain credentials.

### 2. Fetch and verify shared branches

```bash
git fetch origin --prune
git ls-remote --heads origin main dev
git rev-parse origin/main origin/dev
```

- If fetching fails, stop before editing or publishing unless the user explicitly accepts local-only work on a possibly stale base. Report the failure with credentials redacted.
- If `origin/main` is missing, stop. Do not invent a replacement.
- If `origin/dev` is missing, use "If dev Was Deleted".
- `--prune` removes stale remote-tracking refs only. It does not authorize deleting branches.

### 3. Get on your working branch safely

Lane A, clean tree, wrong branch:

```bash
git switch dev
git branch --show-current   # MUST print: dev
```

Lane A, remote `dev` exists, local `dev` missing:

```bash
git switch -c dev --track origin/dev
git branch --show-current   # MUST print: dev
```

Lane A, local `dev` missing an upstream:

```bash
git branch --set-upstream-to=origin/dev dev
```

Lane B: stay on the forced agent branch, or create it once from `origin/dev` if the platform requires you to create it (see "Agent Branch Lane"). Then bring `origin/dev` into it as described there. Do not also switch to `dev` to edit, and do not create a second agent branch for the same task.

```bash
git branch --show-current   # MUST print: <agent-branch>
git fetch origin --prune
git merge-base --is-ancestor origin/dev HEAD && echo "contains dev" || echo "must merge origin/dev in"
```

If switching would overwrite dirty changes or their ownership is unknown, stop and use the recovery playbook only when the destination of the changes is clear.

### 4. Reconcile local `dev` with `origin/dev`

```bash
git rev-list --left-right --count origin/dev...dev
git log --oneline dev..origin/dev
git log --oneline origin/dev..dev
```

Left count = commits only on `origin/dev`. Right count = commits only on local `dev`.

| State | Action |
| :--- | :--- |
| Equal | Continue. |
| Behind only | `git merge --ff-only origin/dev` |
| Ahead only | Inspect local commits. Keep known unpushed work and report it. Do not push during preflight unless pushing is the requested endpoint. Stop if the commits are unknown. |
| Diverged | Inspect both sides. Run `git merge --no-edit origin/dev` only if both sides are understood and must be preserved. Otherwise stop. Never reset, rebase, or force-push to reconcile. |

After any merge, resolve conflicts, review the diff, and rerun relevant verification via `dev -> main` PR CI (push `dev` to update the PR) before continuing. Do not install packages to verify the merge locally.

In Lane B, reconcile the agent branch the same way against its own remote if it has one (`origin/<agent-branch>`), and separately check it against `origin/dev` so you know whether you are working with current integration code. Local `dev` may not exist in a platform checkout; create it tracking `origin/dev` when you reach the direct merge into `dev`, if the platform allows switching. If it does not, use the PR fallback or report the platform endpoint.

### 5. Classify `dev` against `main`

```bash
git rev-list --left-right --count origin/main...origin/dev
git log --oneline origin/main..origin/dev
git diff --stat origin/main origin/dev

if git merge-base --is-ancestor origin/main origin/dev; then
  echo "dev contains main"
fi

if git merge-base --is-ancestor origin/dev origin/main; then
  echo "main contains dev"
fi
```

Left count = commits only on `origin/main`. Right count = commits only on `origin/dev`.

- **`dev` contains `main`:** synced. Any ahead commits are unmerged work for the existing or next PR. Inspect them before adding work.
- **`main` contains `dev`, or neither contains the other:** `main` moved, a PR merged, or histories diverged. Sync using "After the PR Is Merged" before new edits.
- **PR already open and `main` advanced:** sync or merge `main` into `dev`, resolve conflicts, and push `dev` so the same PR updates and CI verifies the merged result. Do not install packages to verify it locally. In Lane B, if `dev` advanced while you worked, either merge `origin/dev` into the agent branch, or resolve the difference during the direct merge into `dev` from latest `origin/dev`.

Diff forms matter: `git diff origin/main origin/dev` compares branch trees directly and decides sync equality. `git diff origin/main...origin/dev` shows the PR-style diff since the merge base and inspects PR contents.

### 6. Confirm ready state

Before editing, state: lane (A or B, with the Lane B reason if B); working branch name; tree is clean or every dirty file is known task work; local working branch, `origin/dev`, and `origin/main` relationships are known; in Lane B, whether the agent branch contains `origin/dev` and how it will merge into `dev` (direct merge, PR fallback, or platform PR endpoint); required sync is complete or reported pending; existing `dev -> main` PR status is known if publishing. If PR lookup is unavailable, say it is unknown instead of assuming none exists. If anything unknown could lose work or publish the wrong change, stop.

## While Working

- Read applicable README, CONTRIBUTING, PR template, nested `AGENTS.md`, and documented commands. Use exact repository commands instead of inventing them.
- Keep changes scoped. Do not mix unrelated refactors, formatting churn, dependency updates, or generated changes unless required.
- Fetch again before committing, pushing, opening a PR, and finishing. If `origin/dev` moved, reconcile it first: in Lane A reconcile `dev`; in Lane B account for it either by merging `origin/dev` into the agent branch or during the direct merge into `dev`.
- Review status and diff before staging. Stage explicit paths by default:

```bash
git status --short
git diff
git add <intended-paths>
git diff --cached
```

- Use `git add -A` only after confirming every changed and untracked file is intended. Never stage secrets, credentials, private keys, signing material, `.env` files, local config, build output, caches, or editor files unless the repository explicitly tracks that file and the task requires it.
- Update lockfiles and generated files with project tooling when required **and that tooling is already available without installing anything**. If regenerating a lockfile or generated file would require installing packages or toolchains, do not install them: report that, push the source change, and let CI surface the result, or ask the user for explicit approval to install. Do not hand-edit generated files unless the repository says they are hand-maintained. Do not update submodule pointers or LFS files unless the task requires it; report unexpected changes.
- Make small, logical commits on the working branch with clear messages. Reference issues only when known. Do not claim tests passed unless they ran. Do not create empty commits to trigger CI or a PR unless explicitly asked; a real commit pushed to the PR head branch updates the open PR and reruns CI automatically, so an empty commit is never needed for that.
- Amend only your own unpushed commit for the same logical change. Once pushed to shared `dev` or to a platform-tracked agent branch, do not amend, rebase, squash, or reset it away. Use a follow-up commit or `git revert` on the same branch.
- If a hook fails, fix the cause. Do not bypass it.
- Undo by location: discard only your own uncommitted files or hunks; amend or reset only your own unpushed commits; revert or fix pushed working-branch work with a new commit on that branch; revert or fix merged `main` work on `dev` (or an agent branch into `dev`), then PR through `dev` to `main`.
- Update tests and docs with behavior changes when expected. Edit `AGENTS.md` only when a convention or command changes, or the user asks.

## Verification: PR CI First, No Local Installs

CI is the test environment for this repository, and it is applied only when `dev` makes a PR to `main`. It runs automatically when that PR is created and on every update to it. There is no CI gate on the agent branch and none on merging into `dev`: do not open an `agent branch -> dev` PR to get CI, do not wait for checks there, and do not report their absence as missing verification. **Get the work onto `dev`, open the `dev -> main` PR, and let CI test; do not install packages locally in order to test before, instead of, or while waiting for CI.**

This applies even if: the package is small; the environment is ephemeral, sandboxed, or disposable; installing looks faster than waiting for CI; the README documents a local setup; a tool or dependency is missing; or you want to reproduce a CI failure locally. None of those is an exception. Reproduce from the CI logs instead.

### The required testing loop

1. Finish the scoped edit on the working branch, review the diff, and run the relevant offline Python tests from `support/scripts/tests/` (specific test file, or the full suite for broad pipeline, dataset, validation, security, docs, or contract changes) as described below. Do not run Gradle, Deno, producer, publishing, probe, or operations scripts locally to verify.
2. Commit on the working branch and push it (`origin dev` in Lane A, `origin <agent-branch>` in Lane B).
3. Lane B only: merge the agent branch directly into `dev` and push `dev`, as described in "Agent Branch Lane". No PR and no CI are required for this merge. If the platform prevents direct merge, use the `agent branch -> dev` PR fallback and merge it without waiting for CI, or report the platform PR endpoint if you cannot merge at all. In that last case CI cannot run yet, because the work is not on `dev`; say so instead of installing anything.
4. If no `dev -> main` PR is open, **open one now, as a draft if the work is not yet complete**. Do not wait until everything is perfect or locally verified; getting CI running is the point. If a PR is already open, pushing `dev` updates it and CI reruns automatically. Never create a duplicate PR, and never close and reopen a PR to retrigger CI.
5. Wait for and read the checks for the current `dev` head SHA:

```bash
gh pr checks <number> --watch
gh pr view <number> --json state,isDraft,mergeable,mergeStateStatus,baseRefName,headRefName,headRefOid,url
gh run list --branch dev --limit 5
gh run view <run-id> --log-failed
```

6. If CI fails, read the failed logs, fix the cause on `dev` with a new commit (do not amend a pushed commit), push `dev`, and repeat from step 5. The same PR updates and CI reruns on each push. Only if the platform still restricts you to the agent branch should the fix go there and be merged into `dev` again.
7. If CI is pending, report it as pending. Pending CI is not passing CI, and waiting is not a reason to install packages locally as a substitute.
8. When the work is complete and CI is green for the current head SHA, mark the PR ready (`gh pr ready <number>`) only if that is within the task endpoint. Green CI is never authorization to merge into `main`; that still requires explicit user authorization.

### What you may run locally

Only checks that need no installation and no dependency download:

```bash
git diff --check
git diff --cached --check
git status --short
git diff --stat origin/main...dev
```

Plus reading and searching the code, and reviewing the change for conflict markers, debug code, secrets, accidental deletions, binaries, and unrelated changes. A narrow command using a tool and dependencies that are **already** present, with no install and no network fetch, may supplement CI, but it never replaces CI as the verification of record. If a command would download or resolve dependencies, do not run it locally; push and let CI run it.

#### Python suite in `support/scripts/tests/` (offline, standard library only)

`support/` is everything that is not the app, and most of it is **not** a test suite. The agent-runnable Python tests are specifically the offline unit and contract tests in `support/scripts/tests/`. `support/scripts/` is Python 3 standard library only, so these tests never require `pip install`, a virtual environment, or any other package installation. If a test imports a non-standard-library module, or `python3` itself is unavailable, do not install anything: report the exact command and error, state that the Python suite was not run, and rely on PR CI.

Run the full suite:

```bash
python3 -m unittest discover -s support/scripts/tests -t . -p "test_*.py"
```

Or run one specific test file by narrowing the pattern, for example:

```bash
python3 -m unittest discover -s support/scripts/tests -t . -p "test_sync_cdn_assets.py"
```

Choose specific test file(s) matching the changed area for a narrow change; run the full suite when the change touches the pipeline, dataset shape or producers, validation, security/hardening, documentation layout, or a cross-cutting contract. Keep the `-t .` top-level directory: `support/` is a package and tests import `support.scripts.<group>.<module>`. Do not run test files by direct path (`python3 support/scripts/tests/test_<name>.py`) and do not invent a different test command.

A failing Python test is a real test result: fix the cause on the working branch, rerun the same command, then push and let CI verify. Do not weaken, skip, or edit a test to make it pass unless the task explicitly requires changing the test and the reason is reported. Report the exact command and result separately from CI. A passing Python suite never counts as passing CI and does not verify the Kotlin code or the Android build.

#### What in `support/` not to run as a test

| Area | Local agent run as verification? |
| :--- | :--- |
| `support/scripts/tests/` | **Yes.** Offline `unittest` suite above. Specific file or full suite, standard library only. |
| `support/scripts/validation/` | Only a read-only validation/check step (`validate_assets`, `check_*`) whose documented arguments you have confirmed from `support/scripts/readme.md` or the module itself, invoked as a module, for example `python3 -m support.scripts.validation.validate_assets`. Inspect first; do not invent arguments. |
| `support/scripts/security/` | Only if inspection shows a read-only check and its required inputs are already present. Hardening/APK verification that needs a built APK or CI inputs belongs to CI; do not build or install tooling locally to supply them. |
| `support/scripts/datasets/` | **No.** Producers and capture steps. They fetch upstream data and write bundled assets. Run only when the task explicitly requires producing data, never as a test. |
| `support/scripts/delivery/` | **No.** Dataset sync/publishing and Edge Function bundle/deploy steps. Publishing is not verification. |
| `support/scripts/probes/` | **No.** Explicit live probes. They use the network and are not offline test discovery. Run only when the task explicitly asks for that live probe. |
| `support/scripts/legacy/` | **No.** Historical migration/public mirror, not automated. |
| `support/scripts/ci/` | **No.** CI summary tooling for the workflow, not a local test. |
| `support/scripts/testdata/` | **No.** Shared fixtures and contract vectors used by the tests, not scripts to run. |
| `support/supabase/` | **No local install/run.** Edge Functions are TypeScript/Deno and their tests run in `supabase.yml` on push/PR touching `support/supabase/functions/**`. Do not install Deno or the Supabase CLI to run them locally, and do not run migrations or deploy steps as verification. |
| `support/operations/` | **No.** Live Storage operations run by `supabase.yml`, never a local test. |
| `support/test/` | **No.** Captured API responses kept for study. This is not the test suite; do not discover or run tests there. |
| `support/docs/` | **No.** Documentation. Documentation-layout rules are enforced by tests in `support/scripts/tests/`, so run the relevant test file instead. |

Pipeline and validation steps that are legitimately run are module paths, `python3 -m support.scripts.<group>.<module>`, not direct file paths. Before running any `support/scripts/` module other than the `tests/` suite, inspect it and confirm from `support/scripts/readme.md` or the module itself that it is read-only for your purpose, what arguments it takes, and whether it writes files, uses the network, publishes, or deploys. If any of that is unclear, do not run it; report that instead. After running one, check `git status --short` and do not stage generated output unless it is intended and tracked.

#### Kotlin, Gradle, and Supabase tests are CI gates

The Kotlin JVM suite (`./gradlew :app:testDebugUnitTest`) and the Android build are verified by the CI job in `release.yml`, not locally. Do not run `./gradlew` locally as verification, and do not install a JDK, Android SDK/NDK, or Gradle dependencies to make it run; a missing JDK is expected in agent environments and is exactly why CI is the gate. Likewise, Supabase Edge Function tests are verified by `supabase.yml`, which is path-filtered to `support/supabase/functions/**`: if a PR does not touch that path, that workflow not running is expected, not missing CI and not a reason to install Deno locally. If a PR does touch that path, expect and report that workflow's result.

### If CI cannot verify something

If CI does not trigger, is broken for reasons unrelated to your change, or does not cover the changed area, say so explicitly with evidence (PR link, head SHA, check/run state). The offline Python suite in `support/scripts/tests/` may cover a specific pipeline, dataset, validation, security, or contract area CI does not; run the relevant test file or the full suite and report its result separately, but do not present it as CI verification or as verification of the Kotlin/Android build. A path-filtered workflow such as `supabase.yml` not running because the PR does not touch `support/supabase/functions/**` is expected; report it as not applicable, not as missing CI. CI not running on an agent branch or an `agent branch -> dev` PR is expected by design in this repository, because CI is applied only on the `dev -> main` PR; do not report that as missing CI. Do **not** fall back to installing packages on your own initiative. Report what CI did not verify and ask the user whether they want a local install/run approved as a one-time exception, a CI fix, or acceptance of the unverified state.

The only exceptions to the no-install rule are: the user explicitly asks you to install or run something locally in the current task, or the user approves it after you report that CI cannot verify the change. Treat any such approval as one-time; do not edit this file unless the user asks to change the policy permanently.

- Do not invent build/test commands or claim verification that did not happen. The exact commands CI runs are defined by the workflow; cite the CI result, not a command you imagine it ran.
- Rerun verification (push `dev` and let CI rerun) after merging an agent branch into `dev`, after merging `origin/main` into `dev`, and after resolving conflicts. A green run for an older head SHA does not verify the current one.
- If a CI check fails, use the logs to separate failures you caused from pre-existing failures. Fix yours. Do not weaken, skip, or delete tests or checks to pass unless the task explicitly requires it and the reason is reported.
- If verification cannot happen (for example the user said do not push or do not open a PR), report that CI was not run and why. Do not install packages to fill the gap.

## Pushing Your Lane Branch

Push when it is part of the requested endpoint, or when pushing is needed to merge into `dev` or to open/update the draft `dev -> main` PR so CI can test the changes (pre-authorized under "Task Endpoint and Authorization", unless the user said local-only, do not push, or do not open a PR). Immediately before pushing:

```bash
git fetch origin --prune
git branch --show-current   # MUST print: dev (Lane A, and Lane B after merging into dev) or <agent-branch> (Lane B while working)
git status --short
git log --oneline origin/<branch>..<branch>   # if the remote branch exists
git push origin <branch>
git fetch origin --prune
git rev-parse <branch> origin/<branch>
```

Never push `main`. In Lane B, pushing the agent branch while working and pushing `dev` after merging into it are both normal; neither needs separate permission within an implement/fix/test task.

If the remote branch moved, reconcile and resolve conflicts before pushing; verification of the reconciled result happens through `dev -> main` PR CI after `dev` is pushed, not through a local install. After pushing, local and remote branch should match unless someone else pushed meanwhile. If they differ, classify the new state. In particular, if `origin/dev` moved while you were merging the agent branch into local `dev`, fetch, merge the new `origin/dev` in, review, and push again; do not force-push.

- **Non-fast-forward rejection:** fetch, inspect new remote commits, merge them if preserving both sides is correct, then push. Never force-push, and do not install packages to verify locally first.
- **Protection, permission, authentication, or hook rejection:** stop and report the rejection with credentials redacted. Do not use a different branch, token, fork PR to `main`, or settings change as a workaround. If pushing `dev` is rejected because the platform only allows its agent branch, that is the PR-fallback case: merge through an `agent branch -> dev` PR, or report the platform PR endpoint. If it is rejected by a protection rule you are meant to obey, obey it and report it.
- **Push succeeded, next step failed:** report the partial state exactly: work on the agent branch only, work merged into local `dev` but not pushed, or work on `origin/dev` but no `dev -> main` PR yet. These are different states; do not blur them.

## Opening or Updating the PR

The required PR is `dev -> main`. That is where CI runs and where merge authorization applies.

Inspect everything that would merge to `main`:

```bash
git fetch origin --prune
git log --oneline origin/main..origin/dev
git diff --stat origin/main...origin/dev
git diff --name-status origin/main...origin/dev
gh pr list --base main --head dev --state open --json number,title,url,isDraft,headRefName,headRefOid,baseRefName,mergeable,mergeStateStatus
```

Confirm every commit and file is intended for `main`, and state in the PR title/body everything it contains, not only the latest task and not only what arrived from an agent branch. Unfinished or experimental work may go into a **draft** PR so CI can test it, but must not be marked ready or merged. If `dev` contains unrelated work, report it in the PR body and to the user instead of hiding it. If `dev` contains secret-bearing work, do not open the PR at all; report the blocker.

For an existing PR, verify head is `dev`, base is `main`, `headRefOid` matches current `origin/dev`, draft status matches completeness, and mergeable and check states are known. Do not create a duplicate. Push `dev` to update it and report its link. Update title or body if the full contents changed materially. Run `gh pr ready <number>` only when work is complete, CI is green for the current head SHA, and marking ready is within the endpoint.

If no PR exists and `dev` is ahead of `main`, open the PR as soon as you want CI to test the changes; do not wait for local verification and do not install packages to verify first:

```bash
gh pr create --draft --base main --head dev --title "<title>" --body "<summary>"
```

Use `--draft` whenever work is incomplete, CI has not passed yet, or the PR exists mainly to run CI. Omit `--draft` only when the work is complete and a ready PR is within the endpoint. Never open a PR when `dev` has no commits ahead of `main`. Never close and reopen one to refresh it or to retrigger CI; push a real fix commit to `dev` instead.

Follow the repository PR template if one exists. Otherwise include summary, changes, verification stated as the `dev -> main` PR CI result for the current head SHA (passing, pending, failing, or not run and why; never claim local test results from packages you installed), notes or risks, and `Branch: dev -> main`. Title and summary must cover all PR commits, not only the latest task. Link issues only when known; use closing keywords only when merging to `main` should close the issue. Add reviewers, labels, assignees, or milestones only when instructed or clearly conventional.

Check state before claiming readiness:

```bash
gh pr checks <number>
gh pr view <number> --json state,isDraft,mergeable,mergeStateStatus,baseRefName,headRefName,headRefOid,url
```

Fix failing checks on `dev` using the CI logs (`gh run view <run-id> --log-failed`), push `dev` to the same PR so CI reruns, and recheck. Do not install packages locally to reproduce or pre-test the fix; the next CI run is the test. Report pending checks as pending. Address review comments on `dev`; do not resolve or dismiss reviewer threads unless instructed or clearly conventional. If the PR conflicts, merge `origin/main` into `dev`, resolve, push `dev` so CI reruns on the merged result, and recheck. If a previous `dev -> main` PR was closed unmerged, confirm with the user before reopening or replacing it.

Do not merge into `main` unless explicitly authorized. If authorized, recheck head SHA, checks, approvals, and mergeable state immediately before merging, merge only `dev -> main`, then complete mandatory sync.

### Fallback PR: `agent branch -> dev`

Only when direct merge into `dev` is impossible because the platform will not let you push `dev`, or its endpoint is a PR. This PR is transport, not a gate: no CI is expected on it, do not wait for checks, and do not open it as a draft for CI. Inspect what it adds to `dev` (`git diff origin/dev...<agent-branch>`), confirm base is `dev` (retarget immediately if the platform aimed it at `main`), and merge it if you are able. If you cannot merge it, leave it ready targeting `dev` and report that merging into `dev`, then the `dev -> main` PR and CI, still remain.

If an optional branch-protection settings read fails (for example, `403 Resource not accessible by integration`), report that the settings are unknown; do not treat that alone as proof that a PR is unmergeable. Recheck the PR-level head/base, SHA, draft state, checks, reviews, and mergeable state before deciding. GitHub remains responsible for enforcing protection during the merge. An actual merge, protection, or permission refusal still stops the operation and must be reported, never bypassed.

## After the Agent Branch Is Merged into `dev` (Lane B)

Merging into `dev` is integration, not release. CI and the merge decision for `main` still happen on the `dev -> main` PR.

```bash
git fetch origin --prune
git rev-parse origin/dev origin/main
git merge-base --is-ancestor <agent-branch> origin/dev && echo "agent branch is in dev"
git log --oneline origin/main..origin/dev
```

Confirm the agent branch commits are ancestors of `origin/dev` (true for a direct merge or a merge-commit PR merge) and the task's changes are present in `origin/dev`. Then:

- Open or update the `dev -> main` PR, as a draft if work is incomplete or CI has not run on the combined `dev` yet, and report its link and CI state. If your session cannot do this, report it as the explicit next step with the current `origin/dev` SHA.
- Delete the temporary agent branch, remote and local, once it is verified merged into `dev` and no longer needed. Keep it only if the platform restricts your CI fixes to that branch and CI is not green yet, or the platform session still needs it for follow-up; say which. If GitHub auto-deleted it after a fallback PR merge, verify that instead of recreating it. Never delete `dev` or `main`, and do not delete another agent's branch.
- Do not reuse the merged agent branch for the next task. A new task starts again from updated `dev`, in Lane A if possible or on a fresh forced branch in Lane B.

If the agent branch could not be merged into `dev` (platform PR endpoint, permission, or user said do not integrate), the work is not in `dev` and CI has not run on it. Preserve the branch, report its SHA, changed files, and the PR targeting `dev` if one exists, and do not delete it.

## After the `dev -> main` PR Is Merged: Mandatory Sync

Skipping sync leaves `dev` outdated and causes conflicts and duplicate commits.

### 1. Verify the merge

```bash
gh pr view <number> --json state,mergedAt,mergeCommit,headRefName,headRefOid,baseRefName,url
git fetch origin --prune
git rev-parse origin/main origin/dev
git ls-remote --heads origin main dev
```

Confirm state is merged, head was `dev`, and base was `main`. An agent branch merging into `dev` is not this event; use the section above for that. Record PR number, merged head SHA, `origin/main` SHA, and `origin/dev` SHA. If `dev` was deleted, use the recovery playbook. Decide from ancestry, tree contents, and PR state, not only the merge method name.

Before syncing: be on `dev`, tree clean, local `dev` reconciled with `origin/dev`, shallow history deepened if needed, old `origin/dev` SHA recorded. If local `dev` has unique unpushed commits, preserve them and do not use the reset case. Do not create a backup branch or tag without explicit authorization. A leftover agent branch is not a backup branch; if it merged into `dev` and is no longer needed for CI fixes, it should already be deleted.

### 2. Choose the sync case

| State after fetching | Meaning | Action |
| :--- | :--- | :--- |
| `origin/main` is ancestor of `origin/dev` | `dev` already contains `main`, may have new work | No reset. Inspect ahead commits. |
| `origin/dev` is ancestor of `origin/main` | `dev` behind only, typical merge commit | Fast-forward `dev` to `main`, push `dev`. |
| Neither ancestor, `git diff origin/main origin/dev` empty | Trees match, histories differ, typical squash/rebase with no new content | Reset `dev` to `main`, explicit-lease force-push, only if all Case C conditions hold. |
| Neither ancestor, tree diff not empty | Unique content on `dev`, `main`, or both | Merge `origin/main` into `dev`, resolve, push, and let PR CI verify. Do not reset. |

Supporting evidence: `git cherry -v origin/main origin/dev` marks `-` for patch-equivalent commits and `+` when no equivalent patch is found. A multi-commit squash creates one combined patch on `main`, so individual `dev` commits may still show `+` when trees match. Tree diff and verified PR state decide Case C.

### Case A: `dev` already contains `main`

```bash
git log --oneline dev..origin/main   # MUST be empty
git branch --show-current            # MUST print: dev
```

List any ahead commits. They are unmerged work, not a sync error.

### Case B: `dev` behind only

Only when local `dev` matches `origin/dev` and `origin/dev` is an ancestor of `origin/main`:

```bash
git fetch origin --prune
git switch dev
git merge --ff-only origin/main
git push origin dev
```

If fast-forward fails, stop and reclassify. Do not force a merge or reset.

### Case C: Squash/rebase merge, trees match, no unique content

Reset only when all are true: PR verified merged; branch is `dev`; tree clean; local `dev` matches `origin/dev`; no unpushed commits; `git diff origin/main origin/dev` empty; no unmerged work missing from `main`; old `origin/dev` SHA recorded; protection allows the push or owner approved the method.

```bash
git fetch origin --prune
git switch dev
OLD_DEV_SHA=$(git rev-parse origin/dev)
git diff --stat origin/main origin/dev   # MUST be empty
git reset --hard origin/main
git push --force-with-lease=dev:$OLD_DEV_SHA origin dev
```

The explicit lease succeeds only if remote `dev` is still the inspected SHA. If it fails, `dev` moved. Fetch and reclassify. Never retry with plain `--force` or update the lease blindly.

### Case D: Unique `dev` content after merge

```bash
git fetch origin --prune
git switch dev
git merge --no-edit origin/main
git push origin dev
```

Resolve conflicts, push, let PR CI verify, and recheck PR contents. Squash-duplicate changes may conflict or merge cleanly because content already exists. Inspect the result.

Advanced alternative only with explicit approval: if merged PR head SHA is known exactly and unique commits are only those after it, replay only new work with `git rebase --onto origin/main <merged-pr-head-sha> dev`. This rewrites shared history and needs explicit-lease force-push. Record old `origin/dev`, verify `git log --oneline origin/main..dev` and the diff contain only intended work, push, and let PR CI run the checks. Do not install packages to run them locally. If uncertain, use merge. If rebase resolution is unclear, `git rebase --abort` and report.

### 3. Verify sync

```bash
git fetch origin --prune
git branch --show-current            # MUST print: dev
git log --oneline dev..origin/main   # MUST be empty
git rev-list --left-right --count origin/dev...dev
git rev-parse dev origin/main origin/dev
```

Expected: Case A contains `main` and may be ahead with identified work; Case B fast-forwarded and pushed; Case C has `dev`, `origin/dev`, and `origin/main` at the same SHA; Case D contains `main` plus preserved work and was pushed. Report case used, old `dev` SHA, new `dev` SHA, and `main` SHA. Only then start the next task.

## Recovery Playbooks

### Platform forces a branch

This is Lane B, not a stop condition. Determine the lane in preflight, work on the single forced agent branch, then merge it directly into `dev` and push `dev`. No PR or CI is required for that merge. If you cannot push `dev`, merge through an `agent branch -> dev` PR instead. If the platform auto-opened a PR against `main`, retarget it to `dev` immediately and never merge it into `main`. Full procedure: "Agent Branch Lane".

Stop and report only if the platform forces something Lane B cannot fix: it requires merging directly to `main`; it will not let the PR base be `dev` and you cannot retarget it and cannot merge directly into `dev`; or it prevents pushing both the agent branch and `dev`. In that case leave any PR unmerged and targeting `dev` if possible, preserve the branch, and report branch name, commit SHAs, changed files, PR base, and the exact action needed. Inspect with `git log --oneline origin/dev..HEAD` and `git diff --stat origin/dev...HEAD`. Do not delete the forced branch without explicit authorization unless it has merged into `dev`.

### Wrong branch or detached HEAD

First classify the branch. A platform-forced agent branch with Lane B evidence is not a wrong branch; follow Lane B. A branch you created voluntarily, an unrelated branch, `main`, or detached HEAD is wrong.

Stop and identify state:

```bash
git branch --show-current
git rev-parse HEAD
git status --short
git log --oneline origin/dev..HEAD
git diff --stat origin/dev...HEAD
```

Uncommitted changes clearly yours and intended for `dev`: try `git switch dev` if Git can carry them safely. If blocked and stashing is necessary, use `git stash push --include-untracked -m "move-to-dev: <task>"`, verify `git stash list`, switch to `dev`, then `git stash pop` and verify status. Include untracked files only if they are part of the work. If pop conflicts, resolve carefully or stop. Do not drop the stash until restored changes are verified. In Lane B, uncommitted changes belong on the agent branch until they are committed and merged into `dev`; do not stash-move uncommitted work to `dev` as a substitute for that merge.

Committed on a voluntarily created wrong branch or detached HEAD: record every SHA before switching, tell the user what happened, do not PR from there to `main`, and do not create another branch. Moving those commits to `dev` by cherry-pick, or adopting that branch as a Lane B branch merging into `dev`, needs user approval after confirming the commits are not already in `dev` or `main`. Do not delete the branch or discard commits without explicit authorization.

### If `dev` was deleted

Verify first:

```bash
git fetch origin --prune
git ls-remote --heads origin main dev
git branch --list dev
```

If local `dev` is listed, inspect `git log --oneline origin/main..dev` and `git diff --stat origin/main dev` before choosing.

- **Remote exists, local missing:** `git switch -c dev --track origin/dev`
- **Remote and local missing:** recreate from latest `main` (an allowed branch creation, alongside local tracking and the single Lane B agent branch):

```bash
git fetch origin --prune
git switch -c dev origin/main
git push -u origin dev
```

- **Remote missing, local exists:** do not overwrite local `dev` from `main` before inspection. If it contains intended unmerged work, report commits and diff, then restore with user approval using `git switch dev` and `git push -u origin dev`. If it is stale pre-merge history with a tree matching `main`, use the sync decision tree instead of restoring stale history.

Never invent `dev2`, `develop`, or `dev-new`. The name is exactly `dev`.

### Merge conflicts

Applies to merging `origin/dev` into an agent branch, merging `origin/main` into `dev`, approved cherry-picks, and stash pops.

```bash
git status
git diff --name-only --diff-filter=U
```

Inspect each file. When merging `origin/main` into `dev`, ours is `dev` and theirs is `main`. When merging `origin/dev` into an agent branch, ours is the agent branch and theirs is `dev`; do not resolve by discarding the `dev` side wholesale, because that would silently revert integration work. The same applies when merging the agent branch into `dev`: ours is `dev`, theirs is the agent branch, and neither side is discarded wholesale. Do not choose ours or theirs wholesale without understanding both changes. Preserve both intents where possible. For lockfiles and generated files, resolve source inputs and regenerate with project tooling when that is the convention. Stage resolved files, complete the operation, review the full diff, and verify through PR CI after pushing. For lockfiles, regenerate only with already-available tooling; do not install packages to regenerate them.

If resolution needs a product or architecture decision, abort with `git merge --abort`, `git rebase --abort`, or `git cherry-pick --abort` as appropriate, then report conflicted files and the decision needed. Do not end a task mid-operation unless reporting that exact blocker and intentionally preserving state.

### Blocked push, PR, or checks

Authentication or permission failure: stop, report the blocked action with credentials redacted, and do not use a fork PR to `main`, another new branch, or a settings change as a workaround. The one allowed adaptation is Lane B itself: a platform that blocks pushing `dev` but allows its agent branch to merge into `dev` through a PR. Protection rejection: report the rule; do not weaken it without owner instruction. Missing `gh` or API access: report push state, PR state, and unknowns separately; do not claim a PR exists or checks passed without evidence. Pending checks: report pending, do not merge, and do not install packages locally while waiting. Failing checks: read the failed CI logs, fix on `dev`, and push to the same PR so CI reruns, or prove from the logs that the failure is pre-existing or unrelated. CI not triggered, missing, or not covering the change: report the PR link, head SHA, and check state, and ask the user how to proceed; do not fall back to a local install on your own initiative. Unknown or dirty mergeable state: fetch, recheck head SHA and checks, sync `main` into `dev` if needed, and report the blocker.

### Secret committed or pushed

Stop. Do not print the secret. Removing it in a later commit does not remove it from history. The owner must revoke or rotate it. Report affected file and commit SHA without the value. History rewriting on shared `dev` or `main` requires explicit owner approval and coordination. Do not force-push as a quick fix.

### Hotfix blocked by unfinished `dev` work

This model cannot isolate a hotfix when `dev` contains work that must not reach `main`. An agent branch does not change that: it still merges into `dev` first, and CI and release still happen on `dev -> main`. Do not create a hotfix branch to `main`, merge or PR an agent branch to `main`, or cherry-pick to `main`. Report the blocking work. Safe options: finish it, revert it on `dev`, hide it behind an existing feature flag if the project already uses one, wait for the normal `dev -> main` PR, or get an explicit one-time owner exception.

## Recommended Repository Settings for the Owner

Agents must not change settings unless the owner explicitly asks.

- Default branch `main`; protect `main` with required PR, no direct pushes, no force-pushes, no deletion, and required real CI checks. Only `dev` should ever be the head of a PR into `main`; branch protection alone cannot enforce head branch, so this file and review do.
- Protect `dev` from deletion. Do not require a PR or required checks to push to `dev`: direct pushes to `dev` and direct merges of agent branches into `dev` are the intended flow, and requiring a PR would silently turn every task into a PR-gated one. Restrict force-pushes to `dev` only with the Case C sync in mind below.
- CI is intentionally applied only on the `dev -> main` PR, so a `pull_request` trigger filtered to `branches: [main]` is correct for this repository. Do not add `dev` to the trigger to test agent branches; agents must not treat the absence of CI before `dev` as a gap. Keep path filters in mind: a path-filtered workflow such as `supabase.yml` not running on an untouched path is expected.
- Enable "Automatically delete head branches" in Settings > General > Pull Requests so a merged fallback `agent branch -> dev` PR cleans up its branch, **only after** `dev` and `main` are protected from deletion, because branch protection/rulesets are what prevent auto-deletion from removing `dev` when a `dev -> main` PR merges. If `dev` is not deletion-protected, leave auto-delete off. Note auto-delete does nothing for a direct merge into `dev` with no PR; the agent deletes that branch itself after verifying the merge.
- Root-cause fix for platforms that PR to the default branch: first check whether the platform is really locked to the literal name `main`, or only to the repository default branch, and whether the base branch can be selected when the task is assigned. If it follows the default, setting the default branch to `dev` makes those platforms branch from `dev` and PR into `dev` naturally, turning Lane C back into Lane B. Trade-offs: clones and the GitHub UI land on `dev`, new PRs default to base `dev` (so `dev -> main` must be selected manually), Dependabot and scheduled workflows follow the default branch, and security/code-scanning views centre on `dev`. It is an owner decision, not an agent workaround. Do not change it without explicit instruction.
- Automation fix for platforms locked to `main`: a workflow on `pull_request` to `main` can retarget an agent PR's base to `dev` once it is marked ready, using `pull-requests: write` and the API, without checking out or executing PR code. The workflow file must exist on `main` (and `dev`) to run for a PR whose branch was created from `main`. Limits: it only works with a write token for same-repository branches, not forks; some platforms (for example Copilot) require human approval before any workflow runs on the agent PR unless the owner changes that repository setting; and anything the workflow then does with `GITHUB_TOKEN`, such as merging into `dev` or opening the `dev -> main` PR, creates CI runs that wait for approval, so fully automatic chaining needs a GitHub App or PAT token, or a human step.
- Guardrail either way: GitHub rulesets protect the base branch but cannot restrict which head branch may PR into it, so add a small required status check on PRs to `main` that fails unless the head branch is exactly `dev`. That makes an agent PR to `main` unmergeable even before it is retargeted. It does not block merging that PR into `dev` after retargeting, because the requirement belongs to `main` protection.
- Choose one merge method consistently for `dev -> main`. Merge commit gives simplest sync with no force-push. Squash gives cleaner `main` history but usually needs Case C reset or a noisy merge-back. Rebase gives linear `main` history but still diverges from `dev` and needs careful sync. Agent branches merge into `dev` with a real merge commit, not squash, so their commits stay ancestors of `dev`.
- If `dev` blocks force-pushes, Case C will be rejected. Prefer merge-commit PRs or get an explicit owner decision. Do not weaken protection silently.
- Follow configured review and approval requirements for `dev -> main`. Do not dismiss or bypass them.

## Stop Conditions

Stop, preserve state, and report evidence plus the decision needed when: your lane cannot be determined; you are on `main`, a voluntarily created branch, or detached HEAD and cannot switch safely; the platform requires merging to `main`, or forces a PR base of `main` that you cannot retarget to `dev` and you also cannot merge directly into `dev`; dirty changes are unknown; an operation is already in progress and not clearly yours; `origin/main` or `origin/dev` is missing unexpectedly; branch relationships cannot be classified; merging the agent branch into `dev` conflicts in a way that needs a product decision; diverged `dev` may contain unique work and the sync path is unclear; reset or force-push would fall outside Case C; protection, permission, authentication, or a hook rejects an action; `dev -> main` PR head, base, SHA, checks, or mergeable state mismatches expectations; `dev` contains secret-bearing work, or unfinished/unrelated work that would be marked ready or merged into `main` (a draft `dev -> main` PR for CI testing is the allowed path for unfinished work); a secret may be exposed; verification would require installing packages locally, or `dev -> main` CI is missing, not triggered, or does not cover the change and the user has not approved a local alternative; or the endpoint needs merging into `main`, deletion, history rewrite, or settings changes without explicit authorization.

Stopping is correct. Merging an agent branch into `main`, or forcing a push, is not a workaround. Note that "the platform forced a branch" by itself is **not** a stop condition; that is Lane B. Neither is "no CI ran on the agent branch": CI is applied only on the `dev -> main` PR.

## Self-Check and Final Report

Before claiming done, confirm:

- Lane is stated: A (`dev`) or B (agent branch, with platform and reason Lane A was unavailable), or the task was read-only and left the repository untouched.
- No voluntary branches were created. In Lane B there was exactly one temporary agent branch for this task.
- Working branch, `origin/dev`, and `origin/main` relationships are known.
- In Lane B, the agent branch was merged into `dev` (direct merge, fallback PR merge, or not yet merged because of a stated platform/user limit), and `origin/dev` was verified to contain it if merged. It was never merged or PR'd into `main`; any platform PR opened against `main` was retargeted to `dev`.
- The agent branch was deleted after merging into `dev`, or its retention is explained (CI fixes still restricted to it, platform follow-up, or not yet merged).
- The `dev -> main` PR was opened/updated or reported as the explicit next step. Its diff was checked against `main` and covers all of `dev`, not only this task.
- Any merged `dev -> main` PR was synced by the correct case, and `git log --oneline dev..origin/main` is empty.
- Diff contains only intended changes, with no secrets or unrelated files.
- No packages, SDKs, runtimes, or toolchains were installed in the local/agent environment to build, test, lint, type-check, or run the project, or any user-approved one-time exception is reported exactly.
- Verification is the `dev -> main` PR CI result for the current head SHA, or CI not run / pending / failing / not covering the change is reported with the reason. No CI on the agent branch is expected and is not reported as missing. Verification was rerun via CI after merging into `dev`, after merging `origin/main` into `dev`, and after conflict resolution.
- The relevant `support/scripts/tests/` Python tests (specific file or full `unittest discover` suite) were run with no installs, or not run with the exact reason. Their results are reported separately from CI. No producer, delivery/publishing, probe, legacy, operations, migration, or deploy script was run as a test, and Gradle/Deno/Supabase tests were left to CI with no JDK, SDK, Deno, or CLI installed locally.
- Tree is clean, or every remaining dirty file is explained.
- Any push went only to the agent branch and/or `dev`, never to `main`, and the remote branch was verified afterward.
- `dev -> main` PR checks are stated accurately as passing, pending, failing, or unknown.
- Merging into `dev` was within the pre-authorization above, and no merge into `main` happened without explicit authorization.

Report:

```text
Lane: A (dev) / B (agent branch: <name>, platform: <name>, Lane A unavailable because: <reason>) / read-only, untouched / blocked: <state>
Merge into dev: not applicable (Lane A) / direct merge <SHA>, origin/dev at <SHA> / fallback PR merged <link> / not yet merged: <reason>, PR targeting dev <link or none> / Lane C handoff: PR forced to main <link>, awaiting retarget to dev, do not merge
Agent branch: deleted / retained because <reason> / not applicable
Sync: dev contains main / Case A, B, C, or D / blocked: <reason>
Commits: <SHAs and titles, or none>
Verification: dev -> main PR CI <link/run> passing/pending/failing/not run for <head SHA>; Python suite <exact unittest discover command and result, or not run and why>; local no-install checks <commands and results, or none>; no packages installed / approved exception: <what and why>
Push: origin/dev at <SHA> / origin/<agent-branch> at <SHA> / not pushed: <reason>
PR: none yet, next step / existing <link> / created draft <link> / merged and synced <link>
Checks: passing / pending / failing / unknown / not applicable (dev -> main PR only)
Blockers or risks: <none, or exact blocker and decision needed>
```

If blocked, report preserved state, evidence, and next decision needed. Do not claim done, and do not describe work merged into `dev` as merged into `main`.
