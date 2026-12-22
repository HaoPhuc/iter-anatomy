# Research brief (shared by all research agents)

Goal: sourced numbers for a 3D study model of ITER in metres, machine axis = Z, origin at the machine centre
(plasma midplane near Z = +0.5 m in the ITER frame; say which frame a coordinate uses).

## Where to read
1. Local copies of public documents (PDF + `pdftotext -layout` .txt beside each) in
   `C:\Users\huynh\AppData\Local\Temp\claude\s\646466167000\scratchpad\src` (still downloading for a few minutes):
   - `EBH_6.1v2` ITER Engineering Basis Handbook vol. 2 ch. 6.1 "Magnet systems" (ITER Organization, Aug 2026) - CURRENT design, best source.
     URL https://www.iter.org/sites/default/files/media/2026-08/ch6.1_vol2_fully_assembled_emi_2.pdf (CC BY-NC-ND 3.0 IGO: cite numbers, never copy figures)
   - `EBH_7.1`, `EBH_v1_ch4` handbook chapters. URLs https://www.iter.org/sites/default/files/media/2026-05/ch7.1_combined_files.pdf and
     https://www.iter.org/sites/default/files/media/2026-01/vol.1_ch.04_role_and_distinctive_feature_dv4qgd_v2_0.pdf
   - `PDD_*` ITER Final Design Report 2001 plant description (18 TF coils, same scale, but OLD: 421 blanket modules etc.).
     URL base https://www.fusion.qst.go.jp/ITER/FDR/PDD/ (see PDD_index.html for file names)
2. Current iter.org pages: curl gets 403. Read them in Chrome (`mcp__claude-in-chrome__*`, load by ToolSearch): open YOUR OWN tab with
   navigate newTab:true, read with get_page_text, close it when done. Never use other tabs. Pages: iter.org/machine/magnets, /vacuum-vessel, /blanket,
   /divertor, /cryostat, and the "supporting systems" pages.
3. WebSearch (mode standard) then curl for fusionforenergy.europa.eu, usiter.org, arXiv, OSTI, IAEA, EUROfusion preprints, open-access papers.

## Rules
- Record only what you read on an opened page or PDF. Search summaries are leads, not sources. Never fill a gap from memory.
- For every number: value, unit, what it includes, source URL + page/table/figure number + date, design era (2001 FDR / current / 2024 baseline).
- Current value wins; where sources conflict list both. Use 2001 values for shape only where nothing newer is public, and say so.
- Reading a coordinate off a figure is allowed: tag it `photo`, give the figure, scale used and error.
- Not found = write "NOT FOUND" (it will show as "Awaiting owner data").
- Do not download copyrighted images into the repo. Put scratch files in the scratchpad, never in the repo.
- Do not start subagents. Do not touch other folders. No commits. Keep each command under ~90 s; time-box to roughly 40 tool calls.
- Write facts in your own words; keep quotes under 15 words.

## Output: one markdown file, as compact tables
1. `## Sources` id, title, who, URL, date, what it gives.
2. `## Facts` grouped by part: quantity | value | source id + page/table | era | note.
3. `## Geometry for drawing` R,Z polygons / centres / sections / angles as plain JSON code blocks, each with its evidence tag.
4. `## Attachments` how each part connects to neighbours, with source.
5. `## Take-apart` real sub-parts and documented assembly order, with source.
6. `## Conflicts and gaps`.
Finish with a reply of at most 150 words: file path, the five most important findings, the gaps.
