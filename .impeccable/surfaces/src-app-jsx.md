---
version: 1
slug: "src-app-jsx"
primary_target: "src/App.jsx"
related_targets: []
---

# Portfolio (single page, Experience mode)

Scope: the whole portfolio site. Visitor mode: Experience (the work leads; the interface recedes). Audience: hiring managers/engineers and freelance clients. Action: open a live project, then contact or open the CV. Proof: real repos and live deployments; screenshots captured from the running apps. Constraints: React + Vite + Tailwind, Vercel, English-first, light/dark kept, no invented claims.

Unresolved: Arabic/RTL version (open decision); real CV link stays on the Drive link.

## Direction contract

THESIS: The portfolio is a numbered construction drawing set; every project is a sheet with its own title block. It refuses the hero + card grid + skills-icon-tiles developer template.
OWN-WORLD: Plotted linework (ink on cool paper, graphite on model-space dark), 1px sheet frame with grid reference letters and numbers on the margins, a title block with ruled fields (project, scale = stack, rev, status, sheet), revision-cloud redline as the only accent colour, one datum rail on the left carrying the sheet index. Barlow Condensed uppercase for drawing lettering, Barlow for text, a mono only for sheet numbers, dates and codes.
STORY: The visitor sees who Joseph is and that the first sheet is a real working system for a construction company, scans the sheet index to the other projects, and ends at the contact sheet with email, WhatsApp, LinkedIn, GitHub and CV. They believe he ships complete systems and contact him.
FIRST VIEWPORT: Desktop: left datum rail (sheet index, active sheet marked by a redline tick); in the sheet frame, the name and role set large in drawing lettering at left with the about text, a key plan of four lead-project thumbnails at right (ContechDC largest, each linking to its sheet), and the title block anchored at the foot holding project, scale/stack, rev, status Open to work, sheet 00/08 and the primary actions (contact, CV, GitHub). Margin grid letters A-F across the top and 1-4 down the side. On mobile the primary actions sit under the role, above the about text. (Changed during the build after review: the key plan replaced a single large ContechDC view.)
FORM: Engineering drawing sheet, position 3 of 7 on the grounded list, the assigned direction. seed:4c3b76c554566d16
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
