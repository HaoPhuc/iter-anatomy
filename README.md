# ITER Anatomy

An interactive 3D anatomy of ITER, the tokamak under assembly in Saint-Paul-lez-Durance, France. It is a static page that shows how the machine fits together, for students.

**Reference only.** The model cannot establish dimensions, tolerances, operating limits, assembly steps or maintenance procedures.

## Start

Open `index.html` in a browser with WebGL. Keep the other files beside it. There is no install, build step, account or server. Source links need internet access.

Hand input downloads MediaPipe and processes the camera locally. Voice input uses the browser's speech service, which may send audio off the device. Both start only when you switch them on.

## Controls

| Action | How |
| --- | --- |
| Orbit | Drag, or arrow keys on the canvas |
| Pan | Right-drag, or Shift-drag |
| Zoom | Wheel, pinch, `+` and `-` |
| Home view | `0` or the home icon |
| Find a part | `/` |
| Inspect | Double-click, `I`, or the arrow in the list |
| Hide the cryostat | `H`, or the eye button |
| Plasma on or off | `P` in the cutaway |
| Explode, spread | `E`, then `[` and `]` |
| Previous or next piece | `,` and `.` while inspecting |
| Take apart | `T` while inspecting. **All** and its arrows step through the sub-parts. |
| Turn to see | Appears when the sub-parts hide one another |
| Keep a sheet | Click a sub-part. Drag the sheet's heading to move it. |
| Sheets on or off, tidy | `S`, `L` |
| Zoom to a sub-part | `Z`, or double-click it |
| Ghost of the machine | `G` while inspecting |
| Go back | `Esc` one level, `Backspace` to the previous part |
| Magnifier on touch | Hold a finger still, slide to aim, release to select |
| Share a view | Copy link |

To look inside a plasma-facing unit (PFU), inspect the divertor and choose **Inside a PFU**. The cube menu changes the theme: Colour, Greyscale, Blueprint or Hologram. On a phone, **•••** holds the other inspection tools, and kept sheets open in a drawer under the model. Scroll down for the part record and tap **Diagram** to return.

### Lawson chart

The **Lawson** tab plots the triple product against ion temperature. ITER has not run, so its point is a projection and is labelled so on the chart. The other points are values reached by earlier machines, from the same source (S41). The ignition line is our own calculation for a clean, uniform plasma. ITER's point is a projected peak, so its place above that line does not mean that ITER will ignite.

### Install

**Install** lists 24 interfaces whose connecting piece is drawn, such as ring coil clamps, gravity supports and port bellows. Quantities are counts from the model. Seals, fasteners, torques and other unknown values read "Awaiting owner data". Rails, brackets and correction coil clamps are not drawn, so they are not listed. You can select interfaces, print them or save them as CSV. These sheets are not installation instructions.

## Evidence

Every value on the page has a tag.

| Tag | Meaning |
| --- | --- |
| Published · S1 to S41 | Read on that source. The tag opens it. |
| Read off a drawing | Read by eye off a published drawing or photo. Approximate. |
| Derived | Worked out from tagged values |
| Assumed | Picked for the drawing. The real part may differ. |
| No open source found | A gap. No number is given. In Install such a value reads "Awaiting owner data". |

Shapes come mostly from the published 2001 design and were checked against current sizes. Values from that design carry the year 2001. Later design changes may not show.

| Basis | Parts |
| --- | --- |
| Published parameters | Plasma, poloidal field coils, central solenoid. Coil positions come from a third-party model, not an ITER document. |
| Traced by eye | Toroidal field coils, vessel, ports, blanket, divertor |
| Schematic | In-vessel coils, both thermal shields, cryopumps, correction coil placement, pre-compression rings, heating, cryostat sections |

### Open data gaps

- Blanket: modules per row. 434 of 440 modules are drawn. Outboard shield blocks are thinner than in the 2001 design, because their cut-outs are not modelled.
- Divertor: the number of units per inner target.
- In-vessel coils: the corners of the ELM coils.
- Angles: toroidal field coil 1, port 1 and the vessel sector numbers. Angles on the page are drawing choices.
- Ports of the heating launchers and the cryopumps, and the size of the pumps.
- Correction coils: radius and height of the top and bottom coils.
- Poloidal field coils: positions in an ITER document.
- Pre-compression rings: the cross-section.
- Vessel thermal shield: the outboard contour. Cryostat shield: the panel layout.
- Cryostat: the heights of the sections, apart from the upper cylinder.

Not drawn: magnet feeders, neutral beam injectors, diagnostics and test blanket modules, small lower ports and extra pumping ducts, cooling pipes and manifolds, cassette rails and locks, the bioshield and pit.

A few solids overlap slightly where they join: lower port stubs with the in-wall shielding, coil case flanges, and blanket supports with their blocks.

## Rights

- No ITER CAD was used. None with an open licence was found.
- No ITER photo or drawing is included. The page's shapes were drawn for this model.
- The ITER Engineering Basis Handbook is CC BY-NC-ND 3.0 IGO. It is cited for numbers only.
- Three.js r160 is MIT (`vendor/LICENSE.txt`). The fonts are under the SIL Open Font License (`fonts.css`).

## Files

| File | Content |
| --- | --- |
| `index.html`, `workspace.css`, `iter.css`, `fonts.css` | Viewer |
| `data.js` | Sources, part records, evidence tags, glossary |
| `machine.js`, `kit.js` | Geometry in metres, and its helpers |
| `research/` | Research notes with sources |
| `checks/` | Data check and browser checks |
| `hub/` | Entry and transparent renders for the Fusion Anatomy Hub |

## Checks

Use Node 18 or newer with Chrome, Chromium or Edge. Run one browser check at a time and leave the files alone while it runs. Set `CHECK_FLAGS="--use-angle=d3d11"` on Windows to use the graphics card.

```sh
node checks/check-data.mjs data.js --cite-file index.html --release
node checks/check.mjs . checks/smoke.json out/smoke
node checks/check.mjs . checks/parity.json out/parity

node checks/pack.mjs
node checks/check.mjs . checks/offline.json out/offline
```

The parity check tests the features that every machine in the hub shares. `pack.mjs` writes `ITER.html`, the whole page in one file. Git ignores it.

The theme and window size matrix, in PowerShell 7 or a POSIX shell:

```sh
mkdir -p out
node checks/gate/matrix.mjs --quick --numbered-ok --states "home;explode:A.setMode('explode');inspect:A.setMode('cut'),A.inspect('tf',A.piecesOf.get('tf')[0]);apart:A.setApart(true);unit:A.endInspect(),A.inspect('divertor',A.piecesOf.get('divertor')[0]),A.setUnit(11)" --links "#part=tf;#part=divertor&apart=1" > out/gate.json
node checks/check.mjs . out/gate.json out/gate
```

Leave out `--quick` for the full matrix, which takes much longer.

`node hub/render.mjs` remakes the hub renders. It needs Node 22 or newer, Chrome, and Python with Pillow.
