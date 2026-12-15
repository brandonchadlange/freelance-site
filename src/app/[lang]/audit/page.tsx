import type { Metadata } from "next";
import { Suspense } from "react";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { Section } from "@/components/ui";
import { AuditForm } from "@/components/audit-form";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.audit.title, description: dict.audit.subtitle };
}

export default async function AuditPage() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return (
    <Section className="py-16">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{dict.audit.title}</h1>
        <p className="mt-4 text-lg text-muted">{dict.audit.subtitle}</p>
        <div className="mt-10">
          <Suspense>
            <AuditForm t={dict.audit} locale={locale} bookingUrl={site.bookingUrl} />
          </Suspense>
        </div>
      </div>
    </Section>
  );
}
