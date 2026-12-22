# ITER magnets: research notes

Frame: machine axis = Z. Unless said otherwise (R,Z) are metres in the frame of the source model; see tags.

## Sources
| id | title | who | URL | date | gives |
|---|---|---|---|---|---|
| S1 | Engineering Basis Handbook vol.2 ch.6.1 Magnet systems | ITER Organization | https://www.iter.org/sites/default/files/media/2026-08/ch6.1_vol2_fully_assembled_emi_2.pdf | 2026-08 | current design |
| S2 | Plant Description Document ch.2.1 Magnets (FDR) | ITER JCT | https://www.fusion.qst.go.jp/ITER/FDR/PDD/PDD_2_01_Magnets.pdf | 2001-07 | OLD design parameters |
| S3 | Machine: magnets | iter.org | https://www.iter.org/machine/magnets | read 2026-12-22 | headline numbers |
| S4 | TokaMaker ITER example, ITER_geom.json and ITER_baseline_ex.ipynb | OpenFUSIONToolkit (third party, not ITER) | https://raw.githubusercontent.com/OpenFUSIONToolkit/OpenFUSIONToolkit/main/src/examples/TokaMaker/ITER/ITER_geom.json | read 2026-12-22 | CS, PF, VS R/Z/w/h, turns |
| S5 | Large Magnet Structures for Fusion Technology: Lessons from ITER | N. Mitchell | https://arxiv.org/pdf/2608.27230 | 2026 | radial plate size, CS tie plates, PCR diameter |
| S6 | More than just pedestals | ITER Newsline | https://www.iter.org/node/20687/more-just-pedestals | 2020-09-28 | gravity support |
| S7 | Six packed and stacked | ITER Newsline | https://www.iter.org/node/20687/six-packed-and-stacked | 2020-06-02 | pre-compression rings |
| S8 | Europe delivers final PF coil | F4E | https://fusionforenergy.europa.eu/news/europe-delivers-iters-final-poloidal-field-magnet/ | 2024 | PF3 size/mass |
| S10 | PDD ch.1 Introduction, control-system figure with a poloidal cross-section (embedded image) | ITER JCT | https://www.fusion.qst.go.jp/ITER/FDR/PDD/PDD_1_Intro.pdf | 2001 | TF outline read from image |
| S11 | Design of ITER correction coils, paper ITR/P1-52 | IAEA FEC 2010 | https://www-pub.iaea.org/MTCD/meetings/PDFplus/2010/cn180/cn180_papers/itr_p1-52.pdf | 2010 | CC turns, lengths, sections |
| S12 | Six of nine completed | ITER Newsline | https://www.iter.org/node/20687/six-nine-completed | 2020-02-03 | PCR diameter, mass |
| S13 | First European coil in tooling | ITER Newsline | https://www.iter.org/node/20687/first-european-coil-tooling | 2022-05-02 | TF numbers per sector module |
| S14 | PDD ch.2.10 Assembly; DRG1 (design requirements) | ITER JCT | https://www.fusion.qst.go.jp/ITER/FDR/PDD/ | 2001 | sector angle, support position |
| S9 | Production of ITER PF coils completed | World Nuclear News | https://world-nuclear-news.org/articles/production-of-iter-poloidal-field-coils-completed | 2024-05 | PF1, PF6 size/mass |

## Facts

