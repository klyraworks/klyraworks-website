"use client"

import { Bell, Bot, Check, ChevronLeft, CircleDollarSign, LayoutGrid, Send, Timer, TriangleAlert, User, Wrench } from "lucide-react"
import { createContext, type ReactNode, useContext } from "react"
import { FakeQr, Moto } from "./art"
import { useI18n } from "./i18n"
import { EASE, countTo, gsap } from "./motion"

/**
 * Una escena de un caso, como un plano de los vídeos:
 *  - View: el dibujo en su estado FINAL (así se ve sin JS o sin movimiento),
 *  - build: la línea de tiempo pausada; la etiqueta "s1", "s2"… marca
 *    el momento en que se enciende cada paso de la lista.
 * Los colores salen del tema (CSS); la línea de tiempo solo cambia
 * atributos de estado, así que funciona igual en claro y oscuro.
 * Los textos (rótulo, título, pasos y los del dibujo) están en el
 * diccionario, bajo el mismo id.
 */
export type Scene = {
  id: string
  View: () => ReactNode
  build: (root: HTMLElement) => gsap.core.Timeline
}

export type SceneText = { label: string; title: string; sub: string; note?: string; steps: readonly string[] }

/** Los dos talleres comparten dibujos; los textos son los del caso abierto. */
export const TallerCase = createContext<"el-restaurador" | "supermoto">("el-restaurador")
const useTaller = () => useI18n().t.cases.items[useContext(TallerCase)].scenes

export const sel = (root: HTMLElement) => gsap.utils.selector(root)

export function TelegramBadge() {
  return (
    <div className="abs" style={{ left: "2cqw", top: "8cqw", width: "16cqw", display: "grid", justifyItems: "center", gap: "1.6cqw" }}>
      <span className="tgb">
        <Send strokeWidth={2.4} />
      </span>
      <span className="tgb-label">Telegram</span>
    </div>
  )
}

/* ---------------------------------------------------------------- Problema */

function ProblemaView() {
  const v = useI18n().t.cases.items["el-restaurador"].scenes.problema.viz
  return (
    <>
      <Moto className="abs" style={{ left: "6cqw", top: "5cqw", width: "70cqw" }} />
      <span className="abs badge" style={{ left: "76cqw", top: "7cqw" }}>
        <Wrench strokeWidth={2.4} />
      </span>
      <div className="abs ask" style={{ left: "5cqw", right: "5cqw", top: "53cqw" }}>
        <span className="av">
          <User strokeWidth={2.2} />
        </span>
        <p>{v.ask}</p>
      </div>
      <div className="card work" data-late="true" style={{ left: "5cqw", top: "78cqw", width: "88cqw", height: "34cqw" }}>
        <span className="abs lbl l-run" style={{ left: "5cqw", top: "4.4cqw" }}>
          {v.running}
        </span>
        <span className="abs lbl l-pause" style={{ left: "5cqw", top: "4.4cqw" }}>
          {v.paused}
        </span>
        <span className="abs tag" style={{ right: "4cqw", top: "3.4cqw" }}>
          <User strokeWidth={2.6} />
          {v.crew}
        </span>
        <div className="abs timer" style={{ left: "5cqw", top: "12cqw" }}>
          <Timer strokeWidth={2.4} />+<span className="mins">14</span> {v.minutes}
        </div>
        <div className="abs bar" style={{ left: "5cqw", right: "5cqw", top: "25cqw", height: "3.6cqw" }}>
          <i />
        </div>
      </div>
    </>
  )
}

