# Data Schema

> The single source of truth is `src/data/portfolio.json`. Every content change goes there. Types live in `src/types/portfolio.ts`. Every string traces to the resume PDF (`public/Sagar_Mishra_Full_Stack_Engineer_Resume_Final.pdf`); PRODUCT.md lists what must never be invented.

## Portfolio JSON Structure

```
portfolio.json
├── header        — name, photoSrc, navLabel, links[] (section anchors), resume{label, href, dialog strings}
├── listing       — galleryLabel, gallery[] (3 figure names), title (the h1), facts[], name, photoSrc, career, intro[]
├── bring         — heading, items[] {icon, title, detail}
├── work          — heading, intro, filterLabel, resultsLabel, filters[], detailsLabel, cards[]
├── agents        — heading, intro, blocks[] (ritulo, slimes, setup)
├── notYetProven  — heading, items[] {claim, reason}
├── references    — heading, closing, people[] {name, initials, role, linkedinUrl}
├── education     — heading, entries[] {institution, degree, place, finished, url}
├── contact       — email, copy labels, reassurance, card{}, dock{}, section{}
└── footer        — linksLabel, links[], copyright
```

Render order: header → gallery, title, facts → intro → What I bring → Work → How I work with AI agents → Not yet proven → references → education → contact section → footer. The contact card sits beside the content from 1041px; the docked bar shows below 769px.

## Fixed sets (typed unions)

```ts
FigureName     = 'ledger' | 'paddle' | 'pullRequests' | 'slimes' | 'roles' | 'search'
BringIconName  = 'lock' | 'card' | 'roles' | 'branch' | 'stages' | 'check'
WorkTag        = 'money' | 'agents' | 'lead'
WorkFilterId   = 'all' | WorkTag
WorkStatusKind = 'live' | 'stopped' | 'preLaunch'
```

## Work cards

```ts
WorkCardData: {
  id, figure: FigureName, title, where, total,
  status: { kind: WorkStatusKind, label },
  tags: WorkTag[], bullets: string[], stack: string[], links: Link[]
}
Link: { label, href, note? }
```

- `title`, `where`, `total` and `status` show on the card. `bullets`, `stack` and `links` sit in its "How it works" disclosure.
- A chip shows the cards whose `tags` include its id. Tag only what the record supports: `lead` means the card's work had me leading people.
- `status.kind` picks the dot colour; `status.label` is the words beside it.

## Agent blocks

```ts
AgentBlock: { id, heading, meta, body: string[], items: NamedLine[], notes: string[], links: Link[] }
NamedLine:  { name, text }
```

Each block renders as an `article` with its `id` as the anchor, so a work card can link to `#ritulo` or `#slimes`.

## Common Edit Tasks

### Add or change a work card
1. Edit `work.cards[]`. Keep six unless the filter copy ("All six") changes too.
2. A new figure needs a new `FigureName` and a drawing in `src/components/figures/Figure.tsx`, built only from recorded numbers.

### Add a filter
1. Add the id to `WorkTag` in `src/types/portfolio.ts`, the chip to `work.filters[]`, and the tag to `$work-tags` in `WorkSection.module.scss`.

### Change contact details
1. `contact.email` feeds every copy button and the mailto link. Work rights live in `contact.card.rows[]`, `contact.dock` and `listing.facts`.
2. Update the Person JSON-LD in `src/consts/siteConsts.ts` if the email or name changes.

### Update the resume PDF
1. Replace `public/Sagar_Mishra_Full_Stack_Engineer_Resume_Final.pdf` and keep the filename. The path appears in `header.resume.href` and `contact.section.resumeHref`.
