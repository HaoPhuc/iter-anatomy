# ITER plasma, blanket, divertor, heating: research notes (compiled 22-23 Dec 2026)

Coordinates: (R,Z) in m, ITER machine frame (Z=0 machine datum; magnetic axis at Z = +0.5). Era tags: 2001 = Final Design Report; current; 2024 = 2024 baseline.

## Sources
| id | title, who | URL | date | gives |
|---|---|---|---|---|
| PDD1 | FDR Plant Description ch.1, ITER JCT | https://www.fusion.qst.go.jp/ITER/FDR/PDD/PDD_1_Intro.pdf | 2001 | parameters, Fig 1.2.1-5 cross-section, Fig 1.3.2-1 profiles |
| PDD3 | ch.2.3 Blanket | .../PDD/PDD_2_03_Blanket.pdf | 2001 | module design, attachment |
| PDD4 | ch.2.4 Divertor | .../PDD/PDD_2_04_Divertor%20doc.pdf | 2001 | cassette, targets |
| PDD5 | ch.2.5 Heating | .../PDD/PDD_2_05_H&CD.pdf | 2001 | NBI, EC, IC layout |
| PDD7 | ch.2.7 Pumping and fuelling | .../PDD/PDD_2_07_VPF.pdf | 2001 | cryopumps, pellets, gas |
| DRG1 | Design Requirements and Guidelines L1, ITER | local copy src/DRG1.pdf (URL not recorded by me) | 2001 | plasma tables 1.3-x |
| EBH4 | Engineering Basis Handbook v1 ch.4, ITER Org | https://www.iter.org/sites/default/files/media/2026-01/vol.1_ch.04_role_and_distinctive_feature_dv4qgd_v2_0.pdf | 2026 | phases, H&CD table 4.9, first wall |
| EBH7 | Handbook ch.7.1 | https://www.iter.org/sites/default/files/media/2026-05/ch7.1_combined_files.pdf | 2026 | 2024 baseline |
| WBL, WDV, WHT | iter.org/machine/blanket, /machine/divertor, /machine/supporting-systems/external-heating-systems | https://www.iter.org/machine/blanket etc. | read Dec 2026 | current headline data |
| RAF12 | Blanket System, Raffray et al., IAEA FEC slides | https://conferences.iaea.org/event/10/contributions/675/attachments/195/206/IAEA_2012_Raffray_final.pdf | 2012 | row groups, module size, supports |
| PLAN24 | New ITER baseline research plan, IAEA TM | https://conferences.iaea.org/event/381/contributions/32158/attachments/18229/30839/%5BIAEA%20LPO2024%5D%20New%20ITER%20baseline%20research%20plan_IDM_SHKIM.pdf | Oct 2024 | heating per phase |
| PRESS24 | Baseline press conference summary, ITER | https://iter.org/sites/default/files/media/2024-07/baseline_press_conference_summary_july-2024_b.pdf | Jul 2024 | dates |
| HIR25 | ITER tungsten divertor manufacturing, T. Hirai | https://conferences.iaea.org/event/394/contributions/37590/attachments/21392/36860/Takeshi_Hirai.pdf | 30 Oct 2025 | cassette, PFU |
| EZA | ITER plasma-facing components, Ezato (QST) | https://www.iter.org/sites/default/files/education/%5B4-3%5D1901%20IIS%20PFC%20Ezato.pdf | c.2019 | OVT PFU |
| FUK25 | OVT prototype, FEC2025, Fukuda et al. | https://conferences.iaea.org/event/392/papers/35981/files/13663-Manuscript_FEC2025_3283_Fukuda_r0.pdf | 2025 | tube, tape |
| S65 | Full-W qualification, JAEA (PLACON2014) | https://www.jspf.or.jp/PLASMA2014/PLACON2014/pdf/S6-5.pdf | 2014 | tube 15/12, interlayer |
| SEK14 | Full-W divertor R&D, Seki, FEC FIP/1-1 | https://conferences.iaea.org/event/46/contributions/8520/attachments/3777/4560/FIP_1-1.pdf | 2014 | 11 PFU per half, W thickness, water |
| F4E | Inner Vertical Target prototype news | https://fusionforenergy.europa.eu/news/f4e-and-ansaldo-nucleare-unveil-iter-inner-vertical-target-prototype | n.d. | 1104 blocks, 1.5 m, 0.5 t |
| ITR10 | Divertor paper ITR/2-3, FEC 2010 | https://www-pub.iaea.org/MTCD/meetings/PDFplus/2010/cn180/cn180_papers/itr_2-3.pdf | 2010 | heat loads |
| MOR | El-Morshedy, Hassanein (Fus. Eng. Des. 84, 2009) | https://engineering.purdue.edu/CMUXE/Publications/AH/FED09-AH.pdf | 2009 | swirl tape ratio 2, 1 mm (model input) |
| USP | US ITER port integration fact sheet | https://usiter.ornl.gov/wp-content/uploads/2025/09/2025_Port_Integration_Fact_Sheet_US_ITER_2025_September.pdf | Sep 2025 | port contents |
| A1 | ITER divertor flyer | https://www.iter.org/sites/default/files/A1_ITER_DIVERTOR.pdf | n.d. | cassette size |
| FLY | "Building the ITER fusion machine" flyer (local src/a1.pdf) | URL not recorded | n.d. | machine mass |

