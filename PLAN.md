# Drag Racing Calculator Development

## Current Architecture

- React and TypeScript frontend
- Local typed transmission catalog with cited sources
- Pure browser-side drivetrain, power and quarter-mile calculations
- Single-file offline production artifact, downloadable from the page with saved settings
- npm + Vite build and Vitest tests; GitHub Actions release on every push to `main`

## Done

- [x] Move the transmission catalog and calculations from Python into the frontend.
- [x] Single self-contained HTML build; Bazel, Python and OCI infrastructure removed.
- [x] Transmission text search and manufacturer/brand filter.
- [x] Tire input by diameter or tire size.
- [x] Power input: trap speed (Hale), peak numbers, dyno table with CSV import; crank/wheel basis.
- [x] Quarter-mile simulation: 60 ft (best estimate or known), splits, trap, shift table, speed/RPM traces.
- [x] Offline copy download with embedded settings.
- [x] Automatic transmissions with torque converter, lock-up and trans/foot brake launch (v0.2.0).
- [x] Custom transmissions, manual or automatic (v0.2.0).
- [x] Share links (v0.4.0).
- [x] Compare up to six cars, with pass replay; optimal shift point ("Auto") and track conditions (v0.5.0).
- [x] Simple version for phones (v0.6.0).
- [x] Dual-clutch shifts and a larger catalog (v0.7.0); drag-limited top speed (v0.7.1).
- [x] Aero presets (v0.8.0).
- [x] Shift point by gear (v0.9.0); axle ratio optimizer (v0.9.2).
- [x] Help modal and GPL-3.0-or-later license (v1.0.0).

## Product Work

- [ ] Hold a gear to the finish (e.g. a pass that hit the limiter in 3rd).
- [ ] Unit support (metric).
- [ ] Browser smoke tests for the primary workflow.
- [ ] Keyboard accessibility and mobile interaction checks.
