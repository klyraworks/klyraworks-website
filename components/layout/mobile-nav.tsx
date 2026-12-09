"use client"

import { useCallback, useEffect, useId, useRef, useState } from "react"
import { Menu, X } from "lucide-react"
import { buttonClasses } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n/config"
import { cn } from "@/lib/utils"
import { LanguageSwitcher } from "./language-switcher"

type NavLink = { href: string; label: string }

type MobileNavProps = {
  lang: Locale
  links: NavLink[]
  cta: NavLink
  texts: { navLabel: string; open: string; close: string }
  languageSwitcher: { label: string; names: Record<Locale, string> }
}

/**
 * Menú de móvil/tablet (<lg). Botón con aria-expanded; se cierra con Esc
 * (devolviendo el foco al botón), al tocar un enlace, al tocar fuera o al
 * pasar a escritorio.
 */
export function MobileNav({ lang, links, cta, texts, languageSwitcher }: MobileNavProps) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false)
    }
    const desktop = window.matchMedia("(min-width: 64rem)")
    function onBreakpoint(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false)
    }

    document.addEventListener("keydown", onKeyDown)
    document.addEventListener("pointerdown", onPointerDown)
    desktop.addEventListener("change", onBreakpoint)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.removeEventListener("pointerdown", onPointerDown)
      desktop.removeEventListener("change", onBreakpoint)
    }
  }, [open])

  return (
    <div ref={rootRef} className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? texts.close : undefined}
        onClick={() => setOpen((value) => !value)}
        className={buttonClasses({ variant: "ghost", className: "-mr-3 h-11 px-3" })}
      >
        {open ? <X aria-hidden="true" strokeWidth={1.5} /> : <Menu aria-hidden="true" strokeWidth={1.5} />}
        {texts.open}
      </button>

      <div
        id={panelId}
        className={cn(
          "absolute inset-x-0 top-full border-b border-line bg-bg",
          "transition-[opacity,transform,visibility] duration-200 ease-brand",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <div className="container-site pt-2 pb-6">
          <nav aria-label={texts.navLabel}>
            <ul>
              {links.map((link) => (
                <li key={link.href} className="border-b border-line">
                  <a
                    href={link.href}
                    onClick={close}
                    className="flex h-12 items-center text-[1.0625rem] text-fg transition-colors duration-150 ease-brand hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-5 flex items-center justify-between gap-4">
            <LanguageSwitcher
              current={lang}
              label={languageSwitcher.label}
              names={languageSwitcher.names}
              className="-ml-3"
            />
            <a href={cta.href} onClick={close} className={buttonClasses({ variant: "accent", size: "lg" })}>
              {cta.label}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
