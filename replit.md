# Fieldfare

A civilian-market MRE and ration pack e-commerce web app for everyday people — travellers, hikers, preppers, hunters, students, and van-lifers.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/fieldfare run dev` — run the frontend (port 21388)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS v4 + Framer Motion
- Fonts: Playfair Display (headings) + DM Sans (body) via Google Fonts
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- AI: Anthropic SDK (Claude) — user's own `ANTHROPIC_API_KEY`
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — single source of truth for all API contracts
- `lib/db/src/schema/` — Drizzle schema (questionnaire submissions table)
- `artifacts/api-server/src/data/products.ts` — static product catalogue (24 variants)
- `artifacts/api-server/src/routes/` — Express route handlers
- `artifacts/fieldfare/src/config.ts` — central toggle config (variant mode, questionnaire on/off)
- `artifacts/fieldfare/src/contexts/ThemeContext.tsx` — variant + persona theme state
- `artifacts/fieldfare/src/contexts/CartContext.tsx` — cart state (localStorage)
- `artifacts/fieldfare/src/components/questionnaires/` — modular questionnaire components

## Architecture decisions

- **Two-variant system via URL param** (`?variant=base` or `?variant=morphing`). ThemeContext reads `window.location.search` on mount (not the wouter hook, since ThemeProvider sits outside WouterRouter).
- **Claude proxy on the server** — `ANTHROPIC_API_KEY` never reaches the browser. Falls back silently to base theme if the key is missing or if the API call fails.
- **Questionnaire modularity** — both Entry and Exit questionnaires are fully self-contained components controlled by `SITE_CONFIG` flags in `src/config.ts`. Removing them means deleting those files and toggling the config; no other code is touched.
- **Static product data** — products are defined in `artifacts/api-server/src/data/products.ts`, not in the database. 24 variants (6 products × 4 dietary variations). Easy to edit and seed later.
- **Mockup payments** — no real gateway. Checkout calls `POST /api/orders` which returns a mock order ID.

## Product

- **7 pages**: Home, Shop (filterable), Product Detail, Cart, Checkout (with order success), FAQ, About
- **Two site variants**: base (static Fieldfare theme) and morphing (Claude-driven persona personalisation)
- **Entry chat questionnaire** (morphing only): conversational chat UI powered by Claude, determines user persona, morphs site colours and product ordering
- **Exit questionnaire** (both variants): placeholder 4-question overlay, submissions stored in DB
- **24 products**: 6h / 12h / Day Ration + 3-Day / 7-Day / 30-Day Bundles in Standard / High Protein / Keto / Coeliac variations

## User preferences

- ANTHROPIC_API_KEY will be provided by the user later — build gracefully degrades without it

## Gotchas

- ThemeProvider must stay outside WouterRouter in App.tsx — use `window.location.search` not `useLocation()` for the variant param
- Deep imports from `@workspace/api-client-react/src/generated/*` are invalid — always import from `@workspace/api-client-react` barrel
- Claude model: `claude-sonnet-4-20250514` as specified in the PRD
- After any OpenAPI spec change, run `pnpm --filter @workspace/api-spec run codegen` AND `pnpm run typecheck:libs` before touching backend routes

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
