---
name: Low Tide
description: Presence without pressure. Breathwork, meditation and gentle movement, online-first and rooted in Portugal.
colors:
  sand: "#F4EDE4"
  sand-dark: "#E8DDD0"
  stone: "#D9CFC4"
  warm-white: "#FDFAF7"
  deep: "#2A3A3B"
  deep-soft: "#3D5254"
  seafoam: "#7FA69A"
  mist: "#B9D4CE"
  sky: "#9BB5C0"
  terra: "#C4785A"
  terra-soft: "#D4967A"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(3.2rem, 8vw, 6rem)"
    fontWeight: 300
    lineHeight: 1.05
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 300
    lineHeight: 1.2
  title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.3
  pull-quote:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 300
    lineHeight: 1.5
  body:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 300
    lineHeight: 1.95
  label:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "0.65rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.24em"
  button:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.1em"
rounded:
  photo: "0.6rem"
  card: "1rem"
  card-lg: "1.2rem"
  pill: "2rem"
spacing:
  section: "7rem"
  section-mobile: "4.5rem"
  gutter: "2rem"
  gutter-mobile: "1.4rem"
  container: "1100px"
  container-narrow: "660px"
components:
  button-primary:
    backgroundColor: "{colors.terra}"
    textColor: "{colors.warm-white}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.9rem 2.2rem"
  button-primary-hover:
    backgroundColor: "{colors.terra-soft}"
    textColor: "{colors.warm-white}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.seafoam}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.9rem 2.2rem"
  button-secondary-hover:
    backgroundColor: "{colors.seafoam}"
    textColor: "{colors.warm-white}"
  button-light:
    backgroundColor: "{colors.warm-white}"
    textColor: "{colors.deep}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.9rem 2rem"
  card-session:
    backgroundColor: "{colors.warm-white}"
    textColor: "{colors.deep-soft}"
    rounded: "{rounded.card-lg}"
    padding: "2.8rem 2.2rem"
  card-resonates:
    backgroundColor: "{colors.warm-white}"
    textColor: "{colors.deep}"
    rounded: "{rounded.card}"
    padding: "2.4rem 1.8rem"
  card-experience:
    backgroundColor: "rgba(127, 166, 154, 0.1)"
    textColor: "{colors.mist}"
    rounded: "{rounded.card}"
    padding: "2rem 2.2rem"
---

# Design System: Low Tide

<!-- Documented from the live implementation (index.html, es/index.html) on 2026-12-07. Tokens describe what ships today; sections marked "Direction" record decisions the owner confirmed for future work that the code does not yet reflect. -->

## Overview

**Creative North Star: "The Receding Tide"**

Low Tide's visual system should feel like the shoreline at low water: space is revealed, not added. What matters becomes visible because everything else has pulled back. The page breathes in long, slow bands of colour (sand, warm white, a deep sea-teal) and moves at the pace of an exhale: generous section padding, short lines of text with deliberate pauses, and a light serif voice that never raises itself. Texture comes from real photography and from the type itself, not from ornament.

The incumbent execution is a single-page, centred, soft-coastal layout: a pale gradient hero with blurred colour circles, wave-shaped SVG dividers between bands, rounded cards, pill buttons and fade-up scroll reveals. The identity underneath it (Cormorant Garamond with DM Sans, the sand / teal / terracotta palette, first-person editorial copy and founder photography) is binding. The execution is not: the owner has opened layout, composition, spacing, colour distribution, hierarchy and graphic motifs to refinement, under the "independent editorial meets Portuguese coastal living" character.

Confirmed visual rejections: generic stock wellness imagery, artificial-looking visuals, video, unnecessary animation and aggressive conversion devices.

**Key Characteristics:**
- Light-weight serif display (Cormorant Garamond 300) over a light-weight sans body (DM Sans 300).
- Warm sand and warm-white grounds, a deep teal-navy band for contrast, terracotta as the single warm accent.
- Long vertical rhythm: 7rem section padding, centred narrow text columns, plenty of empty space.
- Soft geometry: pill buttons, rounded photos and cards, wave dividers.
- Authentic founder photography as the only imagery today.

## Colors

A sun-bleached coastal palette: warm sand neutrals, a deep sea-teal for weight, cool seafoam / mist / sky for water, and one warm terracotta accent.

### Primary
- **Sun-Warmed Terracotta** (terra): the single action and emphasis colour. Primary buttons, the nav CTA, section labels, the hero tagline, the pull-quote rule. Its warmth against cool water tones is the palette's signature.
- **Faded Terracotta** (terra-soft): the hover state of terracotta actions, and section labels on the deep band, where it is legible.

