STUDYLAB 11 v2.0 (Full Academic Year — HK1 + HK2 + Cả năm). Pure offline classic JS scripts wrapped in IIFE, no bundler required.
Subject IDs: math, physics, chemistry, english, biology, informatics.
Shared interface:
- HK1 modules live in src/data/<id>.js (preserved intact, defaultSem = 1).
- HK2 modules live in src/data/<id>2.js and call register('<id>', lessons, questions, 2).
- Extra Graph Algorithms (8 algorithms, lab === 'graph') receive sem = 0, extra = true and are accessible from all semesters via #algo.
- Labs live in src/labs/<id>.js and src/labs/<id>2.js calling lab('<id>', 'labKey', 'Vietnamese title', (el)=>{...; optional cleanup}, sem).
- Build order in build.js uses .sort() so HK1 scripts always load before HK2 scripts.
- localStorage.study11 uses versioned schema (ver: 2) via migrateDB(); never reset or break old lesson/question keys.
- Run node build.js, node tests/check.js, node tests/ui.js, node tests/flows.js after edits. Keep Vietnamese titles on Cambria/Noto Serif/Times New Roman (avoid standalone Georgia). Keep responsive within 390px and zero console/page errors.
