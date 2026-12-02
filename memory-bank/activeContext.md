# Varsity Gigs — Active Context

## Current work focus
Memory Bank initialized and `ABOUT.md` updated to reflect full-stack Next.js direction. Static HTML/CSS/JS files at root level have been removed — the project is now a pure Next.js website.

## Recent changes
- Removed all static site files: `index.html`, `about.html`, `gigs.html`, `organisers.html`, `css/styles.css`, `js/main.js`, `js/gigs.js`, `css/`, `js/`, `assets/`
- Removed root-level `assets/` (duplicated in `public/assets/`)
- Updated `CLAUDE.md` to describe Next.js App Router project instead of static site
- Updated `ABOUT.md` with platform note about full-stack Next.js
- Created Memory Bank (6 core files)
- **Refactored all pages to use reusable components:**
  - Created `src/components/sections/card.tsx` — Card component with optional stepNum
  - Created `src/components/sections/section-head.tsx` — SectionHead (eyebrow + title + optional description + id)
  - Created `src/components/sections/promise-item.tsx` — PromiseItem (label + description)
  - Created `src/components/sections/faq-item.tsx` — FAQItem (question + answer)
  - Created `src/components/sections/card-link.tsx` — CardLink (Link styled as card)
  - Created `src/components/sections/split-section.tsx` — SplitSection wrapper
  - Refactored `src/app/about/page.tsx` — uses Card, SectionHead, PromiseItem, FAQItem, SplitSection
  - Refactored `src/app/page.tsx` (home) — uses Card, SectionHead, CardLink, SplitSection, PromiseItem
  - Refactored `src/app/organisers/page.tsx` — uses Card, SectionHead, SplitSection, PromiseItem
- **Fixed mobile overflow, padding, and margin issues in `globals.css`:**
  - Added `overflow-x: hidden` to `html` and `body`
  - Made `.grid-2` and `.grid-3` mobile-first: 1 column default, 2 columns at 640px+, 3 columns for grid-3 at 960px+
  - Made `.promise-list` mobile-first: 1 column default, 2 columns at 640px+
  - Reduced `.section` padding: 60px mobile, 80px at 860px+
  - Reduced `.hero` padding: 40px top / 48px bottom mobile, 84px top / 92px bottom at 860px+
  - Reduced `.page-hero` padding: 40px top / 44px bottom mobile, 64px top / 68px bottom at 860px+

## Next steps
- Decide whether `public/assets/` logo files need the official `Varsity_Gigs_Education_Logo.png` and `primary_horizontal_logo.png` from ABOUT.md section 9
- Resolve placeholder items from `ABOUT.md` section 13:
  - Organiser contact email or form
  - Founder photo and bio wording
  - Cities and campuses served
  - Public vs invitation-only standby pool sign-ups
  - Pilot partner/brand written permission
  - Agency registration and compliance status

## Active decisions and considerations
- Project is now a pure Next.js App Router application (no static HTML files)
- `tailwind.config.ts` defines the design system (teal, amber, mist, line, ink, ink-soft colors; Poppins font; breakpoints sm/md/lg)
- Copy source of truth remains `ABOUT.md`
- Sign-up URL: https://tally.so/r/q54a08 (Tally form)
- Placeholders in ABOUT.md section 13 must remain until founder confirms: organiser contact email/form, founder photo/bio, cities/campuses, pilot partner permissions, agency registration status

## Important patterns and preferences
- No fabricated stats, testimonials, awards, or partner logos
- Early-stage honesty: "Now building our first vetted standby pool" rather than implying an established network
- POPIA consent language near every sign-up form link
- One primary CTA per section (amber button, teal text or white text)
- Brand: teal `#1F4E5F`, dark teal `#163B47`, amber `#F2A93B`, Poppins font

## Learnings and project insights
- The project migrated from a dual codebase (static + Next.js) to a single Next.js codebase
- Content specifications in ABOUT.md section 11 define exact page structure for Home About section and About page
- FAQ items must be placeholders until founder confirms cities/campuses