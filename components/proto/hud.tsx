"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { LOCALE_COOKIE, locales, type Locale } from "@/lib/i18n/config"
import { useRouteStack } from "./back-link"
import { useI18n } from "./i18n"
import { protoAlternate, protoHref } from "./routes"
import { ThemeToggle } from "./theme"

const ONE_YEAR = 60 * 60 * 24 * 365

/* La misma cookie que el sitio actual: /prototipo y /es|/en recuerdan la elección */
function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${ONE_YEAR}; samesite=lax`
}

/**
 * Cabecera fija de los vídeos: logo, parte actual y barra de progreso de
 * la página. La parte sale del último [data-chapter] que cruzó el 40 %
 * de la pantalla.
 */
export function Hud() {
  const { t, locale } = useI18n()
  const home = protoHref(locale)
  const bar = useRef<HTMLElement>(null)
  const [chapter, setChapter] = useState(t.hero.chapter)
  // La home y los casos terminan en #contacto; las páginas legales no
  const [contactHere, setContactHere] = useState(true)
  // La cabecera persiste entre rutas: se recalcula al cambiar de página
  const pathname = usePathname()
  useRouteStack()

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setContactHere(Boolean(document.getElementById("contacto")))
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (bar.current) bar.current.style.transform = `scaleX(${p})`

      const line = window.innerHeight * 0.4
      let current = t.hero.chapter
      document.querySelectorAll<HTMLElement>("[data-chapter]").forEach((el) => {
        if (el.getBoundingClientRect().top <= line) current = el.dataset.chapter || current
      })
      setChapter(current)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [pathname, t])

  return (
    <header className="hud">
      <div className="wrap hud-in">
        <Link href={home} className="logo" aria-label={t.hud.home}>
          <span className="logo-mark" aria-hidden="true" />
          <span className="logo-name">KLYRA WORKS</span>
        </Link>
        <div className="hud-right">
          <span className="hud-chapter" aria-hidden="true">
            {chapter}
          </span>
          <nav className="hud-lang" aria-label={t.hud.language}>
            {/* Con dos idiomas se muestra solo el otro; con más, uno junto a otro */}
            {locales
              .filter((l) => l !== locale)
              .map((l) => (
                <Link
                  key={l}
                  href={protoAlternate(pathname, l)}
                  // Cambiar de idioma no es ir a otra página: reemplaza la entrada
                  // del historial para que "atrás" no devuelva al idioma anterior
                  replace
                  hrefLang={l}
                  lang={l}
                  className="icon-btn lang-btn"
                  aria-label={t.hud.names[l]}
                  title={t.hud.names[l]}
                  onClick={() => rememberLocale(l)}
                >
                  {l.toUpperCase()}
                </Link>
              ))}
          </nav>
          <ThemeToggle />
          <Link href={contactHere ? "#contacto" : `${home}#contacto`} className="btn btn-accent btn-sm">
            {/* En el portafolio no se cotiza: se contacta a la persona */}
            {pathname === protoHref(locale, "profile") ? t.profile.hudCta : t.hud.quote}
          </Link>
        </div>
      </div>
      <div className="hud-prog-row" aria-hidden="true">
        <div className="wrap">
          <div className="hud-prog">
            <i ref={bar} />
          </div>
        </div>
      </div>
    </header>
  )
}
