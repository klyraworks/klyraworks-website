"use client"

import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react"
import Link from "next/link"
import { type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from "react"
import { featuredProject, isLinkedCase, profileProjects } from "@/content/profile"
import { fill } from "./format"
import { useI18n } from "./i18n"
import { gsap, prefersReducedMotion, useIsoLayoutEffect } from "./motion"
import { COVERS } from "./profile-covers"
import { useOpenSheet } from "./profile-sheet"
import { protoHref } from "./routes"

const TOTAL = profileProjects.length
const START = profileProjects.indexOf(featuredProject)
/** Cada cuánto avanza solo, y el paso con que se mide ese tiempo. */
const DELAY = 6000
const TICK = 100
const pad = (n: number) => String(n).padStart(2, "0")

/** Distancia entre dos tarjetas: lo que avanza el carril por paso. */
function stepOf(track: HTMLElement) {
  const first = track.children[0] as HTMLElement
  const second = track.children[1] as HTMLElement | undefined
  return second ? second.offsetLeft - first.offsetLeft : track.clientWidth
}

/*
 * Carrusel de proyectos. Tres tarjetas a la vista y la del centro manda:
 * empieza en El Restaurador, con un proyecto a cada lado. El desplazamiento
 * es nativo (scroll-snap al centro), así que tacto, trackpad y rueda
 * funcionan sin código; encima van las flechas laterales, los segmentos,
 * las teclas ← →, el arrastre con ratón y el avance automático.
 *
 * El avance automático se detiene con el botón de pausa, mientras el
 * puntero o el foco están en el carrusel, con la ficha abierta, fuera de
 * pantalla, y no arranca si la persona pidió menos movimiento. Cada cambio
 * pedido a mano se anuncia; los automáticos no, para no interrumpir.
 */
export function ProfileProjects() {
  const { t, locale } = useI18n()
  const p = t.profile.projects
  const openSheet = useOpenSheet()
  const region = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null)
  const swallowClick = useRef(false)
  // Tarjeta pedida y aún en camino: dos clics seguidos avanzan dos tarjetas
  const target = useRef<number | null>(null)
  const current = useRef(START)
  const held = useRef(false)
  const inView = useRef(false)
  const elapsed = useRef(0)
  const [active, setActive] = useState(START)
  const [playing, setPlaying] = useState(false)
  const [announce, setAnnounce] = useState("")

  useIsoLayoutEffect(() => {
    const el = track.current
    if (!el) return
    const slides = Array.from(el.children) as HTMLElement[]
    const reduced = prefersReducedMotion()
    // Empieza centrado en el proyecto principal, sin desplazamiento visible
    el.scrollLeft = START * stepOf(el)
    if (!reduced) setPlaying(true)

    // Cada portada se arma al pasar al centro; la que sale queda completa
    const ctx = gsap.context(() => {}, el)
    const timelines = new Map<number, gsap.core.Timeline>()
    let shown = -1
    const play = (i: number) => {
      if (reduced || !inView.current || i === shown) return
      if (shown >= 0) timelines.get(shown)?.progress(1)
      shown = i
      const cover = slides[i].querySelector<HTMLElement>(".cv")
      if (!cover) return
      if (!timelines.has(i)) ctx.add(() => void timelines.set(i, COVERS[profileProjects[i]].build(cover, locale)))
      timelines.get(i)?.play(0)
    }

    let frame = 0
    let idle = 0
    const update = () => {
      frame = 0
      const pos = Math.max(0, Math.min(TOTAL - 1, el.scrollLeft / stepOf(el)))
      const now = Math.round(pos)
      if (now !== current.current) elapsed.current = 0
      current.current = now
      setActive(now)
      slides.forEach((slide, i) => {
        if (i === now) slide.setAttribute("data-active", "")
        else slide.removeAttribute("data-active")
        if (reduced) return
        const card = slide.firstElementChild as HTMLElement
        const d = Math.min(Math.abs(i - pos), 1)
        card.style.transform = `scale(${1 - d * 0.08})`
        card.style.setProperty("--dim", d.toFixed(3))
      })
      play(now)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
      // Sin desplazamiento durante 150 ms: llegó (o el usuario lo cambió)
      window.clearTimeout(idle)
      idle = window.setTimeout(() => {
        target.current = null
      }, 150)
    }

    const seen = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting
        if (entry.isIntersecting) schedule()
      },
      { threshold: 0.4 },
    )
    seen.observe(el)
    update()
    el.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(idle)
      seen.disconnect()
      el.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      ctx.revert()
    }
  }, [locale])

  const nameOf = (i: number) => p.items[profileProjects[i]].name

  function go(index: number, speak = true) {
    const el = track.current
    if (!el) return
    // Da la vuelta: después del último viene el primero
    const i = (index + TOTAL) % TOTAL
    target.current = i
    elapsed.current = 0
    el.scrollTo({ left: i * stepOf(el), behavior: prefersReducedMotion() ? "auto" : "smooth" })
    if (speak) setAnnounce(fill(p.now, { n: i + 1, total: TOTAL, name: nameOf(i) }))
  }

  const step = (delta: number, speak = true) => go((target.current ?? current.current) + delta, speak)

  // Avance automático: el tiempo solo corre cuando nada lo detiene, y el
  // segmento activo lo muestra llenándose
  useEffect(() => {
    const box = region.current
    if (!playing || !box) return
    const fillBar = () => box.style.setProperty("--progress", String(elapsed.current / DELAY))
    const id = window.setInterval(() => {
      const stopped =
        held.current || !inView.current || document.hidden || drag.current || document.querySelector(".pf-sheet[open]")
      if (stopped) return
      elapsed.current += TICK
      if (elapsed.current >= DELAY) step(1, false)
      fillBar()
    }, TICK)
    return () => {
      window.clearInterval(id)
      box.style.setProperty("--progress", "0")
    }
    // step lee refs; no necesita volver a crear el intervalo
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing])

  function onKeyDown(e: KeyboardEvent) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
    e.preventDefault()
    step(e.key === "ArrowRight" ? 1 : -1)
  }

  /* Arrastre con ratón: sin snap mientras se arrastra, luego al más cercano */
  function onPointerDown(e: PointerEvent<HTMLUListElement>) {
    if (e.pointerType !== "mouse" || e.button !== 0) return
    drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false }
  }

  function onPointerMove(e: PointerEvent<HTMLUListElement>) {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    if (!d.moved) {
      if (Math.abs(dx) < 6) return
      d.moved = true
      e.currentTarget.classList.add("is-dragging")
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    e.currentTarget.scrollLeft = d.left - dx
  }

  function endDrag(e: PointerEvent<HTMLUListElement>) {
    const d = drag.current
    drag.current = null
    if (!d?.moved) return
    const el = e.currentTarget
    swallowClick.current = true
    go(Math.round(el.scrollLeft / stepOf(el)), false)
    // El snap vuelve cuando termina el desplazamiento suave, no antes
    const release = () => el.classList.remove("is-dragging")
    el.addEventListener("scrollend", release, { once: true })
    window.setTimeout(release, 700)
  }

  return (
    <section id="proyectos" data-chapter={p.chapter} className="pf-sec pf-projects" aria-labelledby="projects-title">
      <div className="wrap pf-sec-head">
        <h2 id="projects-title" className="pf-h2">
          {p.title}
        </h2>
        <p className="pf-sub">{p.lead}</p>
      </div>

      <div
        ref={region}
        className="pj-carousel"
        role="region"
        aria-label={p.label}
        data-playing={playing ? "" : undefined}
        onKeyDown={onKeyDown}
        onPointerEnter={() => void (held.current = true)}
        onPointerLeave={() => void (held.current = false)}
        // Solo el foco de teclado detiene el avance: un clic en una flecha no
        onFocus={(e) => void (held.current = e.target.matches(":focus-visible"))}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) held.current = false
        }}
      >
        <div className="pj-stage">
          <ul
            ref={track}
            className="pj-track"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onDragStart={(e) => e.preventDefault()}
            onClickCapture={(e) => {
              if (!swallowClick.current) return
              swallowClick.current = false
              e.preventDefault()
              e.stopPropagation()
            }}
          >
            {profileProjects.map((key, i) => {
              const item = p.items[key]
              const { View } = COVERS[key]
              return (
                <li key={key} className="pj-slide" role="group" aria-label={`${fill(p.slide, { n: i + 1, total: TOTAL })}: ${item.name}`}>
                  <article className="pj" aria-labelledby={`pj-${key}`}>
                    <div className="pf-cover" aria-hidden="true">
                      <View />
                    </div>
                    <div className="pj-body">
                      <p className="pf-meta">{item.meta}</p>
                      <h3 id={`pj-${key}`} className="pj-name">
                        {item.name}
                      </h3>
                      <p className="pj-text">{item.summary}</p>
                      {"result" in item ? (
                        <p className="pj-text pj-result">
                          <span>{p.facts.result}</span> {item.result}
                        </p>
                      ) : null}
                      <p className="pf-stack">{item.stack.join(" · ")}</p>
                      {isLinkedCase(key) ? (
                        <Link href={protoHref(locale, { case: key })} className="pj-action">
                          {p.caseLink}
                          <ArrowUpRight strokeWidth={1.5} aria-hidden="true" />
                        </Link>
                      ) : (
                        <button type="button" className="pj-action" aria-haspopup="dialog" onClick={() => openSheet(key)}>
                          {p.sheet}
                          <span className="sr-only">: {item.name}</span>
                        </button>
                      )}
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
          <button type="button" className="pj-side pj-side-prev" aria-label={p.prev} onClick={() => step(-1)}>
            <ChevronLeft strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button type="button" className="pj-side pj-side-next" aria-label={p.next} onClick={() => step(1)}>
            <ChevronRight strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="wrap pj-controls">
          <ol className="pj-dots">
            {profileProjects.map((key, i) => (
              <li key={key}>
                <button
                  type="button"
                  className="pj-dot"
                  aria-label={fill(p.goTo, { n: i + 1, name: nameOf(i) })}
                  aria-current={i === active ? "true" : undefined}
                  onClick={() => go(i)}
                >
                  <i />
                </button>
              </li>
            ))}
          </ol>
          <p className="pj-count" aria-hidden="true">
            {pad(active + 1)} / {pad(TOTAL)}
          </p>
          <button type="button" className="icon-btn pj-play" aria-label={playing ? p.pause : p.play} onClick={() => setPlaying((v) => !v)}>
            {playing ? <Pause strokeWidth={1.5} aria-hidden="true" /> : <Play strokeWidth={1.5} aria-hidden="true" />}
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          {announce}
        </p>
      </div>
    </section>
  )
}
