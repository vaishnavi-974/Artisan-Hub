# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### Artisan Path (`artifacts/artisan-path`)

A full-featured React + Vite web application for Indian artisans and craft lovers.

**Features:**
- Dual mode: User Mode (browse products, learn, find teachers, events) and Artisan Mode (add products, portfolio, events)
- Dynamic navigation that changes based on mode (Learn & Teachers hidden in Artisan mode)
- Product management with image upload (base64) and category-based fallback images
- AI Analysis popup (simulated): description, suggested price, demand, improvements, steps
- Portfolio page with artisan profile (name, skill, city, teaching availability) — globally saved to localStorage
- Multilingual support: English, Hindi, Telugu, Tamil, Kannada, Marathi, Bengali, Urdu
- Teachers page with category and city filtering + demo teachers
- Learn page showing product steps as courses
- Events page — artisans see events to join, users see artisan events to book
- Warm cream + orange design with rounded cards, shadows, hover effects, responsive grid

**Tech:** React 18, Vite, Tailwind CSS v4, localStorage persistence (no backend required)
