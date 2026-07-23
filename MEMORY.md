# MEMORY

## Project Settings
- GitHub Pages: https://mechsta.github.io
- Repository: https://github.com/mechsta/mechsta.github.io.git
- Token file: `github_token.txt`; never read, print, log, track, or publish its value.
- Public content: Korean, modern bright static portfolio; only confirmed facts, otherwise `[사람 확인 필요]`.
- Profile scope: `SW 개발자`; preserve Home/About/Projects/Contact and add only confirmed Experience/Research content.
- Technology: static HTML, CSS, JavaScript only; no backend, framework, external service, or arbitrary asset.
- Game: Games menu; 2D worm, random Mario-like enemy, arrow keys, WASD, mobile buttons, wall/body/enemy collision.
- Game extras: food, growth, score, game over, pause, restart, high score, reverse-direction prevention, one timer only.
- Deployment: deployed to https://mechsta.github.io after explicit user approval.

## Execution
- Mode: `CLAUDE_VERIFIER + CODEX_WORKER`; Claude CLI `2.1.206`, selected model `claude-sonnet-5`.
- Step 9 current commit: `44b3635` (`Bust asset cache and improve canvas compatibility`).
- Last normal deployment: `44b3635` / https://mechsta.github.io.
- Git state at Step 9 start: `AORR.md` modified and `CHANGE_REQUEST.md` untracked; no code changes.
- Rollback 기준: preserve and return to `44b3635` via a new revert/fix commit only; never force push or rewrite history.
- Claude probe: `CLAUDE_SONNET_OK`, exit 0, network execution confirmed.
- Codex does not duplicate Claude tests; fallback only if Claude is unavailable.
- Loop: Claude baseline → Codex one-cause minimal change → same Claude verification → retry max 6 per fingerprint.
- Required verification: HTML/CSS/JS, game behavior, console, internal links, relative paths, HTTP, 375/768/1440px.

## Current State
- Status: `HITL_REQUIRED` — CR-01~CR-06 and static regression pass; browser console/viewport and Node syntax remain environment-unverified, so deployment approval cannot be requested honestly yet.
- Completed: Loop 0 docs; Loop 1 full static site/game implementation; GAME retry for rapid reverse input.
- Claude passed: static structure, game inspection, local HTTP 200, ignored/untracked token filename check.
- Claude unverified: real browser console/rendering at 375/768/1440; Node syntax execution.
- Retry: 1; latest product fingerprint is the current `script.js` SHA-256 from Claude report.
- Step 9 state: `HITL_REQUIRED` after CR-01~CR-06 and static regression; browser-capable verification is required before commit/push/redeploy.
- Commit/push complete; no browser automation pass; token content was never read by Claude.

## Guardrails / Acceptance
- Preserve existing content; do not invent personal data; do not weaken/delete tests.
- `PASSED` requires every required check; `HITL_REQUIRED` until browser and syntax checks execute.
- After all local checks pass, status becomes `DEPLOY_APPROVAL_REQUIRED`; show repo, changes, URL and stop.
- After approval only: secret/tracking check, commit, push, Pages, HTTP 200, Claude deployed regression, then `DEPLOYED`.
