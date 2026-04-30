# RoadmapAI

An AI-powered learning roadmap generator and study tracker. Built with React 19, TypeScript, Vite, Tailwind CSS, and shadcn/ui.

## Features

- **AI Roadmap Generation** — enter any topic and get a structured learning path with modules, lessons, and topics
- **Study Tracking** — mark topics as completed, track progress per roadmap
- **Flashcards & Quizzes** — AI-generated study aids for each topic
- **Chat** — ask questions about your study topic with AI tutor support
- **Topic Summaries** — Markdown-formatted AI-generated lesson content
- **Multi-theme** — 5 color palettes (default, forest, ocean, sunset, midnight) with light/dark mode

## Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Build | Vite 6 + SWC |
| Language | TypeScript (lenient — strict mode off) |
| Styling | Tailwind CSS 3 + shadcn/ui |
| Routing | React Router 6 (client-side SPA) |
| State | React Context (6 providers) |
| Data | localStorage (no backend) |
| AI | OpenAI-compatible API (configured in-app) |
| PWA | vite-plugin-pwa with Workbox |
| Deployment | Vercel or Docker (nginx) |

## Getting Started

```bash
pnpm install
pnpm dev        # → http://localhost:8080
```

### Commands

| Action | Command |
|---|---|
| Dev server (port 8080) | `pnpm dev` |
| Production build | `pnpm build` |
| Lint | `pnpm lint` |
| Preview build | `pnpm preview` |

No test suite or typecheck script is configured.

## Architecture

```
src/
├── main.tsx               # Entrypoint, SW registration
├── App.tsx                # Routes + context providers
├── pages/                 # Route pages (Index, Roadmaps, Chat, Config, NotFound)
├── components/            # Reusable components (chat, quiz, flashcard, layout...)
│   └── ui/                # shadcn/ui primitives — do not edit
├── contexts/              # React Context providers (6 total)
│   ├── AuthContext        # Encryption, unlock/lock, provider config
│   ├── ThemeContext        # Brightness + palette selection
│   ├── RoadmapContext     # Roadmap CRUD + generation
│   ├── ChatContext        # Chat messages
│   ├── ProgressContext    # Study sessions
│   └── GenerationContext  # Generation queue
├── hooks/                 # Utility hooks
├── lib/                   # Core libraries
│   ├── ai.ts              # OpenAI-compatible API client (streaming)
│   ├── encryption.ts      # AES-GCM + PBKDF2 key derivation
│   ├── theme.ts           # Single source of truth for all color tokens
│   ├── storage.ts         # localStorage wrapper
│   ├── prompts.ts         # AI prompt templates
│   └── utils.ts           # cn() helper
└── types/                 # TypeScript interfaces
```

- **No backend.** All data is stored in `localStorage`.
- **AI provider** (OpenAI-compatible) is configured in-app through the settings page. API keys can be encrypted with a master password at rest using AES-GCM + PBKDF2.
- **Routes** are defined in `src/App.tsx` — edit there to add pages.

## Theme System

- **Single source of truth:** `src/lib/theme.ts`
- CSS variables in `src/globals.css` for light/dark + 5 palettes (forest, ocean, sunset, midnight)
- Use semantic Tailwind classes: `bg-hero`, `bg-chat-user`, `bg-quiz-correct`, `text-status-success`, etc.
- Never hardcode Tailwind color names (e.g. `text-indigo-600`). Add new tokens to `src/lib/theme.ts` first.

## Deployment

### Vercel

`vercel.json` rewrites all routes to `/index.html` (SPA fallback). Deploy directly from the repo.

### Docker

```bash
docker build -t roadmapai .
docker run -p 80:80 roadmapai
```

Multi-stage build: `node:22-alpine` → `nginx:1.27-alpine` serving on port 80. Nginx configured for SPA fallback, immutable asset caching, and no-cache for the service worker.

## Environment

No `.env` variables are required at build time. AI provider configuration (URL + API key) is set within the app UI.

## License

Private — internal use.