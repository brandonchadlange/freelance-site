import type { Locale } from "@/i18n/config";

export const localePath = (locale: Locale, path = "") => `/${locale}${path}`;
