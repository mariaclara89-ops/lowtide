# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary audience:** busy professionals and high achievers, internationally, who speak English or Spanish. They are used to performing, and they increasingly bring that same pressure into their wellbeing: apps, streaks, routines and classes that turn rest into one more thing to get right. They want a healthier, non-performative relationship with wellbeing: guided moments of stillness where nobody expects them to perform, speak, share or keep up. No prior experience with breathwork, meditation or yoga is assumed.

**Secondary audience:** companies and teams, via corporate wellbeing workshops (see Product Purpose).

On the website, the visitor's job is to work out whether this feels right for them ("is this for someone like me?") and, if it does, to join the waitlist without feeling pushed.

## Product Purpose

Low Tide is an international, online-first wellbeing brand rooted in Portugal. It offers gentle live sessions in breathwork, meditation and gentle movement, led by founder Clara. It exists as "a softer response to a world that constantly asks us to do more, improve more, become more": a space to pause, breathe and reconnect without pressure, performance or the feeling that you should be doing more.

**Business model and roadmap:**
- **Launch: February 2027**, starting with a complimentary introductory online session.
- **Core long-term model:** a recurring membership community with weekly live online sessions.
- **Strategic pillar:** corporate wellbeing workshops.
- **Future offerings:** occasional in-person gatherings in Portugal, and on-demand audio practices.

**Current stage: pre-launch.** No sessions can be booked yet. The website's primary conversion goal is **waitlist acquisition** through the Tally form ("Keep me posted"). Membership pricing, the session schedule, the corporate workshop offer and booking/payment are **not decided yet**. Future work must not present any of them as fact.

## Positioning

A wellbeing practice that deliberately refuses the self-optimisation frame: "Rest is not falling behind. Presence is enough." The difference is the approach (non-performative, no goals, no streaks, no pressure to share), and it is grounded in Clara's own story: dance since age 11, then yoga, then surfing in Portugal, then a surfing injury that kept her out of the ocean for almost a year and made breathwork and meditation "a genuine lifeline", not a trend. The low-tide metaphor (the water recedes, and what was hidden becomes visible) is the organising idea of the brand.

## Operating Context

- **Signature session (60 minutes):** 20 min gentle movement, 20 min breathwork, 20 min meditation. Framed as Arrive / Breathe / Rest / Come as you are.
- **Format:** live group sessions online (weekly, once the membership launches); corporate workshops; occasional in-person gatherings in Portugal later.
- **Session promises already on the site:** cameras on or off, entirely your choice; no pressure to speak or share; gentle guidance, always at your own pace; no experience needed.
- **Where visitors arrive from:** probably Instagram (@clara.milanesiyoga, linked in the footer) and word of mouth; not confirmed beyond the link.
- **Languages:** English (`/index.html`) and Spanish (`/es/index.html`) are the primary languages, with matching content. A Portuguese version is not a priority for 2027.

## Capabilities and Constraints

- **Stack (fixed):** a static HTML/CSS site with inline styles and a little plain JavaScript, hosted on GitHub Pages at `low-tide.eu` (`CNAME`). No framework and no build step. Changing this requires the owner's approval.
- **Waitlist:** an embedded Tally form (popup `lb4y2k`) opened from the "Keep me posted" button. Keep Tally.
- **Bilingual parity:** every change ships in both English and Spanish.
- **Copy:** the name "Low Tide", the tagline "Presence without pressure" / "Presencia sin exigencia", and Clara's first-person copy stay as written. Edits need the owner's approval.
- **Approval gate:** any significant change to brand identity, business positioning, copy or technical architecture needs the owner's approval before it is implemented.
- **Open to improvement:** the established brand identity is preserved, but the current visual execution is not immutable. Typography weights, layout, spacing, composition, colour distribution, visual hierarchy, original graphic motifs and interaction design can be challenged and refined.
- **Undecided:** the exact launch date within February 2027, membership pricing and structure, the weekly schedule, booking and payment flow, the corporate workshop offer, and in-person gathering locations and dates.

## Brand Commitments

- **Character:** independent editorial meets Portuguese coastal living.
- **Typography:** Cormorant Garamond (display and editorial) and DM Sans (body and interface) are the established families. Weights, sizes and hierarchy may be refined.
- **Colour:** keep the existing palette (sand, stone, deep teal, seafoam, mist, sky, terracotta, warm white). Contrast and how the colours are distributed may be improved.
- **Imagery:** founder photography stays authentic and personal, but the site is not limited to founder portraits. Original coastal, lifestyle, movement and everyday-ritual photography may also be used. No generic stock wellness imagery, no artificial-looking visuals, no video.
- **Hero image exception (approved by the owner on 2026-12-07):** the homepage hero uses one AI-generated shoreline image, permanently. It must never be captioned or described as a real place, and must never be presented as Clara, a participant or a Low Tide session. All other imagery stays original photography, and no further AI-generated images are introduced without the owner's explicit approval.
- **Restraint:** no unnecessary animations and no aggressive conversion tactics (no urgency, countdowns, pop-up pressure or scarcity language). The voice is "No pressure. No urgency. Just an open door whenever you're ready."
- **Voice:** warm, quiet, first-person, short lines with generous pauses, inclusive and international. Never clinical, never hype, never prescriptive.
- **Name and tagline:** "Low Tide" and "Presence without pressure".

## Evidence on Hand

- **Founder photography:** `clara-founder-portrait.jpg` / `.webp`, `clara-philosophy.jpg` / `.webp`, `clara.jpg`.
- **Founder story and credentials:** Certified Yoga Teacher (200h), YogaHub, Dublin; Certified Breathwork & Meditation Teacher (100h), Just Breathe, London.
- **Instagram:** @clara.milanesiyoga.
- **Not yet in the repo:** original coastal, lifestyle, movement or ritual photography (allowed, but must be real and original when added).
- **Absent, and must not be invented:** testimonials, participant numbers, reviews, press, client or partner logos (including corporate clients), session dates, prices, locations and outcome claims (health or therapeutic benefits).

## Product Principles

1. **Presence over performance.** Nothing on the site should ask the visitor to achieve, keep up or prove anything, and that includes how they are asked to sign up.
2. **An open door, never a push.** Make joining easy to find and easy to do, and keep it free of pressure. Trust is earned through honesty and calm.
3. **Real over generic.** Clara's own voice and story, and real, original photography, carry the brand. Leave a gap empty rather than fill it with stock imagery or invented proof. (The one exception is the owner-approved hero image; see Imagery.)
4. **Space is the message.** Pacing, rhythm and breathing room in the experience should match the practice itself: unhurried and grounding.
5. **For everyone, in either language.** Inclusive, international, accessible, and equal in English and Spanish.
6. **Rooted, not local.** Portugal and its coast are the brand's home and texture, while the offer itself is online-first and international.

## Accessibility & Inclusion

- **Target:** WCAG 2.2 AA, including colour contrast on the light sand and seafoam backgrounds, visible focus states, keyboard access to the mobile menu and the Tally button, and meaningful alt text in both languages.
- **Reduced motion:** respect `prefers-reduced-motion`, which fits the commitment to no unnecessary animation.
- **Inclusive language:** no assumed fitness level, body type, experience or ability to participate on camera or aloud.
