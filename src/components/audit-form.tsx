"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import type { Dictionary } from "@/i18n/en";
import type { AuditInput, AuditResult } from "@/lib/audit-schema";
import { track } from "@/lib/analytics";

type AuditResponse = {
  auditId: string | null;
  input: AuditInput;
  result: AuditResult;
  signature: string;
};

const HOUR_OPTIONS = [1, 2, 3, 5, 8, 10, 15, 20];

const field =
  "w-full rounded-2xl border border-ink/15 bg-white px-4 py-3.5 text-base outline-none placeholder:text-ink/35 focus:border-ink focus:ring-4 focus:ring-signal/20";

export function AuditForm({
  t,
  locale,
  bookingUrl,
}: {
  t: Dictionary["audit"];
  locale: string;
  bookingUrl: string;
}) {
  const searchParams = useSearchParams();
  const [audience, setAudience] = useState<"business" | "personal">(
    searchParams.get("for") === "personal" ? "personal" : "business",
  );
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [audit, setAudit] = useState<AuditResponse | null>(null);
  const [leadStatus, setLeadStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [started, setStarted] = useState(false);

  function onFirstInput() {
    if (started) return;
    setStarted(true);
    track("audit_started", { audience });
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const utm = Object.fromEntries(
      [...searchParams.entries()].filter(([k]) => k.startsWith("utm_")),
    );
    const hoursPerWeek = Number(form.get("hours"));
    track("audit_submitted", { audience, hours_per_week: hoursPerWeek });
    setStatus("loading");
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          audience,
          about: form.get("about"),
          task: form.get("task"),
          hoursPerWeek,
          website: form.get("website") ?? "",
          locale,
          utm,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data: AuditResponse = await res.json();
      setAudit(data);
      setStatus("idle");
      track("audit_completed", {
        audience,
        audit_id: data.auditId,
        idea_titles: data.result.ideas.map((i) => i.title),
        hours_saved_total: data.result.ideas.reduce((sum, i) => sum + i.hoursSavedPerWeek, 0),
      });
    } catch (err) {
      setStatus("error");
      track("audit_failed", { audience, reason: String(err) });
    }
  }

  async function onLead(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!audit) return;
    const form = new FormData(e.currentTarget);
    setLeadStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          audit: { auditId: audit.auditId, input: audit.input, result: audit.result },
          signature: audit.signature,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setLeadStatus("done");
      track("lead_submitted", { audience: audit.input.audience, audit_id: audit.auditId });
    } catch {
      setLeadStatus("error");
    }
  }

  if (audit) {
    const unlocked = leadStatus === "done";
    return (
      <div aria-live="polite">
        <h2 className="text-3xl font-medium tracking-tight">{t.resultTitle}</h2>
        <p className="mt-2 text-lg text-muted">{audit.result.headline}</p>

        <ol className="mt-6 space-y-4">
          {audit.result.ideas.map((idea, i) => {
            const open = i === 0 || unlocked;
            return (
              <li key={idea.title} className="rounded-2xl bg-white p-5 ring-1 ring-ink/10 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-lg font-medium">{i + 1}. {idea.title}</h3>
                  <span className="rounded-full bg-signal/10 px-2.5 py-1 text-xs font-medium text-signal-dark">
                    {t.hoursSaved}: ~{idea.hoursSavedPerWeek} h/wk
                  </span>
                </div>
                <p className="mt-2 text-muted">{idea.summary}</p>
                {open ? (
                  <>
                    <ol className="mt-4 list-decimal space-y-1 pl-5">
                      {idea.steps.map((s) => <li key={s}>{s}</li>)}
                    </ol>
                    <p className="mt-3 text-sm text-muted">{t.tools}: {idea.tools.join(" · ")}</p>
                  </>
                ) : (
                  <div aria-hidden className="mt-4 space-y-2 blur-sm select-none">
                    <div className="h-3 w-5/6 rounded bg-alu-dark" />
                    <div className="h-3 w-2/3 rounded bg-alu-dark" />
                    <div className="h-3 w-3/4 rounded bg-alu-dark" />
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {!unlocked && (
          <form onSubmit={onLead} className="mt-6 rounded-2xl bg-alu p-5 sm:p-6">
            <h3 className="text-xl font-medium tracking-tight">{t.lockedTitle}</h3>
            <p className="mt-1 text-muted">{t.lockedBody}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1.4fr]">
              <label className="block">
                <span className="sr-only">{t.nameLabel}</span>
                <input name="name" placeholder={t.nameLabel} className={field} autoComplete="given-name" maxLength={100} />
              </label>
              <label className="block">
                <span className="sr-only">{t.emailLabel}</span>
                <input name="email" type="email" required placeholder={t.emailLabel} className={field} autoComplete="email" maxLength={200} />
              </label>
            </div>
            <button
              type="submit"
              disabled={leadStatus === "sending"}
              className="mt-4 min-h-12 w-full rounded-full bg-ink px-6 font-medium text-white hover:bg-graphite disabled:opacity-60 sm:w-auto"
            >
              {leadStatus === "sending" ? t.unlocking : t.unlock}
            </button>
            {leadStatus === "error" && <p className="mt-3 text-sm text-red-700">{t.error}</p>}
            <p className="mt-3 text-xs text-muted">{t.privacy}</p>
          </form>
        )}

        <div className="panel-dark mt-6 rounded-2xl p-6 text-white">
          <h3 className="text-xl font-medium tracking-tight">{t.bookTitle}</h3>
          <p className="mt-1 text-white/70">{audit.result.firstStep}</p>
          <p className="mt-1 text-white/70">{t.bookBody}</p>
          <a
            href={bookingUrl}
            onClick={() => track("booking_clicked", { location: "audit_result", audit_id: audit.auditId })}
            className="mt-5 inline-flex min-h-12 items-center rounded-full bg-signal px-6 font-medium text-ink hover:bg-[#ff6a26]">
            {t.bookCta}
          </a>
        </div>

        <button
          type="button"
          onClick={() => { setAudit(null); setLeadStatus("idle"); }}
          className="mt-6 text-sm font-medium text-ink underline underline-offset-4"
        >
          {t.startOver}
        </button>
      </div>
    );
  }

  const personal = audience === "personal";
  return (
    <form onSubmit={onSubmit} onInput={onFirstInput} className="space-y-6">
      <fieldset>
        <legend className="mb-2 font-medium">{t.audienceLabel}</legend>
        <div className="grid grid-cols-2 gap-3">
          {(["business", "personal"] as const).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAudience(a)}
              aria-pressed={audience === a}
              className={`min-h-12 rounded-2xl border px-4 py-3 font-medium transition-colors ${audience === a ? "border-ink bg-ink text-white" : "border-ink/15 bg-white hover:border-ink/40"}`}
            >
              {a === "business" ? t.audienceBusiness : t.audiencePersonal}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="mb-2 block font-medium">{personal ? t.aboutLabelPersonal : t.aboutLabelBusiness}</span>
        <input
          name="about"
          required
          minLength={3}
          maxLength={600}
          placeholder={personal ? t.aboutPlaceholderPersonal : t.aboutPlaceholderBusiness}
          className={field}
        />
      </label>

      <label className="block">
        <span className="mb-2 block font-medium">{t.taskLabel}</span>
        <textarea name="task" required minLength={5} maxLength={1500} rows={4} placeholder={t.taskPlaceholder} className={field} />
      </label>

      <label className="block">
        <span className="mb-2 block font-medium">{t.hoursLabel}</span>
        <select name="hours" defaultValue="5" className={field}>
          {HOUR_OPTIONS.map((h) => <option key={h} value={h}>{h === 20 ? "20+" : h}</option>)}
        </select>
      </label>

      {/* Honeypot for bots; hidden from people and screen readers. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <button
        type="submit"
        disabled={status === "loading"}
        className="min-h-14 w-full rounded-full bg-ink px-6 text-lg font-medium text-white hover:bg-graphite disabled:opacity-60"
      >
        {status === "loading" ? t.loading : t.submit}
      </button>
      {status === "error" && <p className="text-sm text-red-700">{t.error}</p>}
    </form>
  );
}
