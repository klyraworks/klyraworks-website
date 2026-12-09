import Link from "next/link"
import { Logo } from "@/components/brand/logo"
import { buttonClasses } from "@/components/ui/button"
import type { Dictionary } from "@/content/dictionaries/types"
import { anchors } from "@/content/site"
import type { Locale } from "@/lib/i18n/config"
import { localizedPath } from "@/lib/i18n/routes"
import { LanguageSwitcher } from "./language-switcher"
import { MobileNav } from "./mobile-nav"

type SiteHeaderProps = {
  lang: Locale
  dict: Pick<Dictionary, "header" | "languageSwitcher" | "common">
}

/** Header de tinta, fijo arriba. Escritorio: nav + idioma + CTA. Móvil: botón "Menú". */
export function SiteHeader({ lang, dict }: SiteHeaderProps) {
  const { nav, cta, menuOpen, menuClose } = dict.header
  const home = localizedPath("home", lang)
  // Rutas absolutas con ancla: funcionan igual desde la home que desde las páginas legales.
  const links = [
    { href: `${home}#${anchors.services}`, label: nav.services },
    { href: `${home}#${anchors.projects}`, label: nav.projects },
    { href: `${home}#${anchors.process}`, label: nav.process },
    { href: `${home}#${anchors.contact}`, label: nav.contact },
  ]
  const ctaHref = `${home}#${anchors.contact}`

  return (
    <header data-tone="ink" className="sticky top-0 z-40 border-b border-line">
      <div className="container-site flex h-16 items-center justify-between gap-6">
        <Link
          href={home}
          aria-label={dict.common.homeLinkLabel}
          className="-mx-1 inline-flex min-h-11 items-center rounded-control px-1"
        >
          <Logo />
        </Link>

        <nav aria-label={nav.label} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex h-11 items-center rounded-control px-3 text-[0.9375rem] text-fg-2 transition-colors duration-150 ease-brand hover:text-fg"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher current={lang} label={dict.languageSwitcher.label} names={dict.languageSwitcher.names} />
          <a href={ctaHref} className={buttonClasses({ variant: "accent", size: "md" })}>
            {cta}
          </a>
        </div>

        <MobileNav
          lang={lang}
          links={links}
          cta={{ href: ctaHref, label: cta }}
          texts={{ navLabel: nav.label, open: menuOpen, close: menuClose }}
          languageSwitcher={dict.languageSwitcher}
        />
      </div>
    </header>
  )
}
