import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { accentLink, ButtonLink, H2, H3, Panel, Section, textLink } from "@/components/ui";
import { HeroMachine } from "@/components/hero-machine";
import { TaskStarter } from "@/components/task-starter";
import { TrackedLink } from "@/components/tracked-link";
import { HeroHeadline } from "@/components/hero-headline";
import { guideArt, happyMachine, priceArt, puzzledMachine, stepArt } from "@/lib/art";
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
  const price = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

  return (
    <>
      {/* What it is, what to do next, and the work itself */}
      <Section className="!pt-6 sm:!pt-10" inner="grid items-center lg:grid-cols-[1fr_1fr] lg:gap-6">
        <div>
          <HeroHeadline control={{ title: h.title, second: h.titleSecond }} variants={h.headlineVariants} />
          <ButtonLink href={audit} className="mt-6 w-full sm:mt-8 sm:w-auto" track={{ event: "cta_clicked", location: "hero" }}>
            {h.primaryCta}
          </ButtonLink>
          <p className="mt-4 max-w-[430px] text-[15px] leading-normal text-muted">{h.ctaNote}</p>
          <p className="mt-3">
            <TrackedLink href={site.bookingUrl} className={`inline-flex min-h-11 items-center ${textLink}`} event="booking_clicked" location="hero">
              {h.secondaryCta}
            </TrackedLink>
          </p>
        </div>
        <HeroMachine alt={h.exampleAlt} note={h.exampleNote} />
      </Section>

      {/* Jobs */}
      <Section>
        <H2>{h.jobsTitle}</H2>
        <ul className="mt-8 grid gap-x-6 gap-y-11 sm:mt-13 sm:grid-cols-2 xl:grid-cols-4">
          {h.jobs.map((j) => {
            const art = guideArt[j.guide];
            return (
              <li key={j.guide} className="lift">
                <div className={`overflow-hidden rounded-3xl ${art.tone}`}>
                  <Image src={art.src} alt="" sizes="(min-width: 1280px) 310px, (min-width: 640px) 46vw, 92vw" className="w-full" />
                </div>
                <H3 className="mt-5">{j.title}</H3>
                <p className="mt-2.5 text-[17px] leading-normal text-muted">{j.body}</p>
                <p className="mt-3.5">
                  <Link href={localePath(locale, `/guides/${j.guide}`)} className={accentLink}>
                    {h.jobsLink}
                    <span className="sr-only">: {j.title}</span>
                  </Link>
                </p>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Prices */}
      <Section>
        <H2>{h.pricesTitle}</H2>
        <p className="mt-3 text-lg text-muted sm:mt-4 sm:text-xl">{h.pricesSub}</p>
        <ul className="mt-8 grid gap-4 sm:mt-12 lg:grid-cols-3 lg:gap-6">
          {h.prices.map((p, i) => (
            <li key={p.what} className="lift flex flex-col overflow-hidden rounded-[28px] bg-cream sm:grid sm:grid-cols-2 sm:items-center lg:flex lg:items-stretch">
              <Image src={priceArt[i]} alt="" sizes="(min-width: 1024px) 420px, (min-width: 640px) 46vw, 92vw" className="w-full" />
              <div className="flex flex-1 flex-col px-6 pb-7 sm:px-8 sm:py-8 lg:pt-1">
                <p className="whitespace-nowrap">
                  <span className="text-lg text-muted">{dict.services.from} </span>
                  <span className="text-[52px] leading-none font-semibold tracking-[-0.045em] xl:text-[58px]">{price.format(p.price)}</span>
                  {p.monthly && <span className="text-lg text-muted"> {dict.services.perMonth}</span>}
                </p>
                <H3 className="mt-4">{p.what}</H3>
                <p className="mt-auto pt-3 text-muted">{p.detail}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-7">
          <Link href={localePath(locale, "/services")} className={accentLink}>{h.pricesLink}</Link>
        </p>
      </Section>

      {/* Steps */}
      <Panel tone="coal" className="pt-14 pb-12 sm:pt-20 sm:pb-18">
        <H2>{h.howTitle}</H2>
        <ol className="mt-2 grid gap-8 sm:mt-5 md:grid-cols-3 md:gap-7">
          {h.steps.map((s, i) => (
            <li key={s.title}>
              <Image src={stepArt[i]} alt="" sizes="(min-width: 768px) 32vw, 82vw" className="mx-auto w-[88%] md:w-full" />
              <H3 className="sm:text-[26px]">{s.title}</H3>
              <p className="mt-2.5 text-[17px] leading-normal text-white/75">{s.body}</p>
            </li>
          ))}
        </ol>
      </Panel>

      {/* Questions */}
      <Section className="sm:!pt-32" inner="grid lg:grid-cols-[minmax(0,5fr)_7fr] lg:gap-20">
        <div>
          <H2>{h.questionsTitle}</H2>
          <Image src={puzzledMachine} alt="" sizes="(min-width: 1024px) 460px, 300px" className="mx-auto mt-2 w-[300px] lg:mt-4 lg:-ml-7 lg:w-full lg:max-w-[460px]" />
        </div>
        <dl>
          {h.questions.map((x) => (
            <div key={x.q} className="border-t-[1.5px] border-line py-6 sm:py-7">
              <dt className="text-[23px] leading-tight font-semibold tracking-[-0.02em] sm:text-[25px]">{x.q}</dt>
              <dd className="mt-2.5 max-w-[600px] text-[17px] leading-normal text-muted sm:text-lg">{x.a}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* The audit's first question */}
      <Panel tone="orange" className="grid items-end lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-6">
        <div className="self-center pt-13 sm:py-20">
          <H2 className="max-w-[600px]">{h.finalTitle}</H2>
          <TaskStarter t={{ label: h.finalLabel, placeholder: h.finalPlaceholder, submit: h.primaryCta }} auditPath={audit} />
          <p className="mt-2">
            <TrackedLink href={site.bookingUrl} className={`inline-flex min-h-11 items-center ${textLink}`} event="booking_clicked" location="final">
              {h.secondaryCta}
            </TrackedLink>
          </p>
        </div>
        <Image src={happyMachine} alt="" sizes="(min-width: 1024px) 560px, 340px" className="mx-auto w-[340px] max-w-full lg:w-full" />
      </Panel>
    </>
  );
}
