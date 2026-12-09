"use client"

import { Fragment } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LOCALE_COOKIE, locales, type Locale } from "@/lib/i18n/config"
import { alternatePath } from "@/lib/i18n/routes"

type LanguageSwitcherProps = {
  current: Locale
  label: string
  names: Record<Locale, string>
  className?: string
}

const ONE_YEAR = 60 * 60 * 24 * 365

function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${ONE_YEAR}; samesite=lax`
}

/** "ES · EN": enlaza a la ruta equivalente en el otro idioma y recuerda la elección. */
export function LanguageSwitcher({ current, label, names, className }: LanguageSwitcherProps) {
  const pathname = usePathname() ?? `/${current}`

  return (
    <div role="group" aria-label={label} className={cn("flex items-center", className)}>
      {locales.map((locale, index) => {
        const isCurrent = locale === current
        return (
          <Fragment key={locale}>
            {index > 0 ? (
              <span aria-hidden="true" className="px-0.5 text-fg-3">
                ·
              </span>
            ) : null}
            <Link
              href={alternatePath(pathname, locale)}
              hrefLang={locale}
              lang={locale}
              aria-label={names[locale]}
              aria-current={isCurrent ? "true" : undefined}
              title={names[locale]}
              onClick={() => rememberLocale(locale)}
              className={cn(
                "type-meta inline-flex min-h-11 min-w-11 items-center justify-center rounded-control font-medium transition-colors duration-150 ease-brand",
                isCurrent ? "text-fg" : "text-fg-3 hover:text-fg",
              )}
            >
              {locale.toUpperCase()}
            </Link>
          </Fragment>
        )
      })}
    </div>
  )
}
