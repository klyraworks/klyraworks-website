"use client"

import Link from "next/link"
import type { Dictionary } from "@/content/dictionaries/types"
import type { Locale } from "@/lib/i18n/config"
import { useI18n } from "./i18n"
import { protoHref } from "./routes"
import { Foot } from "./sections"

export function ProtoNotFound({ texts }: { texts: Record<Locale, Dictionary["notFound"]> }) {
  const { locale } = useI18n()
  const t = texts[locale]

  return (
    <>
      <main id="contenido" tabIndex={-1} className="nf">
        <div className="wrap">
          <p className="eyebrow">404</p>
          <h1 className="caption nf-title">{t.title}</h1>
          <p className="lead nf-text">{t.text}</p>
          <Link href={protoHref(locale)} className="btn btn-accent">
            {t.back}
          </Link>
        </div>
      </main>
      <Foot />
    </>
  )
}
