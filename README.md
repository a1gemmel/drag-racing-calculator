# Drag Racing Calculator

A gearing and quarter-mile calculator for drag racers. Pick a transmission, set the tires, axle ratio and shift points, enter the engine's power, and see RPM vs road speed, shift drops, cruising RPM and a simulated quarter-mile pass: 60 ft, 330 ft, 1/8 mile, ET and trap speed.

**Use it:** <https://andrewgemmel.ca/applications/drag-racing-calculator/>

## Features

- **Transmission catalog:** 60+ manual, automatic and dual-clutch transmissions, each gearset with a cited source, plus your own custom transmissions.
- **Power from your numbers:** a real trap speed, peak horsepower and torque, or a full dyno table (CSV paste), measured at the crank or the wheels.
- **Quarter-mile simulation:** traction and weight transfer, clutch or torque-converter launch, shift time, aero drag, rolling resistance and air density. Use a known 60 ft from your timeslip to match a real pass.
- **Tuning helpers:** best single or per-gear shift points, and the quickest axle ratio from common ring-and-pinion sets.
- **Compare up to six cars**, with a replay of the race.
- **Simple version for phones:** horsepower, weight and tires only.
- **Share and keep setups:** "Copy link" puts the whole setup in the link, and "Download offline copy" saves the page as one HTML file with your settings in it.

Everything runs in the browser. There's no server or account, and the page works offline.

## Build and test

Node.js is pinned in `.nvmrc`. With direnv, the shims in `env/bin` install and use that version through a repo-local nvm:

```bash
direnv allow
```

Without direnv, put the shims on your PATH yourself: `export PATH="$PWD/env/bin:$PATH"`.

Then, from `frontend/`:

```bash
npm ci
npm run dev      # development server
npm test         # unit tests (Vitest)
npm run build    # frontend/dist/index.html
```

`npm run build` checks that the version and changelog agree, type-checks, builds `frontend/dist/index.html`, and verifies the output is one self-contained HTML file with no external scripts, styles or other files.

## Releases

Every push to `main` builds and tests the app and publishes `index.html` as a GitHub release tagged with its version, which the website then serves. Every commit bumps the version (Semantic Versioning) and adds a section to [CHANGELOG.md](CHANGELOG.md); the build fails if they disagree. The in-page Help text lives in [HELP.md](HELP.md).

## Repository layout

```text
frontend/src/          app source: React components, the simulator (quarterMile.ts), power curves,
                       transmission catalog, share links, and tests next to the code
frontend/scripts/      build checks (version/changelog, single-file artifact)
CHANGELOG.md, HELP.md  shown inside the app
AGENTS.md              detailed design notes and decisions (written for coding agents, useful for anyone)
PLAN.md                product checklist
```

## Gearing formula

For tire diameter in inches, engine RPM, transmission ratio and axle ratio:

```text
road_speed_mph = engine_rpm * tire_diameter_in * pi
                 / (transmission_ratio * axle_ratio * 1056)
```

## License

Copyright (C) 2026 Andrew Gemmel

This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details.

You should have received a copy of the GNU General Public License along with this program (see [LICENSE](LICENSE)). If not, see <https://www.gnu.org/licenses/>.

This license (GPL-3.0-or-later) applies to every version of this repository, back to its first commit; `LICENSE` is present in every commit of its history.
