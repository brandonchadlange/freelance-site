import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { guides } from "@/i18n/en-guides";
import { localePath } from "@/lib/paths";
import { site } from "@/lib/site";

const pages = ["", "/services", "/about", "/audit", "/guides"];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) => [
    ...pages.map((path) => ({ url: `${site.url}${localePath(locale, path)}` })),
    ...guides.map((g) => ({
      url: `${site.url}${localePath(locale, `/guides/${g.slug}`)}`,
      lastModified: g.updated,
    })),
  ]);
}
