-- The site runs these automatically on first use (src/lib/db.ts). You can also run them by hand.
create extension if not exists pgcrypto;

create table if not exists audits (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  locale text not null default 'en',
  audience text not null,
  about text not null,
  task text not null,
  hours_per_week numeric not null,
  result jsonb not null,
  utm jsonb
);

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  audit_id uuid references audits(id),
  name text,
  email text not null
);

create index if not exists leads_email_idx on leads (email);
create index if not exists audits_created_at_idx on audits (created_at desc);
