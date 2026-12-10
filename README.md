# MSSN LASU website

The website of the Muslim Students' Society of Nigeria, Lagos State University branch.

**Live:** https://mssn-lasu.mssn-lasu.workers.dev

## Stack

- Next.js (App Router), TypeScript, Tailwind CSS v4
- Motion (Framer Motion) for animation
- Supabase: auth and database (schema in `supabase/migrations/`)
- Cloudflare Workers via OpenNext for hosting; Cloudflare R2 for images

## Local setup

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the Supabase values
3. `npm run dev`

## Database changes

Every change is a numbered SQL file in `supabase/migrations/`.
Run new files in order in the Supabase SQL Editor, then commit them.

## Deploying

Deploys are manual. After a pull request is merged into `main`:

    git switch main && git pull && npm run deploy

Wrangler must be logged in to the MSSN Cloudflare account (`npx wrangler whoami`).
The account is pinned in `wrangler.jsonc`, so a deploy cannot go to another account.

## Checks before every commit

npx tsc --noEmit && npm run build