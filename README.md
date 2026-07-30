# AI Builders — Enterprise Landing Page

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind v4 · Radix/shadcn · Framer Motion · Recharts

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run typecheck
```

## Content fidelity

**All copy lives in `lib/content.ts`.** No component hardcodes a user-facing
string. A marketing edit is a one-file change, and content fidelity is
auditable by diffing that file alone against the approved v2 document.

Section order in `app/page.tsx` matches the approved build exactly and must not
be reordered.

## Brand tokens

`app/globals.css` → `@theme` block. Same token names as the HTML build:

```
--color-ink  --color-ink-2  --color-paper  --color-surface
--color-rule --color-accent --color-verified
--font-display --font-body --font-mono
```

Replace those values with the real ones from `page.pyramidci.com/ai-builders`.
Nothing else needs to change.

## Unresolved figures

`TBD` in `lib/content.ts` drives every acceptance-rate placeholder. They render
via `components/primitives/Placeholder.tsx` as a dashed high-contrast chip so
the page cannot ship with an unverified number. Set the real figure in one
place and all four instances resolve.

The assessment radar (`components/sections/AssessmentChart.tsx`) shows three
confirmed dimensions (reasoning, judgement, learning) and three explicitly
labelled unconfirmed axes. Values are uniform placeholders, not scores.

## Structure

```
app/          layout.tsx · page.tsx · globals.css
lib/          content.ts (all copy) · utils.ts
components/
  ui/         button · accordion · badge      (shadcn/Radix)
  primitives/ Reveal · Section · SectionHeader · Strip · Counter · Placeholder · icons
  sections/   Nav Hero Metrics Capabilities Roles Network Tier Screening
              Engagement Modernize AssessmentChart Orchestrate Stakeholders
              Faq FinalCta Footer
```

## Notes

- `prefers-reduced-motion` is honoured in `Reveal`, `Counter` and every
  `motion` component — animations resolve to static renders, not slow ones.
- Recharts is dynamically imported with a fixed-height skeleton (no CLS).
- Fonts self-host via `next/font` — no render-blocking Google Fonts request.
- Roles render as a sticky-header table on desktop and an accordion on mobile.
  No horizontal scroll at any breakpoint.
