import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { Arrow, Band, ButtonLink, H2 } from "@/components/ui";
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
      <Band tone="alu" className="!pb-12">
        <h1 className="max-w-3xl text-[44px] font-medium leading-[1.02] tracking-[-0.03em] sm:text-7xl">{s.title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-ink/75">{s.subtitle}</p>
      </Band>

      <Band tone="alu" className="!pt-0">
        <div className="grid gap-5 md:grid-cols-2">
          {s.packages.map((p) => {
            const dark = p.highlight;
            return (
              <article
                key={p.name}
                className={`flex flex-col rounded-[28px] p-7 sm:p-9 ${dark ? "panel-dark text-white" : "panel"}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <p className={`text-sm font-medium ${dark ? "text-white/60" : "text-muted"}`}>{p.audience}</p>
                  {dark && <span className="h-2.5 w-2.5 rounded-full bg-signal" aria-hidden />}
                </div>
                <h2 className="mt-3 text-3xl font-medium tracking-tight">{p.name}</h2>
                <p className={`mt-2 ${dark ? "text-white/70" : "text-ink/70"}`}>{p.description}</p>
                <p className="mt-8 flex items-baseline gap-2">
                  <span className={`text-sm ${dark ? "text-white/60" : "text-muted"}`}>{s.from}</span>
                  <span className="text-5xl font-medium tracking-tight tabular-nums">{price.format(p.price)}</span>
                  {p.monthly && <span className={dark ? "text-white/60" : "text-muted"}>{s.perMonth}</span>}
                </p>
                <ul className={`mt-8 space-y-3 border-t pt-6 ${dark ? "border-white/10" : "border-ink/10"}`}>
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-signal" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href={site.bookingUrl}
                  variant={dark ? "signal" : "primary"}
                  className="mt-9 self-start"
                  track={{ event: "booking_clicked", location: `services:${p.name}` }}
                >
                  {s.cta} <Arrow />
                </ButtonLink>
              </article>
            );
          })}
        </div>
      </Band>

      <Band tone="ink" inner="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <H2>{s.notSure}</H2>
        <ButtonLink href={localePath(locale, "/audit")} variant="signal" track={{ event: "cta_clicked", location: "services" }}>
          {s.notSureCta} <Arrow />
        </ButtonLink>
      </Band>
    </>
  );
}
