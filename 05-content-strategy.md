# Content Strategy

> The persuasion architecture, section mechanics, copywriting principles, and editorial voice. Consult when editing copy, reordering sections, or adding new content.

## Persuasion Architecture — The Visitor's Emotional Journey

```
Arrives with a problem (need to hire, need to collaborate, need to evaluate)
        |
Realises the problem is slightly different from what they thought
        |
Sees evidence that this person understands the real problem
        |
Begins to wonder what it would look like if this person worked on their thing
        |
Reaches the CTA already having mentally said yes
```

Every design and copy decision serves this arc. Nothing on the page is decorative.

> **Format note (Dec 2026 redesign):** the site is one listing page, built the way Airbnb builds an "is this the one?" page, with the work shown as six filterable cards. Proof comes before method. The design is in [DESIGN.md](./DESIGN.md); the product brief, with the readers and the content rules, is [PRODUCT.md](./PRODUCT.md).

> **Gamification removed (Sept 2026):** the interactive "Diagnosis Layer" (case-file quizzes on four entries, a "Cases N/4" header chip, and an unlock-on-completion email composer) was removed entirely, including the symptom/diagnosis copy. The page is plain CV content again: nothing to play, nothing gated. Don't reintroduce quiz mechanics without a fresh decision from Sagar.

> **The resume is the source of truth (Oct 2026):** where the site and `public/Sagar_Mishra_Full_Stack_Engineer_Resume_Final.pdf` disagree on a fact (stack, metric, spelling), the resume wins. The "Full-Stack Engineer" title matches it. Site-only detail that doesn't contradict the resume is kept.

## Section-by-Section Mechanics

### Listing: gallery, title, facts (identity in five seconds)
Three figures drawn from recorded facts, then the `h1`: "Full-stack engineer in Melbourne who builds what must not break, and ships it with AI agents". The facts row gives a recruiter the screen: years, stack, work rights.

### Intro (voice)
Photo, the career line (Programiz, Jobss.ai, Iruka), then the first-person paragraph: "I ask a lot of questions before I write code."

### What I bring (amenities)
Six rows, each one claim plus where it was proven. Correctness and agentic work get equal space.

### Work (proof, browsable)
Six cards, each with a figure, what it was, where and when, one total and a live, stopped or pre-launch dot. Chips filter by money and stock, AI agents, or leading a team. "How it works" opens the detail, so the lead can go deep and the recruiter never has to.

### How I work with AI agents (method)
Ritulo, Slimes and the setup, short. Skills are four grouped lines, not a wall.

### Not yet proven (honesty)
Each fault struck through and explained in place: Iruka stopped before launch, Ritulo has no users, the traffic figure is owner-reported.

### References, education, contact
Five named Programiz references with no quotes. Then education, then the contact section. The contact card (copy email, "No form. I reply to every message.", work rights, resume) floats beside the page on a laptop and docks to the bottom on a phone.

## Voice and Tone

> **Unslop pass (Oct 2026):** all copy was rewritten to remove AI-writing patterns. No em dashes anywhere in rendered copy (titles use `|` or `:`), no slogan closers, plain first person. Keep it that way when editing.

- **Confident but not arrogant.** State things directly. Don't hedge unnecessarily.
- **Specific over vague.** "100,000+ paid learners" not "large-scale platform."
- **Show the thinking, not just the output.** "The real problem was not X. It was Y."
- **No jargon for its own sake.** Technical terms only when they add precision.
- **No superlatives.** Don't say "passionate" or "world-class" — let the work speak.
- **Third person in case studies, first person in about/CTA.** The shift is intentional — professional distance in the work, personal directness in the close.

## The Page Order (and Why)

1. **Listing** — gallery, title, facts: who, what, where, work rights
2. **Intro** — the voice
3. **What I bring** — the claims, each with where it was proven
4. **Work** — the proof, filterable
5. **How I work with AI agents** — the method, after the proof
6. **Not yet proven** — the faults, said plainly
7. **References** and **education**
8. **Contact** — the close, with the contact card present the whole way on a laptop

## What This Page Is Not

- No animations on scroll — fade-in is filler
- No project screenshots — they invite doubt when not in production
- No skill bars or radar charts — text-only, scannable
- No tech stack logos in a row — identical on every developer site
- No contact form — a copy-email button, a mailto link and the resume PDF instead
