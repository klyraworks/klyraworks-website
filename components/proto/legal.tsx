"use client"

import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Fragment, useRef, useState } from "react"
import type { LegalSection } from "@/components/legal/legal-page"
import { useI18n } from "./i18n"
import { captionHide, captionIn, EASE, gsap, prefersReducedMotion, ScrollTrigger, useIsoLayoutEffect } from "./motion"
import { protoHref } from "./routes"
import { Words } from "./words"

export const LEGAL_DOCS = ["privacy", "terms"] as const

export type LegalDoc = (typeof LEGAL_DOCS)[number]

type Props = {
  current: LegalDoc
  headline: string
  description: string
  /** Fecha ISO y su versión legible, formateada en el servidor */
  updated: string
  updatedLabel: string
  sections: LegalSection[]
}

const pad = (n: number) => String(n).padStart(2, "0")

/**
 * Página legal del prototipo: lectura tranquila. El índice queda fijo en
 * escritorio y marca la sección que se está leyendo. Solo el título entra
 * animado; el texto está quieto desde el principio.
 */
export function LegalView({ current, headline, description, updated, updatedLabel, sections }: Props) {
  const { t, locale } = useI18n()
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(-1)

  useIsoLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el)
      q(".legal-sec").forEach((sec, i) => {
        ScrollTrigger.create({
          trigger: sec,
          start: "top 40%",
          end: "bottom 40%",
          onToggle: (self) => {
            if (self.isActive) setActive(i)
          },
        })
      })

      if (prefersReducedMotion()) return
      const h1 = q("h1")[0]
      captionHide(h1)
      gsap.set(q("[data-in]"), { autoAlpha: 0, y: 12 })
      const intro = gsap.timeline({ delay: 0.1, defaults: { ease: EASE } })
      captionIn(h1, 0, intro)
      intro.to(q("[data-in]"), { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06 }, 0.3)
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={root}>
      <header className="legal-head" data-chapter={t.legal[current].label}>
        <div className="wrap">
          <div className="legal-top" data-in>
            <Link href={protoHref(locale)} className="text-link">
              <ArrowLeft aria-hidden="true" strokeWidth={2} />
              {t.legal.back}
            </Link>
            <nav className="legal-docs" aria-label={t.legal.docs}>
              {LEGAL_DOCS.map((d) => (
                <Link key={d} href={protoHref(locale, d)} aria-current={d === current ? "page" : undefined}>
                  {t.legal[d].label}
                </Link>
              ))}
            </nav>
          </div>
          <h1 className="caption">
            <Words text={headline} />
          </h1>
          <p className="lead" data-in>
            {description}
          </p>
          <p className="legal-date" data-in>
            {t.legal.updated}: <time dateTime={updated}>{updatedLabel}</time>
          </p>
        </div>
      </header>

      <div className="wrap legal-body">
        <nav className="legal-toc" aria-labelledby="legal-toc-t">
          <h2 id="legal-toc-t">{t.legal.toc}</h2>
          <ol>
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={i === active ? "true" : undefined}>
                  <b aria-hidden="true">{pad(i + 1)}</b>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="legal-prose">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="legal-sec" data-chapter={s.title} aria-labelledby={`${s.id}-t`}>
              <h2 id={`${s.id}-t`}>
                <b aria-hidden="true">{pad(i + 1)}</b>
                {s.title}
              </h2>
              {/* El texto llega del servidor ya armado: como hijo único del
                  Fragment, React no le pide key */}
              <Fragment>{s.content}</Fragment>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
