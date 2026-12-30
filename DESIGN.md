---
name: Joseph Reda Rizk Portfolio
description: A working developer's case-study index on cool paper, where the lead project opens in a browser frame and can be tried, not only looked at.
colors:
  ground: "#f4f5f2"
  surface: "#ffffff"
  bar: "#eceeea"
  ink: "#14181d"
  ink-2: "#4a525b"
  rule: "rgba(20, 24, 29, 0.13)"
  rule-strong: "rgba(20, 24, 29, 0.28)"
  accent: "#0d6b4f"
  accent-hover: "#0a5840"
  on-accent: "#ffffff"
  accent-soft: "#dfeee7"
  ground-dark: "#0f1214"
  surface-dark: "#171b1e"
  bar-dark: "#1d2226"
  ink-dark: "#e8ecea"
  ink-2-dark: "#a4adb0"
  rule-dark: "rgba(232, 236, 234, 0.12)"
  rule-strong-dark: "rgba(232, 236, 234, 0.3)"
  accent-dark: "#45d19a"
  accent-hover-dark: "#6adcae"
  on-accent-dark: "#0b1a13"
  accent-soft-dark: "rgba(69, 209, 154, 0.14)"
typography:
  display:
    fontFamily: "Schibsted Grotesk Variable, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 6.2vw, 5.4rem)"
    fontWeight: 720
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Schibsted Grotesk Variable, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title-lg:
    fontFamily: "Schibsted Grotesk Variable, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 2.6rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Schibsted Grotesk Variable, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 1.9rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Schibsted Grotesk Variable, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.15rem, 1.6vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Schibsted Grotesk Variable, Segoe UI, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Schibsted Grotesk Variable, Segoe UI, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 650
    letterSpacing: "-0.005em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Mono, monospace"
    fontSize: "0.86em"
    fontWeight: 400
    letterSpacing: "0em"
rounded:
  url: "6px"
  nav: "7px"
  tab: "8px"
  control: "9px"
  frame: "11px"
  panel: "12px"
  pill: "999px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 2.5rem)"
  container: "1240px"
  section: "clamp(3.5rem, 8vw, 6rem)"
  case: "clamp(2rem, 4vw, 3rem)"
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1.25rem"
  xl: "2rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    padding: "0.65rem 1.15rem"
    height: "2.9rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.65rem 1.15rem"
    height: "2.9rem"
  button-quiet-sm:
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.4rem 0.85rem"
    height: "2.35rem"
  icon-button:
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    size: "2.35rem"
  role-tab:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.tab}"
    padding: "0.45rem 0.9rem"
  role-tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  browser-frame:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.frame}"
  browser-frame-bar:
    backgroundColor: "{colors.bar}"
    textColor: "{colors.ink-2}"
    height: "2.25rem"
    padding: "0 0.75rem"
  demo-box:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
    padding: "1.1rem"
  nav-link:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.nav}"
    padding: "0.4rem 0.7rem"
---

# Design System: Joseph Reda Rizk Portfolio

## Overview

**Creative North Star: "The Working Index"**

A calm, professional case-study index printed on cool paper in graphite ink, where the work is shown inside real browser windows and the lead project can be opened and used. The interface recedes: one neutral sans family, hairline rules, gentle 9 to 12px corners, and a single committed site-green accent reserved for the actions that matter. Nothing is costumed; the screenshots carry the colour and texture of each project, and the page around them stays quiet.

Density is comfortable and editorial rather than dashboard-tight. Names and headings are set large and tight; prose stays at a readable 1.0625rem on 1.6 leading with measures capped near 34 to 66 characters. Depth is almost entirely flat: rules and tonal steps (ground, surface, chrome bar) separate things, and exactly one browser frame per page is lifted off the paper.

Every value exists as a light and dark pair. Light is cool paper and graphite with deep site green; dark is a graphite ground with a mint accent. The world replaced an earlier construction drawing-set costume (condensed type, redline accent, square corners); none of that vocabulary carries forward.

**Key Characteristics:**
- Cool paper ground, white surfaces, graphite ink, one site-green accent.
- Schibsted Grotesk for all text; JetBrains Mono only for literal machine strings.
- Real captures inside quiet browser frames with the true URL in the chrome bar.
- Flat by default; one lifted lead frame.
- Hairline rules as the main structural device.
- Paired light and dark themes from the same token names.

## Colors

A restrained cool-neutral palette with one saturated, committed accent; colour comes from the project captures, not from the chrome.

