---
name: Joseph Reda Rizk Portfolio
description: A numbered construction drawing set where every project is a sheet with its own title block.
colors:
  ink: "#101418"
  ink-2: "#3b464d"
  sheet: "#f4f6f4"
  desk: "#dfe3e1"
  redline: "#b32914"
  on-red: "#ffffff"
  ink-dark: "#e6ebee"
  ink-2-dark: "#a3aeb5"
  sheet-dark: "#0f1317"
  desk-dark: "#090b0d"
  redline-dark: "#ff6a4d"
  on-red-dark: "#0f1317"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(4rem, 6.4vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.88
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.4rem, 8vw, 3.4rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0.005em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.55rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.1em"
  mono:
    fontFamily: "Red Hat Mono, ui-monospace, monospace"
    fontSize: "0.8rem"
    fontWeight: 400
rounded:
  none: "0px"
spacing:
  xs: "0.4rem"
  sm: "0.75rem"
  md: "1.25rem"
  lg: "2rem"
  zone: "1.35rem"
  rail: "15rem"
components:
  button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.45rem 0.85rem"
  button-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
  button-primary:
    backgroundColor: "{colors.redline}"
    textColor: "{colors.on-red}"
    rounded: "{rounded.none}"
    padding: "0.45rem 0.85rem"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
  sheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1.35rem"
  view-tab:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    size: "2.25rem"
  view-tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
---

# Design System: Joseph Reda Rizk Portfolio

## Overview

**Creative North Star: "The Numbered Drawing Set"**

The portfolio is a set of plotted construction sheets. Light mode is ink on cool bond paper under office light; dark mode is graphite on model space on a screen. Every project is its own sheet inside a 1px frame, with a ruled title block at the foot (project, scale = stack, rev, status, sheet number). One datum rail on the left carries the sheet index. The interface recedes so the project views lead.

The system is linework, not surface. Lines are 1px ink or a 22% ink hairline. There are no radii, no shadows, no fills except paper, desk and a single redline accent. Lettering is Barlow Condensed uppercase, like drawing annotation; text is Barlow; a mono appears only for sheet numbers, dates and codes.

**Key Characteristics:**
- Sheets with an outer 1.5px frame and an inner 1px frame; the wide-screen sheet carries grid reference letters and numbers in its margin zone.
- Redline is the only accent: active sheet tick, primary action, revision clouds and triangles, hover and link emphasis.
- Square corners everywhere; hierarchy comes from rules, caps and size, not depth.
- Light and dark are both first-class, swapped by the `.dark` class.

## Colors

Cool paper and ink, with a single plotter-red revision mark.

### Primary
- **Redline** (light #b32914, dark #ff6a4d): the only accent. Active rail tick and section number, primary button fill, revision clouds and numbered triangles, focus ring, text selection, hover colour on links, link colour for "used on" references.

### Neutral
- **Ink** (light #101418, dark #e6ebee): text, frames, rules, button borders, inverted hover fill.
- **Ink 2** (light #3b464d, dark #a3aeb5): secondary text, labels, inactive nav, grid letters.
- **Sheet** (light #f4f6f4, dark #0f1317): the sheet surface and the text colour on inverted ink fills.
- **Desk** (light #dfe3e1, dark #090b0d): the page behind the sheets, the rail, topbar and image placeholders.
- **Hairline** (ink at 22% alpha): secondary rules, margin-zone dividers, list row separators.
- **On Red** (light #ffffff, dark #0f1317): text on a redline fill.

### Named Rules
**The One Redline Rule.** Redline marks revisions and the current location, and the one primary action per block. It is never decorative fill or a second brand colour.
**The Paper-Only Rule.** Surfaces are Sheet or Desk. Tints appear only as redline at 7 to 9% for row and note hover.

## Typography

**Display Font:** Barlow Condensed (with Arial Narrow, sans-serif), 500/600/700
**Body Font:** Barlow (with system-ui, sans-serif), 400/500/600
**Label/Mono Font:** Red Hat Mono (with ui-monospace), 400/500, tabular numerals

**Character:** Condensed uppercase drawing lettering over a plain humanist text face. The mono reads as a stamped sheet number.

### Hierarchy
- **Display** (700, clamp(4rem, 6.4vw, 6rem), 0.88): the name on the cover sheet only.
- **Headline** (700, clamp(2.4rem, 8vw, 3.4rem), 0.95): project names (up to 3rem) and table sheet headings.
- **Title** (700, 1.55rem, 1): title block project name and rail name. Group headings at 1.35rem, register row heads at 1.2rem (600).
- **Body** (400, 1.0625rem, 1.6): summaries and intros, 60 to 62ch; note rows 0.95rem; captions 0.875rem in Ink 2.
- **Label** (600, 0.75 to 1rem, 0.04 to 0.1em, uppercase): title block labels, table heads, buttons (1rem, 0.06em), rail links (1.02rem, 0.05em).
- **Mono** (400/500, 0.66 to 0.8rem): sheet numbers, revision numbers inside triangles, register codes.

### Named Rules
**The Drawing Lettering Rule.** Uppercase condensed is for labels, headings, buttons and navigation. Running text is Barlow in sentence case.
**The Stamped Number Rule.** Mono only for numbers and codes, never for prose.

## Layout

A fixed 15rem datum rail on the left from 1024px up; the sheets stack in a column to its right with 1.25rem padding and gap (0.5rem on mobile, 1rem from 640px). Below 1024px the rail becomes a sticky topbar with a horizontally scrolling index. Wide sheets are at least a viewport tall, with a 1.35rem margin zone carrying reference letters (top and bottom) and numbers (sides).

Sheet bodies are two columns on wide screens: cover is text and key plan (1fr, 1.02fr); project sheets are views and a 22rem notes column; contact is an 18rem portrait and rows. Table sheets are a registers list that collapses to stacked rows on mobile and becomes a real table at 1024px; the skills schedule is two columns from 768px. The title block is a 6-column grid on mobile and 12 on wide, with the action cells at the foot. On mobile the cover actions sit under the role, above the about text, and are hidden on wide screens where the title block carries them.

Spacing is a loose rem rhythm: 0.4, 0.75, 1.25, 2, 2.25rem for padding; 1.5 to 2.5rem for gaps between body columns.

## Elevation & Depth

Flat. Depth is conveyed by frames (1.5px outer, 1px inner), ruled cells and inverted fills on hover. There are no box shadows. The only layered element is the enlarged-view dialog, a framed sheet over a desk-coloured backdrop at 82% opacity with a 4px blur.

### Named Rules
**The Flat Sheet Rule.** Nothing floats. A new surface gets a rule or a frame, not a shadow.

## Shapes

Zero radius everywhere. Rectangles, 1px ink borders, 16:10 view frames, a 900:1056 portrait. The only non-rectilinear forms are drawing marks: the scalloped revision cloud (redline, 1.7px, round caps) and the numbered revision triangle (sheet fill, redline 1.5px stroke). Clouds draw themselves once when a sheet enters view (1100ms), and are static under reduced motion.

## Components

### Buttons
- **Shape:** square, 1px ink border, uppercase condensed label with a small trailing arrow icon.
- **Primary:** redline fill, On Red text, 0.45rem 0.85rem padding.
- **Hover / Focus:** fill inverts to ink with sheet text (200ms); the arrow nudges 2px up-right. Focus is a 2px redline outline with 2px offset.
- **Secondary:** transparent with ink border; same hover.

### Sheet and Title Block
- Sheet: Sheet-colour surface, 1.5px ink frame, inner 1px frame. Title block: ruled grid at the foot with Label caption above each Body-size value; Title-size project name; actions in the last cell.

### Datum Rail / Topbar
- Rail links: condensed uppercase with a mono number. Hover grows a 1rem ink tick at the right; the current sheet shows a 1.5rem 2px redline tick and a redline number. Topbar: current link is redline with a 2px redline underline.

### Key Plan
- One large and three small 16:10 thumbnails, 1px ink frame, caption with redline mono sheet number. Hover draws a 2px redline outline at 3px offset and scales the image 1.03.

### View Tabs and Notes
- Square 2.25rem tabs lettered A, B, C; selected is ink-filled. Notes are ruled rows with a redline triangle number; hover or focus tints redline 9% and highlights the matching cloud (others dim to 25%).

### Register
- Ruled rows, uppercase condensed row heads, mono codes, semibold underlined links; row hover tints redline 7%.

### Enlarge Dialog
- Native dialog up to 1700px wide, framed like a sheet, with a ruled bar and a scrollable full-size image.

### Theme Toggle
- Bordered condensed label button, inverts on hover; pinned to the foot of the rail on wide screens.

## Do's and Don'ts

### Do:
- **Do** use 1px ink rules and the 22% hairline to separate everything; keep corners square.
- **Do** reserve redline for revisions, the current location, and the primary action.
- **Do** set labels, headings, buttons and nav in Barlow Condensed uppercase; set prose in Barlow.
- **Do** keep every value in both themes: define new colours as paired light and dark variables.
- **Do** give interactive elements a visible 2px redline focus ring.
- **Do** keep motion short (200 to 280ms state changes) and degrade to static under reduced motion.

### Don't:
- **Don't** add shadows, radii or gradient fills.
- **Don't** introduce a second accent hue.
- **Don't** use the mono for prose or for headings.
- **Don't** fall back to a hero plus card grid or skills icon tiles; new content is a sheet or a row in a register.
- **Don't** hardcode colours; use the sheet variables so dark mode follows.
