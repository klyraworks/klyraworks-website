"use client"

import { ArrowUpRight, Moon, Pause, Play, Sun } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { type ReactNode, type RefObject, useRef, useState } from "react"
import { WhatsAppIcon } from "@/components/icons/whatsapp"
import { useI18n } from "./i18n"
import { gsap, prefersReducedMotion, ScrollTrigger, useHeadingIn, useIsoLayoutEffect } from "./motion"
import { protoHref } from "./routes"
import { Words } from "./words"

/*
 * Sitios publicados. Un solo escenario con la paleta de Klyra y un sitio a la
 * vez: el color lo pone la captura, no el marco. Cada escena muestra lo que
 * distingue al sitio:
 *   Hydro Blast  → un pedido, del catálogo al WhatsApp de la tienda
 *   Oscar Morán  → la misma página en español/oscuro y en inglés/claro
 *
 * Las pantallas son capturas de los sitios reales (public/sitios). El HTML
 * trae el estado final; GSAP solo lo recorre. Medidas en cqw, como los demás
 * escenarios: la ventana mide 84 de ancho y muestra 1440 × 900 px del sitio.
 */

type Build = (q: gsap.utils.SelectorFunc) => gsap.core.Timeline

/** Bucle que solo corre en pantalla y que la persona puede pausar. */
function useLoop(root: RefObject<HTMLElement | null>, build: Build) {
  const [paused, setPaused] = useState(false)
  const loop = useRef<{ tl: gsap.core.Timeline; seen: boolean; paused: boolean } | null>(null)

  useIsoLayoutEffect(() => {
    const el = root.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = build(gsap.utils.selector(el))
      tl.repeat(-1).repeatDelay(0.6).time(0.01).pause()
      const state = { tl, seen: false, paused: false }
      loop.current = state
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 70%",
        end: "bottom 15%",
        onToggle: ({ isActive }) => {
          state.seen = isActive
          tl.paused(!isActive || state.paused)
        },
      })
      // Al cambiar de sitio la escena nace ya en pantalla
      state.seen = st.isActive
      tl.paused(!st.isActive)
    }, el)
    return () => {
      loop.current = null
      ctx.revert()
    }
    // Se arma una vez por montaje: build es constante de módulo.
  }, [])

  function toggle() {
    const state = loop.current
    if (!state) return
    state.paused = !state.paused
    state.tl.paused(state.paused || !state.seen)
    setPaused(state.paused)
  }

  return { paused, toggle }
}

/** Cursor de la escena: llega, pulsa y suelta. */
const press = (tl: gsap.core.Timeline, cursor: HTMLElement[], at: number) =>
  tl.to(cursor, { scale: 0.8, duration: 0.12, ease: "power2.out" }, at).to(cursor, { scale: 1, duration: 0.2, ease: "power2.out" }, at + 0.14)

