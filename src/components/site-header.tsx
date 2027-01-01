import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/lib/paths";
import { site } from "@/lib/site";

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-lg font-medium tracking-tight">
      <span className="relative h-6 w-6 rounded-full bg-ink" aria-hidden>
        <span className="absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal" />
      </span>
      {site.name}
    </span>
  );
}

export async function SiteHeader() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const link = "hidden rounded-full px-3 py-2 text-ink/70 hover:text-ink sm:block";
  return (
    <header className="sticky top-0 z-20 border-b border-ink/10 bg-alu/85 px-4 backdrop-blur-md sm:px-[5vw]">
      <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-4 py-3">
        <Link href={localePath(locale)} aria-label={site.name}>
          <Logo />
        </Link>
        <nav className="flex items-center gap-1 text-[15px] font-medium">
          <Link href={localePath(locale, "/services")} className={link}>{dict.nav.services}</Link>
          <Link href={localePath(locale, "/guides")} className={link}>{dict.nav.guides}</Link>
          <Link href={localePath(locale, "/about")} className={link}>{dict.nav.about}</Link>
          <Link
            href={localePath(locale, "/audit")}
            className="ml-2 inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-white hover:bg-graphite"
          >
            {dict.nav.audit}
          </Link>
        </nav>
      </div>
    </header>
  );
}