### TF coils
| quantity | value | source | era | note |
|---|---|---|---|---|
| number / shape | 18, D-shaped, wedged inner legs | S1 6.1.2.2 | current | |
| mass per coil | 330 t | S3 | current | S2: 312 t incl. structures |
| size | 9 x 17 m | S3 | current | |
| stored energy / peak field | 41 GJ / 11.8 T | S3; S2 T2.1.1-1 | current | |
| conductor current | 68 kA | S2 2.1.3 | 2001 | |
| current per coil | 9.13 MA | S2 T2.1.1-2 | 2001 | |
| turns per coil | 134 (radial 11 x toroidal 14) | S2 T2.1.1-2 | 2001 | |
| double pancakes | 7, each on a steel radial plate, conductor in grooves both faces | S1 p.6 | current | |
| radial plate | about 13.8 m long, 8.7 m wide, 112 mm thick, up to 10 t | S5 | current | |
| ground insulation | 7 mm | S1 p.6 | current | S2: 6 mm min |
| TF conductor | circular steel jacket OD 43.4 mm; cable 40.2 mm; spiral 8/6 mm | S2 T2.1.3-2 | 2001 | |
| unit length | 760 m (DP), 579 m | S2 | 2001 | |
| case sub-assemblies | AU, AP, BU, BP: U-section (AU, BU) plus closure plates (AP, BP) | S1 Fig 6.1-6, p.6; S5 | current | |
| loads | centring force 403 MN per coil; vertical 205 MN per half coil | S2 | 2001 | |
| inter-coil gap | 2 mm average (0.5-2.5 mm) | S1 p.36-37 | current | |
| overall envelope from figure | R 2.2 to 11.1 m (8.9 m wide); Z -6.45 to +6.8 (13.3 m), excluding attachments | S10 photo | 2001 | 17 m height (S3) includes support leg and flanges |
| inboard leg | nose R 2.2, winding centre R 2.73, plasma face R 3.15 (radial 0.95 m) | S10 photo, +/-0.1 m | 2001 | checks against S2 Fig cross-section |
| outboard leg at midplane | R 10.25 / 10.65 / 11.06 (radial 0.8 m) | S10 photo, +/-0.15 m | 2001 | |
| inboard section | wedge 20 deg; nose steel about 0.21 m; winding pack about 0.64 (radial) x 0.84 m (toroidal); plasma-side wall about 0.07 m | S2 cross-section drawing (embedded image), scale 0.98 mm/px +/-5% | 2001 | 134 conductors drawn |
| largest radial plate vs outline | 13.8 x 8.7 m | S5 | current | matches figure winding outline |
| coil numbers | sector module with VV sector 6: TF12, TF13; another module: TF8, TF9 with VV sector "#1(7)" | S13 (and S13 text for TF9, TF8) | current | TF12/13 pairing not opened here, see gaps |
| case closure | half cases of about 7 poloidal sections butt welded; final closure weld at the midplane; e-beam root then submerged arc | S2 2.1.4.2 | 2001 | as-built uses 4 sub-assemblies (S1) |
| outer intercoil structures | 4 sets (OIS upper/lower, IOIS upper/lower); friction panels 132 mm, box type 80/160 mm | S2 2.1.2 and figure | 2001 | replaced by pins/inserts (S1) |

### Central solenoid
| quantity | value | source | era | note |
|---|---|---|---|---|
| modules | 6 independent: CS3L..CS1L, CS1U..CS3U | S1 p.16, 6.1.2.6.1 | current | |
| winding per module | 40 pancakes x 14 turns; 554 turns; 6 hexapancakes + 1 quadpancake; 5894 m conductor | S1 p.13-14 | current | S2 (old): 5 hexa + 2 quad, 14 x 38, 522 turns |
| overall | 13 m tall (18 m with structure), 4 m wide, 1000 t | S3 | current | |
| module mass | about 107 t | S2 2.1.5.2 | 2001 | |
| peak field | 13.1 T at 40 kA; 12.7 T at 45 kA | S1 | current | S3 says 13 T |
| stored energy | 6.4 GJ | S3 | current | |
| coil pack height | 13.158 m dimensioned over the 6-module stack | S1 figure of CS structures (embedded image) | current | agrees with S4 stack 12.97 m |
| operating current | 40-45 kA | S1 | current | |
| pre-compression structure | 9 identical subunits, each 1 inner + 2 outer tie plates, upper and lower key blocks, bolts, load distribution/isolation plates | S1 p.14 | current | 9 inner, 18 outer plates (S5) |
| stacking | each upper module rotated 120 deg to the one below; lower three upside down | S1 p.17 | current | |
| support | stack free-standing, reacted through lower support | S1 p.16 | current | S2 (old) hung from top of TF |

