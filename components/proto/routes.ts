import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config"

/** Base del sitio. Cada idioma vive en /{idioma}: /es, /en. */
export const PROTO = ""

/** Dirección donde vivió el prototipo; el proxy la redirige a la raíz. */
export const LEGACY_PROTO = "/prototipo"

/*
 * Las carpetas de app/[lang] llevan el nombre del idioma por
 * defecto (español). En los demás idiomas la ruta se traduce y el proxy
 * la reescribe a esa carpeta. Un idioma nuevo solo añade su columna aquí.
 */
const SEGMENTS = {
  cases: { es: "casos", en: "cases" },
  privacy: { es: "privacidad", en: "privacy" },
  terms: { es: "terminos", en: "terms" },
  /* Portafolio personal: un nombre propio no se traduce */
  profile: { es: "oscarmoran", en: "oscarmoran" },
} as const satisfies Record<string, Record<Locale, string>>

type SegmentKey = keyof typeof SEGMENTS

export type ProtoPage = "home" | "privacy" | "terms" | "profile" | { case: string }

/** protoHref("en", { case: "finanzas" }) → "/en/cases/finanzas" */
export function protoHref(locale: Locale, page: ProtoPage = "home"): string {
  const base = `${PROTO}/${locale}`
  if (page === "home") return base
  if (typeof page === "string") return `${base}/${SEGMENTS[page][locale]}`
  return `${base}/${SEGMENTS.cases[locale]}/${page.case}`
}

function segmentKey(segment: string | undefined): SegmentKey | null {
  if (!segment) return null
  for (const key of Object.keys(SEGMENTS) as SegmentKey[]) {
    if (Object.values(SEGMENTS[key]).includes(segment as never)) return key
  }
  return null
}

/** Separa "/en/cases/x" en idioma (si lo hay) y el resto de segmentos. */
function split(pathname: string) {
  const segments = pathname.slice(PROTO.length).split("/").filter(Boolean)
  const locale = isLocale(segments[0]) ? segments.shift()! : null
  return { locale: locale as Locale | null, segments }
}

/** Los segmentos de una página traducidos a un idioma (el primero es el que cambia). */
function translate(segments: string[], locale: Locale): string[] {
  const key = segmentKey(segments[0])
  return key ? [SEGMENTS[key][locale], ...segments.slice(1)] : segments
}

const join = (locale: Locale, segments: string[]) =>
  [PROTO, locale, ...segments].join("/")

/** Ruta equivalente en otro idioma, para el selector de idioma. */
export function protoAlternate(pathname: string, target: Locale): string {
  return join(target, translate(split(pathname).segments, target))
}

/**
 * Qué hace el proxy con una ruta:
 *  - sin idioma (/, /casos/x): redirige al preferido;
 *  - con el segmento de otro idioma (/en/casos/x): redirige al propio;
 *  - con el segmento traducido (/en/cases/x): reescribe a la carpeta.
 */
export function protoRoute(pathname: string, preferred: () => Locale): { redirect: string } | { rewrite: string } | null {
  const { locale, segments } = split(pathname)
  const target = locale ?? preferred()
  const localized = translate(segments, target)
  if (!locale || localized[0] !== segments[0]) return { redirect: join(target, localized) }
  const folder = translate(segments, defaultLocale)
  if (folder[0] !== segments[0]) return { rewrite: join(target, folder) }
  return null
}
