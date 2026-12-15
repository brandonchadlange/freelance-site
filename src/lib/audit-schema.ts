import { z } from "zod";

export const auditInputSchema = z.object({
  audience: z.enum(["business", "personal"]),
  about: z.string().trim().min(3).max(600),
  task: z.string().trim().min(5).max(1500),
  hoursPerWeek: z.number().min(0).max(80),
  // Honeypot: real visitors never fill this in.
  website: z.string().max(0).optional().default(""),
});
export type AuditInput = z.infer<typeof auditInputSchema>;

export const auditIdeaSchema = z.object({
  title: z.string(),
  summary: z.string(),
  steps: z.array(z.string()),
  tools: z.array(z.string()),
  hoursSavedPerWeek: z.number(),
});

export const auditResultSchema = z.object({
  headline: z.string(),
  ideas: z.array(auditIdeaSchema),
  firstStep: z.string(),
});
export type AuditResult = z.infer<typeof auditResultSchema>;
