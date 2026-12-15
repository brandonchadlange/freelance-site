import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { ButtonLink, Section } from "@/components/ui";
import { localePath } from "@/lib/paths";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.nav.about };
}

export default async function AboutPage() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return (
    <Section className="py-16">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{dict.about.title}</h1>
        {dict.about.body.map((p) => (
          <p key={p} className="mt-5 text-lg text-muted">{p}</p>
        ))}
        <ButtonLink href={localePath(locale, "/audit")} className="mt-8">{dict.about.cta}</ButtonLink>
      </div>
    </Section>
  );
}