const buildOrder: Build = (q) => {
  const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } })
  // x/y a 0: GSAP lee el transform del CSS (estado final) en píxeles y lo sumaría
  tl.set(q(".site-strip"), { y: 0, yPercent: 0 }, 0)
    .set(q(".site-phone"), { yPercent: 18, rotation: 9, autoAlpha: 0 }, 0)
    .set(q(".site-cursor"), { left: "60cqw", top: "44cqw", autoAlpha: 0 }, 0)
    .set(q(".site-pick"), { x: 0, y: 0, scale: 1, rotation: 0, autoAlpha: 0 }, 0)
    .set(q(".wa-line, .wa-ok"), { autoAlpha: 0, y: 8 }, 0)
    .to(q(".site-strip"), { yPercent: -62.96, duration: 2.3 }, 1.1)
    .to(q(".site-cursor"), { autoAlpha: 1, duration: 0.25, ease: "none" }, 2.7)
    .to(q(".site-cursor"), { left: "18.4cqw", top: "37.6cqw", duration: 1 }, 2.8)
  press(tl, q(".site-cursor"), 3.9)
  tl.to(q(".site-pick"), { autoAlpha: 1, scale: 1.12, duration: 0.3, ease: "power3.out" }, 4)
    .to(q(".site-phone"), { yPercent: 0, rotation: 3, autoAlpha: 1, duration: 0.7, ease: "power3.out" }, 4.1)
    .to(q(".site-cursor"), { autoAlpha: 0, duration: 0.25, ease: "none" }, 4.4)
    // El producto viaja en arco hasta el chat: x lineal, y con impulso
    .to(q(".site-pick"), { x: "61cqw", duration: 0.95, ease: "power1.inOut" }, 4.6)
    .to(q(".site-pick"), { y: "-9cqw", duration: 0.4, ease: "power2.out" }, 4.6)
    .to(q(".site-pick"), { y: "5cqw", duration: 0.55, ease: "power2.in" }, 5)
    .to(q(".site-pick"), { scale: 0.45, rotation: 8, duration: 0.95, ease: "power1.in" }, 4.6)
    .to(q(".site-pick"), { autoAlpha: 0, duration: 0.15, ease: "none" }, 5.42)
    .to(q(".wa-line"), { autoAlpha: 1, y: 0, duration: 0.35, ease: "power3.out", stagger: 0.22 }, 5.5)
    .to(q(".wa-ok"), { autoAlpha: 1, y: 0, duration: 0.35, ease: "power3.out" }, 6.7)
    .to(q(".site-phone"), { yPercent: 18, rotation: 9, autoAlpha: 0, duration: 0.45, ease: "power2.in" }, 9.6)
    .to(q(".site-strip"), { yPercent: 0, duration: 1.4 }, 9.9)
  return tl
}

const buildThemes: Build = (q) => {
  const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } })
  const light = { clipPath: "circle(125% at 81.7% 3.6%)" }
  const dark = { clipPath: "circle(0% at 81.7% 3.6%)" }
  tl.set(q(".site-strip"), { y: 0, yPercent: 0 }, 0)
    .set(q(".site-light"), dark, 0)
    .set(q(".site-switch i"), { x: 0, xPercent: 0 }, 0)
    .set(q(".site-cursor"), { left: "50cqw", top: "42cqw", autoAlpha: 0 }, 0)
    .to(q(".site-cursor"), { autoAlpha: 1, duration: 0.25, ease: "none" }, 0.9)
    .to(q(".site-cursor"), { left: "67.4cqw", top: "7.3cqw", duration: 1.1 }, 1)
  press(tl, q(".site-cursor"), 2.2)
  // La página cambia desde el botón
  tl.fromTo(q(".site-light"), dark, { ...light, duration: 1.2, immediateRender: false }, 2.35)
    .to(q(".site-switch i"), { xPercent: 100, duration: 0.5 }, 2.35)
    .to(q(".site-cursor"), { autoAlpha: 0, duration: 0.25, ease: "none" }, 3.2)
    .to(q(".site-strip"), { yPercent: -48.86, duration: 1.8 }, 4.2)
    .to(q(".site-strip"), { yPercent: 0, duration: 1.6 }, 8)
    .to(q(".site-light"), { ...dark, duration: 0.9 }, 9.7)
    .to(q(".site-switch i"), { xPercent: 0, duration: 0.5 }, 9.7)
  return tl
}

const Cursor = () => (
  <svg className="site-cursor" viewBox="0 0 24 24">
    <path d="M4 2.5 20 12l-7.2 1.8L9 20.5Z" />
  </svg>
)

const Shot = ({ src, height, sizes = "(min-width: 64rem) 560px, 80vw" }: { src: string; height: number; sizes?: string }) => (
  <Image className="site-strip" src={src} alt="" width={1200} height={height} sizes={sizes} />
)

