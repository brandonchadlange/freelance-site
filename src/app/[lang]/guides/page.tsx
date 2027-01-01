import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { Arrow, Band, ButtonLink, H2 } from "@/components/ui";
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
      <Band tone="alu" className="!pb-12">
        <h1 className="max-w-4xl text-[44px] font-medium leading-[1.02] tracking-[-0.03em] sm:text-7xl">{g.title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-ink/75">{g.subtitle}</p>
      </Band>

      <Band tone="alu" className="!pt-0">
        <ul className="grid gap-5 md:grid-cols-2">
          {g.items.map((item) => (
            <li key={item.slug}>
              <Link
                href={localePath(locale, `/guides/${item.slug}`)}
                className="panel flex h-full flex-col rounded-[28px] p-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal sm:p-9"
              >
                <h2 className="text-2xl font-medium leading-tight tracking-tight">{item.title}</h2>
                <p className="mt-3 text-ink/70">{item.description}</p>
                <span className="mt-auto flex items-center gap-2 pt-6 font-medium">
                  {g.read} <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="ink" inner="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <H2 className="max-w-2xl">{g.ctaTitle}</H2>
        <ButtonLink href={localePath(locale, "/audit")} variant="signal" track={{ event: "cta_clicked", location: "guides" }}>
          {g.cta} <Arrow />
        </ButtonLink>
      </Band>
    </>
  );
}
