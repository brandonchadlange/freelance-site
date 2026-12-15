import { z } from "zod";
import { auditInputSchema, auditResultSchema } from "@/lib/audit-schema";
import { saveLead } from "@/lib/db";
import { notifyNewLead, sendPlanToVisitor } from "@/lib/email";
import { verify } from "@/lib/signing";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const leadSchema = z.object({
  name: z.string().trim().max(100).default(""),
  email: z.email().max(200),
  audit: z.object({
    auditId: z.string().nullable(),
    input: auditInputSchema,
    result: auditResultSchema,
  }),
  signature: z.string().regex(/^[0-9a-f]{64}$/),
});

export async function POST(req: Request) {
  if (!rateLimit(`lead:${clientIp(req)}`, 5, 60 * 60 * 1000)) {
    return Response.json({ error: "rate_limited" }, { status: 429 });
  }
  const parsed = leadSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: "invalid_input" }, { status: 400 });
  }
  const { name, email, audit, signature } = parsed.data;
  if (!verify(audit, signature)) {
    return Response.json({ error: "invalid_signature" }, { status: 400 });
  }

  const results = await Promise.allSettled([
    saveLead({ auditId: audit.auditId, name, email }),
    sendPlanToVisitor(email, name, audit.result),
    notifyNewLead({ name, email }, audit.input, audit.result),
  ]);
  results.forEach((r) => r.status === "rejected" && console.error("lead step failed", r.reason));

  return Response.json({ ok: true });
}
