# Brandon Lange · freelance site

Next.js 16 site that turns visitors into leads with a free, AI-generated **AI & Automation Audit**.

## What's here

- `src/app/[lang]/` – pages (home, services, about, audit). All copy lives in `src/i18n/en.ts`.
- `src/proxy.ts` – redirects `/` and other locale-less paths to `/en`. To add a language, add it to
  `src/i18n/config.ts` and create a matching dictionary next to `en.ts`.
- `src/app/api/audit` – takes the visitor's answers, asks Claude for 3 automation ideas, stores the audit.
- `src/app/api/lead` – saves the visitor's email, emails them the full plan, and notifies Brandon.
- `db/schema.sql` – the `audits` and `leads` tables.

## Run locally

```bash
cp .env.example .env.local   # fill in at least ANTHROPIC_API_KEY
npm install
npm run dev
```

## Deploy on Vercel

1. Import this repo in Vercel.
2. Add a Postgres database from the Vercel Marketplace (Neon) and run `db/schema.sql` against it.
3. Create a Resend account, verify your domain, and set the email variables.
4. Create a free Cal.com account with a 20-minute event and set `NEXT_PUBLIC_BOOKING_URL`.
5. Set the rest of the variables from `.env.example` and deploy.
