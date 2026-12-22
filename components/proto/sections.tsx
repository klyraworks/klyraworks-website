"use client"

import {
  ArrowRight,
  Bot,
  Boxes,
  Check,
  ChevronLeft,
  Code,
  Globe,
  Instagram,
  LifeBuoy,
  Lock,
  Mail,
  MapPin,
  MessagesSquare,
  PenTool,
  Phone,
  Rocket,
  ShieldCheck,
  Smartphone,
  TriangleAlert,
  Workflow,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { type KeyboardEvent, type ReactNode, useRef, useState } from "react"
import { TikTokIcon } from "@/components/icons/tiktok"
import { WhatsAppIcon } from "@/components/icons/whatsapp"
import { site } from "@/content/site"
import { whatsappUrl } from "@/lib/whatsapp"
import type { CaseSlug } from "./case-meta"
import { fill } from "./format"
import { useI18n } from "./i18n"
import { EASE, gsap, playOnView, prefersReducedMotion, ScrollTrigger, useHeadingIn, useIsoLayoutEffect } from "./motion"
import { protoHref } from "./routes"
import { Words } from "./words"

const pad = (n: number) => String(n).padStart(2, "0")

/* ------------------------------------------------------------------
 * ¿Y en tu negocio? Pestañas: cada problema con su escenario
 * ------------------------------------------------------------------ */

/** Trazo a mano que encierra el dato clave, como en los vídeos */
function InkRing() {
  return (
    <svg className="ink-ring" viewBox="0 0 320 56" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength={1} d="M60 7C160 0 300 2 314 24c8 20-114 30-174 29C60 52 4 46 5 28 6 12 50 6 110 4" />
    </svg>
  )
}

/* Cada escenario es una pieza grande que sale del borde inferior. Los
 * textos salen del diccionario; los datos son de ejemplo. */

function CajaViz() {
  const v = useI18n().t.problems.caja.viz
  const row = ([label, value]: readonly string[]) => (
    <>
      <span>{label}</span>
      <span>{value}</span>
    </>
  )
  return (
    <div className="pv ticket">
      <p className="ticket-h">
        <b>{v.head}</b>
        <span>{v.shift}</span>
      </p>
      {v.rows.map((r) => (
        <p key={r[0]} className="ticket-r">
          {row(r)}
        </p>
      ))}
      <div className="ticket-sum">
        <p className="ticket-r">{row(v.expected)}</p>
        <p className="ticket-r">{row(v.counted)}</p>
      </div>
      <p className="ticket-r ticket-diff">
        {row(v.diff)}
        <InkRing />
      </p>
      <p className="ticket-foot">{v.foot}</p>
      <p className="pv-note pv-side pv-pop">{v.note}</p>
    </div>
  )
}

function ReservasViz() {
  const v = useI18n().t.problems.reservas.viz
  const rows = (list: readonly (readonly string[])[]) =>
    list.map(([seat, name, channel]) => (
      <p key={name} className="agenda-row">
        <span>{seat}</span>
        <span>{name}</span>
        <span>{channel}</span>
      </p>
    ))
  return (
    <div className="pv agenda">
      <p className="agenda-h">
        <b>{v.head}</b>
        <span>{v.date}</span>
      </p>
      <p className="agenda-cols">
        {v.cols.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </p>
      {rows(v.before)}
      <div className="clash">
        <span className="clash-flag pv-pop">
          <TriangleAlert strokeWidth={2.4} />
          {v.flag}
        </span>
        {rows(v.clash)}
      </div>
      {rows(v.after)}
      <p className="pv-note pv-side pv-pop">{v.note}</p>
    </div>
  )
}

function GastosViz() {
  const { t } = useI18n()
  const v = t.problems.gastos.viz
  const chat = t.cases.items.finanzas.scenes.chat.viz
  return (
    <div className="pv hphone">
      <div className="hphone-notch" />
      <div className="hphone-bar">
        <ChevronLeft strokeWidth={2} />
        <span className="hphone-av">
          <Bot strokeWidth={2} />
        </span>
        <span>
          <b>{chat.name}</b>
          <small>bot</small>
        </span>
      </div>
      <div className="hphone-chat">
        <p className="o">{chat.message}</p>
        <p className="i ok">
          <Check strokeWidth={2.4} />
          {chat.ok}
        </p>
        <p className="i">{chat.month}</p>
      </div>
      <div className="pv-card pv-side pv-pop">
        <small>{v.card}</small>
        <b>{v.amount}</b>
        <span className="pv-card-bar">
          <i />
        </span>
        <small>{v.share}</small>
      </div>
    </div>
  )
}

function WebViz() {
  const v = useI18n().t.problems.web.viz
  return (
    <div className="pv site">
      <div className="site-bar">
        <i />
        <i />
        <i />
        <span className="site-url">
          <Lock strokeWidth={2.4} />
          {v.url}
        </span>
      </div>
      <p className="site-nav">
        <b>{v.brand}</b>
        {v.nav.map((n) => (
          <span key={n}>{n}</span>
        ))}
      </p>
      <div className="site-hero">
        <div>
          <p className="site-open">{v.open}</p>
          <p className="site-h">{v.title}</p>
          <p className="site-p">{v.text}</p>
          <span className="site-cta">{v.cta}</span>
        </div>
        <div className="site-map">
          <svg className="site-roads" viewBox="0 0 152 152" preserveAspectRatio="xMidYMid slice">
            <path d="M-10 112C40 96 72 122 162 86" />
            <path d="M62-10 88 162" />
            <path d="M-10 42l172 18" />
          </svg>
          <MapPin className="site-pin" strokeWidth={2.4} />
          <small>{v.map}</small>
        </div>
      </div>
      <p className="pv-toast pv-pop">
        <span className="pv-toast-ic">
          <WhatsAppIcon size={18} strokeWidth={2} />
        </span>
        <span>
          <b>{v.toast}</b>
          {v.toastLine}
        </span>
      </p>
    </div>
  )
}

const PROBLEMS = [
  { id: "caja", Viz: CajaViz },
  { id: "reservas", Viz: ReservasViz },
  { id: "gastos", Viz: GastosViz, link: "finanzas" },
  { id: "web", Viz: WebViz },
] as const satisfies { id: string; Viz: () => ReactNode; link?: CaseSlug }[]

/** Entrada de un escenario: la pieza sube desde el borde, luego las notas y el trazo */
function panelIn(panel: Element) {
  const q = gsap.utils.selector(panel)
  return gsap
    .timeline({ defaults: { ease: EASE } })
    .fromTo(q(".pv"), { y: 56, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6 })
    .fromTo(q(".prob-text"), { y: 8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4 }, 0.1)
    .fromTo(q(".pv-pop"), { scale: 0.9, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.4, stagger: 0.12 }, 0.45)
    .fromTo(q(".ink-ring path"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut" }, 0.55)
}

export function Problems() {
  const { t, locale } = useI18n()
  const root = useRef<HTMLElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const [active, setActive] = useState(0)
  const firstRender = useRef(true)
  useHeadingIn(root, (q) => {
    const first = q(".prob-panel:not([hidden])")[0]
    const tl = panelIn(first).pause(0)
    ScrollTrigger.create({
      trigger: q(".prob-stage")[0],
      start: "top 75%",
      once: true,
      // Si ya se cambió de pestaña, el primero queda en su estado final
      onEnter: () => void (first.hidden ? tl.progress(1) : tl.play(0)),
    })
  })

  // Al cambiar de pestaña, el escenario nuevo entra igual que el primero
  useIsoLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    if (prefersReducedMotion()) return
    const panel = root.current?.querySelector(`#prob-panel-${PROBLEMS[active].id}`)
    if (!panel) return
    const tl = panelIn(panel)
    return () => void tl.kill()
  }, [active])

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = PROBLEMS.length
    const keys: Record<string, number> = {
      ArrowRight: (i + 1) % n,
      ArrowDown: (i + 1) % n,
      ArrowLeft: (i - 1 + n) % n,
      ArrowUp: (i - 1 + n) % n,
      Home: 0,
      End: n - 1,
    }
    if (!(e.key in keys)) return
    e.preventDefault()
    setActive(keys[e.key])
    tabs.current[keys[e.key]]?.focus()
  }

  return (
    <section ref={root} id="problemas" data-chapter={t.problems.chapter} className="sec" aria-labelledby="prob-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">{t.problems.eyebrow}</p>
          <h2 id="prob-title" className="caption">
            {t.problems.title.startsWith("¿") && <span className="question">¿</span>}
            <Words text={t.problems.title.replace(/^¿|[?]$/g, "")} />
            <span className="question">?</span>
          </h2>
          <p className="lead">{t.problems.lead}</p>
        </div>

        <div className="probs">
          <div className="prob-list" role="tablist" aria-label={t.problems.tabs}>
            {PROBLEMS.map((p, i) => (
              <button
                key={p.id}
                ref={(el) => {
                  tabs.current[i] = el
                }}
                id={`prob-tab-${p.id}`}
                type="button"
                role="tab"
                className="prob-tab"
                aria-selected={i === active}
                aria-controls={`prob-panel-${p.id}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <b aria-hidden="true">{pad(i + 1)}</b>
                <span>
                  <span className="prob-tab-t">{t.problems[p.id].title}</span>
                  <span className="prob-tab-k">{t.problems[p.id].kind}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="prob-stage">
            {PROBLEMS.map((p, i) => (
              <div
                key={p.id}
                id={`prob-panel-${p.id}`}
                role="tabpanel"
                className="prob-panel"
                aria-labelledby={`prob-tab-${p.id}`}
                hidden={i !== active}
                tabIndex={0}
              >
                <div className="prob-viz" aria-hidden="true">
                  <p.Viz />
                </div>
                <div className="prob-text">
                  <p>{t.problems[p.id].text}</p>
                  {"link" in p ? (
                    <Link href={protoHref(locale, { case: p.link })} className="text-link">
                      {t.problems.gastos.link}
                    </Link>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------
 * Servicios
 * ------------------------------------------------------------------ */

/* Iconos elegidos por lo que hace cada servicio, en el orden del
 * diccionario: piezas que encajan, el mundo de la web, una conversación,
 * el celular, un flujo entre sistemas y un salvavidas para el soporte. */
const SERVICE_ICONS = [Boxes, Globe, MessagesSquare, Smartphone, Workflow, LifeBuoy]


export function Services() {
  const { t } = useI18n()
  const root = useRef<HTMLElement>(null)
  useHeadingIn(root, (q) => {
    const items = q(".service")
    gsap.set(items, { autoAlpha: 0, y: 16 })
    ScrollTrigger.batch(items, {
      start: "top 90%",
      once: true,
      onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.5, ease: EASE, stagger: 0.08 }),
    })
  })

  return (
    <section ref={root} id="servicios" data-chapter={t.services.chapter} className="sec" aria-labelledby="services-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">{t.services.eyebrow}</p>
          <h2 id="services-title" className="caption">
            <Words text={t.services.title} />
          </h2>
          <p className="lead">{t.services.lead}</p>
        </div>
        <ul className="services">
          {t.services.items.map(({ title, text }, i) => {
            const Icon = SERVICE_ICONS[i]
            return (
            <li key={title} className="service">
              <span className="service-ic" aria-hidden="true">
                <Icon strokeWidth={2} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------
 * Casos reales (cada uno abre su propia página)
 * ------------------------------------------------------------------ */

export function CaseFacts({ problem, solution, result }: { problem: string; solution?: string; result: string }) {
  const labels = useI18n().t.cases.facts
  return (
    <dl className="case-facts">
      <div>
        <dt>{labels.problem}</dt>
        <dd>{problem}</dd>
      </div>
      {solution ? (
        <div>
          <dt>{labels.solution}</dt>
          <dd>{solution}</dd>
        </div>
      ) : null}
      <div>
        <dt>{labels.result}</dt>
        <dd>{result}</dd>
      </div>
    </dl>
  )
}

/** Lo que hace cada sistema en un gesto: entra algo y queda registrado. */
const Gesture = ({ ask, ok }: { ask: string; ok: string }) => (
  <span className="job-viz" aria-hidden="true">
    <span className="job-ask">{ask}</span>
    <span className="job-ok">
      <Check strokeWidth={3} />
      {ok}
    </span>
  </span>
)

export function Cases() {
  const { t, locale } = useI18n()
  const root = useRef<HTMLElement>(null)
  useHeadingIn(root, (q) => {
    q(".job").forEach((job) => {
      const ask = job.querySelector(".job-ask")
      const ok = job.querySelector(".job-ok")
      const tl = gsap
        .timeline({ paused: true, defaults: { ease: EASE } })
        .from(ask, { autoAlpha: 0, x: 24, duration: 0.45 }, 0.1)
        .from(ok, { autoAlpha: 0, x: -16, duration: 0.45 }, 0.75)
        .from(ok && ok.querySelector("svg"), { scale: 0, rotation: -45, duration: 0.4, ease: "back.out(2.5)" }, 0.95)
      playOnView(job, tl, "top 82%")
    })
  })
  const items = t.cases.items
  const portal = items.supermoto.scenes.escaneo.viz
  const bot = items["el-restaurador"].scenes.bot.viz
  const chat = items.finanzas.scenes.chat.viz
  const rows: { slug: CaseSlug; kind: string; ask: string; ok: string }[] = [
    { slug: "supermoto", kind: items.supermoto.kind, ask: portal.scanLine, ok: portal.phone },
    { slug: "finanzas", kind: items.finanzas.kind, ask: chat.message, ok: chat.ok },
    { slug: "el-restaurador", kind: items["el-restaurador"].kind, ask: bot.message, ok: bot.ok },
  ]

  return (
    <section ref={root} id="casos" data-chapter={t.cases.chapter} className="sec" aria-labelledby="cases-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">{t.cases.eyebrow}</p>
          <h2 id="cases-title" className="caption">
            <Words text={t.cases.title} />
          </h2>
          <p className="lead">{t.cases.lead}</p>
        </div>

        <ul className="jobs">
          {rows.map(({ slug, kind, ask, ok }) => (
            <li key={slug} className="job">
              <Link href={protoHref(locale, { case: slug })} className="job-row">
                <div className="job-id">
                  <h3>{items[slug].title}</h3>
                  <span className="case-kind">{kind}</span>
                </div>
                <span className="job-text">{t.cases.brief[slug]}</span>
                <Gesture ask={ask} ok={ok} />
                <span className="job-go">
                  <span className="sr-only">{t.cases.cta}</span>
                  <ArrowRight aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------
 * Cómo trabajamos
 * ------------------------------------------------------------------ */

/* En el orden de los pasos del diccionario */
const STEP_ICONS = [MessagesSquare, PenTool, Code, ShieldCheck, Rocket]

export function Process() {
  const { t } = useI18n()
  const root = useRef<HTMLElement>(null)
  useHeadingIn(root, (q) => {
    // La barra se llena con el scroll y cada paso se enciende al alcanzarlo
    const rail = q(".rail")[0]
    const fill = q(".rail-track i")[0]
    const steps = q(".step")
    const desktop = window.matchMedia("(min-width: 64rem)").matches
    gsap.set(fill, desktop ? { scaleX: 0, scaleY: 1 } : { scaleY: 0, scaleX: 1 })
    steps.forEach((s) => s.classList.add("off"))
    ScrollTrigger.create({
      trigger: rail,
      start: "top 70%",
      end: desktop ? "top 30%" : "bottom 60%",
      scrub: 0.4,
      animation: gsap.to(fill, desktop ? { scaleX: 1, ease: "none" } : { scaleY: 1, ease: "none" }),
      onUpdate: (self) => {
        steps.forEach((s, i) => s.classList.toggle("off", self.progress < i / (steps.length - 1) - 0.001))
      },
    })
  })

  return (
    <section ref={root} id="proceso" data-chapter={t.process.chapter} className="sec" aria-labelledby="process-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">{t.process.eyebrow}</p>
          <h2 id="process-title" className="caption">
            <Words text={t.process.title} />
          </h2>
        </div>
        <div className="rail">
          <span className="rail-track" aria-hidden="true">
            <i />
          </span>
          <ol className="rail-list">
            {t.process.items.map(({ title, text }, i) => {
              const Icon = STEP_ICONS[i]
              return (
              <li key={title} className="step">
                <span className="step-ic" aria-hidden="true">
                  <Icon strokeWidth={2} />
                </span>
                <div>
                  <span className="step-n">{fill(t.process.step, { n: i + 1 })}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------
 * Contacto
 * ------------------------------------------------------------------ */

export function Closing() {
  const { t, locale } = useI18n()
  const c = t.contact
  const home = protoHref(locale)
  // Las secciones de la home; desde un caso, el enlace vuelve a la home
  const sections = [
    { id: "inicio", label: t.hero.chapter },
    { id: "problemas", label: t.problems.chapter },
    { id: "servicios", label: t.services.chapter },
    { id: "casos", label: t.cases.chapter },
    { id: "webs", label: t.webs.chapter },
    { id: "proceso", label: t.process.chapter },
    { id: "resenas", label: t.reviews.chapter },
  ]
  const root = useRef<HTMLElement>(null)
  useHeadingIn(root, (q) => {
    const stamp = q(".stamp")[0]
    gsap.set(stamp, { autoAlpha: 0, scale: 1.25, rotation: -8 })
    gsap.set(q(".channel"), { autoAlpha: 0, y: 12 })
    ScrollTrigger.create({
      trigger: stamp,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap
          .timeline({ defaults: { ease: EASE } })
          .to(stamp, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.5 })
          .to(q(".channel"), { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.06 }, 0.4)
      },
    })
  })

  // Ubicación va al final: si queda sola en su fila, ocupa el ancho completo
  const channels = [
    { Icon: Mail, label: c.email, value: site.email, href: `mailto:${site.email}` },
    { Icon: Phone, label: c.phone, value: site.phone.display, href: `tel:${site.phone.e164}` },
    { Icon: Instagram, label: "Instagram", value: site.instagram.handle, href: site.instagram.url, external: true },
    { Icon: TikTokIcon, label: "TikTok", value: site.tiktok.handle, href: site.tiktok.url, external: true },
    { Icon: MapPin, label: c.location, value: `${site.address.locality}, ${site.address.region}, ${c.country}` },
  ]

  return (
    <section ref={root} id="contacto" data-chapter={c.chapter} className="sec closing" aria-labelledby="contact-title">
      <div className="wrap">
        <span className="stamp" aria-hidden="true">
          {c.stamp}
        </span>
        <h2 id="contact-title" className="caption">
          <Words text={c.title} />
        </h2>
        <p className="lead">{c.lead}</p>
        <div className="closing-ctas">
          <a href={whatsappUrl(t.common.waMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
            <WhatsAppIcon size={18} strokeWidth={2} />
            {c.wa}
            <span className="sr-only"> {t.common.newTab}</span>
          </a>
          <a href={`mailto:${site.email}`} className="btn btn-line">
            <Mail strokeWidth={2} />
            {c.mail}
          </a>
        </div>

        <ul className="channels">
          {channels.map(({ Icon, label, value, href, external }) => (
            <li key={label} className="channel">
              <p className="channel-k">
                <Icon strokeWidth={2} aria-hidden="true" />
                {label}
              </p>
              {href ? (
                <a className="channel-v" href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {value}
                  {external ? <span className="sr-only"> {t.common.newTab}</span> : null}
                </a>
              ) : (
                <span className="channel-v">{value}</span>
              )}
            </li>
          ))}
        </ul>

        {/* Quién construye: la pregunta que se hace quien está por contratar */}
        <aside className="founder" aria-labelledby="founder-title">
          <div>
            <h3 id="founder-title" className="founder-title">
              {c.founder.title}
            </h3>
            <p className="founder-lead">{c.founder.lead}</p>
          </div>
          <Link href={protoHref(locale, "profile")} className="btn btn-line founder-cta">
            {c.founder.cta}
            <ArrowRight strokeWidth={2} aria-hidden="true" />
          </Link>
        </aside>

        <nav className="sections-nav" aria-label={c.sections}>
          <ul>
            {sections.map(({ id, label }, i) => (
              <li key={id}>
                <Link href={`${home}#${id}`}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}

export function Foot() {
  const { t, locale } = useI18n()
  const pathname = usePathname()
  const profileHref = protoHref(locale, "profile")
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <span>
          {t.foot.line}
          {" · "}
          <Link href={profileHref} aria-current={pathname === profileHref ? "page" : undefined}>
            {t.profile.footLink}
          </Link>
        </span>
        <nav aria-label={t.foot.nav}>
          <Link href={protoHref(locale, "privacy")}>{t.foot.privacy}</Link>
          <Link href={protoHref(locale, "terms")}>{t.foot.terms}</Link>
        </nav>
      </div>
    </footer>
  )
}
