"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { track } from "@/lib/analytics";

/** Where the homepage leaves the visitor's task for the audit form. Kept out of the URL, as it may be private. */
export const TASK_KEY = "audit-task";

/** The audit's main question, asked on the homepage. The answer carries over to the audit form. */
export function TaskStarter({ t, auditPath }: { t: { label: string; placeholder: string; submit: string }; auditPath: string }) {
  const router = useRouter();
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const task = String(new FormData(e.currentTarget).get("task") ?? "").trim();
    try {
      if (task) sessionStorage.setItem(TASK_KEY, task);
    } catch {
      // Storage can be blocked. The visitor then types the task on the audit page.
    }
    track("cta_clicked", { location: "final", href: auditPath });
    router.push(auditPath);
  }
  return (
    <form onSubmit={onSubmit}>
      <label className="block">
        <span className="mb-2.5 block text-lg font-medium">{t.label}</span>
        <textarea
          name="task"
          rows={3}
          maxLength={1500}
          placeholder={t.placeholder}
          className="w-full rounded-xl border border-ink/25 bg-white px-4 py-3 text-[17px] outline-none placeholder:text-muted focus:border-signal focus:ring-4 focus:ring-signal/15"
        />
      </label>
      <button
        type="submit"
        className="mt-3 min-h-13 w-full cursor-pointer rounded-xl bg-signal px-6 text-[17px] font-medium text-white transition-colors hover:bg-signal-dark sm:w-auto"
      >
        {t.submit}
      </button>
    </form>
  );
}
