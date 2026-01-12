# GitHub Copilot / AI Agent Instructions — soloML Portfolio

Quick orienting notes for AI agents working in this repository.

## Goal
Help contributors rapidly make safe, small improvements and fixes in a Next.js 16 + TypeScript + Tailwind project focused on an AI/ML engineer's portfolio site.

## How the project is structured (big picture)
- `app/` — Next.js App Router pages and layouts (server components by default). See `app/layout.tsx` for global fonts, metadata and the `ThemeProvider` wrapper.
- `app/ask/` — Interactive terminal interface for the portfolio (separate route group, no footer).
- `app/(public)/learning/` — Learning log page powered by Sanity CMS.
- `app/studio/` — Embedded Sanity Studio for CMS management.
- `components/` — Reusable UI primitives. Many components are client components and include the `"use client"` directive.
- `sanity/` — Sanity CMS configuration, schemas, and client.
- `lib/` — Single-source utilities (e.g. `lib/utils.ts`, `lib/themes.ts`).
- `content/projects/` — MDX project files managed by Contentlayer2.
- `app/globals.css` — Tailwind and CSS tokens. Uses a CSS-first Tailwind v4 style with `@theme inline` tokens.
- `public/` — Static assets including custom pixel cursor images.

## Important conventions and patterns
- Next.js 16 App Router is used. Expect server components by default; add `"use client"` at the top of files that rely on browser APIs or hooks.
- Theme and UI styling:
  - Global theme config is in `app/layout.tsx` and `components/theme-provider.tsx` (uses `next-themes`). Default theme is `dark` and the storage key is `theme-mode`.
  - Design tokens and Tailwind utilities live in `app/globals.css`. If you need to change colors, radii, or animation tokens, edit `app/globals.css` (not scattered inline styles).
  - Primary color is red (#ef4444).
- CSS helper `cn` (in `lib/utils.ts`) is the canonical way to compose class names (clsx + twMerge)
- Project content is in `content/projects/*.mdx` managed by Contentlayer2.
- Learning log content is managed via Sanity CMS (`sanity/schemas/learningEntry.ts`).
- `next.config.mjs` disables TypeScript build errors (`typescript.ignoreBuildErrors: true`) and `images.unoptimized: true` — be cautious: type errors may be suppressed during `next build`.

## Developer workflows & common commands
- Setup (npm or pnpm):
  - `npm install`
  - `npm run dev` — runs `next dev` (local dev server)
  - `npm run build` — production build (runs `next build`)
  - `npm start` — serve the built app
  - `npm run lint` — runs `eslint .`
- Sanity Studio is available at `/studio` when running the dev server.
- Verify changes rapidly by running `npm run dev` and visiting the route under test (e.g. `/`, `/introduction`, `/projects`, `/learning`, `/ask`).
- There are no automated tests in the repo; adding tests requires an explicit discussion in the PR.

## Environment Variables (Required for Sanity)
Copy `.env.example` to `.env.local` and fill in:
- `NEXT_PUBLIC_SANITY_PROJECT_ID` — Your Sanity project ID
- `NEXT_PUBLIC_SANITY_DATASET` — Usually "production"

## When making changes (AI agent checklist)
1. Keep changes small and focused (one logical change per PR).
2. Run `npm run lint` and fix reported issues.
3. Run `npm run dev` and manually verify the UI in a browser for visual changes.
4. If you change styling tokens, prefer edits in `app/globals.css`.
5. Do not remove `typescript.ignoreBuildErrors` in `next.config.mjs` without a maintainer-approved migration plan — builds rely on this flag.

## Key components
- `components/terminal.tsx` — Interactive CLI with ~40 commands, snake game, RGB mode
- `components/draggable-window.tsx` — Multi-window terminal system with macOS-style traffic lights
- `components/custom-cursor.tsx` — Pixel-art cursor with click animations
- `components/ui/github-globe.tsx` — Three.js globe on introduction page (dynamically imported)
- `components/public/learning/learning-log-content.tsx` — Learning log timeline display

## Helpful files to inspect during PRs
- `app/layout.tsx` — global layout, fonts, theme provider
- `app/globals.css` — design tokens and Tailwind inline theme
- `sanity/schemas/learningEntry.ts` — Learning log schema
- `components/*` — header, footer, terminal, and page components
- `next.config.mjs` and `package.json` — build behavior and scripts

## If something is unclear
- Ask the repository maintainer in the issue tracker or create a draft PR with a short description and screenshots for visual changes.
