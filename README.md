# Brandon Lange · freelance site

Next.js 16 site that turns visitors into leads with a free, AI-generated **AI & Automation Audit**.

## What's here

- `src/app/[lang]/` – pages (home, services, guides, about, audit). Copy lives in `src/i18n/en.ts`.
- `src/i18n/en-guides.ts` – the articles under `/guides`. Add an entry there and its page, the guides index and
  `sitemap.xml` update themselves.
- `src/proxy.ts` – redirects `/` and other locale-less paths to `/en`. To add a language, add it to
  `src/i18n/config.ts` and create a matching dictionary next to `en.ts`.
- `src/app/api/audit` – takes the visitor's answers, asks Claude (via Vercel AI Gateway) for 3 automation ideas, stores the audit.
- `src/app/api/lead` – saves the visitor's email, emails them the full plan, and notifies Brandon.
- `db/schema.sql` – the `audits` and `leads` tables.

## Run locally

```bash
cp .env.example .env.local   # fill in at least AI_GATEWAY_API_KEY
npm install
npm run dev
```

## Deploy on Vercel

1. Import this repo in Vercel.
2. Add a Postgres database from the Vercel Marketplace (Neon). The site creates its tables on first use (`db/schema.sql` shows what it creates).
3. Create a Resend account, verify your domain, and set the email variables.
4. Create a free Cal.com account with a 15-minute event and put its link in `src/lib/site.ts` (or set `NEXT_PUBLIC_BOOKING_URL`).
5. Create a PostHog project (EU cloud), turn on **cookieless server hash mode** in its settings, and set
   `NEXT_PUBLIC_POSTHOG_KEY`.
6. Set the rest of the variables from `.env.example` and deploy.

## Analytics

PostHog runs in cookieless mode (no cookies or local storage, so no consent banner) and is proxied through
`/ingest` so ad blockers don't drop events. Tracked events (`src/lib/analytics.ts`):

| Event | When |
| --- | --- |
| `$pageview` | Every page view |
| `cta_clicked` | A "free audit" button is clicked (`location` says which) |
| `audit_started` | The visitor starts typing in the audit form |
| `audit_submitted` | The audit form is sent |
| `audit_completed` / `audit_failed` | The AI result came back, or didn't |
| `lead_submitted` | The visitor gave their email |
| `booking_clicked` | A "book a call" button is clicked (`location` says which) |

In PostHog, create a **funnel**: `$pageview` → `audit_started` → `audit_completed` → `lead_submitted` →
`booking_clicked`.

### Headline experiment

The hero headline can run an A/B test on the PostHog feature flag `hero-headline`. No test is running now, because
the site needs more traffic first. To start one, add a variant to `home.headlineVariants` in `src/i18n/en.ts` and
create a PostHog experiment with that flag key, the same variant name plus `control`, and `lead_submitted` as the goal.

## Weekly self-improvement

`.github/workflows/weekly-review.yml` runs every Monday (and on demand from the Actions tab). It collects the last
week's PostHog funnel and the audits visitors submitted (no names or emails), then Claude proposes up to three
copy or headline-experiment changes and opens a pull request with a dated report in `docs/weekly-reviews/`.
Nothing changes on the live site until you merge the PR. The rules Claude follows are in
`.github/weekly-review.md`; edit that file to steer it.

Setup (GitHub → Settings):

1. **Secrets and variables → Actions → Secrets:** `AI_GATEWAY_API_KEY` (an AI Gateway API key; Claude Code runs through the gateway), `POSTHOG_PERSONAL_API_KEY` (a PostHog
   personal API key with "Query" read access), `POSTHOG_PROJECT_ID`, and `DATABASE_URL`.
2. **Actions → General → Workflow permissions:** allow "Read and write permissions" and tick
   "Allow GitHub Actions to create and approve pull requests".
3. Optional: set the `POSTHOG_HOST` variable if your PostHog project is not on the EU cloud.
