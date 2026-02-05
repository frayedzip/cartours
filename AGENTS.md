# Repository Guidelines

## Project Structure & Module Organization
- `app/`: Next.js App Router entry point. Use route segments as folders with `page.js`, `layout.js`, and optional `loading.js`/`error.js`. Create feature folders as needed (e.g., `app/dashboard/`).
- `public/`: Static assets served from `/` (e.g., `public/globe.svg`).
- `app/globals.css`: Global styles. Tailwind v4 is configured via PostCSS.
- Config: `next.config.mjs`, `eslint.config.mjs`, `postcss.config.mjs`, `jsconfig.json` (alias `@/*`).
- Build artifacts: `.next/` (ignored by Git).

## Build, Test, and Development Commands
- `npm run dev`: Start the dev server at `http://localhost:3000`.
- `npm run build`: Production build into `.next/`.
- `npm run start`: Run the built app in production mode.
- `npm run lint`: Lint with ESLint (Next.js core‑web‑vitals rules).

## Coding Style & Naming Conventions
- Language: JavaScript/React (ES modules), 2‑space indentation.
- Components: Functional components and hooks; prefer Server Components unless client‑only (`"use client"`).
- Naming: Route folders/file names in kebab‑case; shared components in PascalCase (e.g., `app/components/Button.jsx`).
- Imports: Prefer alias `@/` (e.g., `import Button from '@/app/components/Button'`).
- Styling: Tailwind utilities; keep global styles in `app/globals.css`.
- Run `npm run lint` before committing; fix warnings when feasible.

## Testing Guidelines
- No test runner is configured yet. If adding tests:
  - Unit: Jest + React Testing Library; name files `**/__tests__/**/*.(test|spec).(js|tsx)`.
  - E2E: Playwright under `e2e/` with `*.spec.ts`.
  - Target meaningful coverage on core routes/components; document any setup.

## Commit & Pull Request Guidelines
- Commits: Concise, imperative mood; optionally follow Conventional Commits (`feat:`, `fix:`, `chore:`).
- PRs: Include summary, motivation, screenshots for UI changes, steps to test, and linked issues (e.g., `Closes #123`).
- Scope PRs narrowly; ensure `npm run lint` passes and app builds.

## Security & Configuration Tips
- Do not commit secrets. Use environment variables; only expose public values with `NEXT_PUBLIC_`.
- Validate/sanitize user input in server actions and API routes.

