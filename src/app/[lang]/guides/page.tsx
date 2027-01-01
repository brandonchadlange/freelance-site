import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { AuditPanel } from "@/components/audit-panel";
import { Arrow, ButtonLink, H1, Section } from "@/components/ui";
import { guideArt } from "@/lib/art";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/paths";

export async function generateMetadata(): Promise<Metadata> {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const g = dict.guides;
  return pageMetadata({ locale, path: "/guides", title: g.metaTitle, description: g.metaDescription });
}

export default async function GuidesPage() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const g = dict.guides;

  return (
    <>
      <Section className="!pt-10 sm:!pt-16">
        <H1 className="max-w-5xl">{g.title}</H1>
        <p className="mt-5 max-w-2xl text-lg leading-normal text-muted sm:mt-7 sm:text-xl">{g.subtitle}</p>
        <ul className="mt-10 grid gap-x-6 gap-y-12 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {g.items.map((item, i) => {
            const art = guideArt[item.slug];
            return (
              <li key={item.slug}>
                <Link href={localePath(locale, `/guides/${item.slug}`)} className="lift group flex h-full flex-col">
                  <span className={`flex aspect-[8/7] items-center overflow-hidden rounded-3xl ${art.tone}`}>
                    <Image src={art.src} alt="" preload={i === 0} sizes="(min-width: 1024px) 420px, (min-width: 640px) 46vw, 92vw" className="w-full" />
                  </span>
                  <h2 className="mt-5 text-2xl leading-[1.15] font-semibold tracking-[-0.025em]">{item.title}</h2>
                  <p className="mt-2.5 text-[17px] leading-normal text-muted">{item.description}</p>
                  <span className="mt-auto pt-4">
                    <span className="border-b-2 border-orange pb-px font-semibold group-hover:border-ink">{g.read}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <AuditPanel title={g.ctaTitle}>
        <ButtonLink href={localePath(locale, "/audit")} variant="dark" track={{ event: "cta_clicked", location: "guides" }}>
          {g.cta} <Arrow />
        </ButtonLink>
      </AuditPanel>
    </>
  );
}