### PF coils
| quantity | value | source | era | note |
|---|---|---|---|---|
| construction | 6-9 double pancakes, NbTi CICC square jacket, two-in-hand | S1 p.11 | current | |
| outer diameters | about 8 m to 24 m | S1 p.11 | current | PF1 9 m (S9), PF6 about 11.2 m (S9), PF5 17 m, PF3 24.7 m (S8) |
| mass | PF1 200 t (S9); PF3 384 t (S8); PF6 350 t (S9), 400 t max (S3) | | current | S2 winding mass PF1..6: 145,129,385,353,255,263 t |
| clamps | PF1 and PF6: 9; PF2-5: 18 | S1 p.11 | current | |
| clamp form | plate pair + tie rods; flexible plates (PF2-5) to TF case; sliding for PF1/6 | S1 p.11-12 | current | |
| turns (PF1..PF6) | 248.6, 115.2, 185.9, 169.9, 216.8, 459.4 | S4 notebook | third-party model | S2 (2001): 252,107,118,172,220,428 |
| conductor outer size | PF1&6 about 53.8 mm; others 52.3 / 51.9 mm square (column mapping uncertain) | S2 T2.1.3-6 | 2001 | |
| current | 45 kA normal, 52 kA backup | S2 | 2001 | |
| winding pack drawings | PF6 1.6589 x 0.9992 m (27x16); PF4 0.6832 x 1.1612 m (11x2x8 with spacer plates); ground insulation 8 mm | S2 Fig 2.1.6-1 (embedded image), text 2.1.6.1 | 2001 | compare S4 sections |
| diameter check | 2 x (rc + w/2): PF1 8.8, PF2 17.2, PF3 24.7, PF4 24.6, PF5 17.6, PF6 10.2 m | derived from S4 | - | S9 gives PF6 about 11.2 m incl. structures |

### Correction coils
| quantity | value | source | era | note |
|---|---|---|---|---|
| sets | top, side, bottom; 6 each; opposite pairs in anti-series | S1 p.17 | current | |
| current capacity | top/bottom 320 kA, side 200 kA (as printed) | S1 p.17 | current | S2: 140/200/180 kA per coil, 10 kA conductor |
| turns | side 20 (quad-pancake); top and bottom 32 | S1 p.18 | current | |
| conductor | 19.2 mm square 316L jacket, 2.2 mm wall, 300 NbTi strands | S1 p.18 | current | |
| side coil | non-planar, 7.2 m x 8.4 m, out-of-plane radius 11.287 m | S1 p.18 | current | |
| case | 20 mm 316LN U-section + lid | S1 p.18 | current | |
| supports | TCC/BCC: 8 clamps; SCC: 9 on horizontal legs (bridge beams) + 10 on vertical legs | S1 p.18 | current | |
| operating current | 10 kA per turn | S11 | 2010 | |
| peak field | BCC 4.06, SCC 2.45, TCC 2.26 T | S11 T1 | 2010 | |
| winding | TCC/BCC 32 turns (4x8), turn length 15.8 m; SCC 20 turns (5x4), turn length 27.1 m | S11 T2 | 2010 | table columns misaligned in text extract; lengths cross-check 32x15.8=505 m, 20x27.1=543 m |
| coil section with case | about 0.144 x 0.233 m (TCC/BCC), 0.164 x 0.144 m (SCC) | S11 T2 | 2010 | same extraction caveat, medium confidence |
| mass | about 2.9 t (TCC/BCC), 3.6 t (SCC) | S11 T2 | 2010 | same caveat |
| transport dimensions | 7.0 x 4.2 x 0.2 m (14.7 t for 6) and 7.9 x 7.2 x 0.8 m (27.3 t for 6) | S14 T2.10.4-1 | 2001 | row labels lost; by size the first is probably TCC/BCC, second SCC |

