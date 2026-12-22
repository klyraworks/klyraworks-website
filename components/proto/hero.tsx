"use client"

import {
  Bot,
  CalendarDays,
  Camera,
  Globe,
  LayoutDashboard,
  LayoutGrid,
  type LucideIcon,
  Mail,
  MapPin,
  Phone,
  Receipt,
  Send,
  Settings,
  ShoppingBag,
  Store,
  Users,
  Wallet,
} from "lucide-react"
import type { ComponentType, SVGProps } from "react"
import { useRef } from "react"
import { WhatsAppIcon } from "@/components/icons/whatsapp"
import { whatsappUrl } from "@/lib/whatsapp"
import { useI18n } from "./i18n"
import { EASE, captionHide, captionIn, countTo, gsap, playOnView, prefersReducedMotion, useIsoLayoutEffect } from "./motion"
import { Words } from "./words"

/* Datos de ejemplo del panel del monitor: ilustran un negocio cualquiera. */
const WEEK = [42, 58, 50, 74, 63, 92, 55]

/* Menú del panel: inicio (activo), pedidos, clientes y cobros */
const SIDE: LucideIcon[] = [LayoutGrid, ShoppingBag, Users, Wallet]

/* Apps del celular de un negocio. Al centro, resaltada, la de su sistema:
 * el mismo recibo que el aviso de venta de arriba. */