### Secondary
- **Seafoam** (seafoam): water and calm. Hero eyebrow, italic emphasis words in headings, secondary button outlines, list markers, card accent rules.
- **Morning Mist** (mist): the coolest tint. The top of the hero gradient, the start of the join gradient, italic titles on the deep band.
- **Atlantic Sky** (sky): blue-grey water. Hero circles, the middle of the join gradient, card accent rules.

### Neutral
- **Dry Sand** (sand): the default page ground.
- **Wet Sand** (sand-dark): the bottom of gradients and the "If this resonates" band.
- **Driftstone** (stone): hairline dividers (the credentials rule).
- **Shell White** (warm-white): alternate section ground (Philosophy, Sessions) and card surfaces; text on dark and coloured bands.
- **Deep Sea Teal** (deep): headings, primary text, the Experience band and the footer.
- **Shallow Sea Teal** (deep-soft): body copy and secondary text.

### Named Rules
**The One Warm Voice Rule.** Terracotta is the only warm accent and the only action colour. Every other colour is a ground or a water tone. A second accent dilutes the signal of where to act.

**The Legibility Before Atmosphere Rule.** Seafoam, sky, mist, terra-soft and translucent white are atmosphere colours. On light grounds they may colour shapes, rules and large display type, never body text, labels or button text. Measured today: seafoam on sand is 2.3:1, terracotta on warm-white 3.3:1, white text on the join gradient 1.4–2.6:1. Any text in these pairings must be darkened or re-grounded to reach WCAG 2.2 AA (4.5:1 for text, 3:1 for large text and UI boundaries). Translucent text (`rgba` alpha below about 0.7) on dark grounds is held to the same test.

## Typography

**Display Font:** Cormorant Garamond (with Georgia, serif)
**Body Font:** DM Sans (with system-ui, sans-serif)

**Character:** A high-contrast, literary Garamond at light weight carries the voice: calm, editorial, a little old-world. A quiet geometric sans does the work underneath and stays out of the way.

### Hierarchy
- **Display** (300, clamp(3.2rem, 8vw, 6rem), 1.05): the hero wordmark only, "Low *Tide*" over two lines, with the second word in italic.
- **Headline** (300, clamp(2rem, 4vw, 3rem), 1.2): section headings. The emphasised phrase is set in italic seafoam.
- **Title** (400, 1.5rem): card titles, the founder's name, Experience card titles (300 italic, mist).
- **Pull quote** (300 italic, 1.05–1.25rem, 1.5): pull quotes, stanzas, the closing line. Short, broken lines that read like verse.
- **Body** (300, 0.92–1rem, 1.9–1.95): all running copy. Kept in narrow columns (about 500–560px, roughly 60–70ch).
- **Label** (400, 0.65–0.78rem, 0.1–0.24em tracking, uppercase): section labels, eyebrow, nav links, buttons, footer links.

### Named Rules
**The Light Hand Rule.** Display and headline type stay at weight 300–400. Heavier serif weights break the exhale.

**The Verse Line Rule.** Emotional copy is set as short broken lines (stanzas, pull quotes), never justified paragraphs. The line break is part of the voice.

**The Small-Caps Floor Rule.** Uppercase tracked labels currently go as small as 0.65rem (about 10.4px) at weight 300–400. Labels that carry meaning must not go below 0.75rem (12px) and must pass contrast at that size.

## Layout

A single scrolling page of full-bleed horizontal bands that alternate grounds (sand, then warm-white, deep teal, a sand gradient, a water gradient, then the deep footer), separated by 60px SVG wave dividers. Content sits in a centred 1100px container, or 660px for the join section, with 2rem side gutters.

- **Rhythm:** 7rem vertical section padding (4.5rem on mobile). Headers are centred with 4–5rem below them.
- **Grids:** two-column 1:1 splits (Philosophy, Experience), a 2:3 split with a sticky portrait (About), three columns of session cards, four columns of "resonates" cards.
- **Breakpoints:** 1000px (cards stack, About goes single-column), 900px (two-column splits stack), 680px (nav collapses to the burger menu, buttons go full-width up to 280px), 380px (single-column cards).
- **Alignment:** mostly centred (hero, section headers, resonates, join, footer), left-aligned for long reading (Philosophy, About).

**Direction:** Layout and composition are open. The North Star asks for more asymmetry and editorial pacing (images and text in tension, varied band heights, deliberate empty space) rather than repeated centred stacks and equal card grids.

## Elevation & Depth

