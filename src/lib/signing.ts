import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

// Signs the audit payload so the lead endpoint only emails plans this site actually generated.
const secret = process.env.AUDIT_SIGNING_SECRET ?? "dev-only-secret-change-me";

export function sign(payload: unknown): string {
  return createHmac("sha256", secret).update(JSON.stringify(payload)).digest("hex");
}

export function verify(payload: unknown, signature: string): boolean {
  const expected = Buffer.from(sign(payload), "hex");
  const given = Buffer.from(signature, "hex");
  return expected.length === given.length && timingSafeEqual(expected, given);
}
