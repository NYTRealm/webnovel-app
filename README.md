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

3. Create a Supabase project and push schema (see `supabase/schema.sql`). On Windows/PowerShell you can run:

```powershell
# create a supabase project via dashboard and then run (if using psql)
psql -h <host> -U <user> -d <db> -f supabase/schema.sql
```

4. Run seed script to populate example data:

```bash
pnpm run seed
# or: npm run seed
```

5. Start dev server

```bash
pnpm dev
# or: npm run dev
```

6. Quick env check

```bash
pnpm run check-env
```

7. RSS & search endpoints

- RSS: `GET /api/rss` will return an RSS feed (returns a sample feed if Supabase is not configured)
- Search: `POST /api/search` with JSON `{ "q": "keyword" }` returns matching series

Notes:
- Add Stripe keys to `.env.local` to enable subscriptions/paid chapters.
- CI: GitHub Actions are included in `.github/workflows`.
- Deploy: Vercel config `vercel.json` is included.

Next steps: configure Supabase, add Stripe keys, and run the dev server.

Git & deploy (recommended):

1. Create a GitHub repo and push the project:

```bash
git remote add origin git@github.com:<your-username>/webnovel-app.git
git branch -M main
git push -u origin main
```

2. Add required secrets in GitHub (Repository Settings -> Secrets):
- `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_ANON_KEY`
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `VERCEL_TOKEN`, `VERCEL_PROJECT_ID`, `VERCEL_ORG_ID` (for GitHub Actions deploy)

3. Connect the repo to Vercel and set the same environment variables there.

If you'd like, I can create the GitHub repo and push for you if you provide a GitHub token or authenticate with the GitHub CLI.
