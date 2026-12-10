"use client"

import { ArrowUpRight, X } from "lucide-react"
import { createContext, type ReactNode, useCallback, useContext, useEffect, useRef, useState } from "react"
import { profile, type SheetProject } from "@/content/profile"
import { useI18n } from "./i18n"
import { EASE, gsap, prefersReducedMotion } from "./motion"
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
  const intro = useRef<gsap.Context | null>(null)

  const open = useCallback((key: SheetProject) => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setCurrent(key)
    setOpenCount((n) => n + 1)
  }, [])

  // Se abre después de pintar el contenido nuevo. Entrada en tres tiempos:
  // el panel sube desde la tarjeta, luego su contenido de arriba abajo y,
  // ya con la portada en su sitio, la portada se arma
  useEffect(() => {
    const el = dialog.current
    if (!el || !current || openCount === 0) return
    if (!el.open) el.showModal()
    if (prefersReducedMotion()) return
    const q = gsap.utils.selector(el)
    const cover = q(".cv")[0] as HTMLElement | undefined
    const ctx = gsap.context(() => {
      // Valores explícitos: al abrir, CSS aún tiene el panel en opacidad 0.
      // Sin transición CSS mientras tanto; al final todo vuelve a CSS, que
      // se encarga de la salida
      const tl = gsap
        .timeline({ defaults: { ease: EASE } })
        .set(el, { transition: "none" })
        .fromTo(
          el,
          { opacity: 0, y: 40, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.55, clearProps: "opacity,transform,transition" },
        )
        .from(q(".pf-sheet-head > div > *"), { autoAlpha: 0, y: 12, duration: 0.4, stagger: 0.06 }, 0.18)
        .from(q(".pf-sheet-head .icon-btn"), { autoAlpha: 0, rotate: -90, duration: 0.4 }, 0.25)
        .from(q(".pf-sheet .pf-cover"), { autoAlpha: 0, y: 16, scale: 0.98, duration: 0.5 }, 0.26)
        .from(q(".pf-facts > div"), { autoAlpha: 0, y: 12, duration: 0.4, stagger: 0.07 }, 0.34)
        .from(q(".pf-sheet-link"), { autoAlpha: 0, y: 8, duration: 0.35 }, 0.6)
      if (cover) tl.add(COVERS[current].build(cover, locale).play(0), 0.5)
    }, el)
    intro.current = ctx
    return () => ctx.revert()
  }, [current, openCount, locale])

  // Cerrada a media entrada: se quita la animación al instante y CSS hace la
  // salida. Se hace al pedir el cierre, sin esperar al evento close
  const stopIntro = () => {
    intro.current?.revert()
    intro.current = null
    // GSAP deja translate/scale en "none" en línea; el <dialog> no tiene
    // estilos propios en línea, así que se limpian todos
    if (dialog.current) gsap.set(dialog.current, { clearProps: "all" })
  }
  const close = () => {
    stopIntro()
    dialog.current?.close()
  }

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
        onCancel={stopIntro}
        onClose={() => {
          stopIntro()
          opener.current?.focus()
        }}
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