Today the system is flat: no `box-shadow` anywhere. Depth comes from tonal bands, translucent cards on the deep band (seafoam at 10% with an 18% border), a frosted sticky nav (`backdrop-filter: blur(12px)` over 88% sand), and low-opacity colour circles behind the hero.

**Direction (confirmed by the owner): softly layered.** Future work may lift photography and key surfaces with very soft, diffuse, warm-tinted shadows: large blur, low opacity, tinted toward deep teal rather than black, so a photo or card rests just above the sand like a print on a table. Shadows are ambient, never structural. They don't signal clickability on their own, and they never appear as hard or dark drop shadows.

### Named Rules
**The Resting Print Rule.** If an element is lifted, it should look like paper resting on sand: one soft, wide, tinted shadow and no stacked layers. If you can see where the shadow ends, it is too strong.

## Shapes

Soft and rounded throughout. Pills (2rem) for every button and the email-style input, 1–1.2rem radii for cards, 0.6rem for photographs. Hairlines are 1px at low opacity (seafoam at 12–18%, or stone). Two recurring organic forms: the full-width SVG wave divider, and blurred circles in the hero. Accent rules are 2px gradient bars across the top of session cards, and a 2px terracotta left border on pull quotes.

**Direction:** Original graphic motifs may be developed (for example lines drawn from tide marks, ripples or shoreline contours) to replace the generic wave divider and blurred circles with something ownable.

## Components

Every component is soft and unhurried: rounded, gentle, inviting rather than demanding, with calm transitions of about 0.2–0.3s.

### Buttons
- **Shape:** full pill (2rem radius). Uppercase DM Sans at 0.8rem with 0.1em tracking.
- **Primary:** terracotta ground, shell-white text, 0.9rem by 2.2rem padding. Used for "Join Low Tide".
- **Hover:** fades to terra-soft and lifts 2px. Note that this lowers text contrast (2.4:1). There is no `:focus-visible` style today.
- **Secondary:** transparent with a 1px seafoam outline and seafoam text. Hover fills it with seafoam.
- **Light:** shell-white ground and deep text, on the join gradient. It opens the Tally waitlist overlay.

### Cards / Containers
- **Session cards:** shell-white on a shell-white band (so they are borderless and invisible as containers), 1.2rem radius, a 2px seafoam-to-sky (or terracotta) gradient rule across the top, and a 5px lift on hover even though they are not interactive.
- **Resonates cards:** shell-white on a sand gradient, 1rem radius, centred two-line serif statement with the second line in italic seafoam.
- **Experience cards:** translucent seafoam on the deep band, 1rem radius, italic mist title and a small translucent caption.

### Inputs / Fields
No native form in use: the waitlist is an embedded Tally popup. A legacy `.join-form` input style (translucent white pill with blur) remains in the CSS but is unused.

### Navigation
A fixed top bar over 88% sand with a 12px blur and a faint seafoam hairline. The wordmark is in Cormorant at 1.35rem, followed by uppercase tracked links in deep-soft (terracotta on hover), an EN / ES toggle, and the terracotta pill CTA. Below 680px the links collapse into a burger that opens a full-width sand panel of stacked links ending in a terracotta "Join Low Tide".

### Wave Divider (signature)
A 60px full-width SVG sine wave filled with the next band's colour. It is the only explicit coastal motif in the system today.

## Do's and Don'ts

### Do:
- **Do** keep Cormorant Garamond for display, headline, title and pull-quote roles, and DM Sans for body, labels and controls.
- **Do** use terracotta as the only action colour, and keep one primary action per view ("Join Low Tide" / "Keep me posted").
- **Do** set emotional copy as short broken lines, and keep body copy in narrow columns at line-height of about 1.9.
- **Do** ground every text colour pairing at WCAG 2.2 AA or better, and give every interactive element a visible `:focus-visible` state.
- **Do** use real, original photography (founder, coast, movement, everyday ritual), and let it carry the texture.
- **Do** respect `prefers-reduced-motion`, and keep any motion slow, short and optional.
- **Do** keep English and Spanish visually identical in structure.

### Don't:
- **Don't** use stock wellness imagery, artificial-looking or AI-generated visuals, or video.
- **Don't** set body text, labels or button text in seafoam, sky, mist or translucent white on light or gradient grounds.
- **Don't** use heavy serif weights, hard or dark drop shadows, or stacked shadows.
- **Don't** add urgency devices: countdowns, scarcity badges, auto-opening pop-ups or exit-intent modals.
- **Don't** add hover lift to elements that aren't interactive.
- **Don't** introduce a second warm accent, or let terracotta become a background wash.
