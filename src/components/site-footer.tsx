import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/lib/paths";
import { site } from "@/lib/site";

export async function SiteFooter() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const link = "inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4";
  return (
    <footer className="on-dark bg-ink px-4 py-12 text-white/75 sm:px-[5vw]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xl font-bold tracking-tight text-white">{site.name}</p>
          <p className="mt-1">{dict.footer.tagline}</p>
        </div>
        <nav className="flex flex-wrap gap-x-6">
          <Link href={localePath(locale, "/services")} className={link}>{dict.nav.services}</Link>
          <Link href={localePath(locale, "/guides")} className={link}>{dict.nav.guides}</Link>
          <Link href={localePath(locale, "/about")} className={link}>{dict.nav.about}</Link>
          <Link href={localePath(locale, "/audit")} className={link}>{dict.nav.audit}</Link>
          <a href={site.bookingUrl} className={link}>{dict.nav.book}</a>
        </nav>
      </div>
    </footer>
  );
}
