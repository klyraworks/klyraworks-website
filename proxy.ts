import { NextResponse, type NextRequest } from "next/server"
import { LEGACY_PROTO, protoRoute } from "@/components/proto/routes"
import { defaultLocale, isLocale, LOCALE_COOKIE, type Locale } from "@/lib/i18n/config"
import { negotiateLocale } from "@/lib/i18n/negotiate"

/** Idioma preferido: cookie NEXT_LOCALE → Accept-Language → es. */
function preferredLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value
  return isLocale(cookieLocale) ? cookieLocale : (negotiateLocale(request.headers.get("accept-language")) ?? defaultLocale)
}

function redirectTo(request: NextRequest, pathname: string, status: 307 | 308 = 307) {
  const url = request.nextUrl.clone()
  url.pathname = pathname
  const response = NextResponse.redirect(url, status)
  if (status === 307) response.headers.set("Vary", "Cookie, Accept-Language")
  return response
}

/**
 * Next 16: proxy (antes middleware).
 *  - / y las rutas sin idioma se redirigen (307) a /es o /en según el idioma preferido.
 *  - Las rutas en inglés (/en/cases, /en/privacy, /en/terms) se reescriben a sus
 *    carpetas (casos, privacidad, terminos): ver components/proto/routes.ts.
 *  - /prototipo/… era la dirección de prueba del diseño: redirige para siempre a la raíz.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname === LEGACY_PROTO || pathname.startsWith(`${LEGACY_PROTO}/`)) {
    return redirectTo(request, pathname.slice(LEGACY_PROTO.length) || "/", 308)
  }

  const route = protoRoute(pathname, () => preferredLocale(request))
  if (!route) return NextResponse.next()
  if ("redirect" in route) return redirectTo(request, route.redirect)
  const url = request.nextUrl.clone()
  url.pathname = route.rewrite
  return NextResponse.rewrite(url)
}

export const config = {
  // Excluye API, estáticos, archivos con extensión (sitemap.xml, robots.txt, favicon.ico)
  // y /apple-icon (ruta generada sin extensión).
  matcher: ["/((?!api|_next/static|_next/image|apple-icon|.*\\..*).*)"],
}
