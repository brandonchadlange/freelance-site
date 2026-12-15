import { auditInputSchema, auditResultSchema } from "@/lib/audit-schema";
import { generateAudit } from "@/lib/audit";
import { saveAudit } from "@/lib/db";
import { sign } from "@/lib/signing";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { isLocale } from "@/i18n/config";

export const maxDuration = 60;

export async function POST(req: Request) {
  if (!rateLimit(`audit:${clientIp(req)}`, 8, 60 * 60 * 1000)) {
    return Response.json({ error: "rate_limited" }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = auditInputSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "invalid_input" }, { status: 400 });
  }
  const input = parsed.data;
  const locale = typeof body?.locale === "string" && isLocale(body.locale) ? body.locale : "en";
  const utm = typeof body?.utm === "object" && body.utm ? (body.utm as Record<string, string>) : undefined;

  try {
    // Re-parse so key order is canonical; the lead endpoint re-parses and checks the signature.
    const result = auditResultSchema.parse(await generateAudit(input));
    const auditId = await saveAudit(input, result, { locale, utm }).catch((err) => {
      console.error("saveAudit failed", err);
      return null;
    });
    const payload = { auditId, input, result };
    return Response.json({ ...payload, signature: sign(payload) });
  } catch (err) {
    console.error("generateAudit failed", err);
    return Response.json({ error: "generation_failed" }, { status: 502 });
  }
}
