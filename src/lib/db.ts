import "server-only";
import { neon } from "@neondatabase/serverless";
import type { AuditInput, AuditResult } from "./audit-schema";

const sql = process.env.DATABASE_URL ? neon(process.env.DATABASE_URL) : null;

/** Saves an audit and returns its id. Returns null when no database is configured. */
export async function saveAudit(
  input: AuditInput,
  result: AuditResult,
  meta: { locale: string; utm?: Record<string, string> },
): Promise<string | null> {
  if (!sql) return null;
  const rows = await sql`
    insert into audits (locale, audience, about, task, hours_per_week, result, utm)
    values (${meta.locale}, ${input.audience}, ${input.about}, ${input.task},
            ${input.hoursPerWeek}, ${JSON.stringify(result)}, ${meta.utm ? JSON.stringify(meta.utm) : null})
    returning id`;
  return (rows[0]?.id as string) ?? null;
}

export async function saveLead(lead: { auditId: string | null; name: string; email: string }) {
  if (!sql) return;
  await sql`
    insert into leads (audit_id, name, email)
    values (${lead.auditId}, ${lead.name || null}, ${lead.email})`;
}
