"use client"

import { createContext, type ReactNode, useContext, useMemo } from "react"
import type { ProtoDict } from "@/content/proto/types"
import { htmlLang, type Locale } from "@/lib/i18n/config"

type Value = { locale: Locale; lang: string; t: ProtoDict }

const I18n = createContext<Value | null>(null)

/** El layout (servidor) elige el diccionario del idioma y lo entrega aquí. */
export function ProtoI18n({ locale, t, children }: { locale: Locale; t: ProtoDict; children: ReactNode }) {
  const value = useMemo(() => ({ locale, lang: htmlLang[locale], t }), [locale, t])
  return <I18n value={value}>{children}</I18n>
}

/** Textos e idioma de la página: const { t, locale } = useI18n() */
export function useI18n(): Value {
  const value = useContext(I18n)
  if (!value) throw new Error("useI18n necesita <ProtoI18n> (app/prototipo/[lang]/layout.tsx)")
  return value
}
