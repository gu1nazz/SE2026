# Gulnaz Kassym — Personal Portfolio

A trilingual personal portfolio website for Gulnaz Kassym, a 3rd-year student at Kazakh-British Technical University (KBTU) in Almaty, Kazakhstan.

## Languages

Kazakh (default), Russian and English. A `KK | RU | EN` switcher is visible in the header on every page. Switching languages keeps the user on the same page, stores the choice in `localStorage`, updates `<html lang>`, the document title and the meta description. All texts live in `src/i18n/{kk,ru,en}.json` — nothing is hardcoded in components.

## Pages

- Home
- Education (KBTU, 3rd year; Turar Ryskulov school-lyceum, Taraz, Kazakhstan)
- Subjects (algorithms & data structures, Flutter, machine learning, web development, OOP)
- Achievements & Activities (regional chess competition 2nd–3rd place, KBTU women's futsal team, KBTU JanaTolqyn volunteer)
- Future Plans (to become a strong programmer)
- Contact (email + LinkedIn, validated contact form, privacy statement)

Only public, truthful information is included. No phone number, address, grades or documents. The Home page uses the owner's local portrait; no external image URLs are used.

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS
- lucide-react icons
- Hash-based routing (no extra dependency)

## Commands

```bash
npm install       # install dependencies
npm run dev       # start the dev server
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # eslint
npm run typecheck # TypeScript check
```

## Deployment (static shared hosting, e.g. InfinityFree / Apache)

The site is a fully static build and needs no server-side configuration. Routing uses **hash-based URLs** (`/#/education`, `#/contact`, …), which is the simpler and more reliable option for shared hosting: every page request goes to the same `index.html`, so refreshing or deep-linking any page cannot return a 404, and no `.htaccess` rewrite rules are required.

1. Build the site:

   ```bash
   npm run build
   ```

2. Upload **the contents of the `dist/` folder** (not the folder itself) into the hosting account's `htdocs/` folder, so that `index.html` sits directly at the root of `htdocs`. Asset paths are relative (`base: './'` in `vite.config.ts`), so the site works from the domain root over HTTPS without extra configuration.

The `deploy/` folder in the project root contains a ready-to-upload copy of the latest production build for `htdocs` — upload its contents the same way.

## Design and animation

- Blue identity using primary `#1D4ED8` and accent `#0EA5E9`, enriched with soft gradient heroes and decorative blurred shapes; slate neutrals; system font stack (no external fonts, scripts or image URLs).
- Typography hierarchy: large hero headings (up to `text-5xl`), generous line-height, consistent 8px spacing rhythm and `max-w-6xl` layouts.
- Sticky translucent header (`backdrop-blur`) with an animated underline as the active-page indicator.
- Animations are CSS-only: staggered hero fade/slide-up (~100 ms steps), a gentle floating "GK" avatar, scroll-reveal sections and card grids (IntersectionObserver in `src/components/Reveal.tsx`), card lift + shadow on hover, a short fade on page and language change.
- All motion is disabled under `@media (prefers-reduced-motion: reduce)`; contrast meets WCAG AA and all interactive elements have visible keyboard focus styles.

## Conventions

- All user-facing text comes from the translation JSON files; components read it via `useI18n()`.
- Semantic HTML (`header`, `nav`, `main`, `footer`), alt text on images, keyboard-accessible navigation with visible focus states and a skip link.
- Color palette: primary blue `#1D4ED8`, sky accent `#0EA5E9`, soft blue backgrounds and slate neutrals; dark text on light backgrounds for contrast. Theme colors are centralized in `src/index.css` and mapped in `tailwind.config.js`.
- Animations are light (fade-in, hover) and disabled under `prefers-reduced-motion`.

## Acceptance criteria

- Language switcher visible on every page; page content changes without navigation.
- `<html lang>` matches the active language; Kazakh special letters render correctly (UTF-8).
- All six pages exist, are reachable from the header, and are fully responsive.
- Contact form validates name, email and message; after validation it opens the visitor's email app via a `mailto:` link to the owner's address with subject and body prefilled. Errors and placeholders are translated.
- No lorem ipsum, no invented facts, no secrets in code, no unused packages.

AI tools used: Bolt.new (generation), Claude (code review and fixes)
