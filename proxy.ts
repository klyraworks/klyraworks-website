import { NextResponse, type NextRequest } from "next/server"
import { PROTO, protoRoute } from "@/components/proto/routes"
import { defaultLocale, isLocale, LOCALE_COOKIE, locales, type Locale } from "@/lib/i18n/config"
import { negotiateLocale } from "@/lib/i18n/negotiate"

function hasLocalePrefix(pathname: string) {
  return locales.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`))
}

/** Idioma preferido: cookie NEXT_LOCALE → Accept-Language → es. */
function preferredLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value
  return isLocale(cookieLocale) ? cookieLocale : (negotiateLocale(request.headers.get("accept-language")) ?? defaultLocale)
}

function redirectTo(request: NextRequest, pathname: string) {
  const url = request.nextUrl.clone()
  url.pathname = pathname
  const response = NextResponse.redirect(url, 307)
  response.headers.set("Vary", "Cookie, Accept-Language")
  return response
}

/**
 * Next 16: proxy (antes middleware). Rutas sin prefijo de idioma se redirigen (307)
 * a /es o /en según el idioma preferido. El prototipo (/prototipo) sigue la
 * misma regla con sus propias rutas: ver components/proto/routes.ts.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname === PROTO || pathname.startsWith(`${PROTO}/`)) {
    const route = protoRoute(pathname, () => preferredLocale(request))
    if (!route) return NextResponse.next()
    if ("redirect" in route) return redirectTo(request, route.redirect)
    const url = request.nextUrl.clone()
    url.pathname = route.rewrite
    return NextResponse.rewrite(url)
  }

  if (hasLocalePrefix(pathname)) return NextResponse.next()
  return redirectTo(request, `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`)
}

export const config = {
  // Excluye API, estáticos, archivos con extensión (sitemap.xml, robots.txt, favicon.ico)
  // y /apple-icon (ruta generada sin extensión).
  matcher: ["/((?!api|_next/static|_next/image|apple-icon|.*\\..*).*)"],
}
