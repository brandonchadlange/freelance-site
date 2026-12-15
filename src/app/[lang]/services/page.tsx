import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { ButtonLink, Section } from "@/components/ui";
import { localePath } from "@/lib/paths";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.nav.services, description: dict.services.subtitle };
}

export default async function ServicesPage() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const s = dict.services;
  const price = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

  return (
    <Section className="py-16">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{s.title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{s.subtitle}</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {s.packages.map((p) => (
          <article
            key={p.name}
            className={`flex flex-col rounded-2xl border bg-white p-7 ${p.highlight ? "border-accent ring-2 ring-accent/20" : "border-line"}`}
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">{p.audience}</p>
            <h2 className="mt-2 text-2xl font-bold">{p.name}</h2>
            <p className="mt-1 text-muted">{p.description}</p>
            <p className="mt-5">
              <span className="text-sm text-muted">{s.from} </span>
              <span className="text-3xl font-bold">{price.format(p.price)}</span>
              {p.monthly && <span className="text-muted">{s.perMonth}</span>}
            </p>
            <ul className="mt-5 space-y-2">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2"><span aria-hidden className="text-accent">✓</span>{f}</li>
              ))}
            </ul>
            <ButtonLink href={site.bookingUrl} variant={p.highlight ? "primary" : "secondary"} className="mt-7 self-start">
              {s.cta}
            </ButtonLink>
          </article>
        ))}
      </div>

      <p className="mt-10 text-lg">
        {s.notSure}{" "}
        <a href={localePath(locale, "/audit")} className="font-semibold text-accent underline underline-offset-4">
          {s.notSureCta}
        </a>
      </p>
    </Section>
  );
}
