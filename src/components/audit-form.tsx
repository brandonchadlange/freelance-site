"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import type { Dictionary } from "@/i18n/en";
import type { AuditInput, AuditResult } from "@/lib/audit-schema";

type AuditResponse = {
  auditId: string | null;
  input: AuditInput;
  result: AuditResult;
  signature: string;
};

const HOUR_OPTIONS = [1, 2, 3, 5, 8, 10, 15, 20];

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-base outline-none focus:border-accent focus:ring-2 focus:ring-accent/20";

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

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const utm = Object.fromEntries(
      [...searchParams.entries()].filter(([k]) => k.startsWith("utm_")),
    );
    setStatus("loading");
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          audience,
          about: form.get("about"),
          task: form.get("task"),
          hoursPerWeek: Number(form.get("hours")),
          website: form.get("website") ?? "",
          locale,
          utm,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setAudit(await res.json());
      setStatus("idle");
    } catch {
      setStatus("error");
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
    } catch {
      setLeadStatus("error");
    }
  }

  if (audit) {
    const unlocked = leadStatus === "done";
    return (
      <div aria-live="polite">
        <h2 className="text-2xl font-bold">{t.resultTitle}</h2>
        <p className="mt-2 text-lg text-muted">{audit.result.headline}</p>

        <ol className="mt-6 space-y-4">
          {audit.result.ideas.map((idea, i) => {
            const open = i === 0 || unlocked;
            return (
              <li key={idea.title} className="rounded-2xl border border-line bg-white p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold">{i + 1}. {idea.title}</h3>
                  <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent-dark">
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
                    <div className="h-3 w-5/6 rounded bg-line" />
                    <div className="h-3 w-2/3 rounded bg-line" />
                    <div className="h-3 w-3/4 rounded bg-line" />
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {!unlocked && (
          <form onSubmit={onLead} className="mt-8 rounded-2xl border border-accent bg-accent-soft/50 p-6">
            <h3 className="text-xl font-bold">{t.lockedTitle}</h3>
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
              className="mt-4 w-full rounded-full bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-dark disabled:opacity-60 sm:w-auto"
            >
              {leadStatus === "sending" ? t.unlocking : t.unlock}
            </button>
            {leadStatus === "error" && <p className="mt-3 text-sm text-red-700">{t.error}</p>}
            <p className="mt-3 text-xs text-muted">{t.privacy}</p>
          </form>
        )}

        <div className="mt-8 rounded-2xl bg-ink p-6 text-white">
          <h3 className="text-xl font-bold">{t.bookTitle}</h3>
          <p className="mt-1 text-white/70">{audit.result.firstStep}</p>
          <p className="mt-1 text-white/70">{t.bookBody}</p>
          <a href={bookingUrl} className="mt-4 inline-flex rounded-full bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-dark">
            {t.bookCta}
          </a>
        </div>

        <button
          type="button"
          onClick={() => { setAudit(null); setLeadStatus("idle"); }}
          className="mt-6 text-sm font-medium text-accent underline underline-offset-4"
        >
          {t.startOver}
        </button>
      </div>
    );
  }

  const personal = audience === "personal";
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <fieldset>
        <legend className="mb-2 font-semibold">{t.audienceLabel}</legend>
        <div className="grid grid-cols-2 gap-3">
          {(["business", "personal"] as const).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAudience(a)}
              aria-pressed={audience === a}
              className={`rounded-xl border px-4 py-3 font-medium ${audience === a ? "border-accent bg-accent-soft text-accent-dark" : "border-line bg-white"}`}
            >
              {a === "business" ? t.audienceBusiness : t.audiencePersonal}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="mb-2 block font-semibold">{personal ? t.aboutLabelPersonal : t.aboutLabelBusiness}</span>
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
        <span className="mb-2 block font-semibold">{t.taskLabel}</span>
        <textarea name="task" required minLength={5} maxLength={1500} rows={4} placeholder={t.taskPlaceholder} className={field} />
      </label>

      <label className="block">
        <span className="mb-2 block font-semibold">{t.hoursLabel}</span>
        <select name="hours" defaultValue="5" className={field}>
          {HOUR_OPTIONS.map((h) => <option key={h} value={h}>{h === 20 ? "20+" : h}</option>)}
        </select>
      </label>

      {/* Honeypot for bots; hidden from people and screen readers. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full bg-accent px-6 py-4 text-lg font-semibold text-white hover:bg-accent-dark disabled:opacity-60"
      >
        {status === "loading" ? t.loading : t.submit}
      </button>
      {status === "error" && <p className="text-sm text-red-700">{t.error}</p>}
    </form>
  );
}
