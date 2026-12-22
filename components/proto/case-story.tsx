"use client"

import { Bot, House, LayoutDashboard, type LucideIcon, RotateCcw, Send, Wallet } from "lucide-react"
import Link from "next/link"
import { BackLink } from "./back-link"
import { type CSSProperties, Fragment, useRef, useState } from "react"
import { CASE_SLUGS, type CaseSlug } from "./case-meta"
import { fill } from "./format"
import { useI18n } from "./i18n"
import { EASE, captionHide, captionIn, gsap, prefersReducedMotion, ScrollTrigger, useHeadingIn, useIsoLayoutEffect } from "./motion"
import { protoHref } from "./routes"
import { type Scene, type SceneText, SUPERMOTO, TALLER, TallerCase } from "./scenes"
import { FINANZAS } from "./scenes-finanzas"
import { CaseFacts } from "./sections"
import { Words } from "./words"

const SCENES: Record<CaseSlug, Scene[]> = { supermoto: SUPERMOTO, finanzas: FINANZAS, "el-restaurador": TALLER }
const FLOW_ICONS: Record<CaseSlug, LucideIcon[]> = {
  supermoto: [Send, Bot, LayoutDashboard],
  "el-restaurador": [Send, Bot, LayoutDashboard],
  finanzas: [Send, Bot, Wallet],
}
const pad = (n: number) => String(n).padStart(2, "0")

type Player = { tl: gsap.core.Timeline; light: (k: number) => void }

/**
 * Página de un caso: se recorre con scroll normal. Cada escena es una
 * sección completa que reproduce su animación una vez al entrar en
 * pantalla; el índice fijo marca en qué parte vas.
 */
