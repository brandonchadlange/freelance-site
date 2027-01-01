import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { Arrow, Band, ButtonLink } from "@/components/ui";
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
    <Band tone="alu" inner="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      {/* Portrait slot: replace with a real photo in /public when you have one. */}
      <div className="panel-dark relative aspect-[4/5] overflow-hidden rounded-[28px]">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[160px] font-medium leading-none tracking-tighter text-white/90">B</span>
          <span className="absolute right-10 bottom-10 h-6 w-6 rounded-full bg-signal" />
        </div>
      </div>
      <div>
        <h1 className="text-[44px] font-medium leading-[1.02] tracking-[-0.03em] sm:text-7xl">{a.title}</h1>
        {a.body.map((p, i) => (
          <p key={p} className={`mt-6 max-w-xl ${i === 0 ? "text-2xl leading-snug font-medium tracking-tight" : "text-lg text-ink/75"}`}>
            {p}
          </p>
        ))}
        <ButtonLink href={localePath(locale, "/audit")} className="mt-10" track={{ event: "cta_clicked", location: "about" }}>
          {a.cta} <Arrow />
        </ButtonLink>
      </div>
    </Band>
  );
}
