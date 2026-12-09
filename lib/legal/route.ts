import "server-only"
import type { Metadata } from "next"
import { notFound, permanentRedirect } from "next/navigation"
import { isLocale, type Locale } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n/get-dictionary"
import { localizedPath } from "@/lib/i18n/routes"
import { buildPageMetadata } from "@/lib/seo/metadata"

export type LegalKey = "privacy" | "terms"

type LegalParams = Promise<{ lang: string }>

/**
 * Cada página legal existe en un solo idioma (/es/privacidad, /en/privacy…).
 * Si se pide con el otro prefijo (/en/privacidad) redirigimos a su equivalente.
 */
export async function resolveLegalLocale(params: LegalParams, key: LegalKey, pageLocale: Locale): Promise<Locale> {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  if (lang !== pageLocale) permanentRedirect(localizedPath(key, lang))
  return lang
}

/** Metadata SEO completa de una página legal (title, description, canonical, hreflang, OG). */
export async function legalMetadata(params: LegalParams, key: LegalKey): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = await getDictionary(lang)
  const { title, description } = dict.legal[key]
  return buildPageMetadata({ lang, routeKey: key, dict, title, description })
}
