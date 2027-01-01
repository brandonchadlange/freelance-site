import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { Arrow, Band, ButtonLink, H2, HourCells, Tick } from "@/components/ui";
import { WeekPlanner } from "@/components/week-planner";
import { HeroHeadline } from "@/components/hero-headline";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/paths";
import { site } from "@/lib/site";

/** Which of the ten working days each "how it works" step starts on. */
const STEP_DAYS = [0, 3, 7];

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
      <Band tone="signal" className="!pt-8 !pb-10 sm:!pt-14 sm:!pb-16">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-2 lg:items-end">
          <div>
            <HeroHeadline control={{ title: h.title, second: h.titleSecond }} variants={h.headlineVariants} />
          </div>
          <div>
            <p className="max-w-xl text-lg">{h.subtitle}</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href={audit} track={{ event: "cta_clicked", location: "hero" }}>
                {h.primaryCta} <Arrow />
              </ButtonLink>
              <ButtonLink href={site.bookingUrl} variant="secondary" track={{ event: "booking_clicked", location: "hero" }}>
                {h.secondaryCta}
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="mt-8 sm:mt-10">
          <WeekPlanner t={h.panel} />
        </div>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 font-semibold">
          {h.trust.map((t) => (
            <li key={t} className="flex items-center gap-2.5">
              <Tick className="bg-ink text-signal" />
              {t}
            </li>
          ))}
        </ul>
      </Band>

      {/* Problems and fixes */}
      <Band tone="white">
        <H2>{h.problemsTitle}</H2>
        <p className="mt-4 text-lg text-muted">{h.problemsSub}</p>
        <ul className="mt-10 border-t-2 border-ink">
          {h.problems.map((p) => (
            <li key={p.pain} className="grid gap-3 border-b border-line py-6 md:grid-cols-[1.5fr_1fr] md:items-center md:gap-12">
              <span className="text-xl leading-snug sm:text-2xl">{p.pain}</span>
              <span className="flex items-center gap-3 text-xl font-bold tracking-tight text-biro sm:text-2xl">
                <Tick /> {p.fix}
              </span>
            </li>
          ))}
        </ul>
      </Band>

      {/* How it works, along two working weeks */}
      <Band tone="ink">
        <H2 className="max-w-3xl">{h.howTitle}</H2>
        <div className="mt-12 hidden grid-cols-10 gap-2 md:grid" aria-hidden>
          {[...h.panel.days, ...h.panel.days].map((d, i) => (
            <span
              key={i}
              className={`flex h-20 items-start rounded-lg p-3 text-sm font-semibold ${STEP_DAYS.includes(i) ? "bg-signal text-ink" : "bg-white/12 text-white/80"}`}
            >
              {d}
            </span>
          ))}
        </div>
        <ol className="mt-10 grid gap-10 md:mt-6 md:grid-cols-10 md:gap-2">
          {h.steps.map((s, i) => (
            <li key={s.title} className={`md:pr-8 ${i === 1 ? "md:col-span-4" : "md:col-span-3"}`}>
              <p className="inline-block rounded-md bg-signal px-2.5 py-1 font-semibold text-ink md:bg-transparent md:p-0 md:text-signal">{s.when}</p>
              <h3 className="mt-3 text-2xl font-bold leading-tight tracking-tight md:mt-2">{s.title}</h3>
              <p className="mt-3 max-w-sm text-white/85">{s.body}</p>
            </li>
          ))}
        </ol>
      </Band>

      {/* Examples */}
      <Band tone="white">
        <H2 className="max-w-2xl">{h.examplesTitle}</H2>
        <p className="mt-4 max-w-xl text-lg text-muted">{h.examplesNote}</p>
        <div className="mt-10 border-t-2 border-ink">
          {h.examples.map((e) => (
            <article key={e.title} className="grid gap-x-12 gap-y-6 border-b border-line py-10 lg:grid-cols-[1fr_1.5fr]">
              <div>
                <p className="font-semibold text-biro">{e.tag}</p>
                <h3 className="mt-2 text-[28px] font-bold leading-[1.1] tracking-tight">{e.title}</h3>
                <p className="mt-5 flex items-end gap-3">
                  <span className="text-7xl font-extrabold leading-[0.8] tracking-[-0.05em] tabular-nums">{e.saved}</span>
                  <span className="font-semibold leading-tight">{h.savedUnit}</span>
                </p>
                <div className="mt-4"><HourCells hours={e.saved} /></div>
              </div>
              <div>
                <dl className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-busy/30 p-5">
                    <dt className="font-bold">{h.before}</dt>
                    <dd className="mt-2">{e.before}</dd>
                  </div>
                  <div className="rounded-xl bg-signal/40 p-5">
                    <dt className="font-bold">{h.after}</dt>
                    <dd className="mt-2">{e.after}</dd>
                  </div>
                </dl>
                <p className="mt-4 text-muted">{dict.audit.tools}: {e.tools.join(", ")}</p>
              </div>
            </article>
          ))}
        </div>
      </Band>

      {/* Individuals */}
      <Band tone="alu" className="!bg-alu-dark" inner="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <H2>{h.personalTitle}</H2>
          <p className="mt-5 max-w-xl text-lg">{h.personalBody}</p>
          <ButtonLink href={`${audit}?for=personal`} className="mt-8" track={{ event: "cta_clicked", location: "personal" }}>
            {h.personalCta} <Arrow />
          </ButtonLink>
        </div>
        <ul className="rounded-2xl bg-white px-5 sm:px-8">
          {h.personalItems.map((item) => (
            <li key={item} className="flex items-center gap-4 border-b border-line py-5 text-lg font-semibold last:border-0 sm:text-xl">
              <Tick /> {item}
            </li>
          ))}
        </ul>
      </Band>

      {/* Final CTA */}
      <Band tone="signal" inner="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <H2 className="max-w-3xl sm:!text-6xl">{h.finalTitle}</H2>
        <div>
          <p className="text-lg">{h.finalBody}</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={audit} track={{ event: "cta_clicked", location: "final" }}>
              {h.primaryCta} <Arrow />
            </ButtonLink>
            <ButtonLink href={site.bookingUrl} variant="secondary" track={{ event: "booking_clicked", location: "final" }}>
              {h.secondaryCta}
            </ButtonLink>
          </div>
        </div>
      </Band>
    </>
  );
}