## Facts

### Plasma and machine
| quantity | value | source | era | note |
|---|---|---|---|---|
| R / a | 6.2 / 2.0 m | PDD1 T1.2.1-1 | 2001, nominal | |
| elongation (95% / separatrix) | 1.70 / 1.85 | PDD1, DRG1 | 2001 | |
| triangularity (95% / sep.) | 0.33 / 0.48-0.49 | PDD1, DRG1 | 2001 | DRG 0.48, PDD 0.49 |
| volume / surface | 831 m3 / 683 m2 (DRG1); 837 / 678 (PDD1) | DRG1 T1.3, PDD1 | 2001 | PDD text extraction has labels shifted by one row |
| poloidal cross-section / separatrix length | 21.9 m2 / 18.2 m | DRG1 | 2001 | |
| current / field at R=6.2 | 15 MA / 5.3 T | PDD1; EBH4 T4.5 | current | 17 MA capability in 2001 |
| magnetic axis | (6.41, 0.52) | PDD1 Fig 1.2.1-5, vector | 2001 | +/-0.05 |
| lower / upper X-point | (5.07, -3.37) / (4.73, 4.63) | same | 2001 | upper one belongs to the inactive separatrix |
| strike points inner / outer | ~(4.17, -3.77) / ~(5.56, -4.47) | photo, same figure | 2001 | +/-0.1 |
| Q=10 scenario | Pfus 500 MW, Padd 50 MW, burn 500 s, <ne> 11.3e19, tauE 3.4 s, Wth 353 MJ, P_alpha 100 MW | DRG1 T1.3-6 (first column) | 2001 | 400 MW variant: <ne> 10.1e19, tauE 3.7 s. PDD1 gives 400 s burn |
| q95 / inductive burn | 3.0 / 400-500 s | PDD1 | 2001 | |
| central Ti / Te | ~19 / ~23 keV | PDD1 Fig 1.3.2-1, photo +/-1 | 2001 | design simulation, not a measurement |
| current goal | 500 MW, Q>=10, >=300 s (DT-1); 300-500 s (DT-2); Q=5 1000-3000 s | EBH4 p.23-24 | 2024 | |
| triple product quoted | n T tauE > 3e21 keV s/m3 for Q=10 | EBH4 p.8 eq.1 | current | T optimum range quoted 10-29 keV |
| Lawson design point | Ti0 19 keV, n 1.0e20, tauE 3.7 s -> n Ti0 tauE ~7e21 | derived from rows above | design target | peak Ti with average density; label it derived. Using EBH4's >3e21 is the safer marker. Not achieved. |
| machine mass | 23,000 t | FLY | n.d. | tokamak |

