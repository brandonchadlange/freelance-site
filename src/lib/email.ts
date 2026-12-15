import "server-only";
import { Resend } from "resend";
import type { AuditInput, AuditResult } from "./audit-schema";
import { site } from "./site";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const from = process.env.EMAIL_FROM ?? "Brandon Lange <onboarding@resend.dev>";
const notifyTo = process.env.LEAD_NOTIFY_EMAIL;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function planHtml(result: AuditResult) {
  return result.ideas
    .map(
      (idea, i) => `
      <h3 style="margin:24px 0 4px">${i + 1}. ${esc(idea.title)}</h3>
      <p style="margin:0 0 8px">${esc(idea.summary)}</p>
      <ol>${idea.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
      <p style="color:#555;font-size:14px">Tools: ${idea.tools.map(esc).join(", ")} · Est. ${idea.hoursSavedPerWeek} hrs/week saved</p>`,
    )
    .join("");
}

export async function sendPlanToVisitor(to: string, name: string, result: AuditResult) {
  if (!resend) return;
  await resend.emails.send({
    from,
    to,
    replyTo: notifyTo,
    subject: "Your AI & Automation plan",
    html: `<div style="font-family:system-ui,sans-serif;max-width:600px;line-height:1.5">
      <p>Hi ${esc(name || "there")},</p>
      <p>${esc(result.headline)}</p>
      ${planHtml(result)}
      <p><strong>First step:</strong> ${esc(result.firstStep)}</p>
      <p>Want me to build it for you? <a href="${site.bookingUrl}">Book a free 20-minute call</a>, or just reply to this email.</p>
      <p>Brandon</p></div>`,
  });
}

export async function notifyNewLead(lead: { name: string; email: string }, input: AuditInput, result: AuditResult) {
  if (!resend || !notifyTo) return;
  await resend.emails.send({
    from,
    to: notifyTo,
    replyTo: lead.email,
    subject: `New lead: ${lead.name || lead.email} (${input.audience})`,
    html: `<div style="font-family:system-ui,sans-serif;max-width:600px;line-height:1.5">
      <p><strong>${esc(lead.name)}</strong> &lt;${esc(lead.email)}&gt; · ${input.audience}</p>
      <p><strong>About:</strong> ${esc(input.about)}</p>
      <p><strong>Task:</strong> ${esc(input.task)} (${input.hoursPerWeek} hrs/week)</p>
      <hr/>${planHtml(result)}</div>`,
  });
}
