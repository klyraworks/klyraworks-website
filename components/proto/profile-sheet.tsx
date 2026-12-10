"use client"

import { ArrowUpRight, X } from "lucide-react"
import { createContext, type ReactNode, useCallback, useContext, useEffect, useRef, useState } from "react"
import { profile, type SheetProject } from "@/content/profile"
import { useI18n } from "./i18n"
import { gsap, prefersReducedMotion } from "./motion"
import { COVERS } from "./profile-covers"

/*
 * Ficha de un proyecto sin página propia, en un <dialog> nativo:
 * showModal() mueve el foco dentro, lo encierra y cierra con Escape.
 * Al cerrar, el foco vuelve al botón que la abrió. Un solo diálogo para
 * toda la página: el carrusel y la experiencia lo abren por contexto.
 */

const OpenSheet = createContext<((key: SheetProject) => void) | null>(null)

export function useOpenSheet() {
  const open = useContext(OpenSheet)
  if (!open) throw new Error("useOpenSheet necesita <ProjectSheet>")
  return open
}

export function ProjectSheet({ children }: { children: ReactNode }) {
  const { t, locale } = useI18n()
  const p = t.profile.projects
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  // Se conserva al cerrar para que el contenido no desaparezca durante la salida
  const [current, setCurrent] = useState<SheetProject | null>(null)
  const [openCount, setOpenCount] = useState(0)

  const open = useCallback((key: SheetProject) => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setCurrent(key)
    setOpenCount((n) => n + 1)
  }, [])

  // Se abre después de pintar el contenido nuevo; la portada se arma al abrir
  useEffect(() => {
    const el = dialog.current
    if (!el || !current || openCount === 0) return
    if (!el.open) el.showModal()
    const cover = el.querySelector<HTMLElement>(".cv")
    if (!cover || prefersReducedMotion()) return
    const ctx = gsap.context(() => void COVERS[current].build(cover, locale).play(0), cover)
    return () => ctx.revert()
  }, [current, openCount, locale])

  const close = () => dialog.current?.close()

  const item = current ? p.items[current] : null
  const Cover = current ? COVERS[current].View : null
  const external = current === "combustible" ? profile.fuelUrl : null

  return (
    <OpenSheet value={open}>
      {children}
      <dialog
        ref={dialog}
        className="pf-sheet"
        aria-labelledby="pf-sheet-title"
        onClose={() => opener.current?.focus()}
        // Clic en el fondo (fuera del panel): el objetivo es el propio <dialog>
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
      >
        {item && Cover ? (
          <div className="pf-sheet-in">
            <header className="pf-sheet-head">
              <div>
                <p className="pf-meta">{item.meta}</p>
                <h2 id="pf-sheet-title" className="pf-sheet-title">
                  {item.name}
                </h2>
              </div>
              <button type="button" className="icon-btn" onClick={close} aria-label={p.close}>
                <X strokeWidth={1.5} aria-hidden="true" />
              </button>
            </header>
            <div className="pf-sheet-body">
              <div className="pf-cover" aria-hidden="true">
                <Cover />
              </div>
              <div>
                <dl className="pf-facts">
                  <div>
                    <dt>{p.facts.problem}</dt>
                    <dd>{item.problem}</dd>
                  </div>
                  <div>
                    <dt>{p.facts.solution}</dt>
                    <dd>{item.solution}</dd>
                  </div>
                  <div>
                    <dt>{p.facts.result}</dt>
                    <dd>{item.result}</dd>
                  </div>
                  <div>
                    <dt>{p.facts.stack}</dt>
                    <dd className="pf-stack">{item.stack.join(" · ")}</dd>
                  </div>
                </dl>
                {external ? (
                  <a href={external} target="_blank" rel="noopener noreferrer" className="btn btn-line pf-sheet-link">
                    {p.openFuel}
                    <ArrowUpRight strokeWidth={1.5} aria-hidden="true" />
                    <span className="sr-only"> {t.common.newTab}</span>
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </OpenSheet>
  )
}
