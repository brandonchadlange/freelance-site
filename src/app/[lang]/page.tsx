import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import Link from "next/link";
import { Arrow, Band, ButtonLink, H2 } from "@/components/ui";
import { OrderExample } from "@/components/order-example";
import { TaskStarter } from "@/components/task-starter";
import { TrackedLink } from "@/components/tracked-link";
import { HeroHeadline } from "@/components/hero-headline";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/paths";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({ locale, title: dict.meta.title, description: dict.meta.description });
}

const textLink = "font-medium underline decoration-ink/30 underline-offset-4 hover:decoration-ink";

export default async function HomePage() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const h = dict.home;
  const audit = localePath(locale, "/audit");
  const price = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

  return (
    <>
      {/* What it is, what to do next, and the work itself */}
      <Band tone="alu" className="!pt-10 sm:!pt-16" inner="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <HeroHeadline control={{ title: h.title, second: h.titleSecond }} variants={h.headlineVariants} />
          <ButtonLink href={audit} className="mt-8 w-full sm:w-auto" track={{ event: "cta_clicked", location: "hero" }}>
            {h.primaryCta} <Arrow />
          </ButtonLink>
          <p className="mt-3 max-w-md text-[15px] text-muted">{h.ctaNote}</p>
          <p className="mt-5">
            <TrackedLink href={site.bookingUrl} className={textLink} event="booking_clicked" location="hero">
              {h.secondaryCta}
            </TrackedLink>
          </p>
        </div>
        <OrderExample t={h.example} />
      </Band>

      {/* Jobs */}
      <Band tone="white">
        <H2>{h.jobsTitle}</H2>
        <ul className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {h.jobs.map((j) => (
            <li key={j.guide} className="border-t border-ink pt-5">
              <h3 className="text-xl font-medium tracking-tight">{j.title}</h3>
              <p className="mt-2 max-w-md text-[17px] text-muted">{j.body}</p>
              <Link href={localePath(locale, `/guides/${j.guide}`)} className={`mt-3 inline-block ${textLink}`}>
                {h.jobsLink}
                <span className="sr-only">: {j.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Band>

      {/* Prices */}
      <Band tone="alu" inner="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <H2>{h.pricesTitle}</H2>
          <p className="mt-3 text-[17px] text-muted">{h.pricesSub}</p>
          <Link href={localePath(locale, "/services")} className={`mt-4 inline-block ${textLink}`}>{h.pricesLink}</Link>
        </div>
        <ul className="panel divide-y divide-line rounded-2xl px-5 sm:px-8">
          {h.prices.map((p) => (
            <li key={p.what} className="grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <p className="text-lg font-medium leading-snug">{p.what}</p>
                <p className="mt-1 text-muted">{p.detail}</p>
              </div>
              <p className="whitespace-nowrap sm:text-right">
                <span className="text-muted">{dict.services.from} </span>
                <span className="text-3xl font-medium tracking-tight">{price.format(p.price)}</span>
                {p.monthly && <span className="text-muted"> {dict.services.perMonth}</span>}
              </p>
            </li>
          ))}
        </ul>
      </Band>

      {/* Steps */}
      <Band tone="white">
        <H2>{h.howTitle}</H2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-12">
          {h.steps.map((s, i) => (
            <li key={s.title}>
              <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-alu-dark font-medium">{i + 1}</span>
              <h3 className="mt-4 text-xl font-medium tracking-tight">{s.title}</h3>
              <p className="mt-2 text-[17px] text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </Band>

      {/* Questions */}
      <Band tone="white" className="!pt-0" inner="grid gap-8 border-t border-line pt-14 sm:pt-20 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <H2>{h.questionsTitle}</H2>
        <dl className="grid gap-8 sm:grid-cols-2 sm:gap-x-12">
          {h.questions.map((x) => (
            <div key={x.q}>
              <dt className="text-lg font-medium">{x.q}</dt>
              <dd className="mt-2 text-[17px] text-muted">{x.a}</dd>
            </div>
          ))}
        </dl>
      </Band>

      {/* The audit's first question */}
      <Band tone="alu" inner="grid gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <H2>{h.finalTitle}</H2>
          <p className="mt-4 max-w-md text-[17px] text-muted">{h.ctaNote}</p>
        </div>
        <div>
          <TaskStarter t={{ label: h.finalLabel, placeholder: h.finalPlaceholder, submit: h.primaryCta }} auditPath={audit} />
          <p className="mt-5">
            <TrackedLink href={site.bookingUrl} className={textLink} event="booking_clicked" location="final">
              {h.secondaryCta}
            </TrackedLink>
          </p>
        </div>
      </Band>
    </>
  );
}
