# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Conjure is a sophisticated habit tracking, time management, and behavioral achievement platform. It combines habits, time tracking, objectives, and measurements into a unified data-driven system with a rules engine and automation capabilities.

**Current Status**: Pre-alpha - frontend UI layer only. No backend implementation yet.

## Development Commands

```bash
npm run dev      # Start development server on localhost:3000
npm run build    # Build for production (Next.js)
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Tech Stack

- **Framework**: Next.js 16 with App Router (React Server Components)
- **Language**: TypeScript (strict mode)
- **Database**: PostgreSQL + Drizzle ORM
- **Auth**: BetterAuth (sessions, OAuth providers)
- **State Management**: Zustand (client) + TanStack Query (server state)
- **UI Components**: React 19 + shadcn/ui (Radix UI primitives, "new-york" style)
- **Styling**: Tailwind CSS v4
- **Forms**: React Hook Form + Zod validation
- **Charts**: Recharts
- **Date Handling**: date-fns
- **Background Jobs**: trigger.dev
- **Billing**: Polar

## Architecture

### Frontend Structure

```
app/                    # Next.js App Router pages
├── analytics/         # Analytics dashboard
├── habits/            # Habit tracking (core module)
├── integrations/      # External service integrations
├── measurements/      # Measurements logging
├── objectives/        # Goals and objectives
├── rules/             # Automation rules engine
├── settings/          # User settings
└── time/              # Time tracking

components/
├── ui/               # shadcn/ui base components (do not modify directly)
└── [feature]/        # Feature-specific components
```

### Key Design Principles

1. **Feature-based organization**: Components are organized by feature domain, not by component type
2. **shadcn/ui pattern**: UI components in `components/ui/` are from shadcn/ui - modify by updating via CLI, then extend
3. **Dark mode first**: Dark mode is enabled by default via `next-themes`
4. **Type safety**: All data should be strongly typed with TypeScript
5. **Server Components by default**: Use RSC for data fetching, only use client components when needed (interactivity, browser APIs, context)

### Data Fetching Patterns

- **Server Components**: Fetch data directly using Drizzle queries, no API layer needed
- **Client Components**: Use TanStack Query for caching and real-time updates
- **Mutations**: Use Server Actions for writes (creates, updates, deletes)
- **Background Jobs**: Use trigger.dev for long-running tasks (analytics aggregation, integrations sync)

## Core Modules (From PRD.md)

### Habits Module
Multiple completion types: binary, numeric, duration, progress (0-100), text, counter. Features include streak tracking, categories, smart reminders, and habit relationship visualization.

### Time Tracking Module
Integrated with habits - start/stop timer, manual entry, backdated logging, time allocation to habits.

### Objectives Module
Long-term goal tracking with progress calculation linked to daily habits.

### Measurements Module
Flexible data logging with chart visualization and health data integration plans.

### Rules Engine
Trigger-condition-action automation system with external service integrations.

## Integration Targets (Planned)

Apple Health, Strava, Withings, Zapier, and a developer API for custom integrations.

## Reference Documentation

- **PRD.md**: Comprehensive product requirements with detailed feature specifications
