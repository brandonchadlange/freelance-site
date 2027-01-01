import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/lib/paths";
import { site } from "@/lib/site";

export async function SiteFooter() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return (
    <footer className="border-t border-line bg-white px-4 py-10 text-muted sm:px-[5vw]">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-ink">{site.name}</p>
          <p>{dict.footer.tagline}</p>
        </div>
        <nav className="flex flex-wrap gap-x-6">
          <Link href={localePath(locale, "/services")} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline">{dict.nav.services}</Link>
          <Link href={localePath(locale, "/guides")} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline">{dict.nav.guides}</Link>
          <Link href={localePath(locale, "/about")} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline">{dict.nav.about}</Link>
          <Link href={localePath(locale, "/audit")} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline">{dict.nav.audit}</Link>
          <a href={site.bookingUrl} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline">{dict.nav.book}</a>
        </nav>
      </div>
    </footer>
  );
}
