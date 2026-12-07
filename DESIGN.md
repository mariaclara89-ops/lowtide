---
name: Low Tide
description: Presence without pressure. Breathwork, meditation and gentle movement, online-first and rooted in Portugal.
colors:
  paper: "#FDFAF7"
  sand: "#F4EDE4"
  mist: "#DCE6E2"
  stone: "#E6E1D8"
  rule: "#D9CFC2"
  deep: "#2A3A3B"
  deep-soft: "#4A5C5D"
  seafoam-ink: "#3B6055"
  seafoam-line: "#8FB3A5"
  terra: "#9E5236"
  terra-ink: "#8F4A30"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(3.5rem, 8.2vw, 7rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(2.4rem, 4.4vw, 3.75rem)"
    fontWeight: 400
    lineHeight: 1.05
  numeral:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.3
  title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "2.5rem"
    fontWeight: 400
    lineHeight: 1.1
  pull-quote:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(1.6rem, 2.6vw, 2.125rem)"
    fontWeight: 400
    lineHeight: 1.3
  lead:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.4vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.12em"
  button:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.2
rounded:
  button: "2px"
  none: "0"
spacing:
  band: "clamp(4.5rem, 9vw, 7.5rem)"
  gutter: "clamp(1.25rem, 4vw, 4rem)"
  column-gap: "2rem"
  container: "80rem"
  measure: "38rem"
components:
  button-primary:
    backgroundColor: "{colors.terra}"
    textColor: "#FFFFFF"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0.85rem 1.6rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.terra-ink}"
    textColor: "#FFFFFF"
  text-link:
    backgroundColor: "transparent"
    textColor: "{colors.deep}"
    typography: "{typography.body}"
    height: "2.75rem"
  text-link-hover:
    textColor: "{colors.terra}"
  promises-band:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.sand}"
    padding: "3rem 3.5rem"
  waitlist-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.deep}"
    rounded: "{rounded.none}"
    padding: "1.75rem 1.75rem 0.75rem"
---

# Design System: Low Tide

<!-- Documented from the shipped Phase 3 implementation (assets/site.css, index.html, es/index.html) on 2026-12-07. assets/site.css is the source of truth for values; update this file when it changes. -->

## Overview

**Creative North Star: "The Receding Tide"**

Low Tide should feel like the shoreline at low water: space is revealed, not added. What matters becomes visible because everything else has pulled back. Phase 3 expresses this through the visual language of an independent coastal journal: a ruled masthead with a dateline, numbered sections, large literary headlines, asymmetric columns, thin rules instead of boxes, and generous empty space. Texture comes from real photography, from the type itself and from one drawn tidal-contour line, never from ornament.

The identity is binding: Cormorant Garamond with DM Sans, the sand / sea-teal / terracotta palette, first-person editorial copy, authentic founder and coastal photography, and English–Spanish parity. Within that identity the system favours restraint: few colours per screen, one action colour, one motif, no animation beyond quiet colour transitions.

Confirmed visual rejections: generic stock wellness imagery, artificial or AI-generated visuals (with one owner-approved exception, the hero image), video, unnecessary animation, aggressive conversion devices, decorative circles, wave dividers and card grids.

**Key Characteristics:**
- Journal masthead: dateline over a ruled wordmark bar; sections open with Roman numerals ("I. The philosophy").
- Large regular-weight Cormorant headlines with a single italic phrase in seafoam ink; DM Sans 400 underneath.
- Asymmetric 12-column layouts: text and image in tension, rarely centred.
- Thin 1px rules and tonal bands (paper, sand, mist, one deep band) instead of cards and shadows.
- One drawn motif, the tidal contour, used once per view (now only on the session timeline).
- Terracotta reserved for the single action: "Join the waitlist" / "Sumate a la lista de espera".

## Colors

A sun-bleached coastal palette used sparingly: warm paper and sand grounds, one cool mist band, deep sea-teal for weight and text, and a single terracotta for action.

