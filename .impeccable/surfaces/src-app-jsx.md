---
version: 1
slug: "src-app-jsx"
primary_target: "src/App.jsx"
related_targets: []
---

# Portfolio (single page, Experience mode)

Scope: the whole portfolio site. Visitor mode: Experience (the work leads; the interface recedes). Audience: hiring managers/engineers and freelance clients. Action: open the ContechDC live demo or a live project, then contact or open the CV. Proof: real repos, live deployments, and a public ContechDC demo with three role accounts on invented data. Constraints: React + Vite + Tailwind, Vercel, English-first, light/dark kept, no invented claims, exactly five projects (ContechDC, Elharafesh BookStore, Movie App, DermaScan, Dashboard).

Owner request (2026-12-03, unattended): "make it professional, redesign it", show only those five projects, make ContechDC openable online with all three accounts. Read as the safer register: the familiar, professional end, executed at full craft. Chosen without a decision round because the owner was away for five hours; recorded as an assumption.

Build decisions after the finish review (2026-12-03):
- The facts column holds one primary button bound to the selected role tab, plus direct one-click links for the other two roles, so every role is one click from the first screen.
- Case rows are not numbered (the craft floor refuses section numbers that carry no information) and keep one consistent layout, capture left, copy right.
- Below 1024px the ContechDC name and summary come before the role tabs and the frame.

Owner request (2026-12-30), which overrides the five-project scope and the ContechDC-first order below: exactly four projects, in order, Elharafesh Bookstore, ContechDC, DermaScan, Code News. Elharafesh takes the lead stage and the lifted frame; ContechDC follows with its role tabs and demo.

Unresolved: Arabic/RTL version; CV stays on the Drive link; the "Open to work" status pill is carried over from the previous build and awaits the owner's confirmation.

## Direction contract

THESIS: A working developer's case-study index where the lead project is usable, not pictured: ContechDC opens in three roles from the first screen. It refuses the drawing-set costume and the hero-plus-card-grid template; projects are full-width case rows with real captures.
OWN-WORLD: Cool paper ground (#f4f5f2) and graphite ink, one committed accent, deep site green (#0d6b4f; mint #45d19a on the graphite dark theme), hairline rules, 10px-radius browser frames with a quiet chrome bar holding the real URL, no shadows except the single lifted browser frame. Schibsted Grotesk for everything, set large and tight for names and headings; JetBrains Mono only for URLs, usernames and the password.
STORY: The visitor learns who Joseph is in one line, sees ContechDC working and can sign in as Admin, Document Controller or Engineer in one click, scans four more shipped projects with live and source links, and ends at a contact block with email, WhatsApp, LinkedIn, GitHub and CV.
FIRST VIEWPORT: Desktop: slim top bar (wordmark left; Work, About, Contact, theme, CV right). Below, one band: name at display size with role and a one-sentence positioning line, Contact and CV actions. Then the featured ContechDC stage spanning the width: a large browser frame (8 of 12 columns) showing the role selected in a three-tab switcher, beside a facts column with what it is, a sign-in button for the selected role as the primary action with one-click links for the other two roles, and the stack. The stage's top edge is visible inside 900px.
FORM: Case-study index (safer register, own grounded candidate 1 of 3; canon against brittanychiang.com, leerob.com, rauno.me). seed:4c3b76c554566d16
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
