import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { Arrow, Band, ButtonLink, H2 } from "@/components/ui";
import { AutomationPanel } from "@/components/automation-panel";
import { HeroHeadline } from "@/components/hero-headline";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/paths";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({ locale, title: dict.meta.title, description: dict.meta.description });
}

export default async function HomePage() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const h = dict.home;
  const audit = localePath(locale, "/audit");

  return (
    <>
      {/* Hero */}
      <Band tone="alu" className="!pt-10 sm:!pt-16" inner="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <HeroHeadline control={{ title: h.title, second: h.titleSecond }} variants={h.headlineVariants} />
          <p className="mt-6 max-w-xl text-lg text-ink/80">{h.subtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={audit} track={{ event: "cta_clicked", location: "hero" }}>
              {h.primaryCta} <Arrow />
            </ButtonLink>
            <ButtonLink href={site.bookingUrl} variant="secondary" track={{ event: "booking_clicked", location: "hero" }}>
              {h.secondaryCta}
            </ButtonLink>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {h.trust.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-signal" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <AutomationPanel t={h.panel} />
      </Band>

      {/* Problems → fixes */}
      <Band tone="ink">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <H2>{h.problemsTitle}</H2>
            <p className="mt-4 text-lg text-white/60">{h.problemsSub}</p>
          </div>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {h.problems.map((p) => (
              <li key={p.pain} className="grid gap-2 py-5 sm:grid-cols-[1.3fr_auto_0.9fr] sm:items-center sm:gap-6">
                <span className="text-lg text-white/80">{p.pain}</span>
                <span className="hidden text-signal sm:block"><Arrow /></span>
                <span className="text-lg font-medium text-signal">{p.fix}</span>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      {/* How it works as a timeline scale */}
      <Band tone="alu">
        <H2 className="max-w-3xl">{h.howTitle}</H2>
        <div className="relative mt-14">
          <div className="absolute top-[7px] right-0 left-0 hidden h-0.5 bg-ink/15 md:block" aria-hidden />
          <div className="absolute top-[7px] left-0 hidden h-0.5 w-2/3 bg-ink md:block" aria-hidden />
          <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
            {h.steps.map((s, i) => (
              <li key={s.title} className="relative border-l-2 border-ink/15 pl-6 md:border-l-0 md:pl-0">
                <span
                  className={`absolute top-0 -left-[9px] h-4 w-4 rounded-full ring-4 ring-alu md:static md:block ${i === 2 ? "bg-signal" : "bg-ink"}`}
                  aria-hidden
                />
                <p className="text-sm font-medium text-muted md:mt-6">{s.when}</p>
                <h3 className="mt-2 text-2xl font-medium tracking-tight">{s.title}</h3>
                <p className="mt-3 max-w-sm text-ink/70">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Band>

      {/* Examples */}
      <Band tone="white">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <H2 className="max-w-2xl">{h.examplesTitle}</H2>
          <p className="max-w-sm text-sm text-muted">{h.examplesNote}</p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {h.examples.map((e) => (
            <article key={e.title} className="flex flex-col rounded-[28px] bg-alu p-7">
              <p className="text-sm font-medium text-muted">{e.tag}</p>
              <h3 className="mt-2 text-2xl font-medium leading-tight tracking-tight">{e.title}</h3>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="text-6xl font-medium tracking-tight text-signal tabular-nums">{e.saved}</span>
                <span className="text-muted">{h.savedUnit}</span>
              </p>
              <dl className="mt-6 space-y-4 text-[15px]">
                <div>
                  <dt className="font-medium">{h.before}</dt>
                  <dd className="mt-1 text-ink/70">{e.before}</dd>
                </div>
                <div className="rounded-2xl bg-white p-4">
                  <dt className="font-medium">{h.after}</dt>
                  <dd className="mt-1 text-ink/70">{e.after}</dd>
                </div>
              </dl>
              <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                {e.tools.map((tool) => (
                  <li key={tool} className="rounded-full bg-white px-3 py-1 text-xs font-medium ring-1 ring-ink/10">
                    {tool}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Band>

      {/* Individuals */}
      <Band tone="signal" inner="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <H2>{h.personalTitle}</H2>
          <p className="mt-5 max-w-xl text-lg text-ink/80">{h.personalBody}</p>
          <ButtonLink href={`${audit}?for=personal`} className="mt-8" track={{ event: "cta_clicked", location: "personal" }}>
            {h.personalCta} <Arrow />
          </ButtonLink>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {h.personalItems.map((item) => (
            <li key={item} className="rounded-2xl bg-ink/90 p-5 text-lg font-medium text-white">
              <span className="mb-6 block h-2 w-2 rounded-full bg-signal" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </Band>

      {/* Final CTA */}
      <Band tone="ink" inner="text-center">
        <H2 className="mx-auto max-w-3xl">{h.finalTitle}</H2>
        <p className="mt-4 text-lg text-white/60">{h.finalBody}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={audit} variant="signal" track={{ event: "cta_clicked", location: "final" }}>
            {h.primaryCta} <Arrow />
          </ButtonLink>
          <ButtonLink href={site.bookingUrl} variant="ghost-light" track={{ event: "booking_clicked", location: "final" }}>
            {h.secondaryCta}
          </ButtonLink>
        </div>
      </Band>
    </>
  );
}
