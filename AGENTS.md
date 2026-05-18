# AGENTS.md — Tubod Municipality Agriculture Information System

## Overview
Comprehensive agriculture information management system for the Municipality of Tubod, Surigao del Norte. The system facilitates farmer registration, crop monitoring, agricultural program management, and data analytics to support agricultural development and decision-making processes in the municipality.

## Stack
- **Monorepo**: Turborepo + pnpm
- **Frontend**: Next.js 16 + Tailwind v4 + shadcn/ui
- **Backend**: NestJS 11 + Drizzle ORM
- **Auth**: Better Auth
- **Contracts**: oRPC + Zod
- **DB**: PostgreSQL 17

## Modules
- **Farmers** (`farmer`): First Name, Last Name, Contact Number, Barangay, Farm Size (hectares), Registration Date, Active Status
- **Crops** (`crop`): Crop Name, Variety, Growing Season, Area Planted (ha), Planting Date, Expected Harvest, Farmer ID
- **Programs** (`program`): Program Name, Description, Start Date, End Date, Budget, Number of Beneficiaries, Active Status
- **Harvests** (`harvest`): Crop ID, Harvest Date, Quantity (kg), Quality Grade, Price per Kg, Total Value, Remarks
- **Barangays** (`barangay`): Barangay Name, Barangay Captain, Total Area (ha), Agricultural Area (ha), Population, Number of Farmers

## Commands
- `pnpm dev` — Start all apps
- `pnpm build` — Build everything
- `pnpm db:push` — Push DB schema
- `pnpm db:seed` — Seed data
- `pnpm test` — Run tests
- `pnpm lint` — Lint all

## Structure
```
├── apps/web/         # Next.js frontend
├── apps/backend/     # NestJS API
├── packages/db/      # Drizzle ORM
├── packages/auth/    # Better Auth
├── packages/contracts/ # oRPC + Zod
└── tooling/          # Shared configs
```

Always use `pnpm` (never npm/yarn).