export const locales = ["es", "en"] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = "es"

/** Cookie que guarda el idioma elegido en el selector. */
export const LOCALE_COOKIE = "NEXT_LOCALE"

/** Valor del atributo `lang` de <html> y de hreflang por idioma. */
export const htmlLang: Record<Locale, string> = {
  es: "es-EC",
  en: "en",
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value)
}
