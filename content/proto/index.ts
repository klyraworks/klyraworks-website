import type { Locale } from "@/lib/i18n/config"
import en from "./en"
import es from "./es"
import type { ProtoDict } from "./types"

/** Textos del prototipo por idioma. Un idioma nuevo: su archivo y una línea aquí. */
export const protoDicts: Record<Locale, ProtoDict> = { es, en }
