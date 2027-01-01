"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { track } from "@/lib/analytics";
import { buttonClass, field } from "./ui";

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
    <form onSubmit={onSubmit} className="mt-7 max-w-[580px]">
      <label className="block">
        <span className="mb-3 block text-lg font-semibold">{t.label}</span>
        <textarea name="task" rows={3} maxLength={1500} placeholder={t.placeholder} className={`${field} !rounded-[20px] !border-transparent !p-5 focus:!border-ink focus:!ring-ink/25`} />
      </label>
      <button type="submit" className={`mt-4 w-full sm:w-auto ${buttonClass("dark")}`}>
        {t.submit}
      </button>
    </form>
  );
}
