# Status (read first when resuming)

Folder `iter-anatomy`, own local git repo, preview port 5201. No push, no publish. Other project folders are read-only.
Scratch: `C:\Users\huynh\AppData\Local\Temp\claude\s\646466167000\scratchpad` (`src/` = downloaded public ITER PDFs and .txt).

## Done
- Workbench copied; `index.html` ported to ITER (metres, D-coil logo, icon, overview art, cutaway start, run guide, `UNIT` mode).
- `kit.js`: geometry kit (shell, arc, prism, dring, bar, duct, rod), volumes and normals tested.
- `research/BRIEF.md`; three research agents write `research/{magnets,vessel-cryostat,invessel-heating-plasma}.md`.

## Next
1. When research is in: write `machine.js` (geometry from one table `D`) and `data.js` (evidence) to the contract below.
2. `index.html`: add `<script src="kit.js">` before `machine.js`; retune `plasmaMaterial()` (comment still says WEST).
3. Adapt checks: `iter.js` (was west.js), `smoke.js`, `workspace.js`, `phone.js`, `plasma.js`, `vessel.js`, `smoke.json`, `offline.json`, `pack.mjs`.
4. Independent reviewer agent; fixes; `hub/` (entry + renders, copy approach of `fusion-anatomy-hub/scripts/render-devices.mjs`); README, AGENTS; commit.

## Contract between machine.js, data.js and index.html
- `MachineGeometry.build(THREE, paint)` returns `{ root, pieces, angleOf(j), unit }` with
  `unit = { part:'divertor', count, home, note, subs:[subs seen in the PFU view], only:[subs seen only there] }`.
- `MachineGeometry.D` has `plasma{R,a,k,delta}`, `tf{n,a0,outer,inner}` ([r,z] points), `pf{name:{r,z,w,h}}`, `cs{ri,ro,z0,z1}`.
- Mesh `mode`: `front` (hidden in Cutaway), `array` (rows you can pick for the PFU view; `perUnit`), `unit` (PFU view only).
- Cutaway opens a wedge round azimuth -58° (the home camera), wider for outer layers than for inner ones.
- `MACHINE_DOCS` also has `HEAD{place,about,tags}` and `HEADLINE[[part,specLabel,cardLabel] x4]`; VESSEL_VIEW = cryostat + cryostat thermal shield.
- Parts: plasma, blanket, divertor, ivc (in-vessel coils) | vessel, ports, vvts (vessel thermal shield), cryopumps |
  tf, pf, cs, cc (correction coils), pcr (pre-compression rings) | cryostat, cts (cryostat thermal shield) | heating.
- Neutral beam injectors are drawn only as their duct at the cryostat; the injectors go in NOT_DRAWN.
