"use client"

import { Bot, CalendarX, Check, ChevronLeft, FileSpreadsheet, Send, User } from "lucide-react"
import { Moto } from "./art"
import { formatNumber } from "./format"
import { useI18n } from "./i18n"
import { EASE, countTo, gsap } from "./motion"
import { type Scene, TelegramBadge, buildChat, sel } from "./scenes"

/* ---------------------------------------------------------------- Problema */

const useFinanzas = () => useI18n().t.cases.items.finanzas.scenes

function SheetView() {
  const v = useFinanzas().problema.viz
  return (
    <>
      <div className="card sheet" style={{ left: "4cqw", top: "6cqw", width: "92cqw" }}>
        <div className="sheet-title">
          <FileSpreadsheet strokeWidth={2.2} />
          {v.title}
        </div>
        <div className="sheet-head">
          {v.cols.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
        {v.rows.map((r) => (
          <div className="sheet-row filled" key={r.join()}>
            {r.map((c, i) => (
              <span key={i}>{c}</span>
            ))}
          </div>
        ))}
        {[0, 1, 2, 3].map((i) => (
          <div className="sheet-row empty" key={i}>
            <span />
            <span />
            <span />
          </div>
        ))}
      </div>
      <span className="abs stale" style={{ left: "4cqw", top: "104cqw" }}>
        <CalendarX strokeWidth={2.4} />
        {v.stale}
      </span>
    </>
  )
}

function buildSheet(root: HTMLElement) {
  const q = sel(root)
  gsap.set(q(".sheet"), { autoAlpha: 0, y: 16 })
  gsap.set(q(".sheet-row.filled"), { autoAlpha: 0, x: -12 })
  gsap.set(q(".sheet-row.empty"), { autoAlpha: 0 })
  gsap.set(q(".stale"), { autoAlpha: 0, y: 10 })

  return gsap
    .timeline({ paused: true, defaults: { ease: EASE } })
    .to(q(".sheet"), { autoAlpha: 1, y: 0, duration: 0.5 })
    .to(q(".sheet-row.filled"), { autoAlpha: 1, x: 0, duration: 0.35, stagger: 0.22 }, 0.4)
    .addLabel("s1", "+=0.4")
    .to(q(".sheet-row.empty"), { autoAlpha: 1, duration: 0.5, stagger: 0.25, ease: "power1.inOut" }, "s1")
    .addLabel("s2", "+=0.2")
    .to(q(".stale"), { autoAlpha: 1, y: 0, duration: 0.45 }, "s2")
}

/* ---------------------------------------------------------------- Chat */

export function FinChatView() {
  const v = useFinanzas().chat.viz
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
          <div className="bub out b-msg">{v.message}</div>
          <div className="bub in okb b-ok">
            <Check strokeWidth={3} />
            {v.ok}
          </div>
          <div className="bub in b-month">{v.month}</div>
        </div>
        <div className="ph-input">
          <div className="ph-field">
            <span className="typing">{v.message}</span>
          </div>
          <span className="send">
            <Send strokeWidth={2.4} />
          </span>
        </div>
      </div>
    </>
  )
}

export const buildFinChat = (root: HTMLElement) => buildChat(root, [".b-ok", ".b-month"])

/* ---------------------------------------------------------------- Resumen */

/* Datos de ejemplo, en el orden de las categorías del diccionario; la
 * primera (Alimentación) coincide con la conversación anterior. */
const CATS = [
  { amount: 148.5, share: 100 },
  { amount: 52.8, share: 36 },
  { amount: 36, share: 24 },
  { amount: 18.4, share: 12 },
]
const TOTAL = CATS.reduce((sum, c) => sum + c.amount, 0)