type Icon = ComponentType<SVGProps<SVGSVGElement> & { strokeWidth?: number }>
const APPS: Icon[] = [Phone, WhatsAppIcon, Send, CalendarDays, Receipt, Camera, Mail, MapPin, Settings]
const MINE = 4

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const { t } = useI18n()
  const h = t.hero
  const d = h.devices

  useIsoLayoutEffect(() => {
    const el = root.current
    if (!el) return
    el.dataset.ready = "true"
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el)
      const h1 = q("h1")[0]
      captionHide(h1)
      gsap.set(q(".hero-copy [data-in]:not(h1)"), { autoAlpha: 0, y: 12 })
      gsap.set(q(".mon, .tab"), { autoAlpha: 0 })
      gsap.set(q(".mon"), { y: 24 })
      gsap.set(q(".tab"), { xPercent: 30 })
      gsap.set(q(".dash-chart i"), { scaleY: 0 })
      gsap.set(q(".tab-page > *"), { autoAlpha: 0, y: 8 })
      gsap.set(q(".dev-tag"), { autoAlpha: 0 })
      // El celular arranca solo, al centro del escenario y algo más grande
      gsap.set(q(".pho"), { autoAlpha: 0, xPercent: 128, yPercent: -29, scale: 1.3 })
      gsap.set(q(".pho-apps i"), { autoAlpha: 0, scale: 0.6 })
      gsap.set(q(".pho-note"), { autoAlpha: 0, yPercent: -60 })

      // Texto
      const tl = gsap.timeline({ delay: 0.1, defaults: { ease: EASE } })
      tl.to(q(".eyebrow"), { autoAlpha: 1, y: 0, duration: 0.4 }, 0)
      captionIn(h1, 0.1, tl)
      tl.to(q(".lead, .hero-ctas, .hero-meta"), { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08 }, 0.6)

      // Dispositivos
      const devices = gsap.timeline({ paused: true, defaults: { ease: EASE } })
      // 1. El celular: se encienden las apps y llega un aviso
      devices
        .to(q(".pho"), { autoAlpha: 1, duration: 0.5 }, 0)
        .to(q(".pho-apps i"), { autoAlpha: 1, scale: 1, duration: 0.35, stagger: 0.03 }, 0.2)
        .to(q(".pho-note"), { autoAlpha: 1, yPercent: 0, duration: 0.45 }, 0.7)
      // 2. Se desliza a su sitio y aparece el monitor con el panel
      devices
        .to(q(".pho"), { xPercent: 0, yPercent: 0, scale: 1, duration: 0.8, ease: "power3.inOut" }, 1.45)
        .to(q(".mon"), { autoAlpha: 1, y: 0, duration: 0.6 }, 1.75)
        .to(q(".dash-chart i"), { scaleY: 1, duration: 0.5, stagger: 0.05 }, 2.05)
        .add(countTo(q(".k-sales")[0], 312, { prefix: "$", duration: 0.9 }), 2.05)
        .add(countTo(q(".k-orders")[0], 18, { duration: 0.9 }), 2.1)
        .add(countTo(q(".k-owed")[0], 95, { prefix: "$", duration: 0.9 }), 2.15)
      // 3. Entra la tablet con una página web
      devices
        .to(q(".tab"), { autoAlpha: 1, xPercent: 0, duration: 0.6 }, 2.3)
        .to(q(".tab-page > *"), { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.05 }, 2.55)
        .to(q(".dev-tag"), { autoAlpha: 1, duration: 0.35, stagger: 0.12 }, 2.8)

      // En escritorio va junto al texto; en pantallas angostas queda debajo
      // del texto, así que arranca cuando la escena entra en pantalla.
      if (window.matchMedia("(min-width: 64rem)").matches) tl.add(() => void devices.play(), 0.3)
      else playOnView(q(".devices")[0], devices, "top 85%")
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="inicio" data-chapter={h.chapter} className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow" data-in>
            {h.eyebrow}
            <span className="live-dot" aria-hidden="true" />
          </p>
          <h1 id="hero-title" className="caption" data-in>
            <Words text={h.title} />
          </h1>
          <p className="lead" data-in>
            {h.lead}
          </p>
          <div className="hero-ctas" data-in>
            <a href="#contacto" className="btn btn-accent">
              {h.cta}
            </a>
            <a href={whatsappUrl(t.common.waMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              <WhatsAppIcon size={18} strokeWidth={2} />
              {h.wa}
              <span className="sr-only"> {t.common.newTab}</span>
            </a>
          </div>
          <p className="hero-meta" data-in>
            {h.meta}
          </p>
        </div>

        {/* Ilustración: un mismo negocio en el monitor, la tablet y el celular */}
        <div className="devices" aria-hidden="true" data-in>
          <svg className="hello" viewBox="0 0 140 125" fill="currentColor">
            <path d="M28 10h65q23 0 23 23v42q0 22-23 22H55l-25 19V97Q6 97 6 75V33Q6 10 28 10" />
            <g stroke="var(--on-signal)" strokeWidth="7" strokeLinecap="round" fill="none">
              <path d="M45 39v9m32-9v9M37 60c9 23 39 23 48 0" />
            </g>
          </svg>
          <svg className="glints" viewBox="0 0 90 70" fill="currentColor">
            <path d="M30 0Q33 27 60 30Q33 33 30 60Q27 33 0 30Q27 27 30 0" />
            <path fill="var(--accent)" d="M72 33Q74 49 90 51Q74 53 72 69Q70 53 54 51Q70 49 72 33" />
          </svg>
          <div className="dev mon">
            <div className="mon-screen">
              <div className="dash-side">
                {SIDE.map((Icon, i) => (
                  <i key={i} className={i === 0 ? "on" : undefined}>
                    <Icon strokeWidth={2.2} />
                  </i>
                ))}
              </div>
              <div className="dash-main">
                <span className="dash-title">{d.dash}</span>
                <div className="dash-kpis">
                  <div className="dash-kpi">
                    <small>{d.today}</small>
                    <b className="k-sales">$312</b>
                  </div>
                  <div className="dash-kpi">
                    <small>{d.orders}</small>
                    <b className="k-orders">18</b>
                  </div>
                  <div className="dash-kpi">
                    <small>{d.owed}</small>
                    <b className="k-owed">$95</b>
                  </div>
                </div>
                <div className="dash-chart">
                  {WEEK.map((h, i) => (
                    <i key={i} className={i === 5 ? "top" : undefined} style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            </div>
            <div className="mon-stand" />
            <div className="mon-base" />
            <span className="dev-tag">
              <LayoutDashboard strokeWidth={2.4} />
              {d.systems}
            </span>
          </div>

          <div className="dev tab">
            <div className="tab-page">
              <div className="tab-nav">
                <i />
                <span>
                  <i />
                  <i />
                </span>
              </div>
              <div className="tab-hero">
                <Store strokeWidth={1.8} />
              </div>
              <b className="tab-h">{d.business}</b>
              <span className="tab-l">{d.businessLine}</span>
              <span className="tab-cta">{d.book}</span>
            </div>
            <span className="dev-tag">
              <Globe strokeWidth={2.4} />
              {d.web}
            </span>
          </div>

          <div className="dev pho">
            <span className="pho-notch" />
            <div className="pho-note">
              <span className="pho-note-head">
                <Receipt strokeWidth={2.4} />
                {d.noteHead}
              </span>
              <b>{d.noteTitle}</b>
              <span>{d.noteLine}</span>
            </div>
            <div className="pho-apps">
              {APPS.map((Icon, i) => (
                <i key={i} className={i === MINE ? "hi" : undefined}>
                  <Icon strokeWidth={2} />
                </i>
              ))}
            </div>
            <span className="dev-tag">
              <Bot strokeWidth={2.4} />
              {d.apps}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
