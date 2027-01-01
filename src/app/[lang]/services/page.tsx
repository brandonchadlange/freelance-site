import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { Arrow, Band, ButtonLink, H1, H2, Tick } from "@/components/ui";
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
      <Band tone="signal" className="!pt-10 !pb-52 sm:!pt-20 sm:!pb-60">
        <H1 className="max-w-4xl">{s.title}</H1>
        <p className="mt-6 max-w-2xl text-lg sm:text-xl">{s.subtitle}</p>
      </Band>

      {/* The price sheets overlap the yellow header. */}
      <Band tone="alu" className="!pt-0" inner="flow-root">
        <div className="-mt-40 grid gap-4 sm:-mt-44 md:grid-cols-2">
          {s.packages.map((p) => {
            const dark = p.highlight;
            const soft = dark ? "text-white/85" : "text-muted";
            return (
              <article key={p.name} className={`flex flex-col rounded-2xl p-6 sm:p-9 ${dark ? "panel-dark text-white" : "panel"}`}>
                <p className={`font-semibold ${dark ? "text-signal" : "text-biro"}`}>{p.audience}</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight">{p.name}</h2>
                <p className={`mt-2 text-lg ${soft}`}>{p.description}</p>
                <p className="mt-7 flex flex-wrap items-baseline gap-x-2">
                  <span className={soft}>{s.from}</span>
                  <span className="text-6xl font-extrabold tracking-[-0.04em]">{price.format(p.price)}</span>
                  {p.monthly && <span className={soft}>{s.perMonth}</span>}
                </p>
                <ul className="mt-7 mb-9 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Tick /> {f}
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href={site.bookingUrl}
                  variant={dark ? "signal" : "primary"}
                  className="mt-auto sm:self-start"
                  track={{ event: "booking_clicked", location: `services:${p.name}` }}
                >
                  {s.cta} <Arrow />
                </ButtonLink>
              </article>
            );
          })}
        </div>
      </Band>

      <Band tone="signal" inner="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <H2>{s.notSure}</H2>
        <ButtonLink href={localePath(locale, "/audit")} track={{ event: "cta_clicked", location: "services" }}>
          {s.notSureCta} <Arrow />
        </ButtonLink>
      </Band>
    </>
  );
}
