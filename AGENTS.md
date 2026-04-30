# Roadmap AI — Agent Guide

## Stack

React 19 + TypeScript + Vite (SWC) + Tailwind CSS 3 + shadcn/ui + pnpm.

## Commands

| Action | Command |
|---|---|
| Dev server (port 8080) | `pnpm dev` |
| Build | `pnpm build` |
| Lint (ESLint) | `pnpm lint` |
| Preview production build | `pnpm preview` |

No test framework is installed. No typecheck script in `package.json`.

## Architecture

- **SPA** (React Router, client-side routing). All routes in `src/App.tsx` — edit there when adding pages.
- **No backend.** Data lives in `localStorage`. AI providers are configured in-app via `src/lib/ai.ts` and `src/contexts/AuthContext.tsx`; API keys are encrypted at rest with `src/lib/encryption.ts`.
- **Entrypoint:** `src/main.tsx` → `src/App.tsx`
- **Pages** in `src/pages/`. **Default page** is `src/pages/Index.tsx` — new features must be wired on this page.
- **Context providers** (wrapped in `App.tsx`): `ThemeProvider`, `AuthProvider`, `RoadmapProvider`, `ChatProvider`, `ProgressProvider`, `GenerationProvider`.
- **shadcn/ui** components in `src/components/ui/` — do not edit these files. Create new components in `src/components/` and import from `@/components/ui/*`.
- **`@/` path alias** maps to `src/`.

## Theme System

- **Single source of truth** for all colors: `src/lib/theme.ts`. Never hardcode colors like `text-indigo-600` or Tailwind color names.
- CSS variables in `src/globals.css` mirror theme tokens. Dark mode via `.dark` class on `<html>`. Additional theme palettes (forest, ocean, sunset, midnight) via `.theme-<name>` classes on `<html>` — toggle via `ThemeContext`.
- Available Tailwind utility classes for component colors: `bg-hero`, `bg-chat-user`, `text-chat-user`, `bg-chat-assistant`, `text-chat-assistant`, `bg-quiz-correct/text-quiz-correct/border-quiz-correct`, `bg-quiz-incorrect/...`, `bg-quiz-option-selected/border-quiz-option-selected`, `bg-flashcard-front/back`, `border-flashcard-back`, `text-status-success/bg-status-success`, `text-status-warning/bg-status-warning`, `text-status-locked/bg-status-locked`, `text-status-encrypted/bg-status-encrypted`.
- Adding a color: define in `src/lib/theme.ts` → add CSS variable in `src/globals.css` → use variable in components.

## Vercel

Deployed via `vercel.json` — SPA rewrite rule sends all routes to `/index.html`. No server-side config needed.

## PWA

`vite-plugin-pwa` with auto-update, Workbox (network-first for API routes), cache name `api-cache`. Service worker registered manually in `src/main.tsx`. Manifest language is `pt-BR`.

## Docker

Multi-stage: `node:22-alpine` build, `nginx:1.27-alpine` serve (port 80). Nginx config in `nginx.conf` — SPA fallback, static asset caching, no-cache for `sw.js`.

## TSConfig quirks

- `strict: false`, `noUnusedLocals: false`, `noUnusedParameters: false`, `noImplicitAny: false`, `strictNullChecks: false` — TypeScript is lenient.