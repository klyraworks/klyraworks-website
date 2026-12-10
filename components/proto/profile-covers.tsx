"use client"

import { Check, Package } from "lucide-react"
import type { ReactNode } from "react"
import type { ProfileProject } from "@/content/profile"
import { formatNumber } from "./format"
import { useI18n } from "./i18n"
import { EASE, gsap } from "./motion"

/*
 * Portadas de los proyectos del portafolio. Cada una dibuja en código lo
 * que el proyecto produce, con su estado FINAL en el HTML (así se ve sin
 * JS o con movimiento reducido) y una línea de tiempo pausada que la arma
 * cada vez que su tarjeta pasa al centro o se abre su ficha.
 *
 * Las de El Restaurador y el bot de finanzas recrean respuestas reales de
 * los bots (capturas de Telegram); la de combustible es solo la forma y la
 * del taller es un ejemplo. Cada una lo dice en su etiqueta.
 */

type Cover = {
  View: () => ReactNode
  build: (root: HTMLElement, locale: string) => gsap.core.Timeline
}

type Timeline = gsap.core.Timeline

const useCovers = () => useI18n().t.profile.projects

const timeline = () => gsap.timeline({ paused: true, defaults: { ease: EASE } })

const money = (v: number, locale: string) => `$${formatNumber(v, 2, locale)}`
const whole = (v: number) => String(Math.round(v))

/**
 * Cifra que cuenta de `from` a `to` a partir de `at`. Al empezar la línea de
 * tiempo (también al repetirla) la cifra vuelve a `from`; al terminar queda
 * el mismo texto que trae el HTML.
 */
function tally(tl: Timeline, el: HTMLElement | undefined, from: number, to: number, format: (v: number) => string, at: number, duration = 1) {
  if (!el) return tl
  const box = { v: from }
  return tl.call(() => void (el.textContent = format(from)), [], 0).add(
    gsap.fromTo(
      box,
      { v: from },
      { v: to, duration, ease: "power2.out", onUpdate: () => void (el.textContent = format(box.v)) },
    ),
    at,
  )
}

/* ------------------------------------------------------------------
 * El Restaurador: el mensaje del mecánico, la respuesta del bot y el
 * resumen de la semana que sale de esos registros
 * ------------------------------------------------------------------ */

const WEEK = { services: 30, billed: 188.5 } // exportación real, semana 14–20/09/2026