function buildProblema(root: HTMLElement) {
  const q = sel(root)
  gsap.set(q(".dw"), { strokeDashoffset: 1 })
  gsap.set(q(".badge"), { autoAlpha: 0, scale: 0.6 })
  gsap.set(q(".work"), { autoAlpha: 0, yPercent: 14, attr: { "data-late": "false" } })
  gsap.set(q(".bar i"), { scaleX: 0 })
  gsap.set(q(".ask"), { autoAlpha: 0, x: -16 })
  gsap.set(q(".l-run"), { autoAlpha: 1 })
  gsap.set(q(".l-pause"), { autoAlpha: 0 })

  return gsap
    .timeline({ paused: true, defaults: { ease: EASE } })
    .to(q(".dw"), { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut", stagger: 0.05 })
    .to(q(".badge"), { autoAlpha: 1, scale: 1, duration: 0.45 }, 0.55)
    .to(q(".work"), { autoAlpha: 1, yPercent: 0, duration: 0.5 }, 0.75)
    .to(q(".bar i"), { scaleX: 0.62, duration: 1, ease: "power1.inOut" }, 1)
    .addLabel("s1", "+=0.2")
    .to(q(".ask"), { autoAlpha: 1, x: 0, duration: 0.45 }, "s1")
    .addLabel("s2", "+=0.5")
    .to(q(".l-run"), { autoAlpha: 0, duration: 0.2 }, "s2")
    .to(q(".l-pause"), { autoAlpha: 1, duration: 0.2 }, "s2")
    .add(countTo(q(".mins")[0], 14, { duration: 1.3 }), "s2")
    .addLabel("s3")
    .set(q(".work"), { attr: { "data-late": "true" } }, "s3")
}

/* ---------------------------------------------------------------- Bot */

function BotView() {
  const v = useTaller().bot.viz
  return (
    <>
      <TelegramBadge />
      <div className="phone" style={{ left: "20cqw", top: "2cqw", width: "66cqw", height: "118cqw" }}>
        <div className="ph-bar">
          <ChevronLeft strokeWidth={2.4} />
          <span className="av">
            <Bot strokeWidth={2.4} />
          </span>
          <div>
            <b>{v.name}</b>
            <small>bot</small>
          </div>
        </div>
        <div className="ph-chat">
          <div className="bub in b-ask">
            {v.ask}
            <small>{v.hint}</small>
          </div>
          <div className="bub out b-msg">{v.message}</div>
          <div className="bub in okb b-ok">
            <Check strokeWidth={3} />
            {v.ok}
          </div>
        </div>
        <div className="ph-input">
          <div className="ph-field">
            <span className="typing">{v.typing}</span>
          </div>
          <span className="send">
            <Send strokeWidth={2.4} />
          </span>
        </div>
      </div>
    </>
  )
}

/**
 * Conversación con un bot: entra el teléfono, se escribe y se envía el
 * mensaje, y llegan las respuestas. Si el bot pregunta primero (.b-ask),
 * escribir es el paso s1; cada respuesta enciende el paso siguiente.
 */
export function buildChat(root: HTMLElement, replies: string[]) {
  const q = sel(root)
  const ask = q(".b-ask")
  gsap.set(q(".phone"), { autoAlpha: 0, yPercent: 10 })
  gsap.set(q(".tgb, .tgb-label"), { autoAlpha: 0, scale: 0.7 })
  gsap.set(q(".bub"), { autoAlpha: 0, y: 12 })
  gsap.set(q(".typing"), { autoAlpha: 0, clipPath: "inset(0 100% 0 0)" })

  const tl = gsap
    .timeline({ paused: true, defaults: { ease: EASE } })
    .to(q(".tgb, .tgb-label"), { autoAlpha: 1, scale: 1, duration: 0.45, stagger: 0.1 })
    .to(q(".phone"), { autoAlpha: 1, yPercent: 0, duration: 0.6 }, 0.1)

  let step = 0
  if (ask.length) {
    tl.to(ask, { autoAlpha: 1, y: 0, duration: 0.4 }, 0.65)
    step = 1
    tl.addLabel("s1", "+=0.3")
  }
  tl.set(q(".typing"), { autoAlpha: 1 }, step ? "s1" : 0.8)
    .to(q(".typing"), { clipPath: "inset(0 0% 0 0)", duration: 1, ease: "steps(22)" })
    .to(q(".send"), { keyframes: { scale: [1, 0.86, 1] }, duration: 0.3, ease: "power1.inOut" })
    .set(q(".typing"), { autoAlpha: 0 })
    .to(q(".b-msg"), { autoAlpha: 1, y: 0, duration: 0.4 }, "<")

  for (const reply of replies) {
    step += 1
    tl.addLabel(`s${step}`, "+=0.45").to(q(reply), { autoAlpha: 1, y: 0, duration: 0.4 }, `s${step}`)
  }
  return tl
}

/* ---------------------------------------------------------------- Historial */

function HistorialView() {
  const v = useI18n().t.cases.items["el-restaurador"].scenes.historial.viz
  return (
    <>
      <div className="abs ask" style={{ left: "4cqw", top: "2cqw" }}>
        <span className="av">
          <User strokeWidth={2.2} />
        </span>
        <p>{v.ask}</p>
      </div>
      <div className="card hist" style={{ left: "4cqw", top: "18cqw", width: "90cqw", height: "102cqw" }}>
        <div className="abs" style={{ left: "5cqw", top: "5cqw", display: "flex", alignItems: "center", gap: "3cqw" }}>
          <span className="plate">ABC-123</span>
          <span className="lbl">{v.label}</span>
        </div>
        <span className="abs tl-line" style={{ left: "6.2cqw", top: "22cqw", height: "56cqw" }} />
        <div className="abs" style={{ left: "5cqw", right: "5cqw", top: "19cqw", display: "grid", gap: "3cqw" }}>
          {v.rows.map((h) => (
            <div className="row" key={h.date}>
              <span className="row-dot" />
              <div className="row-box">
                <div className="row-top">
                  {h.date}
                  <span className="km">{h.km}</span>
                </div>
                <b>{h.job}</b>
              </div>
            </div>
          ))}
        </div>
        <span className="abs next" style={{ left: "5cqw", bottom: "6cqw" }}>
          <Bell strokeWidth={2.4} />
          {v.next}
        </span>
      </div>
    </>
  )
}

function buildHistorial(root: HTMLElement) {
  const q = sel(root)
  gsap.set(q(".ask"), { autoAlpha: 0, x: -16 })
  gsap.set(q(".hist"), { autoAlpha: 0, yPercent: 8 })
  gsap.set(q(".plate"), { autoAlpha: 0, scale: 1.2 })
  gsap.set(q(".tl-line"), { scaleY: 0 })
  gsap.set(q(".row"), { autoAlpha: 0, x: -20 })
  gsap.set(q(".next"), { autoAlpha: 0, y: 10 })

  return gsap
    .timeline({ paused: true, defaults: { ease: EASE } })
    .to(q(".ask"), { autoAlpha: 1, x: 0, duration: 0.45 })
    .addLabel("s1", "+=0.2")
    .to(q(".hist"), { autoAlpha: 1, yPercent: 0, duration: 0.55 }, "s1")
    .to(q(".plate"), { autoAlpha: 1, scale: 1, duration: 0.4 }, "s1+=0.3")
    .to(q(".tl-line"), { scaleY: 1, duration: 0.8, ease: "power2.inOut" }, "s1+=0.45")
    .to(q(".row"), { autoAlpha: 1, x: 0, duration: 0.45, stagger: 0.18 }, "s1+=0.5")
    .addLabel("s2", "+=0.2")
    .to(q(".next"), { autoAlpha: 1, y: 0, duration: 0.45 }, "s2")
}

/* ---------------------------------------------------------------- Escaneo */

function EscaneoView() {
  const v = useTaller().escaneo.viz
  return (
    <>
      <div className="abs wall" style={{ left: "2cqw", top: "2cqw", width: "96cqw", height: "118cqw" }} />
      <span className="abs sign" style={{ left: "7cqw", top: "8cqw" }}>
        <Wrench strokeWidth={2.6} />
        {v.sign}
      </span>
      <div className="card inv qr" style={{ left: "7cqw", top: "24cqw", width: "38cqw" }}>
        <b>{v.scan}</b>
        <FakeQr />
        <small>{v.scanLine}</small>
        <span className="scan" />
      </div>
      <Moto className="abs moto-s" style={{ left: "55cqw", top: "9cqw", width: "38cqw" }} stroke={14} />
      <svg className="abs link-path ink" style={{ left: "45cqw", top: "50cqw", width: "12cqw", height: "30cqw" }} viewBox="0 0 12 30" aria-hidden="true">
        <path className="dw" pathLength={1} d="M1 2 C 10 4, 10 18, 11 28" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
      </svg>
      <div className="phone mphone" style={{ left: "52cqw", top: "40cqw", width: "42cqw", height: "74cqw" }}>
        <span className="lbl">{v.phone}</span>
        {[0, 1, 2].map((i) => (
          <div className="mrow" key={i}>
            <Wrench strokeWidth={2.4} />
            <div style={{ flex: 1 }}>
              <i style={{ width: `${[80, 64, 72][i]}%` }} />
              <i style={{ width: `${[46, 52, 38][i]}%` }} />
            </div>
          </div>
        ))}
        <span className="tag done-chip">
          <Check strokeWidth={3} />
          {v.done}
        </span>
      </div>
    </>
  )
}

function buildEscaneo(root: HTMLElement) {
  const q = sel(root)
  const card = q(".qr")[0] as HTMLElement
  gsap.set(q(".wall"), { autoAlpha: 0 })
  gsap.set(q(".sign"), { autoAlpha: 0, y: -16 })
  gsap.set(q(".qr"), { autoAlpha: 0, scale: 0.85 })
  gsap.set(q(".moto-s .dw, .link-path .dw"), { strokeDashoffset: 1 })
  gsap.set(q(".scan"), { autoAlpha: 0, y: 0 })
  gsap.set(q(".mphone"), { autoAlpha: 0, yPercent: 12 })
  gsap.set(q(".mrow"), { autoAlpha: 0, y: 12 })
  gsap.set(q(".done-chip"), { autoAlpha: 0, y: 8 })

  return gsap
    .timeline({ paused: true, defaults: { ease: EASE } })
    .to(q(".wall"), { autoAlpha: 1, duration: 0.4 })
    .to(q(".sign"), { autoAlpha: 1, y: 0, duration: 0.5 }, 0.15)
    .to(q(".moto-s .dw"), { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut", stagger: 0.04 }, 0.25)
    .to(q(".qr"), { autoAlpha: 1, scale: 1, duration: 0.5 }, 0.4)
    .addLabel("s1", "+=0.1")
    .set(q(".scan"), { autoAlpha: 1 }, "s1")
    .to(q(".scan"), { y: () => card.offsetHeight * 0.58, duration: 0.55, ease: "power1.inOut", repeat: 1, yoyo: true }, "s1")
    .set(q(".scan"), { autoAlpha: 0 })
    .addLabel("s2")
    .to(q(".link-path .dw"), { strokeDashoffset: 0, duration: 0.4 }, "s2")
    .to(q(".mphone"), { autoAlpha: 1, yPercent: 0, duration: 0.55 }, "s2+=0.15")
    .to(q(".mrow"), { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.12 }, "s2+=0.45")
    .to(q(".done-chip"), { autoAlpha: 1, y: 0, duration: 0.4 })
}

/* ---------------------------------------------------------------- Panel */

const BARS = [44, 60, 52, 76, 66, 94, 56]

export function PanelView() {
  const { t } = useI18n()
  const v = useTaller().panel.viz
  return (
    <div className="card dash" style={{ left: "2cqw", top: "3cqw", width: "94cqw", height: "116cqw" }}>
      <div className="side">
        <span className="on">
          <LayoutGrid strokeWidth={2.4} />
        </span>
        <span>
          <User strokeWidth={2.4} />
        </span>
        <span>
          <CircleDollarSign strokeWidth={2.4} />
        </span>
        <span>
          <Wrench strokeWidth={2.4} />
        </span>
      </div>
      <span className="abs lbl" style={{ left: "17cqw", top: "5.4cqw" }}>
        {v.label}
      </span>
      <span className="abs tag" style={{ right: "4cqw", top: "4.4cqw" }}>
        {t.common.sample}
      </span>
      <div className="abs" style={{ left: "17cqw", right: "4cqw", top: "14cqw", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3cqw" }}>
        <div className="kpi">
          <span className="lbl">{v.services}</span>
          <b className="n-serv">128</b>
        </div>
        <div className="kpi k-owe" data-alert="true">
          <span className="lbl">{v.owed}</span>
          <b className="n-owe">$95</b>
        </div>
      </div>
      <div className="abs grid-lines" style={{ left: "17cqw", right: "4cqw", top: "40cqw", height: "40cqw" }}>
        <div className="chart" style={{ height: "100%" }}>
          {BARS.map((h, i) => (
            <span key={i} className={`chart-bar${i === 5 ? " top" : ""}`} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <div className="abs chart-days" style={{ left: "17cqw", right: "4cqw", top: "82cqw" }}>
        {v.days.map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      <div className="abs debt" style={{ left: "17cqw", right: "4cqw", top: "92cqw" }}>
        <TriangleAlert strokeWidth={2.4} />
        <div className="debt-t">
          <b>{v.debt}</b>
          <small>{v.debtLine}</small>
        </div>
        <strong>$95</strong>
      </div>
    </div>
  )
}

export function buildPanel(root: HTMLElement) {
  const q = sel(root)
  gsap.set(q(".dash"), { autoAlpha: 0, scale: 0.96 })
  gsap.set(q(".kpi"), { autoAlpha: 0, y: 12 })
  gsap.set(q(".chart-bar"), { scaleY: 0 })
  gsap.set(q(".debt"), { autoAlpha: 0, y: 16 })
  gsap.set(q(".k-owe"), { attr: { "data-alert": "false" } })

  return gsap
    .timeline({ paused: true, defaults: { ease: EASE } })
    .to(q(".dash"), { autoAlpha: 1, scale: 1, duration: 0.55 })
    .to(q(".kpi"), { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.1 }, 0.3)
    .add(countTo(q(".n-serv")[0], 128, { duration: 1.1 }), 0.4)
    .add(countTo(q(".n-owe")[0], 95, { prefix: "$", duration: 1.1 }), 0.5)
    .to(q(".chart-bar"), { scaleY: 1, duration: 0.6, stagger: 0.07 }, 0.55)
    .addLabel("s1", "+=0.2")
    .set(q(".k-owe"), { attr: { "data-alert": "true" } }, "s1")
    .to(q(".debt"), { autoAlpha: 1, y: 0, duration: 0.5 }, "s1+=0.15")
}

/* ---------------------------------------------------------------- */

export const TALLER: Scene[] = [
  { id: "problema", View: ProblemaView, build: buildProblema },
  { id: "bot", View: BotView, build: (root) => buildChat(root, [".b-ok"]) },
  { id: "historial", View: HistorialView, build: buildHistorial },
  { id: "escaneo", View: EscaneoView, build: buildEscaneo },
  { id: "panel", View: PanelView, build: buildPanel },
]

export const SUPERMOTO = TALLER.filter(({ id }) => id === "bot" || id === "escaneo" || id === "panel")
