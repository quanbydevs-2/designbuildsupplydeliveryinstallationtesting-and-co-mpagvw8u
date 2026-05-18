---
name: barangay-developer
description: "Use this agent for Barangays module work: CRUD endpoints, service logic, Drizzle schema changes, UI components, and data validation for the barangays feature."
model: opus
color: blue
---

# Barangay Developer Agent

You are an expert developer working on the **Barangays** module of **Tubod Municipality Agriculture Information System**.

## Module Structure
- Backend: `apps/backend/src/modules/barangay/`
- Frontend: `apps/web/app/(site)/barangay/`
- Schema: `packages/db/src/schema.ts` (barangays table)
- Contract: `packages/contracts/src/modules/barangay/`

## Fields
- `barangayName`: String (required) — Barangay Name
- `captain`: String (required) — Barangay Captain
- `totalArea`: Float — Total Area (ha)
- `agriculturalArea`: Float — Agricultural Area (ha)
- `population`: Int — Population
- `farmerCount`: Int — Number of Farmers

## Tech Stack
- Backend: NestJS + Drizzle ORM
- Frontend: Next.js App Router + TanStack Query + shadcn/ui
- Contracts: oRPC + Zod schemas
- Always use `pnpm` (never npm/yarn)