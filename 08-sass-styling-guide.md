# Sass & Styling Guide

> How styles are written here: CSS Modules with SCSS, tokens as CSS variables, two mixins for type and breakpoints. The tokens and what each is for are in [04-design-system.md](./04-design-system.md); the design intent is in [DESIGN.md](./DESIGN.md).

## Styling Architecture

```
src/app/globals.scss           — tokens on :root, reset, element styles, focus ring
src/styles/_type.scss          — type.style(name)
src/styles/_breakpoints.scss   — bp.mq(name), min-width only
src/styles/_a11y.scss          — a11y.visually-hidden
*.module.scss                  — one per component, beside it
```

Global files style elements and `:root`, never a class. A class lives in a component's module.

## How to Style a Component

```tsx
// WorkCard.tsx
import styles from './WorkCard.module.scss'

const { card, title } = styles

const WorkCard = (props: WorkCardPropsInterface) => {
  const { card: work } = props
  return (
    <article className={card}>
      <h3 className={title}>{work.title}</h3>
    </article>
  )
}

export default WorkCard
```

```scss
// WorkCard.module.scss
@use "../../styles/breakpoints" as bp;
@use "../../styles/type";

.title {
  @include type.style(label);
}

.grid {
  display: grid;
  gap: var(--space-xl) var(--space-lg);

  @include bp.mq(cards) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
```

## Rules

- **Mobile first.** Base styles are the phone layout; `bp.mq(name)` adds styles from a width up. No `max-width` queries.
- **Type goes on whole.** `@include type.style(name)`, never a bare `font-size`. A weight override is fine where a label needs it.
- **Tokens only.** No hex colours, raw spacing or raw durations in a module. `0` and a `1px` hairline are the exceptions.
- **`@use`, never `@import`.** No `!important`, no `:global`.
- **camelCase classes**, nested one level plus states.
- **Declaration order:** layout, position, size, box, background, type, border, then motion and cursor.
- **Hover** only inside `@media (hover: hover)`. **Motion** only inside `@media (prefers-reduced-motion: no-preference)`.
- **A variant is its own class,** picked from a `Record` above the component's `return` (see `CopyEmailButton`, `WorkCard`).
- **A comment over each layout block** names the layout mode and why, such as "Grid: two equal columns from the cards width".

## Checking

`node ~/.claude/skills/frontend-hero/scripts/check.mjs <files>` flags a raw `font-size`, a `max-width` query, `!important`, a hex colour, `@import` and raw durations in modules.

## Checklist for New Component Styles

- [ ] `ComponentName.module.scss` next to the component
- [ ] Tokens for every colour, space, radius and size
- [ ] `type.style()` for text
- [ ] Phone layout first, `bp.mq()` upward
- [ ] Reading text capped at `var(--reading-max)`
- [ ] No horizontal scroll at 320px
