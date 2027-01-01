import type { Metadata } from "next";
import { Suspense } from "react";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { Band } from "@/components/ui";
import { AuditForm } from "@/components/audit-form";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const m = dict.audit;
  return pageMetadata({ locale, path: "/audit", title: m.metaTitle, description: m.metaDescription });
}

export default async function AuditPage() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const t = dict.audit;
  return (
    <Band tone="alu" className="!pt-10 sm:!pt-16" inner="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
      <div className="lg:sticky lg:top-28">
        <h1 className="text-[40px] font-medium leading-[1.02] tracking-[-0.03em] sm:text-6xl">{t.title}</h1>
        <p className="mt-5 text-lg text-ink/75">{t.subtitle}</p>
        <ul className="mt-8 space-y-3">
          {t.promise.map((p) => (
            <li key={p} className="flex items-center gap-3 text-[17px]">
              <span className="h-2 w-2 flex-none rounded-full bg-signal" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="panel rounded-[28px] p-5 sm:p-9">
        <Suspense>
          <AuditForm t={t} locale={locale} bookingUrl={site.bookingUrl} />
        </Suspense>
      </div>
    </Band>
  );
}
