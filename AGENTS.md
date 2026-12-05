# AGENTS.md

Guidance for AI agents working on this repository.

## Scope

This project is a static, trilingual (Kazakh / Russian / English) personal portfolio for Gulnaz Kassym. It contains only truthful, public information. Do not add phone numbers, home addresses, grades, documents, or any invented achievements, projects, or claims.

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS (config in `tailwind.config.js`)
- lucide-react for icons
- Hash-based routing implemented in `src/App.tsx` (no router dependency)

## Commands

- `npm run dev` — start the dev server
- `npm run build` — production build (must pass before finishing work)
- `npm run lint` — eslint
- `npm run typecheck` — TypeScript check

## Conventions

- **Translations:** every user-facing string lives in `src/i18n/kk.json`, `ru.json`, and `en.json`. Never hardcode text in components. The three files must stay key-identical. Kazakh is the default language.
- **i18n usage:** components read translations through `useI18n()` from `src/i18n/I18nContext.tsx`. Adding a page means adding its keys to all three JSON files, including `meta.title.*` and `meta.description.*`.
- **Routing:** add new routes to the `ROUTES` map in `src/App.tsx` and the nav links in `src/components/Header.tsx`. Every page renders inside the shared shell (header with language switcher, main, footer).
- **Styling:** Tailwind classes, 8px spacing rhythm, primary blue `#1D4ED8` with sky accent `#0EA5E9` and slate neutrals, no purple/violet hues. Theme variables live in `src/index.css` and are mapped in `tailwind.config.js`. Keep animations light and respect `prefers-reduced-motion`.
- **Accessibility:** semantic landmarks, alt text on images, labeled form fields with `aria-invalid` / `aria-describedby`, visible focus states, skip link.
- **No new dependencies** unless absolutely necessary and requested.

## Acceptance criteria

- `npm run build`, `npm run lint`, and `npm run typecheck` all pass.
- Language switcher (`KK | RU | EN`) is visible on every page, keeps the user on the same page, updates `<html lang>`, title, and meta description, and persists the choice.
- All six pages (Home, Education, Subjects, Achievements & Activities, Future Plans, Contact) are reachable from the header and fully responsive.
- Contact form validation errors are translated into all three languages.
- No secrets, no placeholder text, no fabricated content.
