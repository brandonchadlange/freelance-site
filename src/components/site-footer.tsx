import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/lib/paths";
import { site } from "@/lib/site";

export async function SiteFooter() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-ink">{site.name}</p>
          <p>{dict.footer.tagline}</p>
        </div>
        <nav className="flex flex-wrap gap-4">
          <Link href={localePath(locale, "/services")} className="hover:text-ink">{dict.nav.services}</Link>
          <Link href={localePath(locale, "/about")} className="hover:text-ink">{dict.nav.about}</Link>
          <Link href={localePath(locale, "/audit")} className="hover:text-ink">{dict.nav.audit}</Link>
          <a href={site.bookingUrl} className="hover:text-ink">{dict.nav.book}</a>
        </nav>
      </div>
    </footer>
  );
}
