import type { Metadata } from "next";
import Image from "next/image";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { Arrow, ButtonLink, H1, Section } from "@/components/ui";
import { coffeeMachine } from "@/lib/art";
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
    <Section className="!pt-10 sm:!pt-16" inner="grid gap-10 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-20">
      <div>
        <H1>{a.title}</H1>
        {a.body.map((p, i) => (
          <p
            key={p}
            className={i === 0 ? "mt-7 text-2xl leading-[1.3] font-medium tracking-[-0.02em] sm:text-[28px]" : "mt-5 text-lg leading-relaxed text-muted"}
          >
            {p}
          </p>
        ))}
        <ButtonLink href={localePath(locale, "/audit")} className="mt-9 w-full sm:w-auto" track={{ event: "cta_clicked", location: "about" }}>
          {a.cta} <Arrow />
        </ButtonLink>
      </div>
      {/* A portrait belongs here once there is a real photo. */}
      <div className="flex items-end overflow-hidden rounded-[30px] bg-cream sm:rounded-[40px] lg:min-h-[520px] lg:items-center">
        <Image src={coffeeMachine} alt="" preload sizes="(min-width: 1024px) 520px, 92vw" className="w-full" />
      </div>
    </Section>
  );
}
