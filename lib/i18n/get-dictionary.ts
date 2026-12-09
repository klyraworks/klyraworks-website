import "server-only"
import type { Dictionary } from "@/content/dictionaries/types"
import type { Locale } from "./config"

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  es: () => import("@/content/dictionaries/es").then((m) => m.default),
  en: () => import("@/content/dictionaries/en").then((m) => m.default),
}

export function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]()
}
