# Drag Racing Calculator

Drag Racing Calculator is a frontend-only gearing and quarter-mile tool: pick a transmission, set tire, axle and shift point, enter power, and see RPM vs road speed, shift drops, cruising RPM and a simulated quarter-mile pass. Everything runs in the browser, and the production build is a single self-contained `index.html` file that can be opened from disk, hosted by any static file server, or saved from the page with its current settings.

## Build and Test

Node.js is pinned in `.nvmrc`. With direnv, the repository shims in `env/bin` install and use that version automatically through a repo-local nvm:

```bash
direnv allow
```

Then, from `frontend/`:

```bash
npm ci
npm run dev
npm test
npm run build
```

`npm run build` type-checks, builds `frontend/dist/index.html`, and runs `scripts/check-artifact.mjs` to verify the output is one HTML file with its JavaScript, CSS, and catalog data inline. It needs no API or network connection at runtime. `package-lock.json` is the only lockfile.

## Domain Formula

For tire diameter in inches, engine RPM, transmission ratio and axle ratio:

```text
road_speed_mph = engine_rpm * tire_diameter_in * pi
                 / (transmission_ratio * axle_ratio * 1056)
```

The pure calculation functions live in `frontend/src/calculations.ts`, with focused tests in `frontend/src/calculations.test.ts`.

## License

Copyright (C) 2026 Andrew Gemmel

This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details.

You should have received a copy of the GNU General Public License along with this program (see [LICENSE](LICENSE)). If not, see <https://www.gnu.org/licenses/>.

This license (GPL-3.0-or-later) applies to every version of this repository, back to its first commit; `LICENSE` is present in every commit of its history.
