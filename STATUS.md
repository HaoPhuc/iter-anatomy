# Status (read first when resuming)

Folder `iter-anatomy`, own git repo, preview port 5201. The default branch is public. Work on a branch, and do not push or publish unless the user asks. Other project folders are read-only.

## Done
- Research with sources in `research/`; geometry in `machine.js` (one table `D`), evidence in `data.js`, helpers in `kit.js`.
- Full, cutaway, exploded, inspect, take-apart and PFU views; four themes; phone layout.
- Shared hub features on branch `feature-parity`: inspection bar and sheets, Lawson tab, Install view. `checks/parity.json` tests them. Not merged or pushed.
- Independent review of numbers, geometry and code; its findings are fixed.
- `README.md`, `AGENTS.md`, `CLAUDE.md`.
- `hub/`: `hub-entry.json` and transparent renders (`node hub/render.mjs`).

## Open
- Older commits hold a local path in `STATUS.md` and `research/BRIEF.md`, and those commits are public. The user decides whether to rewrite the history.
- The full (not quick) theme and size matrix has not been run.
- The user decides when to merge `feature-parity`. The hub integration belongs to another session.

## Small known overlaps in the drawing
Lower port stubs with the in-wall shielding, TF ring flanges with the coil case, blanket supports with the shield blocks. They are joins without modelled cut-outs.

## Contract between machine.js, data.js and index.html
- `MachineGeometry.build(THREE, paint)` returns `{ root, pieces, angleOf(j), unit }`. `unit` describes the plasma-facing unit (PFU) view of the divertor.
- `MachineGeometry.D` holds the main dimensions, with sources in comments. The overview drawing reads `plasma`, `tf`, `pf` and `cs` from it.
- `piece.userData.items` gives the number of separate items in a merged mesh. Install counts instances, or uses this number, or takes one. Keep it right when the geometry changes.
- `data.js` also holds `LAWSON` (chart points, curve, notes) and `INSTALL` (groups of drawn interfaces). A set in `INSTALL` picks pieces by the start of their label.
- Mesh `mode`: `front` and `back` (the front is hidden in the cutaway), `array` (rows you can pick for the PFU view), `unit` (PFU view only), `inner` (only when its own part is inspected).
- Frame: metres, z = 0 at the TF mid-plane, cutaway wedge from -120° to 0°.
- Parts: plasma, blanket, divertor, ivc | vessel, ports, vvts, cryopumps | tf, pf, cs, cc, pcr | cryostat, cts | heating.

## Checks (one browser run at a time)
- `node checks/check-data.mjs data.js --cite-file index.html --release`
- `node checks/check.mjs . checks/smoke.json out/smoke` (about 1 minute, longer when other browser checks run)
- `node checks/check.mjs . checks/parity.json out/parity`. Copy `parity.js`, `parity-phone.js` and `parity.json` unchanged from the shared skill.
- `node checks/pack.mjs`, then `node checks/check.mjs . checks/offline.json out/offline` (tests the packed `ITER.html`, which git ignores)
- `CHECK_FLAGS="--use-angle=d3d11"` makes the browser use the graphics card.
