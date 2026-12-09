import type { MetadataRoute } from "next"
import { locales } from "@/lib/i18n/config"
import { localizedPath, routes, type RouteKey } from "@/lib/i18n/routes"
import { absoluteUrl, languageAlternates } from "@/lib/seo/metadata"

/** Fecha de la última revisión del contenido; actualízala al cambiar textos. */
const lastModified = new Date("2026-11-29")

const priority: Record<RouteKey, number> = { home: 1, privacy: 0.3, terms: 0.3 }

/** 6 URLs canónicas (3 páginas × 2 idiomas), cada una con sus alternativas hreflang. */
export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(routes) as RouteKey[]).flatMap((key) => {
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
}