### In-vessel coils
| quantity | value | source | era | note |
|---|---|---|---|---|
| ELM | 27 coils: 9 sectors x (upper, equatorial, lower), 6-turn picture frames, behind blanket | S1 p.33 | current | |
| VS | one upper, one lower 4-turn loop, anti-series, behind blanket | S1 p.33 | current | 2.4 kA rms/turn, 60 kA peak |
| conductor | mineral-insulated, 59 mm OD: SS jacket 3.0 mm, MgO 3.5 mm, Cu 6.05 mm wall, water cooled | S1 p.29-30, Fig 6.1-25 | current | |

### Feeders
| quantity | value | source | era | note |
|---|---|---|---|---|
| count | 31 total: 21 lower (B2) = 9 TF, 3 PF (PF4-6), 3 CS (lower modules), 3 CC, 1 STR, 2 INSTR; 10 upper (L3) = 3 PF (PF1-3), 3 CS, 2 CC, 2 STR | S1 6.1.2.6.1 | current | |
| train | dry box, coil terminal box/S-bend box (about 10 m, 26 t), cryostat feedthrough (7-10 m, 5-10 t), in-cryostat feeder | S1 p.21-25 | current | |
| entry | TF feeders form a ring under the TF terminals; most enter from below and rise | S1 p.23, 6.1.3.4.2 | current | |

### Supports
| quantity | value | source | era | note |
|---|---|---|---|---|
| gravity supports | 18, one under each TF lower outboard curve, on cryostat pedestal ring | S1 p.8 | current | |
| form | 21 flexible plates (30 mm), 20 spacers, clamped top and bottom; 2.65 m tall; about 20 t | S1 p.8; S6 | current | |
| bolts | 26 bolts, 60-85 mm, per support | S6 | current | |
| pre-compression rings | 3 top + 3 bottom installed, glass-fibre composite (pultruded band wound), 5.6 m (diameter, S5) | S1; S5; S7 | current | S2 (old): 2+2 rings, total area 0.22 m2 for two |
| gravity support position | R about 10.75, Z about -7.25 (frame Z=0 at TF midplane) | S14 DRG1 T1.34-2 (row label ambiguous in extract); S10 photo column at R 10.65 | 2001 | +/-0.3 m |
| gravity plate stack | 21 plates 30 mm with 19 mm gaps (about 1.0 m stack) | S2 figure (embedded image) | 2001 | |
| pre-compression ring size | inner diameter 5 m, about 3 t each; 9 made (3 spare), later a 10th | S12; S1 | current | S5 says 5.6 m diameter |
| pre-compression force | 7000 t radial per TF coil (all six) | S7 | current | |
| feeder duct (TF, in-cryostat) | duct dia 0.5 m, joint box dia 0.72 x 1.35 m, mid-joint dia 0.6 x 1.825 m | S2 Fig 2.1.8-2 (embedded image) | 2001 | old design |
| sector angle | machine assembled from 9 sectors of 40 deg, 2 TF coils each | S14 ch.2.10 | 2001 | |
| inter-coil structures | ILIS (inner leg), IIS keys, IOIS (pins), OIS (inserts and bolts) | S1 p.7 | current | |

## Geometry for drawing

CS modules (centre rc, zc, width, height; tag: third-party model S4, ITER plasma frame, midplane of CS near Z=+0.01):
```json
{"CS3U":{"rc":1.696,"zc":5.435,"w":0.734,"h":2.12},"CS2U":{"rc":1.696,"zc":3.265,"w":0.734,"h":2.12},"CS1U":{"rc":1.696,"zc":1.095,"w":0.734,"h":2.12},"CS1L":{"rc":1.696,"zc":-1.075,"w":0.734,"h":2.12},"CS2L":{"rc":1.696,"zc":-3.245,"w":0.734,"h":2.12},"CS3L":{"rc":1.696,"zc":-5.415,"w":0.734,"h":2.12}}
```
Derived: Ri = 1.329, Ro = 2.063, stack Z from -6.475 to +6.495.

