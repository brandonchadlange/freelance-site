import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/lib/paths";
import { site } from "@/lib/site";

export async function SiteFooter() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return (
    <footer className="bg-graphite px-4 py-12 text-white/60 sm:px-[5vw]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 text-[15px] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-white">{site.name}</p>
          <p>{dict.footer.tagline}</p>
        </div>
        <nav className="flex flex-wrap gap-5">
          <Link href={localePath(locale, "/services")} className="hover:text-white">{dict.nav.services}</Link>
          <Link href={localePath(locale, "/guides")} className="hover:text-white">{dict.nav.guides}</Link>
          <Link href={localePath(locale, "/about")} className="hover:text-white">{dict.nav.about}</Link>
          <Link href={localePath(locale, "/audit")} className="hover:text-white">{dict.nav.audit}</Link>
          <a href={site.bookingUrl} className="hover:text-white">{dict.nav.book}</a>
        </nav>
      </div>
    </footer>
  );
}