function ResumenView() {
  const { t, lang } = useI18n()
  const v = t.cases.items.finanzas.scenes.resumen.viz
  // El idioma sale del contexto (no del documento) para que el servidor y el cliente coincidan
  const money = (n: number) => `$${formatNumber(n, 2, lang)}`
  return (
    <div className="card resumen" style={{ left: "4cqw", top: "14cqw", width: "92cqw", padding: "6cqw" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "5cqw" }}>
        <span className="lbl">{v.label}</span>
        <span className="tag">{t.common.sample}</span>
      </div>
      <div className="cats">
        {CATS.map((c, i) => (
          <div className="cat" key={i} data-hot={i === 0 ? "true" : undefined}>
            <div className="cat-top">
              <span>{v.categories[i]}</span>
              <span>{money(c.amount)}</span>
            </div>
            <div className="cat-bar">
              <i style={{ width: `${c.share}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="goal-nums" style={{ marginTop: "6cqw", paddingTop: "4cqw", borderTop: "0.35cqw solid var(--line)" }}>
        <span>{v.total}</span>
        <b className="n-total">{money(TOTAL)}</b>
      </div>
    </div>
  )
}

function buildResumen(root: HTMLElement) {
  const q = sel(root)
  gsap.set(q(".resumen"), { autoAlpha: 0, y: 16 })
  gsap.set(q(".cat-bar i"), { scaleX: 0 })
  gsap.set(q(".cat")[0], { attr: { "data-hot": "false" } })

  return gsap
    .timeline({ paused: true, defaults: { ease: EASE } })
    .to(q(".resumen"), { autoAlpha: 1, y: 0, duration: 0.5 })
    .to(q(".cat-bar i"), { scaleX: 1, duration: 0.7, stagger: 0.15 }, 0.35)
    .add(countTo(q(".n-total")[0], TOTAL, { prefix: "$", decimals: 2, duration: 1.2 }), 0.35)
    .addLabel("s1", "+=0.3")
    .set(q(".cat")[0], { attr: { "data-hot": "true" } }, "s1")
}

/* ---------------------------------------------------------------- Meta */

function MetaView() {
  const v = useFinanzas().meta.viz
  return (
    <>
      <div className="abs ask" style={{ left: "4cqw", right: "4cqw", top: "3cqw" }}>
        <span className="av">
          <User strokeWidth={2.2} />
        </span>
        <p>{v.ask}</p>
      </div>
      <div className="card goal-card" style={{ left: "4cqw", top: "30cqw", width: "92cqw", padding: "6cqw" }}>
        <div className="goal">
          <div className="goal-top">
            <b>{v.goal}</b>
            <span>
              <span className="n-pct">53</span> %
            </span>
          </div>
          <div className="goal-bar">
            <i />
          </div>
          <div className="goal-nums">
            <span className="n-saved">$640</span>
            <span>{v.of}</span>
          </div>
          <p className="goal-left">
            {v.left[0]}
            <mark>$560</mark>
            {v.left[1]}
          </p>
        </div>
      </div>
      <Moto className="abs goal-moto" style={{ left: "24cqw", top: "84cqw", width: "52cqw" }} stroke={12} />
    </>
  )
}

function buildMeta(root: HTMLElement) {
  const q = sel(root)
  gsap.set(q(".ask"), { autoAlpha: 0, x: -16 })
  gsap.set(q(".goal-card"), { autoAlpha: 0, y: 16 })
  gsap.set(q(".goal-bar i"), { scaleX: 0 })
  gsap.set(q(".goal-left"), { autoAlpha: 0, y: 8 })
  gsap.set(q(".goal-left mark"), { backgroundSize: "0% 100%" })
  gsap.set(q(".goal-moto .dw"), { strokeDashoffset: 1 })

  return gsap
    .timeline({ paused: true, defaults: { ease: EASE } })
    .to(q(".ask"), { autoAlpha: 1, x: 0, duration: 0.45 })
    .addLabel("s1", "+=0.3")
    .to(q(".goal-card"), { autoAlpha: 1, y: 0, duration: 0.5 }, "s1")
    .to(q(".goal-bar i"), { scaleX: 1, duration: 1, ease: "power2.inOut" }, "s1+=0.3")
    .add(countTo(q(".n-pct")[0], 53, { duration: 1 }), "s1+=0.3")
    .add(countTo(q(".n-saved")[0], 640, { prefix: "$", duration: 1 }), "s1+=0.3")
    .to(q(".goal-moto .dw"), { strokeDashoffset: 0, duration: 1, ease: "power2.inOut", stagger: 0.04 }, "s1+=0.4")
    .to(q(".goal-left"), { autoAlpha: 1, y: 0, duration: 0.4 }, "s1+=1.2")
    .to(q(".goal-left mark"), { backgroundSize: "100% 100%", duration: 0.4 }, "s1+=1.4")
}

/* ---------------------------------------------------------------- */

export const FINANZAS: Scene[] = [
  { id: "problema", View: SheetView, build: buildSheet },
  { id: "chat", View: FinChatView, build: buildFinChat },
  { id: "resumen", View: ResumenView, build: buildResumen },
  { id: "meta", View: MetaView, build: buildMeta },
]
