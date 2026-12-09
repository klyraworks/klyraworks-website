import type { Metadata } from "next"
import { site } from "@/content/site"
import type { Dictionary } from "@/content/dictionaries/types"
import { defaultLocale, htmlLang, locales, type Locale } from "@/lib/i18n/config"
import { localizedPath, type RouteKey } from "@/lib/i18n/routes"

/** Origen canónico del sitio (producción por defecto). */
export const siteUrl = new URL(site.url)

/** URL absoluta a partir de una ruta: absoluteUrl("/es") → "https://klyraworks.com/es". */
export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString()
}

/** id de la imagen de app/[lang]/opengraph-image.tsx (generateImageMetadata). */
export const OG_IMAGE_ID = "card"

/** Ruta de la imagen Open Graph de un idioma: "/es/opengraph-image/card". */
export function ogImagePath(lang: Locale): string {
  return `/${lang}/opengraph-image/${OG_IMAGE_ID}`
}

/** Locales de Open Graph (formato idioma_TERRITORIO). */
export const ogLocales: Record<Locale, string> = {
  es: "es_EC",
  en: "en_US",
}

/** Rutas de cada idioma de una página, con la clave hreflang (es-EC, en). */
export function languageAlternates(routeKey: RouteKey): Record<string, string> {
  const languages: Record<string, string> = {}
  for (const locale of locales) languages[htmlLang[locale]] = localizedPath(routeKey, locale)
  languages["x-default"] = localizedPath(routeKey, defaultLocale)
  return languages
}

/** canonical + hreflang (es-EC, en, x-default → versión ES). Rutas relativas a metadataBase. */
export function buildAlternates(lang: Locale, routeKey: RouteKey): NonNullable<Metadata["alternates"]> {
  return {
    canonical: localizedPath(routeKey, lang),
    languages: languageAlternates(routeKey),
  }
}

type PageMetadataInput = {
  lang: Locale
  /** Página concreta; sin ella (layout) no se emiten canonical, hreflang ni og:url. */
  routeKey?: RouteKey
  dict: Dictionary
  /** Título de la página; se completa con la plantilla "%s · Klyra Works". */
  title?: string
  /** Título completo, sin plantilla (la home ya incluye la marca). */
  absoluteTitle?: string
  description: string
}

/**
 * Metadata de una página. Open Graph y Twitter se repiten completos porque
 * Next los sustituye (no los fusiona) cuando una página los define.
 * La imagen OG la genera app/[lang]/opengraph-image.tsx.
 */
export function buildPageMetadata({ lang, routeKey, dict, title, absoluteTitle, description }: PageMetadataInput): Metadata {
  const fullTitle = absoluteTitle ?? dict.meta.titleTemplate.replace("%s", title ?? dict.meta.siteName)
  // Explícita porque las subrutas (legales) sustituyen el openGraph del layout
  // y perderían la imagen de app/[lang]/opengraph-image.tsx.
  const ogImage = { url: ogImagePath(lang), width: 1200, height: 630, type: "image/png", alt: dict.meta.ogImageAlt }
  const otherLocales = locales.filter((locale) => locale !== lang).map((locale) => ogLocales[locale])

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    ...(routeKey && { alternates: buildAlternates(lang, routeKey) }),
    openGraph: {
      type: "website",
      siteName: dict.meta.siteName,
      locale: ogLocales[lang],
      alternateLocale: otherLocales,
      ...(routeKey && { url: localizedPath(routeKey, lang) }),
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  }
}