### Phases and baseline
| quantity | value | source | note |
|---|---|---|---|
| SRO start | 2034; 27 months | PRESS24; EBH4 T4.5 | H and D plasmas; D up to 7.5 MA / 2.65 T; up to 15 MA / 5.3 T |
| first DD / full current / DT | 2035 / 2036 (full magnetic energy) / 2039 | PRESS24 | |
| DT-1, DT-2 | each up to 10 years, 5 campaigns | EBH4 p.23-24 | |
| first wall | Be -> W; boronisation added | EBH7 p.58; EBH4 | SRO uses a temporary inertially cooled first wall |
| EC | 40 MW SRO (1 equatorial + 3-4 upper launchers); 60-67 MW DT-1 (2 eq + 3-4 upper), 170 GHz | PLAN24; EBH4 T4.9 | |
| IC | 10 MW SRO; 10-20 MW DT-1, one antenna; 35-65 MHz (EBH4) / 40-55 MHz (WHT) | PLAN24; EBH4 | EBH7: 44-55 MHz |
| NB | none in SRO; 33 MW = 2 x 16.5 MW in DT-1 (H or D); up to 49.5 MW with 3rd | PLAN24; EBH4 T4.5/4.9; WHT | design 1 MeV D, 3600 s; recently ~840 keV with H (EBH4 p.52) |
| total | 103 MW (60 EC + 10 IC + 33 NB) | EBH7 p.59 | |
| working gases | H, D (SRO); D-T (DT-1/2) | EBH4 T4.5 | |
| glow colour | NOT FOUND in an opened source | | render as an artistic choice and label it |

### Heating and pumping hardware
| quantity | value | source | era | note |
|---|---|---|---|---|
| NB ports | equatorial 4 (shared with diagnostic beam), 5; 6 reserved | PDD5 2.5.1.2 | 2001 | north side |
| NB tangency radius | 5.30 m; vertical at tangency +0.156 to -0.417 m from equatorial plane; tilt 40-60 mrad | PDD5 T2.5.1-1 | 2001 | duct exit 582 x 1360 mm (reading of flattened table) |
| NB injector overall size | NOT FOUND | | | |
| gyrotrons | 1 MW units, pulse >500 s; 80 needed for 67 MW | WHT | 2024 | installed count per phase NOT FOUND |
| EC launchers | equatorial toroidal steering; upper poloidal steering, 4 upper ports | PDD5 2.5.3.1; EBH4 p.~37 | 2001/current | 2001: eq 20 MW, upper ~7 MW/port |
| EC port numbers | equatorial 14 (second in 15 for DT): search summary only, NOT VERIFIED. Upper port numbers NOT FOUND | | | |
| RF port power | 20 MW per equatorial port | PDD5 | 2001 | IC antenna port number NOT FOUND |
| torus cryopumps | 6, at divertor (lower) port level | EBH4 p.59; PDD7 | current | lower port numbers NOT FOUND; plus 4 NB and 2 cryostat cryopumps (EBH4) |
| pellets | divertor-level ports 1, 7 or 13; inner-wall (high-field side) injection, 3-6 mm, <=0.5 km/s | PDD7 2.7.1.5 | 2001 | PLAN lead of 4 then 6 injectors not verified |
| gas injection | upper ports (6 valve boxes) and divertor level | PDD7 | 2001 | |
| disruption mitigation | shattered pellet injection; DMS in upper port 14 | EBH4; USP | current | full port list NOT FOUND |
| other ports | UP11: diagnostics, glow discharge; EP3, EP9: diagnostics | USP | 2025 | |
| TBM | 2 equatorial ports, 4 test systems in DT-1 | EBH7 p.62; PLAN24 | current | RAF18 slide lists "TBM (3)"; numbers (16, 18) NOT VERIFIED |
| port plugs | 14 equatorial + 18 upper (other port uses are NB) | Raffray 2018 slide | 2018 | https://static.iter.org/com/fusion/summary/presentations/Blanket_presentation_FuseNet2018_Raffray.pdf |

