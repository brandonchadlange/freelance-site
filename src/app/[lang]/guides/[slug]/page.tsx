import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { Arrow, Band, ButtonLink, H2 } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/paths";

export async function generateStaticParams() {
  const dict = await getDictionary();
  return dict.guides.items.map(({ slug }) => ({ slug }));
}

async function getGuide(params: Promise<{ slug: string }>) {
  const [{ slug }, dict] = await Promise.all([params, getDictionary()]);
  const guide = dict.guides.items.find((g) => g.slug === slug);
  if (!guide) notFound();
  return guide;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/guides/[slug]">): Promise<Metadata> {
  const [guide, locale] = await Promise.all([getGuide(params), getLocale()]);
  return pageMetadata({
    locale,
    path: `/guides/${guide.slug}`,
    title: guide.metaTitle,
    description: guide.description,
    type: "article",
  });
}

export default async function GuidePage({ params }: PageProps<"/[lang]/guides/[slug]">) {
  const [guide, dict, locale] = await Promise.all([getGuide(params), getDictionary(), getLocale()]);
  const t = dict.guides;
  const related = t.items.filter((g) => guide.related.includes(g.slug));
  const track = { event: "cta_clicked", location: `guide:${guide.slug}` } as const;

  return (
    <>
      <Band tone="alu" className="!pt-10 !pb-12 sm:!pt-16" inner="!max-w-[820px]">
        <Link href={localePath(locale, "/guides")} className="text-sm font-medium text-muted hover:text-ink">
          {t.back}
        </Link>
        <h1 className="mt-5 text-[40px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-6xl">{guide.title}</h1>
        <p className="mt-6 text-xl leading-snug text-ink/80">{guide.intro}</p>
      </Band>

      <Band tone="white" inner="!max-w-[820px]">
        <article className="space-y-14">
          {guide.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-3xl font-medium leading-tight tracking-tight">{s.heading}</h2>
              {s.body?.map((p) => (
                <p key={p} className="mt-4 text-lg text-ink/80">{p}</p>
              ))}
              {s.list && (
                <ul className="mt-5 space-y-3 text-lg text-ink/80">
                  {s.list.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-[11px] h-1.5 w-1.5 flex-none rounded-full bg-signal" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {s.after && <p className="mt-5 text-lg text-ink/80">{s.after}</p>}
            </section>
          ))}
        </article>
      </Band>

      <Band tone="ink" inner="!max-w-[820px]">
        <H2>{t.ctaTitle}</H2>
        <p className="mt-4 text-lg text-white/60">{t.ctaBody}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={localePath(locale, "/audit")} variant="signal" track={track}>
            {t.cta} <Arrow />
          </ButtonLink>
          <ButtonLink href={localePath(locale, "/services")} variant="ghost-light" track={track}>
            {t.pricesCta}
          </ButtonLink>
        </div>
      </Band>

      <Band tone="alu" inner="!max-w-[820px]">
        <h2 className="text-2xl font-medium tracking-tight">{t.relatedTitle}</h2>
        <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
          {related.map((g) => (
            <li key={g.slug}>
              <Link
                href={localePath(locale, `/guides/${g.slug}`)}
                className="flex items-center justify-between gap-6 py-5 text-lg font-medium hover:text-ink/70"
              >
                {g.title} <span className="flex-none"><Arrow /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Band>
    </>
  );
}
