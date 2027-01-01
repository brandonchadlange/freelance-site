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
    <Band tone="white" inner="!max-w-[760px]">
      {/* A portrait belongs here once there is a real photo in /public. */}
      <H1>{a.title}</H1>
      {a.body.map((p, i) => (
        <p key={p} className={i === 0 ? "mt-7 text-2xl leading-snug tracking-tight" : "mt-6 text-lg leading-relaxed text-muted"}>
          {p}
        </p>
      ))}
      <ButtonLink href={localePath(locale, "/audit")} className="mt-10" track={{ event: "cta_clicked", location: "about" }}>
        {a.cta} <Arrow />
      </ButtonLink>
    </Band>
  );
}
