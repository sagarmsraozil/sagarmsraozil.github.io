---
version: alpha
name: Sagar Mishra, the listing
description: >-
  The site reads like an Airbnb listing for an engineer: a gallery of drawn figures, a
  title naming the job and the city, a facts row, then the work as cards a reader can
  filter. The canvas is white in a grey frame, so the figures bring the colour. One
  accent, a brick red, marks the one action, copying the email. One face, Geist, carries
  every voice through size and weight. Depth is hairlines and grey surfaces; the only
  shadow lifts the floating contact card.
colors:
  primary: "#b4361c"
  on-primary: "#ffffff"
  primary-hover: "#9e2f18"
  canvas: "#ffffff"
  surface-muted: "#f4f3f1"
  surface-muted-hover: "#ebe9e6"
  surface-band: "#f8f7f5"
  ink: "#1f1f1f"
  ink-muted: "#636363"
  ink-faint: "#858585"
  hairline: "#e0dedb"
  selection: "#f6d9d1"
  step: "#1f1f1f"
  on-step: "#ffffff"
  figure-primary: "#2f6f5e"
  figure-highlight: "#c98a2b"
  figure-cool: "#3d5a99"
  figure-wash: "#eef3f0"
  figure-wash-warm: "#f3efe6"
  figure-wash-cool: "#eef0f6"
typography:
  display:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.02em
  heading:
    fontFamily: Geist
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: -0.02em
  body:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.25
  small:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.29
  small-strong:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.29
  micro:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.33
rounded:
  md: 8px
  lg: 12px
  xl: 20px
  full: 999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  edge: clamp(16px, 4vw, 48px)
  reading: 31rem
components:
  button-email:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    height: 48px
  button-email-hover:
    backgroundColor: "{colors.primary-hover}"
  button-quiet:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.ink}"
    typography: "{typography.small-strong}"
    rounded: "{rounded.md}"
    height: 44px
  button-quiet-hover:
    backgroundColor: "{colors.surface-muted-hover}"
  chip:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.small-strong}"
    rounded: "{rounded.full}"
    height: 40px
  chip-pressed:
    backgroundColor: "{colors.step}"
    textColor: "{colors.on-step}"
  figure:
    rounded: "{rounded.xl}"
  contact-card:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.lg}"
    padding: 24px
---

## Overview

One page, built the way Airbnb builds a listing: the reader should be able to answer "is
this the one?" without leaving it. Proof comes first. The gallery and the work cards show
shipped work drawn from recorded facts, and the method (how I work with AI agents) comes
after. Faults sit in their own section, struck through and explained in place.

Readers are engineering leads first and recruiters second (PRODUCT.md). The lead can open
any card and go deep. The recruiter gets role, city, work rights and stack in the title
and facts row, and the contact card never leaves the screen on a laptop.

## Colors

- **Canvas and ink.** White page, near-black ink `#1f1f1f`. Grey surfaces (`surface-muted`,
  `surface-band`) group quiet controls and the closing band.
- **The one accent.** `primary` appears only on the copy-email button, in the contact card,
  the docked bar and the contact section. Never on links, headings, chips or figures.
- **Figures carry the colour.** The `figure-*` colours exist only inside the drawn SVG figures
  and the status dots on the work cards (green live, amber pre-launch, faint grey stopped).
- **Text contrast.** `ink-muted` is 5.9:1 on white and passes AA for all text. `ink-faint` is
  3.7:1: icons, dots and dashed lines only, never text.
- **The chosen chip** uses `step`, a near-black fill, so the filter state reads without the accent.

## Typography

Geist, loaded through `next/font/google`, is the only face. Hierarchy comes from size and
weight. Reading text is 16px on 24px everywhere, at every width. Labels take their size plus
4px of line height (16/20, 14/18, 12/16). Headings are weight 500 with −0.02em tracking; the
one `h1` is 600 and grows from 26px on a phone to 32px. Paragraphs stop at 31rem, about 70
characters of Geist. `65ch` held 87, because `ch` is the width of a zero, wider than the
average letter.

## Layout

A 1120px page with a fluid edge (`clamp(16px, 4vw, 48px)`). From 1041px the body splits
into a flexible content column and a 340px column for the sticky contact card. Below that it
is one column. Sections stack with 32px of padding and a hairline between them. Work cards
are one column on a phone and two from 601px.

## Elevation & Depth

Hairlines and grey surfaces only. The single shadow, `0 6px 16px rgba(0,0,0,.12)`, lifts
the contact card because it floats over the page while the reader scrolls. Nothing else
takes a shadow, the resume dialog included.

## Shapes

Radius follows the role, and no value sits in between: 20px for a figure, 12px for a card
or dialog, 8px for a quiet button, full for the email action, the chips and round marks such as
the avatars and status dots. The focus ring follows the shape it outlines.

## Components

- **Gallery:** three labelled figures. One large on the left spanning two rows and two small
  on the right from 769px; one figure edge to edge below that.
- **Work card:** a figure (hidden from screen readers, because the title carries its fact),
  title, where and when, one total, a status dot, and a "How it works" disclosure holding the
  bullets, stack and links.
- **Filter chips:** native buttons with `aria-pressed`. A status line reads out "Showing n of 6".
- **Contact card:** heading, terms, the email button, "No form. I reply to every message.",
  then work rights, base and the resume as term and value rows.
- **Docked bar:** work rights, the reply promise and a compact email button, stuck to the
  bottom of the screen below 769px.
- **Resume dialog:** a native modal dialog with the PDF in a frame.

## Do's and Don'ts

- Do draw a figure only from a number or shape the resume records.
- Do keep hover styles inside `@media (hover: hover)` and motion inside a reduced-motion check.
- Don't put the accent anywhere but the email action.
- Don't add a second shadow, a second face or a radius between the role values.
- Don't use `ink-faint` for text.

## Responsive Behavior

| Width | Change |
|---|---|
| below 481px | The email button in the contact section fills the width |
| from 601px | Work cards, "What I bring" and references go two to a row |
| below 769px | One gallery figure; the docked contact bar shows |
| from 769px | The three-figure gallery; the docked bar hides |
| below 821px | Section links take a second header row that scrolls sideways |
| from 821px | Section links sit in the header row |
| from 1041px | Content and the sticky contact card sit side by side |

## Motion

None in the interface. Smooth scrolling for anchor links turns on only under
`prefers-reduced-motion: no-preference`.

## Known Gaps

- No dark theme.
- Between 769px and 1040px there is no floating contact; the contact section at the end and
  the header's resume button carry it.
- Escape doesn't close the resume dialog while focus is inside the browser's PDF viewer,
  which keeps the key. The Close button and Escape from the dialog's own controls work.
