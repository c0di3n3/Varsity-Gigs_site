# Varsity Gigs — System Patterns

## Architecture
Two coexisting codebases:

1. **Static site** (root): Plain HTML, CSS, JavaScript, no build step. Four pages with shared `css/styles.css` and `js/main.js` (mobile nav + footer year). `gigs.html` additionally loads `js/gigs.js` for example gig listings and category filters.

2. **Next.js app** (`src/`): Next.js 16 App Router, React 18, TypeScript, Tailwind CSS.
   - `src/app/layout.tsx` — Root layout with metadata, Inter font, Navbar, Footer, SkipLink
   - `src/app/page.tsx` — Home page (migrated from static index.html)
   - `src/app/about/page.tsx` — About page (partial)
   - `src/app/gigs/page.tsx` — Gigs page (partial)
   - `src/app/organisers/page.tsx` — Organisers page (partial)
   - `src/app/globals.css` — Shared CSS variables and styles (mirrors `css/styles.css`)
   - `src/components/layout/` — Navbar, Footer, Brand
   - `src/components/sections/` — Hero, Steps, CardGrid, Notice, CTA, Card, SectionHead, PromiseItem, FAQItem, CardLink, SplitSection
   - `src/components/ui/` — Button, Actions, Container, Pill, SkipLink
   - `src/data/gigs.ts` — CATEGORIES, GIGS arrays (mirrors `js/gigs.js`)
   - `src/types/index.ts` — Category, Gig, NavItem, ButtonVariant, ButtonSize types
   - `src/lib/utils.ts` — `cn()` utility for class merging

## Key technical decisions
- Tailwind CSS for styling with design tokens matching the static site's CSS variables
- Next.js App Router for the full-stack migration
- TypeScript for type safety
- `cn()` utility (`src/lib/utils.ts`) for conditional class names
- External Tally form for sign-up intake (no custom backend yet)

## Design patterns
- Component-based UI with reusable sections (Hero, CTA, Notice, Steps, CardGrid) and reusable elements (Card, SectionHead, PromiseItem, FAQItem, CardLink, SplitSection)
- Semantic HTML landmarks: `header`, `main`, `section`, `footer`
- Skip link for keyboard navigation
- Sticky header with mobile hamburger menu
- Dark teal header/footer, mist background sections, amber CTAs
- Grid layouts: grid-2 (640px+), grid-3 (960px+)
- Pill badges for status (e.g., "Early-stage pilot")
- Notice boxes with amber left border for important announcements
- FAQ using `<details>`/`<summary>` disclosure widgets

## Component relationships
- `RootLayout` wraps all pages with `Navbar` + `Footer`
- Page components compose section components (Hero, CTA, Notice, Steps, CardGrid) and element components (Card, SectionHead, PromiseItem, FAQItem, CardLink, SplitSection)
- Section components compose UI components (Button, Actions, Pill)
- `gig-card.tsx` and `gig-filters.tsx` render gig data from `src/data/gigs.ts`

## Critical implementation paths
- Content must match `ABOUT.md` specifications exactly (no invented stats/testimonials)
- All sign-up links point to https://tally.so/r/q54a08
- POPIA consent line near every sign-up form link
- Early-stage honesty messaging on every page
- Placeholders preserved until founder confirmation