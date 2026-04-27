# Personal Website (Next.js + Prisma + SQLite)

A playful, expressive, and polished full-stack personal website built with one Next.js codebase for both frontend and backend.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Motion for React (`motion/react`)
- Prisma ORM
- SQLite for local development

## Quick Start

```bash
cd personalWeb
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run prisma:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API Routes

- `GET /api/profile`
- `GET /api/timeline`
- `GET /api/projects`
- `GET /api/interests`
- `GET /api/lately`
- `GET /api/socials`

## Content Editing Guide

Replace placeholder content in:

- `prisma/seed.ts` (profile story, timeline, projects, interests, updates, socials)
- Optional UI polish in:
  - `sections/hero-section.tsx`
  - `sections/timeline-section.tsx`
  - `sections/projects-section.tsx`

After editing seed data, run:

```bash
npm run prisma:seed
```

## Database Notes

- Local dev uses SQLite (`DATABASE_URL="file:./dev.db"`).
- Prisma models are in `prisma/schema.prisma`.
- To move to Postgres later, change `datasource db` provider and `DATABASE_URL`, then run a new migration.

## Deployment Note (Vercel)

- This project deploys on Vercel as a standard Next.js app.
- SQLite is not ideal for production on serverless platforms.
- Recommended upgrade path:
  1. Switch Prisma datasource to Postgres.
  2. Use a managed Postgres provider.
  3. Set `DATABASE_URL` in Vercel environment variables.
  4. Run Prisma migrations in CI or via deployment workflow.

## Project Structure

```text
app/
  api/
  globals.css
  layout.tsx
  loading.tsx
  page.tsx
components/
lib/
prisma/
sections/
```