### Blanket
| quantity | value | source | era | note |
|---|---|---|---|---|
| modules | 440; >180 variants | WBL, EBH4 | current | 2001: 421 in 17 rows |
| poloidal rows | 18: #1-6 inboard, #7-10 top, #11-18 outboard | RAF12 slide 4 | 2012 | row 1 at inboard bottom, numbered up and over (ordering as in 2001 Fig 2.3.2-1) |
| toroidal count per row | current: NOT FOUND | | | 2001: 18 inboard (20 deg), 36 outboard (10 deg), 18 between upper ports (PDD3). Do not assume it for 440 |
| module size | ~1 x 1.5 m (WBL); 1.24-2.0 m wide x 0.85-1.24 m high (RAF12) | | current | |
| module mass | <=4.6 t (WBL); limit 4.5 t (RAF12) | | current | |
| composition | detachable first-wall panel + shield block | WBL | current | |
| area / power | ~600-610 m2; up to 736 MW | WBL; EBH4 | current | |
| water | 4 MPa, 70 C | WBL | current | 2001: 3 MPa, 100 C |
| bolting | each shield block bolted to VV at four points; 10 mm global tolerance, +/-4 mm gaps | WBL | current | |
| shield block radial thickness | 0.37 m; FW panel 81 mm; module 450 mm | PDD3 | 2001 | |
| materials | FW: W armour (was Be) on CuCrZr heat sink, 316L(N)-IG structure; shield: 316L(N)-IG | EBH4; PDD3 T2.3.2-1 | 2024 / 2001 | 2001 total module mass 1,530 t |

### Divertor cassette
| quantity | value | source | era | note |
|---|---|---|---|---|
| cassettes | 54 (3 per lower port sector) | HIR25; PDD4 | current | |
| size | 3.6 m long (HIR25: 3.6 x 2.5 m high) | HIR25, A1 | current | 2001: 3.5 x 2 x 0.4-0.9 m |
| mass | 8.2 t (HIR25); ~10 t (WDV); 10.6 t (PDD4) | | | conflict |
| parts | cassette body, inner vertical target, outer vertical target, dome (incl. reflector plates) | WDV; PDD4 | current | dome PFUs: W flat tiles ~25 x 25 x 8 mm on hypervapotron (HIR25) |
| remote handling | installed through 3 lower ports, inserted radially, moved toroidally on rails, pre-loaded | HIR25 abstract | current | 2001: 3 equally spaced RH ports of 18 |
| heat flux | 10 MW/m2 steady, 20 MW/m2 slow transient (targets); baffle 5 MW/m2 | WDV; SEK14 | current | |
| divertor water | 4 MPa, 70 C | SEK14, EBH4 p.45 | current | 2010: 4.2 MPa, 100 C (ITR10) |
| target inclination to separatrix | inner 35.5 deg, outer 24.5 deg | PDD4 2.4.2 | 2001 | poloidal-plane angle |
| pumping slot | 500 x 100 mm, behind outer target | PDD4 | 2001 | |

