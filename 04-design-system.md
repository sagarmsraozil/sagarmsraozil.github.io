# Design System

> How the design in [DESIGN.md](./DESIGN.md) is built in this codebase: the CSS tokens, the type and breakpoint mixins, and the rules a change must keep. DESIGN.md says what the design is and why; this file says where it lives.
>
> **Updated Dec 2026, the listing redesign.** The Starbucks-derived look (cream canvas, four greens, Manrope, pills and card shadows) and the constellation canvas are gone. Anything elsewhere that mentions them is stale.

## Where things live

| File | Holds |
|---|---|
| `src/app/globals.scss` | Every token as a CSS variable on `:root`, the reset, element styles, the focus ring |
| `src/styles/_type.scss` | `type.style(name)`: sets size, weight, line height and tracking together |
| `src/styles/_breakpoints.scss` | `bp.mq(name)`: a `min-width` media query by name |
| `src/styles/_a11y.scss` | `a11y.visually-hidden` for status text read only by screen readers |
| `src/styles/fonts.ts` | Geist through `next/font/google`, exposed as `--font-geist` |

Both mixins stop the build with `@error` on a name they don't know.

## Tokens (named by job)

| Group | Tokens |
|---|---|
| Surfaces | `--surface-page`, `--surface-muted`, `--surface-muted-hover`, `--surface-band` |
| Text and lines | `--ink`, `--ink-muted` (text), `--ink-faint` (icons and dots only), `--hairline`, `--selection`, `--backdrop` |
| Actions | `--action-fill`, `--action-fill-hover`, `--action-ink` (the email action only), `--step-fill`, `--step-ink` (the pressed chip) |
| Figures | `--figure-primary`, `--figure-highlight`, `--figure-cool`, `--figure-wash`, `--figure-wash-warm`, `--figure-wash-cool` |
| Radius by role | `--radius-figure` 20, `--radius-card` 12, `--radius-button` 8, `--radius-pill` (also avatars and dots) |
| Shadow | `--shadow-float`, the contact card only |
| Space | `--space-2xs` 4 through `--space-2xl` 48, `--edge` |
| Sizes | `--page-max` 1120, `--aside-width` 340, `--reading-max` 31rem, control heights 48/44/40, avatars 32/40/56, `--icon-size`, `--dot-size`, gallery row, listing gap, dialog limits |
| Layers | `--layer-dock`, `--layer-skip-link` |
| Type | `--font-sans` |

Modules use tokens, never hex values or raw lengths. `0` and a `1px` hairline are the only bare lengths.

## Type styles

| Style | Size / line height | Weight | Used for |
|---|---|---|---|
| `display` | 26 to 32px / 1.15 | 600 | The one `h1` |
| `heading` | 22 / 26 | 500 | Section `h2`s, the contact card heading |
| `body` | 16 / 24 | 400 | Paragraphs and bullets, set on `body` |
| `label` | 16 / 20 | 500 | Card titles, names, the email button |
| `small`, `small-strong` | 14 / 18 | 400, 500 | Secondary lines, quiet buttons, chips |
| `micro` | 12 / 16 | 500 | Status lines |

## Breakpoints (mobile first)

| Name | From | What changes |
|---|---|---|
| `phone-wide` | 481px | The contact section's email button stops filling the width |
| `cards` | 601px | Two columns: work cards, What I bring, references, agent lines |
| `tablet` | 769px | The three-figure gallery shows; the docked contact bar hides |
| `nav` | 821px | Header section links join the header row; below it they take a second row that scrolls sideways |
| `desktop` | 1041px | The body splits into content and the sticky contact card |

## Rules a change must keep

- The accent (`--action-fill`) is used only by `CopyEmailButton`.
- Hover styles sit inside `@media (hover: hover)`. Motion is opt-in under `prefers-reduced-motion: no-preference`.
- The focus ring is the global `:focus-visible` outline. No module removes it.
- Text is 16px at every width; reading blocks stop at `--reading-max`.
- No horizontal scroll at 320, 390, 768, 1024 or 1440.
- Figures are SVG geometry built from facts the resume records (`src/components/figures/Figure.tsx`).
