import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

// Sends locale-less paths (e.g. "/services") to the default locale ("/en/services").
// When more locales are added, pick one from the Accept-Language header here.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return;

  request.nextUrl.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  // 308 (permanent) so Google lists the /en address. Browsers remember permanent redirects, so switch back
  // to a temporary one (307) before choosing the locale per visitor.
  return NextResponse.redirect(request.nextUrl, 308);
}

export const config = {
  matcher: ["/((?!api|ingest|_next|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)"],
};
