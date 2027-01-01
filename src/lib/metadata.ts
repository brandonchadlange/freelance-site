import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/lib/paths";
import { site } from "@/lib/site";

/**
 * Title, description, canonical address and social preview for one page.
 * The canonical tells Google which address to list, whatever parameters a link adds (e.g. ?for=personal).
 */
export function pageMetadata({
  locale,
  path = "",
  title,
  description,
  type = "website",
}: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = title.includes(site.name) ? title : `${title} · ${site.name}`;
  const url = localePath(locale, path);
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: { title: fullTitle, description, url, type, siteName: site.name },
  };
}