### Primary
- **Site Green** (accent; mint in dark): the primary button, the link hover colour, the contact email underline, text selection, focus rings, the status dot and the square bullets of build lists. It is the only chromatic colour the interface itself uses.
- **Deep Site Green** (accent-hover): hover state of the primary button only.
- **Green Wash** (accent-soft): the tinted background of a small status pill; never a section or card fill.

### Neutral
- **Cool Paper** (ground): the page background and the translucent sticky header.
- **White Surface** (surface): browser frames, the demo panel, the role tablist track and the URL pill.
- **Chrome Grey** (bar): browser frame chrome bar and the empty image well behind captures.
- **Graphite Ink** (ink): headings, body text, the selected role tab fill and the wordmark tile.
- **Slate** (ink-2): secondary text (summaries, ledes, meta lines, years, nav links, footer).
- **Hairline** (rule): section dividers, list row rules, panel borders, frame chrome divider.
- **Strong Hairline** (rule-strong): browser frame borders, quiet button and icon button borders, link underline colour at rest.

### Named Rules
**The One Green Rule.** Site green is the only chromatic colour the interface uses, and it marks action or state: the primary button, hover, focus, selection. There is no second accent, and green never fills a section.

**The Paired Theme Rule.** Every colour is defined once for light and once for dark under the same token name; components read the token, never a theme-specific literal.

## Typography

**Display Font:** Schibsted Grotesk Variable (with Segoe UI, system-ui)
**Body Font:** Schibsted Grotesk Variable
**Label/Mono Font:** JetBrains Mono (with ui-monospace, Cascadia Mono)

**Character:** One sturdy, contemporary grotesk does all the speaking, set large and tight for names and headings, open and plain for reading. The mono appears only where the text is literally something a machine reads.

### Hierarchy
- **Display** (720, clamp 2.75 to 5.4rem, 0.95, -0.035em, balanced): the owner's name in the intro band only.
- **Headline** (700, clamp 2 to 3rem, 1.05, -0.03em): section titles (More work, About, the contact question).
- **Title Large** (700, clamp 2 to 2.6rem, 1.1, -0.02em): the names of the two leading projects.
- **Title** (700, clamp 1.5 to 1.9rem, 1.1, -0.02em): case row project names.
- **Lead** (400, clamp 1.15 to 1.3rem, 1.45, max 34ch): the one-sentence positioning line.
- **Body** (400, 1.0625rem, 1.6): all prose; about text capped at 66ch, contact text at 52ch.
- **Label** (650, 0.95rem, -0.005em): minor headings such as "What I built" and skill group names. Sentence case, never uppercase.
- **Mono** (400, 0.86em of context): URLs in frame bars, demo usernames and the demo password.

### Named Rules
**The Literal Mono Rule.** JetBrains Mono is for strings a visitor might type or a browser would show: URLs, usernames, passwords. Never for labels, dates, headings or decoration.

**The Tight Large Rule.** Tracking tightens as size grows (-0.035em at display, -0.03em at headline, -0.02em at title); body and labels stay near zero.

## Layout

A single centred column (max 1240px) with a fluid gutter (clamp 1.25 to 2.5rem). Composition uses asymmetric two-column grids on 12ths, collapsing to one column below the breakpoint:
- Intro band: 7/5 split from 1024px, bottom-aligned (name left, positioning line and actions right).
- Lead and featured stages (Elharafesh, then ContechDC): 8/4 split from 1024px, frame left spanning both rows, project name and demo panel right. Below 1024px the name and summary come before the tabs and the frame.
- Case rows: 7/5 split from 900px, capture left, copy right, vertically centred; every row keeps the same orientation.
- About: 4/8 split from 900px (portrait, then text and skills). Skills run 2 columns, 4 from 1100px.
- Contact: 7/5 split from 900px, bottom-aligned.

Sections are separated by a 1px rule that spans the content column but not the gutters, with section padding of clamp 3.5 to 6rem. Case rows are separated by a rule between rows and padded clamp 2 to 3rem. Small spacing steps run 0.25, 0.5, 0.75, 1.25 and 2rem. The sticky header is 4rem tall; anchor scrolling is offset by 5rem. Below 640px the wordmark name hides (the tile remains) and the role tabs become an equal three-column grid with short labels.

## Elevation & Depth

The system is flat. Depth comes from tonal steps (cool paper ground, white surface, grey chrome bar) and hairline rules. The sticky header uses a translucent ground with a saturate-and-blur backdrop rather than a shadow. Exactly one shadow exists: the lift under the lead browser frame. Case row captures respond to hover by rising 4px and darkening their border, not by gaining a shadow.

