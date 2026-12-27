# socket-learnings

A small Node.js app (express, lodash, axios) used to practise supply chain security tooling: dependency scanning, pull request checks, alert policies and CI.

## Layout

- `index.js`, `package.json`, `package-lock.json` – the sample app
- `.github/workflows/ci.yml` – runs `npm ci` on every pull request
- `runbooks/`, `replies/`, `escalations/` – troubleshooting write-ups
- `scripts/` – small helper scripts
- `friction-log.md` – notes from setting tools up for the first time

`axios@0.21.1` and `lodash@4.17.20` are pinned to older versions on purpose, so there is something for scanners to find.
