"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { buttonClasses } from "@/components/ui/button"
import type { Dictionary } from "@/content/dictionaries/types"
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config"
import { localizedPath } from "@/lib/i18n/routes"

type NotFoundContentProps = {
  texts: Record<Locale, Dictionary["notFound"]>
}

export function NotFoundContent({ texts }: NotFoundContentProps) {
  const params = useParams<{ lang?: string }>()
  const locale = isLocale(params?.lang) ? params.lang : defaultLocale
  const t = texts[locale]

  return (
    <main id="contenido" data-tone="ink" className="flex min-h-[70vh] items-center py-20 lg:py-32">
      <div className="container-site">
        <p className="type-meta text-accent">404</p>
        <h1 className="type-h1 mt-4 max-w-3xl">{t.title}</h1>
        <p className="type-lead mt-5">{t.text}</p>
        <Link href={localizedPath("home", locale)} className={buttonClasses({ size: "lg", className: "mt-10" })}>
          {t.back}
        </Link>
      </div>
    </main>
  )
}