PF and VS winding sections (same tag S4):
```json
{"PF1":{"rc":3.9431,"zc":7.5741,"w":0.959,"h":0.9841},"PF2":{"rc":8.2851,"zc":6.5398,"w":0.5801,"h":0.7146},"PF3":{"rc":11.9919,"zc":3.2752,"w":0.6963,"h":0.9538},"PF4":{"rc":11.963,"zc":-2.2336,"w":0.6382,"h":0.9538},"PF5":{"rc":8.3908,"zc":-6.7269,"w":0.8125,"h":0.9538},"PF6":{"rc":4.334,"zc":-7.4665,"w":1.559,"h":1.1075},"VSU":{"rc":5.8261,"zc":4.9249,"w":0.129,"h":0.109},"VSL":{"rc":7.5222,"zc":-2.4912,"w":0.129,"h":0.129}}
```

TF coil poloidal outline, read from the S10 image (tag `photo`). Scale: 102.5 px/m on a 3x crop, fixed with PF1, PF2, PF5, PF6 centres from S4; fit error of those about 0.15 m. Frame as S4 (plasma centre Z about +0.5). 2001 design.
```json
{"winding_centreline":[[2.73,-2.86],[2.73,-1.57],[2.73,0.2],[2.73,1.97],[2.74,3.5],[3.02,5.02],[4.21,6.14],[5.80,6.33],[7.29,5.77],[8.53,4.93],[9.46,3.86],[10.11,2.69],[10.52,1.47],[10.64,0.2],[10.54,-1.07],[10.16,-2.32],[9.70,-3.70],[8.57,-4.59],[7.32,-5.48],[5.80,-6.03],[4.16,-5.90],[2.91,-4.81]],
 "case_outer":[[2.18,-3.42],[2.18,0.2],[2.18,2.29],[2.10,3.90],[2.70,5.56],[4.07,6.66],[5.80,6.80],[7.42,6.24],[8.76,5.33],[9.78,4.18],[10.53,2.93],[10.96,1.58],[11.11,0.2],[10.97,-1.19],[10.57,-2.55],[10.25,-4.25],[8.80,-5.00],[7.45,-5.95],[5.80,-6.45],[4.02,-6.43],[2.59,-5.36]],
 "case_inner":[[3.15,-2.45],[3.15,0.2],[3.15,2.85],[3.28,4.57],[4.33,5.67],[5.80,5.92],[7.18,5.35],[8.35,4.61],[9.13,3.53],[9.73,2.47],[10.05,1.34],[10.18,0.2],[10.08,-0.95],[9.75,-2.08],[9.20,-3.20],[8.32,-4.17],[7.23,-5.14],[5.80,-5.55],[4.30,-5.38],[3.26,-4.20]]}
```
Points (2.74,3.5) and (9.20,-3.20), (9.70,-3.70) are interpolated between read points. The inboard nose thickens toward the straight-leg ends (S1 p.6); not resolved here.

TF inboard case section (tag `photo`, S2 drawing), local r = radius from axis, t = toroidal offset, metres. Half-angle 10 deg.
```json
{"case_nose_r":2.20,"case_front_r":3.11,"wp_r":[2.41,3.05],"wp_half_t_at_front":0.42,"conductor_jacket_od":0.0434,"radial_plate_t":0.112,"n_double_pancakes":7,"rows_per_side":"outer DPs hold fewer turns on the nose side (tapered plate)"}
```
TF toroidal placement: 18 coils at 20 deg pitch. Absolute angle of TF1: NOT FOUND.

Correction coils (tag `inferred`, not a sourced outline): side coils on a cylinder, out-of-plane curvature radius 11.287 m (S1), overall 7.2 x 8.4 m (S1), just outboard of the TF case (R 11.1). Which of 7.2/8.4 is height was not stated. TCC lies on the TF top surface between PF1 and PF2, BCC on the lower surface between PF5 and PF6 (S1 Fig 6.1-17; S2 layout figure); their R/Z corners and toroidal spans: NOT FOUND. A placement following `case_outer` between R about 5 and 8 is a modelling assumption only. S2 figure shows TCC/BCC as six flat-ish sector-shaped loops and SCC as curved rectangles.