### PFU (for the cutaway)
| quantity | value | source | era | note |
|---|---|---|---|---|
| PFUs per outer target per cassette | 22 (two half-targets of 11) | EZA s6; SEK14 s5 | current W | |
| PFUs per inner target per cassette | NOT FOUND (16 is widely repeated; I could not source it) | | | 2001: 21 inner, 27 outer, 23 mm wide (PDD4, superseded) |
| monoblocks per PFU, outer | 145 (full-length prototype) | EZA s14 | prototype | |
| monoblocks per PFU, inner | 138 if the F4E 1104 blocks are 8 PFUs: DERIVED, unconfirmed | F4E + news summary | prototype | |
| monoblock | ~28 (toroidal) x 26 (radial height) x 12 mm (along tube) | HIR25 s5; EZA | current | "28x28x12" in EZA s6 and S65-type mockups: height conflicts 26 vs 28; axis assignment is my reading |
| W above the tube | 6 mm (calc. assumption, Gunn 2014 https://conferences.iaea.org/event/46/contributions/8283/attachments/3736/4509/FIP_1-2.pdf); 7.7 mm (CFC-era OVT prototype, SEK14) | | | suggest draw 7 mm, flag |
| gap between blocks | 0.4 +/-0.1 mm (toroidal per HIR25; FUK25 "adjacent blocks" 0.4 +0.1) ; 0.5 +/-0.2 poloidal | HIR25 s5 | current | HIR25's toroidal/poloidal wording |
| front bevel | ~0.5 mm toroidal chamfer | HIR25 s4 | current | |
| Cu interlayer | ~1 mm (1-2 mm), OFCu | S65; ITR10 | current | |
| CuCrZr tube OD / ID | 15 / 12 mm (wall 1.5) | S65; FUK25; SEK14 | current | 2001: 12 / 10 |
| swirl tape | copper; OD 11.9-11.95 mm; straight target part only | FUK25; HIR25 | current | |
| swirl tape thickness / twist ratio | 1 mm / 2 (model input, MOR); ratio 2 also PDD4 for 10 mm bore | MOR; PDD4 | not confirmed current | commonly 0.8 mm: NOT SOURCED |
| water velocity | 10 m/s | EZA s19 (test condition); PDD4 | test/2001 | 70 C, 4 MPa |
| target height | full-scale PFU ~1.4 m; IVT ~1.5 m component; bend radius 630 mm in upper baffle | EZA; F4E | prototype | straight-part length NOT FOUND (2001: swirl tape over ~500 mm) |
| target tilt | no degree value found for current W targets (toroidal tilt ~0.5 deg is from memory, not recorded) | | | see inclination 35.5/24.5 deg |

## Geometry for drawing

All from PDD1 Fig 1.2.1-5 (2001), extracted from the PDF vector paths; scale 16.1 pt/m (R), ~17.4 pt/m (Z); tag `photo/vector`, error about +/-0.05 m. Current wall differs in detail (shaped panels, 18 rows).

Active separatrix, closed part (ordered, starts inboard midplane going down), then legs:
```json
{"evidence":"vector PDD1 Fig1.2.1-5, 2001, +/-0.05 m",
"axis":[6.41,0.52],"xpoint_lower":[5.07,-3.37],"xpoint_upper_inactive":[4.73,4.63],
"separatrix":[[4.19,0.41],[4.23,0.19],[4.23,-0.07],[4.26,-0.37],[4.29,-0.62],[4.35,-0.92],[4.41,-1.27],[4.49,-1.6],[4.62,-2.1],[4.81,-2.72],[5.07,-3.37],[5.59,-3.14],[6.11,-2.87],[6.47,-2.65],[6.84,-2.38],[7.16,-2.06],[7.39,-1.81],[7.59,-1.49],[7.78,-1.21],[7.9,-0.92],[8.0,-0.59],[8.11,-0.31],[8.16,0.01],[8.19,0.3],[8.19,0.61],[8.17,0.96],[8.11,1.28],[8.0,1.61],[7.9,1.92],[7.72,2.27],[7.55,2.54],[7.27,2.92],[6.95,3.25],[6.57,3.57],[6.11,3.82],[5.69,3.98],[5.02,3.93],[4.67,3.57],[4.44,3.01],[4.31,2.49],[4.24,2.02],[4.19,1.64],[4.19,1.28],[4.19,0.95],[4.19,0.68]],
"leg_inner":[[5.07,-3.37],[4.74,-3.49],[4.50,-3.60],[4.32,-3.71],[4.17,-3.77]],
"leg_outer":[[5.07,-3.37],[5.23,-3.77],[5.43,-4.09],[5.55,-4.45]]}
```
First-wall facet polyline (inboard baffle end -> up -> over -> down outboard to lower end):
```json
{"evidence":"vector PDD1 Fig1.2.1-5, 2001, +/-0.05 m",
"first_wall":[[4.23,-2.56],[4.36,-2.50],[4.36,-2.42],[4.05,-1.29],[4.05,3.41],[4.09,3.62],[4.48,4.34],[4.69,4.52],[4.93,4.63],[5.46,4.63],[5.76,4.52],[6.70,3.82],[7.14,3.44],[7.52,2.99],[7.85,2.49],[8.13,1.93],[8.31,1.36],[8.41,0.84],[8.41,0.32],[8.31,-0.22],[8.13,-0.71],[7.78,-1.58],[7.68,-1.76],[6.41,-3.03],[6.38,-3.12],[6.43,-3.19]]}
```
Divertor plasma-facing outline:
```json
{"evidence":"vector PDD1 Fig1.2.1-5, 2001, +/-0.05 m; split into parts is my reading of shape",
"inner_target":[[3.95,-2.53],[4.06,-2.56],[4.30,-2.67],[4.45,-2.85],[4.48,-3.10],[4.40,-3.34],[4.24,-3.58],[4.09,-3.86],[4.33,-4.11]],
"dome":[[4.45,-4.07],[4.48,-3.86],[4.52,-3.69],[4.55,-3.66],[4.76,-3.62],[4.97,-3.66],[5.15,-3.75],[5.28,-3.93],[5.15,-4.18],[5.04,-4.38],[5.07,-4.45],[5.57,-4.60]],
"outer_target":[[5.57,-4.60],[5.57,-3.89],[5.60,-3.62],[5.74,-3.41],[5.95,-3.26],[6.21,-3.19],[6.44,-3.23],[6.55,-3.26]],
"cassette_body":"NOT FOUND as points; trace PDD4 Fig 2.4-1a: fills between these surfaces and the vessel with a 70 mm gap under it"}
```
Blanket rows (model assumption, not data): divide first_wall into 6 inboard (straight part Z -1.29 to 3.41 and lower kink), 4 top, 8 outboard segments of ~0.85-1.24 m. Current per-row corner points: NOT FOUND.
PFU cross-section:
```json
{"evidence":"mm; HIR25, S65, FUK25; armour thickness uncertain",
"block_toroidal":28,"block_radial":26,"block_axial":12,"tube_od":15,"tube_id":12,"cu_interlayer":1.0,"w_above_interlayer":7,"tape_width":11.9,"tape_thickness":1.0,"tape_pitch_180deg":24,"gap":0.4,"front_bevel":0.5}
```
(tape_pitch = twist ratio 2 x 12 mm ID.)

## Attachments
| part | connects to | how | source |
|---|---|---|---|
| shield block | vacuum vessel | four flexible axial supports (Ti-6Al-4V cartridge, M45 Inconel 718 bolt, 650 kN preload) | WBL, RAF12, PDD3 2.3.4.1 |
| shield block | vessel | keys: inboard inter-modular/poloidal+toroidal keys, outboard stub keys concentric with supports | RAF12, PDD3 |
| shield block | vessel | two CuCrZr electrical straps (12.8 cm2), M20 bolt | PDD3 2.3.4.3 |
| shield block | cooling manifold on VV | central coaxial or twin pipe connector, 48.6 mm OD branches | PDD3 |
| first-wall panel | shield block | central beam/bolt at the back, front access holes | PDD3 (2001 option B); WBL "detachable" |
| PFU | steel support structure | support legs on PFU held by NiAl bronze pins in structure plugs; tube welded via 316L pipes (Alloy 625 transition) | FUK25, HIR25 |
| targets, dome | cassette body | mounted and coolant-welded on the body (ex-vessel) | PDD4, HIR25 |
| cassette | toroidal rails on VV | inner and outer attachments ("nose"/knuckle names not found), pre-loaded on the rails, custom-machined rail pads | PDD4 Fig 2.4-1a, HIR25 |
| cassette | ports | cooling pipes welded to radial pipes at each divertor port | PDD4 |

## Take-apart
- Blanket module: first-wall panel (W armour, CuCrZr sink, cooling tubes, steel back plate, central attachment) -> shield block (slits, holes) -> 4 flexible supports, keys, 2 straps, pipe connectors. Order inside vessel: supports and manifolds first, then shield block bolted, then first-wall panel (order inferred from "detachable" design, PDD3; no step list found).
- Divertor cassette: build = cassette body, then IVT, OVT, dome mounted on it with diagnostics at an integration site, factory test (HIR25 abstract). Contract: 2 prototypes, 33 standard, 21 non-standard, 4 spares; first integration 2027 Q1, installation from 2032 Q2 (HIR25). Vessel installation = enter via a lower port radially, move toroidally, lock and pre-load on rails, weld pipes. Exact order of the three targets on the body: NOT FOUND.
- PFU: monoblocks with Cu interlayer -> brazed/HRP-bonded on CuCrZr tube -> swirl tape inserted in straight part -> bent upper baffle -> end pipes welded (EZA s13, FUK25).

## Conflicts and gaps
- Conflicts: cassette mass 8.2 / 10 / 10.6 t; monoblock radial size 26 / 28; IC band 35-65 / 40-55 / 44-55 MHz; water 70 C vs 100 C (older); volume 831 / 837 m3.
- Geometry is 2001. Nothing newer with coordinates was found.
- NOT FOUND: current toroidal module count per row and row corner points; cassette-body outline points; inner-target PFU count; confirmed inner monoblock count; current swirl tape thickness/twist; straight-part height and tilt angles; IC, EC port numbers, TBM port numbers, cryopump port numbers (some exist as unverified search leads); gyrotron installed count; NB injector dimensions; plasma glow colour; DMS full layout.
