import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { H1, Section, Tick } from "@/components/ui";
import { AuditForm } from "@/components/audit-form";
import { priceArt } from "@/lib/art";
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
    <Section className="!pt-8 sm:!pt-14" inner="grid gap-9 lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-16">
      <div className="lg:sticky lg:top-28">
        <H1 className="xl:!text-[64px]">{t.title}</H1>
        <p className="mt-5 text-lg leading-normal text-muted sm:text-xl">{t.subtitle}</p>
        <ul className="mt-6 space-y-3">
          {t.promise.map((p) => (
            <li key={p} className="flex gap-3 text-[17px]">
              <Tick /> {p}
            </li>
          ))}
        </ul>
        <Image src={priceArt[0]} alt="" sizes="380px" className="mt-4 hidden w-full max-w-[380px] lg:block" />
      </div>
      <div className="-mx-2.5 rounded-[30px] border-[1.5px] border-line p-5 sm:mx-0 sm:p-10">
        <Suspense>
          <AuditForm t={t} locale={locale} bookingUrl={site.bookingUrl} />
        </Suspense>
      </div>
    </Section>
  );
}