/** La escena de un sitio, con su botón de pausa. */
function Scene({ build, name, children }: { build: Build; name: string; children: ReactNode }) {
  const { t } = useI18n()
  const root = useRef<HTMLDivElement>(null)
  const { paused, toggle } = useLoop(root, build)
  const label = `${paused ? t.webs.play : t.webs.pause}: ${name}`
  return (
    <div ref={root} className="site-scene">
      <div className="site-viz" aria-hidden="true">
        {children}
      </div>
      <button type="button" className="site-pause" aria-label={label} title={label} onClick={toggle}>
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      </button>
    </div>
  )
}

function OrderScene() {
  const w = useI18n().t.webs
  return (
    <Scene build={buildOrder} name={w.hydro.name}>
      <div className="site-win">
        <div className="site-bar">hydroblastec.com</div>
        <div className="site-view site-view-end">
          <Shot src="/sitios/hydro-blast.webp" height={2025} />
        </div>
      </div>
      <Cursor />
      {/* Producto, precio y mensaje: los del catálogo y el pedido reales */}
      <div className="site-pick">
        <Image src="/sitios/hk416.webp" alt="" width={420} height={241} sizes="160px" />
        <p>
          HK416 <b>$75</b>
        </p>
      </div>
      <div className="site-phone">
        <p className="wa-head">
          <WhatsAppIcon strokeWidth={2} /> Hydro Blast
        </p>
        <div className="wa-chat" lang="es">
          <div className="wa-msg wa-line">
            <p>Hola Hydro Blast, quiero hacer este pedido:</p>
            <p className="wa-line">• 1 x HK416 (Negro): $75</p>
            <p className="wa-line">Total referencial: $75</p>
          </div>
          <p className="wa-ok">{w.sent}</p>
        </div>
      </div>
    </Scene>
  )
}

function ThemeScene() {
  const w = useI18n().t.webs
  return (
    <Scene build={buildThemes} name={w.folio.name}>
      <div className="site-win">
        <div className="site-bar">klyraworks.com/oscarmoran</div>
        <div className="site-view">
          <Shot src="/sitios/portafolio-es.webp" height={1467} />
          <div className="site-light">
            <Shot src="/sitios/portafolio-en.webp" height={1467} />
          </div>
        </div>
      </div>
      <Cursor />
      <div className="site-switch">
        <i />
        <span>
          <Moon /> ES
        </span>
        <span>
          <Sun /> EN
        </span>
      </div>
    </Scene>
  )
}

export function Showcase() {
  const { t, locale } = useI18n()
  const w = t.webs
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  useHeadingIn(root)

  const sites = [
    {
      ...w.hydro,
      Scene: OrderScene,
      link: (
        <a className="text-link" href="https://hydroblastec.com" target="_blank" rel="noopener noreferrer">
          hydroblastec.com
          <ArrowUpRight aria-hidden="true" />
          <span className="sr-only"> {t.common.newTab}</span>
        </a>
      ),
    },
    {
      ...w.folio,
      Scene: ThemeScene,
      link: (
        <Link className="text-link" href={protoHref(locale, "profile")}>
          {w.folio.cta}
        </Link>
      ),
    },
  ]
  const Current = sites[active].Scene

  return (
    <section ref={root} id="webs" data-chapter={w.chapter} className="sec webs" aria-labelledby="webs-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">{w.eyebrow}</p>
          <h2 id="webs-title" className="caption">
            <Words text={w.title} />
          </h2>
          <p className="lead">{w.lead}</p>
        </div>

        <div className="sites">
          <Current key={active} />
          <ul className="site-list">
            {sites.map(({ name, kind, text, link }, i) => (
              <li key={name} className={i === active ? "on" : undefined}>
                <h3>
                  <button type="button" aria-expanded={i === active} aria-controls={`site-${i}`} onClick={() => setActive(i)}>
                    {name}
                    <span>{kind}</span>
                  </button>
                </h3>
                <div id={`site-${i}`} hidden={i !== active}>
                  <p>{text}</p>
                  {link}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
