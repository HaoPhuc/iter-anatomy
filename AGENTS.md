# ITER Anatomy: notes for agents

A static 3D study page of ITER. No build step. Read `STATUS.md` for the current state and `README.md` for controls, evidence and open gaps.

## Rules

- Never invent a dimension or specification. Give each value a source tag, and open the source before you add the tag.
- Leave an unknown value `null` with the tag `awaiting`. Label geometry that is not public as schematic.
- Keep the page marked Reference only.
- Do not add ITER photos, drawings or CAD unless their licence allows it. Record the licence in `README.md`.
- Keep all links relative and the page free of a build step.
- Do not push, publish or deploy unless the user asks.
- Write no personal names, email addresses or local paths into the files.

## Standing decisions

- The shapes follow the published 2001 design, checked against current sizes. Label values from that design with 2001.
- Azimuths are drawing choices, not ITER numbering.
- The cutaway opens the wedge from -120° to 0°. A closed shell stays open when it is selected.
- The ghost behind an inspected part shows only the vessel, toroidal field coils and central solenoid.
- Blanket blocks, two equatorial ELM coils and the PF3 and PF4 clamps are shaped to clear their neighbours. Keep them clear when you move a part.
- In Hologram the plasma uses normal blending and is drawn last. Additive blending turns it into an opaque blob.

## Where things are

- `data.js` sets `window.MACHINE_DOCS`: `SOURCES`, `PARTS`, `SUBDOCS`, `JOINS`, `ORDER` (take-apart steps), `ALIASES` (search words), `NOT_DRAWN`.
- `machine.js` sets `window.MachineGeometry`. The table `D` holds the main dimensions, with sources in comments. Smaller drawing choices stand in the code.
- `kit.js` holds the solid builders: shell, arc, prism, bar, duct, rod.
- `index.html` holds the viewer and the test API `window.__app`.
- `STATUS.md` describes the contract between these files, including the mesh modes.

A sub-part name must be the same in `machine.js` and in the sheets and steps of `data.js`.

## After a change

1. Run the data check in release mode. It must give 0 failures.
2. Run the smoke suite (about 1 minute). Run the matrix after a layout or theme change.
3. Look at settled screenshots yourself, on desktop and at 390 px.
4. After a geometry change, remake the hub renders with `node hub/render.mjs`.
5. Run `node checks/pack.mjs` before the offline check.

The commands are in `README.md`. Run one browser check at a time: parallel runs give false failures. Do not edit files during a run.
