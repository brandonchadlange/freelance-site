import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/lib/paths";
import { site } from "@/lib/site";
import { MobileMenu } from "./mobile-menu";

export async function SiteHeader() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const links = [
    { href: localePath(locale, "/services"), label: dict.nav.services },
    { href: localePath(locale, "/guides"), label: dict.nav.guides },
    { href: localePath(locale, "/about"), label: dict.nav.about },
  ];
  const audit = { href: localePath(locale, "/audit"), label: dict.nav.audit };
  const pill = "min-h-11 items-center rounded-full border-[1.5px] border-ink/30 px-5 font-semibold whitespace-nowrap hover:border-ink";
  return (
    <header className="sticky top-0 z-20 bg-white/95 px-5 backdrop-blur sm:px-[4.4vw]">
      <div className="mx-auto flex w-full max-w-[1312px] items-center justify-between gap-3 py-3.5 sm:py-5">
        <Link href={localePath(locale)} className="text-xl font-semibold tracking-tight whitespace-nowrap">
          {site.name}
        </Link>
        <nav>
          <div className="hidden items-center gap-1 sm:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center rounded-full px-4 font-medium hover:bg-cream">
                {l.label}
              </Link>
            ))}
            <Link href={audit.href} className={`ml-3 inline-flex ${pill}`}>
              {audit.label}
            </Link>
          </div>
          <MobileMenu label={dict.nav.menu} links={[...links, audit]} className={`flex ${pill}`} />
        </nav>
      </div>
    </header>
  );
}
