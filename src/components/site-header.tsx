import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/lib/paths";
import { site } from "@/lib/site";
import { MobileMenu } from "./mobile-menu";

export function Logo() {
  return (
    <span className="flex items-center gap-2 font-bold whitespace-nowrap sm:gap-2.5 sm:text-lg tracking-tight">
      {/* Four planner cells, one of them won back. */}
      <span className="grid h-6 w-6 grid-cols-2 gap-[3px]" aria-hidden>
        <span className="rounded-[3px] bg-biro" />
        <span className="rounded-[3px] bg-signal" />
        <span className="rounded-[3px] bg-biro" />
        <span className="rounded-[3px] bg-biro" />
      </span>
      {site.name}
    </span>
  );
}

export async function SiteHeader() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const links = [
    { href: localePath(locale, "/services"), label: dict.nav.services },
    { href: localePath(locale, "/guides"), label: dict.nav.guides },
    { href: localePath(locale, "/about"), label: dict.nav.about },
  ];
  return (
    <header className="sticky top-0 z-20 bg-white px-4 sm:px-[5vw]">
      <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-3 py-3">
        <Link href={localePath(locale)} aria-label={site.name}>
          <Logo />
        </Link>
        <nav className="flex items-center gap-1 font-semibold">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hidden min-h-11 items-center rounded-xl px-3.5 hover:bg-alu sm:inline-flex">
              {l.label}
            </Link>
          ))}
          <MobileMenu label={dict.nav.menu} links={links} />
          <Link
            href={localePath(locale, "/audit")}
            className="inline-flex min-h-11 items-center rounded-xl bg-biro px-3.5 whitespace-nowrap text-white hover:bg-biro-dark sm:ml-2 sm:px-5"
          >
            {dict.nav.audit}
          </Link>
        </nav>
      </div>
    </header>
  );
}