function BotCover() {
  const { locale } = useI18n()
  const p = useCovers()
  const c = p.items["el-restaurador"].cover
  return (
    <div className="cv cv-bot">
      <div className="cv-msg-row">
        <span className="cv-tag">{p.real}</span>
        <p className="cv-msg">{c.message}</p>
      </div>
      <div className="cv-reply-wrap">
        <p className="cv-typing">
          <i />
          <i />
          <i />
        </p>
        <div className="cv-reply">
          <p className="cv-reply-title">
            <Check strokeWidth={1.5} />
            {c.reply}
          </p>
          <dl>
            {c.rows.map(([k, v]) => (
              <div key={k} className="cv-row">
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="cv-week">
        <span className="cv-week-label">{c.week}</span>
        <span className="cv-fig">
          <b data-fig="services">{WEEK.services}</b>
          {c.services}
        </span>
        <span className="cv-fig">
          <b data-fig="billed">{money(WEEK.billed, locale)}</b>
          {c.billed}
        </span>
      </div>
    </div>
  )
}

function buildBot(root: HTMLElement, locale: string) {
  const q = gsap.utils.selector(root)
  const tl = timeline()
    .from(q(".cv-msg"), { autoAlpha: 0, x: 16, duration: 0.4 })
    .fromTo(q(".cv-typing"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0.35)
    .fromTo(q(".cv-typing i"), { y: 0 }, { y: -4, duration: 0.18, stagger: 0.09, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0.4)
    .to(q(".cv-typing"), { autoAlpha: 0, duration: 0.15 }, 1.15)
    .from(q(".cv-reply"), { autoAlpha: 0, y: 10, scale: 0.97, transformOrigin: "left top", duration: 0.45 }, 1.2)
    .from(q(".cv-reply .cv-row"), { autoAlpha: 0, x: -6, duration: 0.3, stagger: 0.1 }, 1.4)
    .from(q(".cv-week"), { autoAlpha: 0, y: 8, duration: 0.4 }, 1.6)
  tally(tl, q("[data-fig=services]")[0], 0, WEEK.services, whole, 1.7)
  return tally(tl, q("[data-fig=billed]")[0], 0, WEEK.billed, (v) => money(v, locale), 1.7)
}

/* ------------------------------------------------------------------
 * Bot de finanzas: "saldo", el balance del mes con barras y el avance
 * de una meta
 * ------------------------------------------------------------------ */

const MONTH = { income: 210.87, expense: 195.99, balance: 14.88 } // respuesta real a "saldo"
const GOAL = { paid: 133.68, total: 170 } // "Te falta $36.32 para completar Universidad"

function FinanceCover() {
  const { locale } = useI18n()
  const p = useCovers()
  const c = p.items.finanzas.cover
  const rows = [
    { key: "income", label: c.income, value: MONTH.income, cls: "cv-bar-a" },
    { key: "expense", label: c.expense, value: MONTH.expense, cls: "cv-bar-b" },
  ]
  return (
    <div className="cv cv-fin">
      <div className="cv-msg-row">
        <span className="cv-tag">{p.real}</span>
        <p className="cv-msg">{c.message}</p>
      </div>
      <div className="cv-reply">
        <p className="cv-reply-title">{c.title}</p>
        {rows.map((r) => (
          <div key={r.key} className="cv-meter">
            <span>{r.label}</span>
            <b data-fig={r.key}>{money(r.value, locale)}</b>
            <span className={`cv-bar ${r.cls}`}>
              <i style={{ width: `${(r.value / MONTH.income) * 100}%` }} />
            </span>
          </div>
        ))}
        <p className="cv-total">
          <span>{c.balance}</span>
          <b data-fig="balance">{money(MONTH.balance, locale)}</b>
        </p>
      </div>
      <div className="cv-goal">
        <p>
          <span>{c.goal}</span>
          <span>
            <b data-fig="paid">{money(GOAL.paid, locale)}</b> / {money(GOAL.total, locale)}
          </span>
        </p>
        <span className="cv-bar cv-bar-a">
          <i style={{ width: `${(GOAL.paid / GOAL.total) * 100}%` }} />
        </span>
      </div>
    </div>
  )
}

function buildFinance(root: HTMLElement, locale: string) {
  const q = gsap.utils.selector(root)
  const fig = (k: string) => q(`[data-fig=${k}]`)[0]
  const fmt = (v: number) => money(v, locale)
  const tl = timeline()
    .from(q(".cv-msg"), { autoAlpha: 0, x: 16, duration: 0.4 })
    .from(q(".cv-reply"), { autoAlpha: 0, y: 10, duration: 0.45 }, 0.4)
    .from(q(".cv-reply .cv-bar i"), { scaleX: 0, transformOrigin: "left", duration: 0.8, stagger: 0.15, ease: "power2.out" }, 0.6)
    .from(q(".cv-goal"), { autoAlpha: 0, y: 8, duration: 0.4 }, 1.4)
    .from(q(".cv-goal .cv-bar i"), { scaleX: 0, transformOrigin: "left", duration: 0.9, ease: "power2.out" }, 1.5)
  tally(tl, fig("income"), 0, MONTH.income, fmt, 0.6, 0.8)
  tally(tl, fig("expense"), 0, MONTH.expense, fmt, 0.75, 0.8)
  tally(tl, fig("balance"), 0, MONTH.balance, fmt, 1.3, 0.6)
  return tally(tl, fig("paid"), 0, GOAL.paid, fmt, 1.5, 0.9)
}

/* ------------------------------------------------------------------
 * Combustible: dos líneas, el área de la principal, un punto por tramo y
 * el salto al quitar el subsidio. Es la forma; las cifras viven en el
 * dashboard
 * ------------------------------------------------------------------ */

/* x: 2020 → 2026 en 0–100; y: 0 arriba (más caro) → 34 abajo */
const REGULAR: [number, number][] = [
  [0, 24.7],
  [17, 21.6],
  [25, 17],
  [42, 19.3],
  [75, 19.3],
  [79, 11.6],
  [100, 10.8],
]
const DIESEL = "0,30.9 25,25.5 42,27 75,27 79,24 92,24 95,14.7 100,13.9"
const points = (pts: [number, number][]) => pts.map(([x, y]) => `${x},${y}`).join(" ")
const DOTS = REGULAR.filter((_, i) => i !== 2 && i !== 4 && i !== REGULAR.length - 1)
const END = REGULAR[REGULAR.length - 1]
const CUT = 77
const at = ([x, y]: [number, number]) => ({ left: `${x}%`, top: `${(y / 34) * 100}%` })

function LinesCover() {
  const p = useCovers()
  const c = p.items.combustible.cover
  return (
    <div className="cv cv-lines">
      <p className="cv-head">
        <span>{c.title}</span>
        <span className="cv-tag">{p.illustrative}</span>
      </p>
      <div className="cv-plot">
        <svg viewBox="0 0 100 34" preserveAspectRatio="none">
          <polygon className="cv-area" points={`${points(REGULAR)} 100,34 0,34`} />
          <line className="cv-cut" x1={CUT} y1="0" x2={CUT} y2="34" />
          <polyline className="cv-line cv-line-b" points={DIESEL} pathLength={1} />
          <polyline className="cv-line cv-line-a" points={points(REGULAR)} pathLength={1} />
        </svg>
        {/* Puntos en HTML: dentro del SVG estirado serían óvalos */}
        {DOTS.map((pt) => (
          <i key={pt[0]} className="cv-dot" style={at(pt)} />
        ))}
        <i className="cv-dot cv-dot-end" style={at(END)} />
        <span className="cv-mark" style={{ left: `${CUT}%` }}>
          {c.mark}
        </span>
      </div>
      <p className="cv-axis">
        {c.years.map((y) => (
          <span key={y}>{y}</span>
        ))}
      </p>
      <p className="cv-legend">
        <span>
          <i className="cv-key-a" />
          {c.lines[0]}
        </span>
        <span>
          <i className="cv-key-b" />
          {c.lines[1]}
        </span>
      </p>
    </div>
  )
}

function buildLines(root: HTMLElement) {
  const q = gsap.utils.selector(root)
  return timeline()
    .from(q(".cv-line"), { strokeDashoffset: 1, duration: 1.3, ease: "power1.inOut", stagger: 0.15 })
    .from(q(".cv-dot:not(.cv-dot-end)"), { scale: 0, duration: 0.3, stagger: 0.22, ease: "back.out(2)" }, 0.1)
    .from(q(".cv-area"), { autoAlpha: 0, duration: 0.6 }, 0.8)
    .from(q(".cv-cut, .cv-mark"), { autoAlpha: 0, duration: 0.35 }, 0.95)
    .from(q(".cv-dot-end"), { scale: 0, duration: 0.35, ease: "back.out(2.5)" }, 1.3)
    .fromTo(q(".cv-dot-end"), { "--ring": 0 }, { "--ring": 1, duration: 0.9, ease: "power2.out" }, 1.55)
}

/* ------------------------------------------------------------------
 * Taller: los servicios del día pasan de pendiente a facturado, "sin
 * facturar" llega a cero y el kardex descuenta el aceite usado
 * ------------------------------------------------------------------ */

const STOCK = { from: 14, to: 11, max: 20 }
const pct = (n: number) => `${(n / STOCK.max) * 100}%`

function LedgerCover() {
  const p = useCovers()
  const c = p.items.taller.cover
  return (
    <div className="cv cv-ledger">
      <p className="cv-head">
        <span>{c.head}</span>
        <span className="cv-tag">{p.sample}</span>
      </p>
      <div className="cv-grid">
        <span className="cv-th">{c.cols[0]}</span>
        <span className="cv-th">{c.cols[1]}</span>
        {c.rows.map((service) => (
          <div key={service} className="cv-tr">
            <span>{service}</span>
            <span className="cv-state">
              <i />
              <span className="cv-swap">
                <span className="cv-from">{c.pending}</span>
                <span className="cv-to">{c.done}</span>
              </span>
            </span>
          </div>
        ))}
      </div>
      <div className="cv-foot">
        <p className="cv-fig">
          <b data-fig="unbilled">0</b>
          {c.unbilled}
        </p>
        <div className="cv-stock">
          <p>
            <Package strokeWidth={1.5} />
            <span>{c.stock}</span>
            <b data-fig="stock">{STOCK.to}</b>
          </p>
          <span className="cv-bar cv-bar-b">
            <i style={{ width: pct(STOCK.to) }} />
          </span>
        </div>
      </div>
    </div>
  )
}

function buildLedger(root: HTMLElement) {
  const q = gsap.utils.selector(root)
  const rows = q(".cv-tr")
  const tl = timeline()
    .from(rows, { autoAlpha: 0, y: 6, duration: 0.35, stagger: 0.08 })
    .from(q(".cv-foot"), { autoAlpha: 0, duration: 0.3 }, 0.2)
    .fromTo(q(".cv-stock .cv-bar i"), { width: pct(STOCK.from) }, { width: pct(STOCK.to), duration: 1.2, ease: "power2.out" }, 0.6)
  // Cada fila: el estado cambia de pendiente a facturado y su punto se enciende
  rows.forEach((row, i) => {
    const t = 0.6 + i * 0.4
    const r = gsap.utils.selector(row)
    tl.fromTo(r(".cv-from"), { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -6, duration: 0.25 }, t)
      .fromTo(r(".cv-to"), { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.25 }, t + 0.1)
      .fromTo(r(".cv-state i"), { backgroundColor: "var(--fg-3)" }, { backgroundColor: "var(--ok)", duration: 0.25 }, t + 0.1)
  })
  tally(tl, q("[data-fig=unbilled]")[0], 3, 0, whole, 0.6, 1.2)
  return tally(tl, q("[data-fig=stock]")[0], STOCK.from, STOCK.to, whole, 0.6, 1.2)
}

export const COVERS: Record<ProfileProject, Cover> = {
  "el-restaurador": { View: BotCover, build: buildBot },
  finanzas: { View: FinanceCover, build: buildFinance },
  combustible: { View: LinesCover, build: buildLines },
  taller: { View: LedgerCover, build: buildLedger },
}