In-vessel coil geometry: only the VS sections above (S4). ELM coil R/Z corners: NOT FOUND.

## Attachments
- TF inner legs wedge against each other; centring force split between winding pack and case (S1 p.6).
- TF lower outboard curve sits on a gravity support bolted to the cryostat pedestal ring, keyed to it (S1 p.8).
- PF coils clamp to TF cases; PF3 and PF4 linked by a strut dowelled to the TF coil below PF3 (S1 p.12).
- Correction coils clamp to TF cases; side coils also to bridge beams spanning TF coils (S1 p.18).
- Pre-compression rings pull TF upper and lower flanges inward by studs (S1 6.1.6).
- ELM and VS coils bracket to rails welded on the vacuum vessel inner wall (S1 p.30-31).

## Take-apart
- TF: case (AU, BU U-sections; AP, BP closure plates) > winding pack (ground insulation) > 7 double pancakes > radial plate with welded cover plates > insulated conductor > jacket > cable with central spiral (S1 p.6; S2 2.1.4).
- TF build order: wind, heat treat (about 650 C, 200 h), insulate, insert in radial plate grooves, weld covers, stack 7 DPs, ground wrap and impregnate, 80 K test, insert in case, weld closure, fill gap with resin, final machining (S2 2.1.4.1; S1 6.1.8.2).
- TF conductor layers, inside out: central spiral tube; cable of 6 final bundles (superconducting plus copper strands); cable wrap; circular steel jacket; glass-Kapton-glass turn insulation (S2 Fig 2.1.3-1, embedded image).
- PF conductor: same cable in a square jacket; turn-to-turn and pancake insulation (S2 Fig 2.1.3-2); 6-9 double pancakes per coil (S1 p.11).
- TF case machining and structures: 4 major sub-assemblies fit-trialled before casing (S1 6.1.10).
- CS: stack of 6 modules keyed by radial keys and interface plates; 9 tie-plate subunits; pre-load by hydraulic cylinders then shims (S1 p.15-17).

## Conflicts and gaps
Conflicts
- TF mass 330 t (S3) vs 312 t (S2, 2001); TF9 lifted at 337 t (S13).
- CS turns: 554 (S1, current), 553 (S4), 522 (S2, 2001).
- PF turns: S4 values differ from S2 (2001) values; S1 notes PCR-164 (2008) changed positions and turns. S4 appears to reflect the later design, but is not an ITER document.
- PF6 mass 350 t (S9) vs up to 400 t heaviest (S3). PF3 384 t, 24.7 m (S8) vs "24 m" (S9).
- PF4 section: S2 drawing 0.683 x 1.161 m vs S4 0.638 x 0.954 m. PF6: 1.659 x 0.999 vs 1.559 x 1.108.
- Pre-compression ring diameter: inner 5 m (S12) vs 5.6 m (S5). Cross-section not confirmed on an opened page (NOT FOUND).
- Feeder count: S3 says 31, S1 lists 21 lower plus 10 upper (consistent).
- CC current capacity: S1 320/200 kA (top+bottom / side) vs S2 140/200/180 kA per top/side/bottom coil.
- CS support: hung from TF tops in 2001 (S2); S1 describes a free-standing stack on a lower support.
- The CS boxes drawn in the S10 image do not match S4 heights; only PF and TF lines from it were used.

Gaps (Awaiting owner data)
- Official TF centreline arcs (radii, centres) and current-design outline.
- PF and CS R/Z from an ITER document (S4 is third party; only PF1 centre 3.95, 7.57 is echoed in arXiv 2606.23427).
- TF case toroidal/radial sizes at outboard leg; winding pack dimensions as a stated number.
- TF1 toroidal angle and a full coil-number to sector table. The pairing "TF12+TF13 = sector 6" was seen only in a search summary; S13 states TF8+TF9 with VV sector "#1(7)".
- CC R/Z extents and toroidal span; ELM coil corner coordinates; feeder toroidal positions.
- TF case closure weld sequence as built; CS tie-plate cross-sections; PF clamp dimensions.
