import "server-only";
import { neon } from "@neondatabase/serverless";
import type { AuditInput, AuditResult } from "./audit-schema";

const sql = process.env.DATABASE_URL ? neon(process.env.DATABASE_URL) : null;

// Creates the tables on first use, so a fresh database needs no manual setup.
// Mirrors db/schema.sql; every statement is idempotent.
let schemaReady: Promise<void> | null = null;
function ensureSchema(db: NonNullable<typeof sql>) {
  schemaReady ??= (async () => {
    await db`create extension if not exists pgcrypto`;
    await db`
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
      )`;
    await db`
      create table if not exists leads (
        id uuid primary key default gen_random_uuid(),
        created_at timestamptz not null default now(),
        audit_id uuid references audits(id),
        name text,
        email text not null
      )`;
    await db`create index if not exists leads_email_idx on leads (email)`;
    await db`create index if not exists audits_created_at_idx on audits (created_at desc)`;
  })().catch((err) => {
    schemaReady = null; // retry on the next request
    throw err;
  });
  return schemaReady;
}

/** Saves an audit and returns its id. Returns null when no database is configured. */
export async function saveAudit(
  input: AuditInput,
  result: AuditResult,
  meta: { locale: string; utm?: Record<string, string> },
): Promise<string | null> {
  if (!sql) return null;
  await ensureSchema(sql);
  const rows = await sql`
    insert into audits (locale, audience, about, task, hours_per_week, result, utm)
    values (${meta.locale}, ${input.audience}, ${input.about}, ${input.task},
            ${input.hoursPerWeek}, ${JSON.stringify(result)}, ${meta.utm ? JSON.stringify(meta.utm) : null})
    returning id`;
  return (rows[0]?.id as string) ?? null;
}

export async function saveLead(lead: { auditId: string | null; name: string; email: string }) {
  if (!sql) return;
  await ensureSchema(sql);
  await sql`
    insert into leads (audit_id, name, email)
    values (${lead.auditId}, ${lead.name || null}, ${lead.email})`;
}
