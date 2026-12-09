import { isLocale, type Locale } from "./config"

/**
 * Elige el idioma soportado con mayor peso según la cabecera Accept-Language.
 * Ej.: "en-US,en;q=0.9,es;q=0.8" → "en". Devuelve null si ninguno coincide.
 */
export function negotiateLocale(acceptLanguage: string | null | undefined): Locale | null {
  if (!acceptLanguage) return null

  const ranked = acceptLanguage
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";")
      const qParam = params.find((p) => p.trim().startsWith("q="))
      const q = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1
      return { tag: tag.trim().toLowerCase(), q: Number.isFinite(q) ? q : 0, index }
    })
    .filter((entry) => entry.tag && entry.q > 0)
    // Mayor q primero; a igual q, respeta el orden original.
    .sort((a, b) => b.q - a.q || a.index - b.index)

  for (const { tag } of ranked) {
    const base = tag.split("-")[0]
    if (isLocale(base)) return base
  }
  return null
}
