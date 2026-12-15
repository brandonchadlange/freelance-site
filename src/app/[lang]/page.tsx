import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { ButtonLink, Section } from "@/components/ui";
import { localePath } from "@/lib/paths";
import { site } from "@/lib/site";

export default async function HomePage() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const h = dict.home;
  const audit = localePath(locale, "/audit");

  return (
    <>
      <Section className="pt-16 pb-20 sm:pt-24">
        <p className="mb-5 inline-block rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent-dark">
          {h.eyebrow}
        </p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          {h.title} <span className="text-accent">{h.titleAccent}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">{h.subtitle}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={audit}>{h.primaryCta}</ButtonLink>
          <ButtonLink href={site.bookingUrl} variant="secondary">{h.secondaryCta}</ButtonLink>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {h.trust.map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span aria-hidden className="text-accent">✓</span>
              {t}
            </li>
          ))}
        </ul>
      </Section>

      <Section className="py-12">
        <h2 className="text-2xl font-bold sm:text-3xl">{h.problemsTitle}</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {h.problems.map((p) => (
            <li key={p} className="rounded-2xl border border-line bg-white p-5 text-lg">{p}</li>
          ))}
        </ul>
      </Section>

      <Section className="py-12">
        <h2 className="text-2xl font-bold sm:text-3xl">{h.howTitle}</h2>
        <ol className="mt-6 grid gap-6 sm:grid-cols-3">
          {h.steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-line bg-white p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-white font-bold">{i + 1}</span>
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="py-12">
        <h2 className="text-2xl font-bold sm:text-3xl">{h.examplesTitle}</h2>
        <p className="mt-2 text-sm text-muted">{h.examplesNote}</p>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {h.examples.map((e) => (
            <article key={e.title} className="flex flex-col rounded-2xl border border-line bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-accent">{e.tag}</span>
                <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent-dark">{e.saved}</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold">{e.title}</h3>
              <p className="mt-3 text-sm"><span className="font-semibold">Before: </span><span className="text-muted">{e.before}</span></p>
              <p className="mt-2 text-sm"><span className="font-semibold">After: </span><span className="text-muted">{e.after}</span></p>
              <p className="mt-auto pt-4 text-xs text-muted">{e.tools.join(" · ")}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="py-12">
        <div className="rounded-3xl border border-line bg-white p-8 sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">{h.personalTitle}</h2>
          <p className="mt-3 max-w-2xl text-lg text-muted">{h.personalBody}</p>
          <ButtonLink href={`${audit}?for=personal`} variant="secondary" className="mt-6">{h.personalCta}</ButtonLink>
        </div>
      </Section>

      <Section className="py-12">
        <div className="rounded-3xl bg-ink p-8 text-white sm:p-12">
          <h2 className="text-2xl font-bold sm:text-4xl">{h.finalTitle}</h2>
          <p className="mt-3 text-lg text-white/70">{h.finalBody}</p>
          <ButtonLink href={audit} className="mt-6">{h.primaryCta}</ButtonLink>
        </div>
      </Section>
    </>
  );
}
