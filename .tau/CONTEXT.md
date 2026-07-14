# tau — app context

<!-- ===================================================================== -->
<!-- STATIC — template manifest. Do NOT edit. Facts about the base image.  -->
<!-- ===================================================================== -->

## Stack
- Runtime: Bun 1.3
- Frontend: Vite + React + TypeScript + Tailwind v4 + shadcn/ui
- Dev preview: Vite on port 5173

## Conventions
- Import alias: `@/*` -> `./src/*`
- Routing is mounted in `src/main.tsx` (BrowserRouter); add pages as `<Route>`s in `src/App.tsx`
- React Query client is provided in `src/main.tsx` — use `useQuery`/`useMutation` directly
- Toasts: `<Toaster />` (sonner) is mounted in `src/main.tsx` — call `toast()` from `sonner` anywhere
- Tooltips: `<TooltipProvider>` wraps the app in `src/main.tsx` — use `<Tooltip>` without re-wrapping
- `src/App.tsx` has a catch-all `*` 404 route — keep it last when adding routes
- Theme: **Spotify-inspired**, **dark by default** (`<html class="dark">`). Both themes live in `src/index.css`: `:root` = light, `.dark` = dark (Spotify green `#1DB954` primary; dark surfaces step `#121212` -> `#181818` -> `#282828`, muted text `#b3b3b3`). Style with shadcn tokens (`bg-background`, `text-foreground`, `bg-primary`, `bg-card`, `text-muted-foreground`, `border-border`, …) — never hardcode hex colors. A **theme switcher just works** by toggling the `dark` class on `<html>` (persist the choice in `localStorage`); for light-only, default to no `dark` class. Edit the palettes in `index.css` rather than introducing parallel color systems.
- Secrets go in `.env` (gitignored); never commit them

## Pre-installed dependencies (do not reinstall)
- Routing/data: react-router-dom, @tanstack/react-query, zustand, date-fns
- Forms: react-hook-form, zod, @hookform/resolvers
- UI primitives: class-variance-authority, clsx, tailwind-merge, lucide-react, tw-animate-css

## Pre-installed shadcn/ui components (do not re-add)
button input label textarea card badge separator skeleton select checkbox switch radio-group slider dialog alert-dialog sheet popover tooltip dropdown-menu alert sonner tabs accordion avatar scroll-area table

## Adding more
- New shadcn component: `bunx --bun shadcn@latest add <name> -y`
- New dependency: `bun add <pkg>`
- Heavy/niche libs are intentionally NOT pre-installed (charts=recharts,
  carousel=embla, calendar=react-day-picker, drawer=vaul, command=cmdk,
  animation=framer-motion) — install them on demand if a task needs them.

## Implementation complexity — default to the simplest tier
This is a **frontend-only** app: there is no server and no database. Keep all
state and persistence in the browser. Pick the LOWEST tier that satisfies the ask:
- **Tier 1 — React state (default):** `useState`/`useReducer`/Zustand for all UI
  state. Covers most requests (todo, counter, form, quiz, calculator, filter…).
- **Tier 2 — localStorage:** only when data must survive a refresh ("save between
  sessions", "remember my entries"). Use Zustand `persist` or a thin wrapper.
There is no Tier 3 here. If a request genuinely needs a server or shared/multi-user
data, say so plainly — this template cannot provide it.

<!-- ===================================================================== -->
<!-- DYNAMIC — tau maintains everything below. Update after each change.    -->
<!-- ===================================================================== -->

## Current app
A single centered "Click me" button on a dark background. Clicking it toasts a random inspirational quote via sonner. One route: `/` renders the button in the middle of the screen.
