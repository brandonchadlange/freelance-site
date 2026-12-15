// Gathers last week's funnel numbers (PostHog) and audit submissions (Postgres)
// into review-data/latest.json for the weekly review. No emails or names are collected.
//
// Env: POSTHOG_PERSONAL_API_KEY, POSTHOG_PROJECT_ID, POSTHOG_HOST (default https://eu.posthog.com), DATABASE_URL
import { mkdir, writeFile } from "node:fs/promises";
import { neon } from "@neondatabase/serverless";

const posthogHost = process.env.POSTHOG_HOST ?? "https://eu.posthog.com";
const { POSTHOG_PERSONAL_API_KEY: phKey, POSTHOG_PROJECT_ID: phProject, DATABASE_URL } = process.env;

async function hogql(name, query) {
  const res = await fetch(`${posthogHost}/api/projects/${phProject}/query/`, {
    method: "POST",
    headers: { Authorization: `Bearer ${phKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: { kind: "HogQLQuery", query }, name }),
  });
  if (!res.ok) throw new Error(`PostHog query "${name}" failed: ${res.status} ${await res.text()}`);
  const data = await res.json();
  return data.results.map((row) => Object.fromEntries(data.columns.map((c, i) => [c, row[i]])));
}

const FUNNEL = ["$pageview", "cta_clicked", "audit_started", "audit_submitted", "audit_completed", "audit_failed", "lead_submitted", "booking_clicked"];
const eventList = FUNNEL.map((e) => `'${e}'`).join(",");

async function collectPosthog() {
  if (!phKey || !phProject) return { skipped: "POSTHOG_PERSONAL_API_KEY or POSTHOG_PROJECT_ID not set" };
  return {
    funnelThisWeekVsLast: await hogql(
      "weekly funnel",
      `SELECT event,
              countIf(timestamp >= now() - INTERVAL 7 DAY) AS this_week,
              countIf(timestamp < now() - INTERVAL 7 DAY) AS last_week,
              uniqIf(distinct_id, timestamp >= now() - INTERVAL 7 DAY) AS visitors_this_week
       FROM events
       WHERE event IN (${eventList}) AND timestamp >= now() - INTERVAL 14 DAY
       GROUP BY event`,
    ),
    clicksByLocation28d: await hogql(
      "clicks by location",
      `SELECT event, properties.location AS location, count() AS clicks
       FROM events
       WHERE event IN ('cta_clicked', 'booking_clicked') AND timestamp >= now() - INTERVAL 28 DAY
       GROUP BY event, location ORDER BY clicks DESC`,
    ),
    pageviewsByPath7d: await hogql(
      "pageviews by path",
      `SELECT properties.$pathname AS path, count() AS views, uniq(distinct_id) AS visitors
       FROM events WHERE event = '$pageview' AND timestamp >= now() - INTERVAL 7 DAY
       GROUP BY path ORDER BY views DESC LIMIT 20`,
    ),
    trafficSources7d: await hogql(
      "traffic sources",
      `SELECT coalesce(properties.utm_source, properties.$referring_domain, 'direct') AS source, uniq(distinct_id) AS visitors
       FROM events WHERE event = '$pageview' AND timestamp >= now() - INTERVAL 7 DAY
       GROUP BY source ORDER BY visitors DESC LIMIT 15`,
    ),
    headlineExperimentAllTime: await hogql(
      "headline experiment",
      `SELECT properties.\`$feature/hero-headline\` AS variant,
              uniqIf(distinct_id, event = '$pageview') AS visitors,
              uniqIf(distinct_id, event = 'audit_started') AS started_audit,
              uniqIf(distinct_id, event = 'lead_submitted') AS leads,
              uniqIf(distinct_id, event = 'booking_clicked') AS booking_clicks
       FROM events
       WHERE properties.\`$feature/hero-headline\` IS NOT NULL
       GROUP BY variant`,
    ),
  };
}

async function collectAudits() {
  if (!DATABASE_URL) return { skipped: "DATABASE_URL not set" };
  const sql = neon(DATABASE_URL);
  const audits = await sql`
    select created_at, audience, about, task, hours_per_week,
           (select json_agg(i->>'title') from jsonb_array_elements(result->'ideas') i) as idea_titles
    from audits where created_at >= now() - interval '7 days'
    order by created_at desc limit 200`;
  const [counts] = await sql`
    select
      (select count(*) from audits where created_at >= now() - interval '7 days') as audits_this_week,
      (select count(*) from leads where created_at >= now() - interval '7 days') as leads_this_week,
      (select count(*) from audits) as audits_all_time,
      (select count(*) from leads) as leads_all_time`;
  return { counts, audits };
}

const settle = (p) => p.catch((err) => ({ error: String(err) }));
const data = {
  generatedAt: new Date().toISOString(),
  posthog: await settle(collectPosthog()),
  database: await settle(collectAudits()),
};

await mkdir("review-data", { recursive: true });
await writeFile("review-data/latest.json", JSON.stringify(data, null, 2));
console.log("Wrote review-data/latest.json");
console.log(JSON.stringify({ posthog: Object.keys(data.posthog), database: data.database.counts ?? data.database }, null, 2));
