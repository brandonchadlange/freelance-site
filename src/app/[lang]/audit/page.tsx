import type { Metadata } from "next";
import { Suspense } from "react";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { Band, H1, Tick } from "@/components/ui";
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
    <Band tone="signal" className="!pt-10 sm:!pt-16" inner="grid gap-10 lg:gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
      <div className="lg:sticky lg:top-28">
        <H1 className="lg:!text-6xl">{t.title}</H1>
        <p className="mt-5 text-lg">{t.subtitle}</p>
        <ul className="mt-6 space-y-3">
          {t.promise.map((p) => (
            <li key={p} className="flex items-center gap-3 font-semibold">
              <Tick className="bg-ink text-signal" />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="min-w-0 scroll-mt-24 rounded-2xl bg-white p-5 sm:p-9">
        <Suspense>
          <AuditForm t={t} locale={locale} bookingUrl={site.bookingUrl} />
        </Suspense>
      </div>
    </Band>
  );
}
