import type { MetadataRoute } from "next"
import { CASE_SLUGS } from "@/components/proto/case-meta"
import { protoHref } from "@/components/proto/routes"
import { defaultLocale, htmlLang, locales } from "@/lib/i18n/config"
import { localizedPath, routes, type RouteKey } from "@/lib/i18n/routes"
import { absoluteUrl, languageAlternates } from "@/lib/seo/metadata"

/** Fecha de la última revisión del contenido; actualízala al cambiar textos. */
const lastModified = new Date("2026-12-09")

const priority: Record<RouteKey, number> = { home: 1, privacy: 0.3, terms: 0.3 }

/** Páginas fijas y casos, en los dos idiomas, cada una con sus alternativas hreflang. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = (Object.keys(routes) as RouteKey[]).flatMap((key) => {
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(key)).map(([hreflang, path]) => [hreflang, absoluteUrl(path)]),
    )
    return locales.map((locale) => ({
      url: absoluteUrl(localizedPath(key, locale)),
      lastModified,
      changeFrequency: key === "home" ? ("monthly" as const) : ("yearly" as const),
      priority: priority[key],
      alternates: { languages },
    }))
  })

  const cases = CASE_SLUGS.flatMap((slug) => {
    const page = { case: slug }
    const languages: Record<string, string> = Object.fromEntries(
      locales.map((locale) => [htmlLang[locale], absoluteUrl(protoHref(locale, page))]),
    )
    languages["x-default"] = absoluteUrl(protoHref(defaultLocale, page))
    return locales.map((locale) => ({
      url: absoluteUrl(protoHref(locale, page)),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
      alternates: { languages },
    }))
  })

  // Portafolio personal: misma ruta en los dos idiomas
  const profileLanguages: Record<string, string> = Object.fromEntries(
    locales.map((locale) => [htmlLang[locale], absoluteUrl(protoHref(locale, "profile"))]),
  )
  profileLanguages["x-default"] = absoluteUrl(protoHref(defaultLocale, "profile"))
  const profilePages = locales.map((locale) => ({
    url: absoluteUrl(protoHref(locale, "profile")),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.5,
    alternates: { languages: profileLanguages },
  }))

  return [...pages, ...cases, ...profilePages]
}