### Shadow Vocabulary
- **Lead lift** (`box-shadow: 0 28px 56px -28px rgba(20, 24, 29, 0.32), 0 2px 8px rgba(20, 24, 29, 0.06)`; dark: `0 28px 56px -24px rgba(0, 0, 0, 0.7), 0 2px 8px rgba(0, 0, 0, 0.3)`): the single featured browser frame.

### Named Rules
**The One Lifted Frame Rule.** One browser frame per page carries the lift: the lead project. Every other surface sits flat on the paper.

## Shapes

Gently rounded, nested corners that grow with the size of the object: 6px for the URL pill inside the chrome bar and for focus rings, 7px for nav links and the wordmark tile, 8px for role tabs, 9px for buttons and icon buttons, 11px for browser frames and the tablist track, 12px for the demo panel and the portrait. Fully round (999px) only for the small status pill; build-list bullets are 0.45rem squares with 2px corners. Borders are always 1px hairlines; frames clip their captures with overflow hidden, and captures fill a fixed 1440 by 900 aspect ratio anchored to the top.

## Components

### Buttons
Plain, confident and compact; the arrow icon nudges up and right on hover.
- **Shape:** gently rounded (9px), min height 2.9rem, 1px border slot, weight 600.
- **Primary:** site green fill with on-accent text (0.65rem 1.15rem). Hover deepens the green. One primary per view region.
- **Quiet:** transparent with a strong hairline border and ink text; hover adds a 6% ink wash and darkens the border to slate.
- **Small:** 2.35rem tall, 0.4rem 0.85rem, 0.9rem text; used in the header (CV) and case rows (Live site).
- **Active:** presses down 1px. **Focus:** 2px site-green outline, 3px offset.
- **Icon button:** 2.35rem square, strong hairline border, 9px radius; the theme toggle.

### Text links
Underlined in strong hairline at rest (1px, 0.22em offset), weight 600; on hover the text turns site green and the underline takes the text colour. Trailing arrow or code icon marks external destinations.

### Role Tabs
A segmented tablist on a white track (11px, hairline border, 0.25rem inset). Tabs are 8px, slate text; the selected tab fills graphite with paper text. Arrow keys, Home and End move selection. Changing role crossfades the capture: the outgoing image blurs (8px) and scales to 1.02 while fading, over 460ms (scale 620ms) on the expo-out curve.

### Browser Frame (signature)
- **Corner Style:** 11px, 1px strong hairline border, clipped.
- **Chrome bar:** 2.25rem tall, grey bar fill, hairline divider below, holding a 6px white URL pill with a 12px lock icon and the real URL in mono.
- **View:** 1440 by 900 aspect, capture covers from the top.
- **Lead variant:** carries the lead lift. **Linked variant (case rows):** rises 4px on hover over 320ms and its border darkens to slate.

### Cards / Containers
The demo panel is the only boxed container: white surface, hairline border, 12px, 1.1rem padding, items on a 0.85rem gap. Everything else is separated by rules, not boxes.

### Lists
Build lists and skill lists are rows separated by top hairlines. Build list rows carry a small square site-green bullet; skill rows have none.

### Navigation
Sticky header on translucent ground with backdrop blur and a bottom hairline. Wordmark is a 2rem graphite tile with paper initials beside the name at weight 650. Section links are slate, 0.95rem weight 500, 7px hover wash in 6% ink. Right side holds the theme icon button and the small quiet CV button.

### Contact rows
A definition list of label (slate, 6.5rem column) and value (ink, weight 600, green on hover), rows bounded by hairlines top and bottom. The email above them is set at headline-adjacent size with a 2px site-green underline.

## Do's and Don'ts

### Do:
- **Do** show work as real captures inside the browser frame, with the actual URL in the chrome bar.
- **Do** keep the lift on one frame only: the lead project.
- **Do** separate sections and rows with 1px hairlines that stop at the gutters.
- **Do** define every colour as a light and dark pair and read it through the token.
- **Do** reserve site green for actions, hover, focus, selection and small markers.
- **Do** keep case rows in one consistent orientation, capture left and copy right.
- **Do** honour reduced motion: transitions drop to zero and smooth scrolling turns off.

### Don't:
- **Don't** add shadows to cards, buttons, case frames or the header.
- **Don't** introduce a second accent colour or fill sections with green.
- **Don't** use JetBrains Mono for anything other than URLs, usernames and passwords.
- **Don't** number case rows or sections; the order carries no information.
- **Don't** put small uppercase labels above headings.
- **Don't** bring back the drawing-set vocabulary: condensed display type, redline accent, square corners, sheet numbers.
- **Don't** use corners outside the 6 to 12px nested ramp, except the fully round status pill.
