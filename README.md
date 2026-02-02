# Webnovel App — Starter

This is a scaffold for a webnovel platform built with Next.js (App Router), TypeScript, Tailwind CSS, Supabase (Auth/DB/Storage), Stripe (payments), and TipTap editor.

Quick start:

1. Install dependencies

```bash
pnpm install
# or npm install
```

2. Copy environment files and fill in your keys

```bash
cp .env.local.example .env.local
cp supabase/.env.example supabase/.env
```

3. Create a Supabase project and push schema (see `supabase/schema.sql`).

4. Run seed script to populate example data:

```bash
pnpm run seed
```

5. Start dev server

```bash
pnpm dev
```

Notes:
- Add Stripe keys to `.env.local` to enable subscriptions/paid chapters.
- CI: GitHub Actions are included in `.github/workflows`.
- Deploy: Vercel config `vercel.json` is included.

Next steps: configure Supabase, add Stripe keys, and run the dev server.
