import type { Metadata } from "next";
import Image from "next/image";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { AuditPanel } from "@/components/audit-panel";
import { Arrow, ButtonLink, H1, Section, Tick } from "@/components/ui";
import { packageArt } from "@/lib/art";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/paths";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const m = dict.services;
  return pageMetadata({ locale, path: "/services", title: m.metaTitle, description: m.metaDescription });
}

export default async function ServicesPage() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const s = dict.services;
  const price = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

  return (
    <>
      <Section className="!pt-10 sm:!pt-16">
        <H1 className="max-w-4xl">{s.title}</H1>
        <p className="mt-5 max-w-2xl text-lg leading-normal text-muted sm:mt-7 sm:text-xl">{s.subtitle}</p>
        <div className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-2 md:gap-6">
          {s.packages.map((p, i) => {
            const dark = p.highlight;
            const quiet = dark ? "text-white/75" : "text-muted";
            return (
              <article key={p.name} className={`lift flex flex-col overflow-hidden rounded-[28px] ${dark ? "on-dark bg-coal text-white" : "bg-cream"}`}>
                <Image src={packageArt[i]} alt="" sizes="(min-width: 768px) 46vw, 92vw" preload={i === 0} className="mx-auto w-full max-w-[480px]" />
                <div className="flex flex-1 flex-col px-6 pb-7 sm:px-9 sm:pb-9">
                  <p className={quiet}>{p.audience}</p>
                  <h2 className="mt-1.5 text-[32px] leading-[1.05] font-semibold tracking-[-0.035em] sm:text-4xl">{p.name}</h2>
                  <p className={`mt-3 text-lg ${quiet}`}>{p.description}</p>
                  <p className="mt-6 whitespace-nowrap">
                    <span className={`text-lg ${quiet}`}>{s.from} </span>
                    <span className="text-[56px] leading-none font-semibold tracking-[-0.045em]">{price.format(p.price)}</span>
                    {p.monthly && <span className={`text-lg ${quiet}`}> {s.perMonth}</span>}
                  </p>
                  <ul className={`mt-7 mb-8 space-y-3 border-t-[1.5px] pt-6 text-[17px] ${dark ? "border-white/20" : "border-ink/15"}`}>
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3">
                        <Tick /> {f}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink
                    href={site.bookingUrl}
                    variant={dark ? "primary" : "dark"}
                    className="mt-auto sm:self-start"
                    track={{ event: "booking_clicked", location: `services:${p.name}` }}
                  >
                    {s.cta}
                  </ButtonLink>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <AuditPanel title={s.notSure}>
        <ButtonLink href={localePath(locale, "/audit")} variant="dark" track={{ event: "cta_clicked", location: "services" }}>
          {s.notSureCta} <Arrow />
        </ButtonLink>
      </AuditPanel>
    </>
  );
}