export function CaseStory({ slug }: { slug: CaseSlug }) {
  const { t, locale } = useI18n()
  const s = t.story
  const meta = t.cases.items[slug]
  const texts: Record<string, SceneText> = meta.scenes
  const scenes = SCENES[slug].map((scene) => ({ ...scene, ...texts[scene.id] }))
  const icons = FLOW_ICONS[slug]
  const other = CASE_SLUGS[(CASE_SLUGS.indexOf(slug) + 1) % CASE_SLUGS.length]

  const root = useRef<HTMLDivElement>(null)
  const index = useRef<HTMLElement>(null)
  const players = useRef<Player[]>([])
  const [current, setCurrent] = useState(0)

  useIsoLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const html = document.documentElement

    // El índice fijo también cuenta para que el foco y los anclajes no queden tapados
    const setPad = () => html.style.setProperty("--index-h", `${index.current?.offsetHeight ?? 0}px`)
    setPad()
    window.addEventListener("resize", setPad)

    const reduce = prefersReducedMotion()
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el) as (s: string) => HTMLElement[]
      const sections = q(".scene-sec")

      sections.forEach((sec, i) => {
        ScrollTrigger.create({
          trigger: sec,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (self.isActive) setCurrent(i)
          },
        })
      })

      if (reduce) return

      // Portada del caso
      const h1 = q(".case-hero h1")[0]
      captionHide(h1)
      gsap.set(q(".case-hero [data-in]"), { autoAlpha: 0, y: 12 })
      gsap.set(q(".flow-node"), { autoAlpha: 0, scale: 0.8 })
      gsap.set(q(".flow-arrow .dw"), { strokeDashoffset: 1 })
      const intro = gsap.timeline({ delay: 0.1, defaults: { ease: EASE } })
      captionIn(h1, 0, intro)
      intro
        .to(q(".case-hero [data-in]"), { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.07 }, 0.35)
        .to(q(".flow-node"), { autoAlpha: 1, scale: 1, duration: 0.45, stagger: 0.35 }, 0.3)
        .to(q(".flow-arrow .dw"), { strokeDashoffset: 0, duration: 0.3, stagger: 0.35 }, 0.6)

      // Escenas: cada una se reproduce una vez al entrar
      sections.forEach((sec, i) => {
        const viz = sec.querySelector<HTMLElement>(".viz")
        const h2 = sec.querySelector("h2")
        const items = sec.querySelectorAll(".scene-steps li")
        if (!viz || !h2) return
        const tl = scenes[i].build(viz)
        const light = (k: number) => items.forEach((li, j) => li.classList.toggle("on", j <= k))
        Object.entries(tl.labels).forEach(([label, time]) => {
          const m = /^s(\d+)$/.exec(label)
          if (m) tl.call(light, [Number(m[1])], time)
        })
        light(0)
        players.current[i] = { tl, light }
        captionHide(h2)
        ScrollTrigger.create({
          trigger: sec,
          start: "top 65%",
          once: true,
          onEnter: () => {
            captionIn(h2)
            tl.play(0)
          },
        })
      })
    }, el)

    return () => {
      ctx.revert()
      window.removeEventListener("resize", setPad)
      html.style.removeProperty("--index-h")
    }
  }, [slug])

  const replay = (i: number) => {
    const p = players.current[i]
    if (!p) return
    p.light(0)
    p.tl.play(0)
  }

  return (
    <div ref={root}>
      <section className="case-hero" data-chapter={meta.title} aria-labelledby="case-title">
        <div className="wrap">
          <BackLink fallback={`${protoHref(locale)}#casos`} data-in />
          <div className="case-hero-grid">
            <div>
              <p className="eyebrow" data-in>
                {fill(s.eyebrow, { kind: meta.kind })}
              </p>
              <h1 id="case-title" className="caption">
                <Words text={meta.headline} />
              </h1>
              <p className="lead" data-in>
                {meta.solution}
              </p>
              <div data-in>
                <CaseFacts problem={meta.problem} result={meta.result} />
              </div>
              <ul className="tech" aria-label={t.cases.tech} data-in>
                {meta.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="flow" role="img" aria-label={fill(s.flow, { steps: meta.flow.join(s.flowJoin) })}>
              {meta.flow.map((label, i) => {
                const Icon = icons[i]
                return (
                  <Fragment key={label}>
                    {i > 0 ? (
                      <svg className="flow-arrow" viewBox="0 0 40 20" aria-hidden="true">
                        <path
                          className="dw"
                          pathLength={1}
                          d="M2 10 H36 M28 3 L36 10 L28 17"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : null}
                    <div className="flow-node">
                      <span className={`flow-ic${i === 1 ? " on" : ""}`}>
                        <Icon strokeWidth={2} aria-hidden="true" />
                      </span>
                      {label}
                    </div>
                  </Fragment>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <nav ref={index} className="index" aria-label={s.index}>
        <div className="wrap">
          {/* En el celular este índice es el menú inferior: también lleva al inicio */}
          <Link href={protoHref(locale)} className="index-home">
            <House aria-hidden="true" />
            {t.hero.chapter}
          </Link>
          <ol style={{ "--n": scenes.length } as CSSProperties}>
            {scenes.map((sc, i) => (
              <li key={sc.id}>
                <a
                  href={`#escena-${sc.id}`}
                  aria-current={i === current ? "true" : undefined}
                  className={i < current ? "done" : undefined}
                >
                  <span className="index-label">
                    <b>{pad(i + 1)}</b>
                    <span>{sc.label}</span>
                  </span>
                  <span className="index-bar" aria-hidden="true">
                    <i />
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <p className="index-now" aria-hidden="true">
            {fill(s.now, { n: current + 1, total: scenes.length, label: scenes[current].label })}
          </p>
        </div>
      </nav>

      <TallerCase.Provider value={slug === "supermoto" ? slug : "el-restaurador"}>
        {scenes.map((sc, i) => (
          <section
            key={sc.id}
            id={`escena-${sc.id}`}
            className="scene-sec"
            data-chapter={fill(s.chapter, { n: i + 1, label: sc.label })}
            aria-labelledby={`escena-${sc.id}-t`}
          >
            <div className="wrap scene-grid">
              <header className="scene-head">
                <p className="eyebrow">
                  {fill(s.partOf, { n: i + 1, total: scenes.length })}
                  {sc.note ? ` · ${sc.note}` : ""}
                </p>
                <h2 id={`escena-${sc.id}-t`} className="caption">
                  <Words text={sc.title} />
                </h2>
                <p className="lead">{sc.sub}</p>
              </header>
              <ol className="scene-steps">
                {sc.steps.map((step, k) => (
                  <li key={step} className="on">
                    <b aria-hidden="true">{pad(k + 1)}</b>
                    {step}
                  </li>
                ))}
              </ol>
              <div className="scene-viz">
                <div className="viz" aria-hidden="true">
                  <sc.View />
                </div>
                <button type="button" className="replay" onClick={() => replay(i)}>
                  <RotateCcw aria-hidden="true" strokeWidth={2} />
                  {s.replay}
                  <span className="sr-only">{fill(s.replayPart, { n: i + 1 })}</span>
                </button>
              </div>
            </div>
          </section>
        ))}
      </TallerCase.Provider>

      <NextCase slug={other} />
    </div>
  )
}

function NextCase({ slug }: { slug: CaseSlug }) {
  const { t, locale } = useI18n()
  const c = t.cases.items[slug]
  const root = useRef<HTMLElement>(null)
  useHeadingIn(root)

  return (
    <section ref={root} className="sec" data-chapter={t.story.next} aria-labelledby="next-title">
      <div className="wrap next-case">
        <div>
          <p className="eyebrow">{fill(t.story.nextEyebrow, { kind: c.kind })}</p>
          <h2 id="next-title" className="caption">
            <Words text={c.headline} />
          </h2>
          <p className="lead" style={{ marginTop: "1rem", maxWidth: "40rem" }}>
            {c.problem}
          </p>
        </div>
        <Link href={protoHref(locale, { case: slug })} className="btn btn-accent">
          {t.story.nextCta}
          <span className="sr-only">: {c.title}</span>
        </Link>
      </div>
    </section>
  )
}
