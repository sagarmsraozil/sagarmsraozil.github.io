# Component Map

> Every component, its props, and whether it runs on the server or the client. Consult when adding sections, changing a component's props, or debugging render issues.

## Component Hierarchy

The site is one listing page (see [DESIGN.md](./DESIGN.md)).

```
RootLayout (server)                     app/layout.tsx — font, metadata, JSON-LD
└── HomePage (server)                   app/page.tsx — renders PortfolioPage with portfolio.json
    └── PortfolioPage (server)          layout/ — the page frame and the listing grid
        ├── SkipLink
        ├── Header                      brand, section nav (own scrolling row below 821px), resume button
        │   └── ResumeDialogButton (client)   native modal dialog with the PDF
        ├── main#main
        │   ├── ListingHero             gallery of three labelled Figures, h1, facts row
        │   ├── body grid (content | aside from 1041px)
        │   │   ├── ListingIntro        photo, career line, intro paragraphs
        │   │   ├── BringSection        #bring, six LineIcon rows
        │   │   ├── WorkSection         #work
        │   │   │   └── WorkFilter (client)  chips + data-filter wrapper
        │   │   │       └── ul > li[data-tags] > WorkCard   article, decorative Figure, details
        │   │   ├── AgentsSection       #agents
        │   │   │   └── AgentBlockArticle   #ritulo, #slimes, #setup
        │   │   ├── NotYetProvenSection #not-yet-proven
        │   │   ├── ReferencesSection   #references
        │   │   ├── EducationSection    #education
        │   │   └── ContactCard         aside, sticky, from 1041px
        │   └── ContactSection          #contact, the closing band
        ├── Footer                      social links, copyright
        └── ContactDock                 aside, sticky bottom bar, below 769px
```

`CopyEmailButton (client)` is used by ContactCard, ContactSection and ContactDock.

## Folders

| Folder | Holds |
|---|---|
| `components/layout/` | PortfolioPage, SkipLink, Header, ResumeDialogButton, Footer |
| `components/listing/` | ListingHero, ListingIntro, BringSection |
| `components/work/` | WorkSection, WorkFilter, WorkCard |
| `components/figures/` | Figure: six SVG drawings from recorded facts |
| `components/agents/` | AgentsSection, AgentBlockArticle |
| `components/sections/` | NotYetProvenSection, ReferencesSection, EducationSection |
| `components/contact/` | ContactCard, ContactDock, ContactSection, CopyEmailButton |
| `components/ui/` | LineIcon |

## Conventions

- A component is a default export, takes `props` and destructures it on its first line, with a named `readonly` props interface.
- Module classes come out of `styles` once, at the top of the file.
- Labels, classes and handlers are named above the `return`; the markup holds names only, no ternaries.
- A choice of look is one `variant` union (`Figure`: labelled or decorative; `CopyEmailButton`: stretch, standard or compact).
- Section headings get their id from `useId()` and label the section with `aria-labelledby`.

## Client Components

| Component | Why client | State |
|---|---|---|
| ResumeDialogButton | Opens and closes a `<dialog>`, returns focus to its button | `{ isOpen }`, so the PDF frame loads only when opened |
| WorkFilter | Chip clicks | `{ activeFilter, hasChanged }` |
| CopyEmailButton | Clipboard | `{ isCopied }` |

The cards and figures stay server-rendered. WorkFilter receives the card list as `children` and only sets `data-filter` on its wrapper; `WorkSection.module.scss` hides cards whose `data-tags` lack that tag, from a `$work-tags` list kept in step with `WorkTag`.

## How to Add a Section

1. Add its data and type to `portfolio.json` and `src/types/portfolio.ts`.
2. Create `ComponentName.tsx` + `.module.scss` in the folder for its domain.
3. Render it in `PortfolioPage.tsx` in reading order, with a section `id` if the nav links to it.
4. Add a nav link to `header.links[]` if needed.

## Accessibility Patterns

- Skip link first, then `header`, `nav aria-label="Main"`, `main#main`, `footer`.
- One `h1` (the listing title), an `h2` per section, `h3` per card and agent block.
- Gallery figures are `role="img"` with a label; card figures are `aria-hidden` because the card title says the same thing.
- Chips are buttons with `aria-pressed`; a `role="status"` line announces "Showing n of 6".
- Not yet proven uses `<s>` for the claim and keeps the reason in words, because `s` isn't announced.
- The copy button announces "Email address copied" through a visually hidden status.
- The resume dialog is `showModal()`: the page behind is inert, focus starts on Close, Escape closes it, focus returns to the button. Escape doesn't reach the dialog while focus is inside the PDF viewer.
- "How it works" is a native `summary` with its marker kept, and a visually hidden ", {card title}" so each of the six has its own name.
- Below 769px, `scroll-padding-bottom` keeps a focused control above the docked contact bar.
- Every link and button has a `title` equal to its label.
