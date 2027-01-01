import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { Arrow, Band, ButtonLink, H1 } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { localePath } from "@/lib/paths";

export async function generateMetadata(): Promise<Metadata> {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const m = dict.about;
  return pageMetadata({ locale, path: "/about", title: m.metaTitle, description: m.metaDescription });
}

export default async function AboutPage() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const a = dict.about;
  return (
    <>
      <Band tone="signal" className="!pt-10 sm:!pt-20">
        <H1>{a.title}</H1>
        <p className="mt-8 max-w-4xl text-2xl font-semibold leading-snug tracking-tight sm:text-4xl sm:leading-[1.2]">{a.body[0]}</p>
      </Band>
      <Band tone="white">
        <div className="grid gap-x-16 gap-y-6 md:grid-cols-2">
          {a.body.slice(1).map((p) => (
            <p key={p} className="max-w-xl text-lg leading-relaxed sm:text-xl sm:leading-relaxed">{p}</p>
          ))}
        </div>
        <ButtonLink href={localePath(locale, "/audit")} className="mt-10" track={{ event: "cta_clicked", location: "about" }}>
          {a.cta} <Arrow />
        </ButtonLink>
      </Band>
    </>
  );
}
