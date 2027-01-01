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
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white px-4 sm:px-[5vw]">
      <div className="mx-auto flex w-full max-w-[1120px] items-center justify-between gap-3 py-3">
        <Link href={localePath(locale)} className="text-lg font-semibold tracking-tight whitespace-nowrap">
          {site.name}
        </Link>
        <nav className="flex items-center gap-1">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hidden min-h-11 items-center rounded-xl px-3.5 hover:bg-alu sm:inline-flex">
              {l.label}
            </Link>
          ))}
          <MobileMenu label={dict.nav.menu} links={links} />
          <Link
            href={localePath(locale, "/audit")}
            className="inline-flex min-h-11 items-center rounded-xl px-3.5 font-medium whitespace-nowrap ring-1 ring-ink/25 hover:bg-alu sm:ml-2 sm:px-4"
          >
            {dict.nav.audit}
          </Link>
        </nav>
      </div>
    </header>
  );
}
