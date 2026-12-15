import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/lib/paths";
import { site } from "@/lib/site";

export async function SiteHeader() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return (
    <header className="border-b border-line bg-paper/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href={localePath(locale)} className="text-lg font-bold tracking-tight">
          {site.name}
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium sm:gap-4">
          <Link href={localePath(locale, "/services")} className="hidden px-2 py-1 text-muted hover:text-ink sm:block">
            {dict.nav.services}
          </Link>
          <Link href={localePath(locale, "/about")} className="hidden px-2 py-1 text-muted hover:text-ink sm:block">
            {dict.nav.about}
          </Link>
          <Link
            href={localePath(locale, "/audit")}
            className="rounded-full bg-accent px-4 py-2 font-semibold text-white hover:bg-accent-dark"
          >
            {dict.nav.audit}
          </Link>
        </nav>
      </div>
    </header>
  );
}
