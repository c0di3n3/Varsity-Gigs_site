# Varsity Gigs — Tech Context

## Technologies used
- **Next.js 16.4.6** — App Router, React framework
- **React 18.3.1** — UI library
- **TypeScript 5.5.0** — Type safety
- **Tailwind CSS 3.4.3** — Styling
- **PostCSS 8.4.38** — CSS processing with Tailwind + Autoprefixer
- **ESLint 8.57.0** with `eslint-config-next` — Linting

## Development setup
- `npm run dev` — Start Next.js dev server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
- Static site preview: `python3 -m http.server 8000` then open http://localhost:8000

## Technical constraints
- Copy source of truth: `ABOUT.md` — no invented facts, numbers, testimonials, partner names, or logos
- Free for students (South African employment-agency rules restrict charging work seekers)
- POPIA-compliant consent language near sign-up forms
- Early-stage honesty: never overclaim scale, stats, or partnerships
- Placeholders preserved until founder confirmation (organiser contact, founder bio/photo, cities/campuses, pilot permissions, agency registration)

## Dependencies
- Runtime: `next`, `react`, `react-dom`
- Dev: `@types/node`, `@types/react`, `@types/react-dom`, `autoprefixer`, `eslint`, `eslint-config-next`, `postcss`, `tailwindcss`, `typescript`

## Tool usage patterns
- `cn()` utility from `src/lib/utils.ts` for merging Tailwind classes
- `@/*` path alias mapped to `./src/*`
- Metadata exported from `layout.tsx` for SEO
- `next/link` for internal navigation
- External links use `target="_blank" rel="noopener"`
- Font: Poppins loaded via Google Fonts in static HTML; `next/font/google` Inter used in Next.js layout