### Primary
- **Fired Terracotta** (terra, #9E5236): the only action colour. Filled buttons (5.5:1 with white text). Never a background wash or decoration.
- **Kiln Terracotta** (terra-ink, #8F4A30): hover state of terracotta actions; link hover colour.

### Secondary
- **Seafoam Ink** (seafoam-ink, #3B6055): the cool voice for text. Section numerals, labels, the italic phrase in headlines, the dateline, the timeline line. Passes AA on paper, sand and mist.
- **Seafoam Line** (seafoam-line, #8FB3A5): drawn lines only (contour motifs). Never text.
- **Morning Mist** (mist, #DCE6E2): the waitlist band ground, used once per page.

### Neutral
- **Paper** (paper, #FDFAF7): the default page ground and the waitlist form panel.
- **Dry Sand** (sand, #F4EDE4): alternate band ground (Philosophy, About), the hero motif panel, and text on the deep band.
- **Driftstone** (stone, #E6E1D8): placeholder ground for planned photography frames in mockups only; nothing ships with it.
- **Tide Rule** (rule, #D9CFC2): hairline rules between list items, stations and masthead.
- **Deep Sea Teal** (deep, #2A3A3B): headlines, primary text, the masthead rule, the promises band, the footer.
- **Shallow Sea Teal** (deep-soft, #4A5C5D): secondary text, captions, credentials.

### Named Rules
**The One Warm Voice Rule.** Terracotta is the only warm colour and the only action colour. Every other colour is a ground, a rule or a water tone. A second accent dilutes the signal of where to act.

**The Legibility Before Atmosphere Rule.** Every text pairing meets WCAG 2.2 AA (4.5:1 for text, 3:1 for large text and UI boundaries). Light seafoam is for drawn lines; text uses seafoam ink, deep or deep-soft on light grounds, and sand (solid, or 80% alpha minimum) on the deep band. At ship, the tightest text pairing on the site is 1.22× its requirement.

**The One Band Rule.** A page has at most one deep band inside the content (the session promises) plus the footer, and at most one mist band (the waitlist). Everything else alternates paper and sand.

## Typography

**Display Font:** Cormorant Garamond (with Georgia, serif)
**Body Font:** DM Sans (with system-ui, sans-serif)

**Character:** A high-contrast literary Garamond carries the voice at large sizes, calm and editorial. A quiet geometric sans does the reading work underneath. Weights are 400 and 500 only; the light 300 weights were retired for legibility.

### Hierarchy
- **Display** (400, clamp(3.5rem, 8.2vw, 7rem), 0.95): the hero headline only, "Presence *without* pressure" / "Presencia *sin* exigencia". "Low Tide" lives in the masthead, not the H1.
- **Headline** (400, clamp(2.4rem, 4.4vw, 3.75rem), 1.05): section headings, balanced wrapping, one phrase in italic seafoam ink.
- **Numeral** (400, 1.375rem, seafoam ink): journal section openers, "I. The philosophy", "II. The session", "III. About".
- **Title** (400 italic, 2.5rem): session stations (Arrive, Breathe, Rest).
- **Pull quote** (400 italic, clamp(1.6rem, 2.6vw, 2.125rem), 1.3): ruled pull quotes, stanzas, the injury line in About.
- **Lead** (400, ~1.1875rem): the first paragraph of a section and the hero subtitle.
- **Body** (400, 1.0625rem, 1.65): running copy, measure capped at 38rem (about 65ch).
- **Label** (500, 0.8125rem, 0.12em tracking, uppercase, seafoam ink): the hero kicker, station timings, About subheads. Never below 12px.

### Named Rules
**The Steady Hand Rule.** Cormorant stays at 400 (500 for the masthead wordmark). Emphasis is italic, never bold.

**The Verse Line Rule.** Emotional copy (stanzas, pull quotes) is set as short broken lines. The line break is part of the voice.

**The One Label Rule.** At most one uppercase label per block. Section openers use numerals, not kickers.

## Layout

A single scrolling page: masthead, hero, then full-bleed bands (paper hero, sand Philosophy, paper Session with its deep promises band, sand About, paper Resonates, mist Join, deep footer). Content sits in an 80rem container with fluid gutters (1.25–4rem) on a 12-column grid with 2rem column gaps.

- **Rhythm:** bands use clamp(4.5rem, 9vw, 7.5rem) vertical padding.
- **Hero:** 7 columns of text against a 5-column 4:5 panel holding the hero image, aligned to the bottom. At 900px and below the panel becomes 16:9, full text width and centred, and uses a dedicated wide crop. The hero image is AI-generated and approved by the owner on 2026-12-07 as the permanent hero: never caption it as a real place, and never present it as Clara, a participant or a session. It loads eagerly with high fetch priority, in WebP at 640/960/1360w (4:5) and 800/1200/1598w (16:9), with a JPEG fallback and descriptive EN/ES alt text.
- **Philosophy:** heading and photo in columns 1–5, text in 7–12, offset downward.
- **Session:** heading 1–7, intro 9–12; three stations on one drawn line; promises band split 5 / 6.
- **About:** portrait and credentials 1–4, story 6–12 in three beats with label subheads.
- **Join:** copy 1–6, form panel 8–12.
- **Breakpoints:** 1100px (nav collapses to the menu button), 900px (single column, the hero panel goes 16:9, stations stack), 600px (dateline shortens, full-width hero button, promises single column), 480px (short header CTA "Join" / "Sumate").
- The masthead is not sticky: it scrolls away, so anchors land cleanly.

## Elevation & Depth

Flat by default. Depth comes from tonal bands and from paper resting on a tinted band (the waitlist panel on mist). No shadows ship today.

**Direction (confirmed by the owner): softly layered.** When original photography arrives, prints may be lifted with one very soft, wide, teal-tinted shadow, like a photograph resting on sand.

### Named Rules
**The Resting Print Rule.** If an element is lifted, it looks like paper resting on sand: one soft, wide, tinted shadow, no stacking. If you can see where the shadow ends, it is too strong.

## Shapes

Printed and quiet. Buttons have 2px corners; panels, photos and bands are square. Lines are 1px: deep for the masthead top rule and pull-quote rules, tide rule elsewhere, translucent sand on the deep band.

### Signature motif: the tidal contour
Uneven, near-parallel stroked curves, like water marks left on sand. Used once per view: the session timeline (one seafoam-ink line linking the stations). The hero panel carried it until the hero image replaced it. Static, `aria-hidden`, drawn with `vector-effect: non-scaling-stroke`. To be redrawn from the owner's own sand-ripple photograph (shot 02) when it exists.

## Components

### Buttons
- **Primary:** terracotta ground, white text, DM Sans 500 at 1rem, sentence case, 2px radius, at least 44px tall. Hover: kiln terracotta. One per view, always "Join the waitlist" / "Sumate a la lista de espera" (short form "Join" / "Sumate" in the phone header).
- **Text link:** deep text, 1px underline offset 0.3em, 44px tall, terracotta on hover. Used for secondary actions ("Read the philosophy").
- **Focus:** a 2px deep outline offset 3px everywhere; sand on the deep band and footer.

### Masthead & navigation
Dateline row (seafoam ink, uppercase 0.75rem): "Rooted on the Portuguese coast · Online", "First sessions · February 2027", EN / ES switch (current language as text with `aria-current`). Below it, the wordmark bar between a deep top rule and a tide-rule bottom: "Low Tide" in Cormorant 500, three links, the primary button. At 1100px and below, the links move into a menu button (`aria-expanded`, label switches Menu / Close menu, Esc and outside click close it, focus moves in and back).

### Session timeline
Three stations on one drawn line: timing label ("00′–20′ · Gentle movement"), italic title, description, separated by tide-rule left borders. Followed by the promises band: deep ground, stanza in italic Cormorant, four promises in two ruled columns.

### Ruled list
The "resonates" statements as a Cormorant list between tide rules. Replaces cards.

### Waitlist form
The existing Tally forms (EN lb4y2k, ES 7RPVXL) embedded inline with a transparent background on a paper panel, auto-height via Tally's embed script, with a direct-link fallback and the privacy line below. Tally's free-plan theme matches: DM Sans, deep text, terracotta button, paper ground. Email required, first name optional.

## Do's and Don'ts

### Do:
- **Do** keep Cormorant Garamond for display, headline, numeral, title and pull-quote roles, and DM Sans for lead, body, labels and controls.
- **Do** use terracotta only for the single primary action, and keep one primary action per view.
- **Do** open sections with journal numerals and let rules, not boxes, organise content.
- **Do** compose asymmetrically on the 12-column grid; centre only short, ceremonial moments.
- **Do** meet WCAG 2.2 AA for every text pairing, keep touch targets at 44px, and give every interactive element a visible focus state.
- **Do** use real, original photography (founder, coast, movement, ritual) and let it carry the texture.
- **Do** keep English and Spanish identical in structure, generated from the same markup and sharing `assets/site.css` and `assets/site.js`.

### Don't:
- **Don't** use stock wellness imagery, artificial or AI-generated visuals, video, or grey placeholders in production. The single exception is the owner-approved hero image; any other AI-generated image needs the owner's explicit approval.
- **Don't** set text in seafoam line, mist or translucent sand below 80% alpha.
- **Don't** bring back wave dividers, decorative circles, card grids, pill buttons or spaced-capital button labels.
- **Don't** animate content in (no fade-ups or scroll reveals); motion is limited to short colour transitions and respects `prefers-reduced-motion`.
- **Don't** add urgency devices: countdowns, scarcity badges, auto-opening pop-ups or exit-intent modals.
- **Don't** introduce a second warm accent, or use the contour motif more than once per view.
