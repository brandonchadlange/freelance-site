"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import type { Dictionary } from "@/i18n/en";
import type { AuditInput, AuditResult } from "@/lib/audit-schema";
import { track } from "@/lib/analytics";
import { HourCells } from "./ui";

type AuditResponse = {
  auditId: string | null;
  input: AuditInput;
  result: AuditResult;
  signature: string;
};

const HOUR_OPTIONS = [1, 2, 3, 5, 8, 10, 15, 20];

const field =
  "w-full rounded-xl border-2 border-line bg-white px-4 py-3 text-[17px] outline-none placeholder:text-muted/80 focus:border-biro focus:ring-4 focus:ring-biro/15";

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

  const resultRef = useRef<HTMLHeadingElement>(null);

  // The result replaces a taller form, so bring its heading into view and move focus to it.
  useEffect(() => {
    if (audit) resultRef.current?.focus();
  }, [audit]);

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
        <h2 ref={resultRef} tabIndex={-1} className="scroll-mt-28 text-3xl font-extrabold tracking-tight outline-none sm:text-4xl">{t.resultTitle}</h2>
        <p className="mt-2 text-lg text-muted">{audit.result.headline}</p>

        <ol className="mt-6 border-t-2 border-ink">
          {audit.result.ideas.map((idea, i) => {
            const open = i === 0 || unlocked;
            return (
              <li key={idea.title} className="border-b border-line py-7">
                <h3 className="text-2xl font-bold leading-tight tracking-tight">{idea.title}</h3>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <HourCells hours={idea.hoursSavedPerWeek} />
                  <span className="font-semibold">{t.hoursSaved}: ~{idea.hoursSavedPerWeek} {t.perWeek}</span>
                </div>
                <p className="mt-3">{idea.summary}</p>
                {open ? (
                  <>
                    <ol className="mt-4 list-decimal space-y-2 pl-5">
                      {idea.steps.map((s) => <li key={s}>{s}</li>)}
                    </ol>
                    <p className="mt-4 text-muted">{t.tools}: {idea.tools.join(", ")}</p>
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
          <form onSubmit={onLead} className="mt-8 rounded-2xl bg-signal p-5 sm:p-7">
            <h3 className="text-2xl font-bold tracking-tight">{t.lockedTitle}</h3>
            <p className="mt-2">{t.lockedBody}</p>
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
              className="mt-4 min-h-13 w-full cursor-pointer rounded-xl bg-biro px-6 text-[17px] font-semibold text-white hover:bg-biro-dark disabled:opacity-60 sm:w-auto"
            >
              {leadStatus === "sending" ? t.unlocking : t.unlock}
            </button>
            {leadStatus === "error" && <p role="alert" className="mt-3 font-semibold text-red-800">{t.error}</p>}
            <p className="mt-3 text-sm">{t.privacy}</p>
          </form>
        )}

        <div className="panel-dark mt-4 rounded-2xl p-5 sm:p-7 text-white">
          <h3 className="text-2xl font-bold tracking-tight">{t.bookTitle}</h3>
          <p className="mt-2 text-white/90">{audit.result.firstStep}</p>
          <p className="mt-2 text-white/90">{t.bookBody}</p>
          <a
            href={bookingUrl}
            onClick={() => track("booking_clicked", { location: "audit_result", audit_id: audit.auditId })}
            className="mt-5 inline-flex min-h-13 items-center rounded-xl bg-signal px-6 text-[17px] font-semibold text-ink hover:bg-signal-dark">
            {t.bookCta}
          </a>
        </div>

        <button
          type="button"
          onClick={() => { setAudit(null); setLeadStatus("idle"); }}
          className="mt-6 min-h-11 cursor-pointer font-semibold text-biro underline underline-offset-4"
        >
          {t.startOver}
        </button>
      </div>
    );
  }

  const personal = audience === "personal";
  return (
    <form onSubmit={onSubmit} onInput={onFirstInput} className="space-y-7">
      <fieldset>
        <legend className="mb-2.5 text-lg font-bold">{t.audienceLabel}</legend>
        <div className="grid grid-cols-2 gap-3">
          {(["business", "personal"] as const).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAudience(a)}
              aria-pressed={audience === a}
              className={`min-h-13 cursor-pointer rounded-xl border-2 px-3 py-2.5 font-semibold transition-colors ${audience === a ? "border-biro bg-biro text-white" : "border-line bg-white hover:border-biro"}`}
            >
              {a === "business" ? t.audienceBusiness : t.audiencePersonal}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="mb-2.5 block text-lg font-bold">{personal ? t.aboutLabelPersonal : t.aboutLabelBusiness}</span>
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
        <span className="mb-2.5 block text-lg font-bold">{t.taskLabel}</span>
        <textarea name="task" required minLength={5} maxLength={1500} rows={5} placeholder={t.taskPlaceholder} className={field} />
      </label>

      <fieldset>
        <legend className="mb-2.5 text-lg font-bold">{t.hoursLabel}</legend>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
          {HOUR_OPTIONS.map((h) => (
            <label
              key={h}
              className="flex min-h-13 cursor-pointer items-center justify-center rounded-xl bg-alu-dark text-lg font-bold tabular-nums transition-colors hover:bg-signal/50 has-checked:bg-signal has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-biro"
            >
              <input type="radio" name="hours" value={h} defaultChecked={h === 5} className="sr-only" />
              {h === 20 ? "20+" : h}
              <span className="sr-only">{t.hoursUnit}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Honeypot for bots; hidden from people and screen readers. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <button
        type="submit"
        disabled={status === "loading"}
        className="flex min-h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-biro px-3 text-[17px] sm:text-lg font-semibold text-white hover:bg-biro-dark disabled:cursor-wait"
      >
        {status === "loading" && (
          <span aria-hidden className="flex gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="fill-cell h-4 w-4 rounded-[4px]" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </span>
        )}
        {status === "loading" ? t.loading : t.submit}
      </button>
      {status === "error" && <p role="alert" className="font-semibold text-red-700">{t.error}</p>}
    </form>
  );
}
