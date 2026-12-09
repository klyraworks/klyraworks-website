import { defaultLocale, isLocale, locales, type Locale } from "./config"

/**
 * Páginas con slug distinto por idioma. La home es "" en ambos.
 * Las anclas de la home (#servicios, #proyectos, #proceso, #contacto)
 * son iguales en los dos idiomas.
 */
export const routes = {
  home: { es: "", en: "" },
  privacy: { es: "/privacidad", en: "/privacy" },
  terms: { es: "/terminos", en: "/terms" },
} as const satisfies Record<string, Record<Locale, string>>

export type RouteKey = keyof typeof routes

/** Ruta absoluta de una página en un idioma: localizedPath("privacy", "en") → "/en/privacy". */
export function localizedPath(key: RouteKey, locale: Locale): string {
  return `/${locale}${routes[key][locale]}`
}

/** Identifica la página a partir del resto de la ruta (sin el prefijo de idioma), en cualquier idioma. */
export function routeKeyFromSlug(slug: string): RouteKey | null {
  const normalized = slug === "/" ? "" : slug.replace(/\/+$/, "")
  for (const key of Object.keys(routes) as RouteKey[]) {
    if (locales.some((l) => routes[key][l] === normalized)) return key
  }
  return null
}

/** Separa "/en/privacy" en { locale: "en", rest: "/privacy" }. */
export function splitLocale(pathname: string): { locale: Locale; rest: string } {
  const [, first = "", ...others] = pathname.split("/")
  if (isLocale(first)) {
    return { locale: first, rest: others.length ? `/${others.join("/")}` : "" }
  }
  return { locale: defaultLocale, rest: pathname === "/" ? "" : pathname }
}

/**
 * Ruta equivalente en otro idioma: "/es/privacidad" → "/en/privacy".
 * Si la página no está en el mapa, conserva el resto de la ruta.
 */
export function alternatePath(pathname: string, target: Locale): string {
  const { rest } = splitLocale(pathname)
  const key = routeKeyFromSlug(rest)
  return key ? localizedPath(key, target) : `/${target}${rest}`
}
