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

## Branches

- `main`: production. This is what the live site is deployed from.
- `dev`: the default branch. Finished work is combined and tested here.
- Personal branches (for example `mionova`): one per developer. Daily work happens here.

Changes move in one direction: personal branch → `dev` → `main`.

1. Before starting an issue, update your branch: `git pull origin dev`
2. Work on one issue at a time and push to your own branch.
3. Open a pull request into `dev`, with `Closes #<issue number>` in the description.
4. When `dev` is tested and ready to release, open a pull request from `dev` into `main`.

Always use merge commits. Never push directly to `dev` or `main`, and never delete `dev` or a personal branch after merging.

## Deploying

Deploys are manual, and only from `main`. After `dev` is merged into `main`:

    git switch main && git pull && npm run deploy

Wrangler must be logged in to the MSSN Cloudflare account (`npx wrangler whoami`).
The account is pinned in `wrangler.jsonc`, so a deploy cannot go to another account.

## Checks before every commit

npx tsc --noEmit && npm run build