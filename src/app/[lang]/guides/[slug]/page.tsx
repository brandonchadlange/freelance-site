import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { AuditPanel } from "@/components/audit-panel";
import { Arrow, ButtonLink, H1, Section, textLink } from "@/components/ui";
import { guideArt } from "@/lib/art";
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

  const art = guideArt[guide.slug];

  return (
    <>
      <Section className="!pt-7 sm:!pt-12" inner="grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-16">
        <div>
          <Link href={localePath(locale, "/guides")} className={`inline-flex min-h-11 items-center font-medium text-muted ${textLink}`}>
            {t.back}
          </Link>
          <H1 className="mt-3 xl:!text-[64px]">{guide.title}</H1>
          <p className="mt-6 text-xl leading-normal text-muted">{guide.intro}</p>
        </div>
        <div className={`flex items-center overflow-hidden rounded-[30px] sm:max-lg:max-w-md ${art.tone}`}>
          <Image src={art.src} alt="" preload sizes="(min-width: 1024px) 520px, 92vw" className="w-full" />
        </div>
      </Section>

      <Section inner="!max-w-[760px]">
        <article className="space-y-13">
          {guide.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-[30px] leading-[1.1] font-semibold tracking-[-0.03em] sm:text-4xl">{s.heading}</h2>
              {s.body?.map((p) => (
                <p key={p} className="mt-4 text-lg leading-relaxed text-muted">{p}</p>
              ))}
              {s.list && (
                <ul className="mt-5 space-y-3.5 text-lg leading-relaxed text-muted">
                  {s.list.map((item) => (
                    <li key={item} className="flex gap-3.5">
                      <span className="mt-[11px] h-2 w-2 flex-none rounded-full bg-orange" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {s.after && <p className="mt-5 text-lg leading-relaxed text-muted">{s.after}</p>}
            </section>
          ))}
        </article>
      </Section>

      <AuditPanel title={t.ctaTitle} body={t.ctaBody}>
        <ButtonLink href={localePath(locale, "/audit")} variant="dark" track={track}>
          {t.cta} <Arrow />
        </ButtonLink>
        <ButtonLink href={localePath(locale, "/services")} variant="light" track={track}>
          {t.pricesCta}
        </ButtonLink>
      </AuditPanel>

      <Section inner="!max-w-[760px]">
        <h2 className="text-[30px] font-semibold tracking-[-0.03em]">{t.relatedTitle}</h2>
        <ul className="mt-5 divide-y-[1.5px] divide-line border-y-[1.5px] border-line">
          {related.map((g) => (
            <li key={g.slug}>
              <Link
                href={localePath(locale, `/guides/${g.slug}`)}
                className="flex items-center justify-between gap-6 py-5 text-lg leading-snug font-semibold hover:text-muted"
              >
                {g.title} <span className="flex-none"><Arrow /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
