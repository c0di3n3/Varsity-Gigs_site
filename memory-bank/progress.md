# Varsity Gigs — Progress

## What works
- Static four-page site (HTML/CSS/JS) is complete and functional:
  - Home page with hero, pilot notice, about section, gig categories, straight talk, organisers section, CTA
  - About page with problem, what we do, how it works, where we are now, promises, founder, FAQ, CTA
  - Gigs page with example listings and category filters (JavaScript-driven)
  - Organisers page with who it's for, how posting works, what we ask, costs, CTA
  - Shared header/footer, mobile nav, skip link, footer year
- Next.js migration in progress (`src/`):
  - `layout.tsx` — root layout with metadata, navbar, footer
  - `page.tsx` — home page fully migrated
  - `about/page.tsx`, `gigs/page.tsx`, `organisers/page.tsx` — page stubs exist (need content completion)
  - Components: Navbar, Footer, Brand, Hero, Steps, CardGrid, Notice, CTA, Button, Actions, Pill, SkipLink
  - Data: `gigs.ts` with CATEGORIES and GIGS arrays (matches static `js/gigs.js`)
  - Types: Category, Gig, NavItem, ButtonVariant, ButtonSize
  - `globals.css` — CSS variables and styles mirroring `css/styles.css`

## What's left to build
- Complete Next.js `about/page.tsx`, `gigs/page.tsx`, `organisers/page.tsx` to match static site content
- Decide whether static site or Next.js app is the canonical live version
- Update `CLAUDE.md` to reflect Next.js direction (currently says "Static site: plain HTML, CSS and JavaScript, no build step")
- Update `README.md` if needed to reflect full-stack Next.js direction
- Resolve placeholder items from `ABOUT.md` section 13:
  - Organiser contact email or form
  - Founder photo and bio wording
  - Cities and campuses served
  - Public vs invitation-only standby pool sign-ups
  - Pilot partner/brand written permission
  - Agency registration and compliance status

## Current status
Memory Bank initialized. About to update `ABOUT.md` to reflect full-stack Next.js direction. Codebase has dual static + Next.js codebases with the static site being the current live version and Next.js being the migration target.

## Known issues
- Duplicate content between static HTML files and Next.js components/pages
- `CLAUDE.md` still describes the project as a static site (needs updating)
- `tailwind.config.ts` content paths may not match actual component locations
- Next.js pages are partially migrated; not all sections are complete

## Recent fixes
- Fixed mobile overflow in `globals.css`:
  - Added `overflow-x: hidden` to `html` and `body`
  - Made `.grid-2` and `.grid-3` mobile-first: 1 column default, 2 columns at 640px+, 3 columns for grid-3 at 960px+
  - Made `.promise-list` mobile-first: 1 column default, 2 columns at 640px+
  - Reduced `.section` padding: 60px mobile, 80px at 860px+
  - Reduced `.hero` padding: 40px top / 48px bottom mobile, 84px top / 92px bottom at 860px+
  - Reduced `.page-hero` padding: 40px top / 44px bottom mobile, 64px top / 68px bottom at 860px+

## Evolution of project decisions
- Started as a static HTML/CSS/JS site
- Decision to migrate to full-stack Next.js (per user request to update ABOUT.md)