"use client"

import { Check, Copy, FileDown, Github, Linkedin } from "lucide-react"
import { type ReactNode, useEffect, useRef, useState } from "react"
import { profile } from "@/content/profile"
import { BackLink } from "./back-link"
import { useI18n } from "./i18n"
import { EASE, gsap, prefersReducedMotion, useIsoLayoutEffect } from "./motion"
import { useOpenSheet } from "./profile-sheet"
import { protoHref } from "./routes"

/*
 * Portafolio de /[lang]/oscarmoran. Comparte colores y fuentes con el
 * sitio, pero no sus piezas: sin rejilla, pegatinas ni sombras duras.
 * Lo propio es la regla de años (portada y experiencia), el carrusel de
 * proyectos (profile-projects.tsx) y la ficha en modal (profile-sheet.tsx).
 */

/* ------------------------------------------------------------------
 * Portada: nombre, una frase, dos acciones y la regla de años
 * ------------------------------------------------------------------ */

export function ProfileHero() {
  const root = useRef<HTMLElement>(null)
  const { t, locale } = useI18n()
  const h = t.profile.hero

  // Una sola entrada al cargar: el texto sube y la regla se traza
  useIsoLayoutEffect(() => {
    const el = root.current
    if (!el) return
    // Desde aquí GSAP manda; antes, el CSS los tiene ocultos (portfolio.css)
    el.dataset.ready = "true"
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el)
      const vertical = !window.matchMedia("(min-width: 56rem)").matches
      gsap
        .timeline({ delay: 0.1, defaults: { ease: EASE } })
        .from(q("[data-in]"), { autoAlpha: 0, y: 10, duration: 0.5, stagger: 0.06 })
        .from(q(".pf-ruler-line"), { [vertical ? "scaleY" : "scaleX"]: 0, duration: 0.7, ease: "power2.inOut" }, 0.3)
        .from(q(".pf-ruler li"), { autoAlpha: 0, y: 6, duration: 0.35, stagger: 0.06 }, 0.5)
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="inicio" data-chapter={h.chapter} className="pf-hero" aria-labelledby="hero-title">
      <div className="wrap">
        <BackLink fallback={protoHref(locale)} className="text-link pf-back" data-in />
        <p className="pf-role" data-in>
          {h.role}
        </p>
        <h1 id="hero-title" className="pf-name" data-in>
          {profile.name}
        </h1>
        <svg className="dev-loop" viewBox="0 0 300 176" aria-hidden="true" fill="none">
          <rect x="12" y="8" width="244" height="152" rx="19" fill="var(--surface)" stroke="currentColor" strokeWidth="3" />
          {[34,49,64].map(x => <circle key={x} cx={x} cy="28" r="4" fill="currentColor" />)}
          <path d="M13 45H255" stroke="currentColor" strokeWidth="2"/>
          <g strokeWidth="8" strokeLinecap="round">
            <path d="M37 69h60M56 94h90M56 118h46" stroke="var(--signal)" />
            <path className="code-run" d="M114 69h78M163 94h44M120 118h50" stroke="currentColor" />
          </g>
          <g className="code-tag">
            <rect x="192" y="97" width="99" height="67" rx="18" fill="var(--signal)" />
            <path d="m222 119-12 11 12 11m39-22 12 11-12 11m-13-28-13 34" stroke="var(--on-signal)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
        </svg>
        <p className="pf-lead" data-in>
          {h.lead}
        </p>
        <div className="pf-actions" data-in>
          <a href="#contacto" className="btn pf-primary">
            {h.cta}
          </a>
          <a href="#proyectos" className="btn btn-line">
            {h.projects}
          </a>
        </div>

        <div className="pf-ruler-wrap">
          <span className="pf-ruler-line" aria-hidden="true" />
          <ol className="pf-ruler" aria-label={h.ruler}>
            {h.steps.map(([year, text]) => (
              <li key={text}>
                <span className="pf-year">{year}</span>
                {text}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------
 * Libro de registros: encabezado a un lado, filas fecha | contenido
 * ------------------------------------------------------------------ */

function Ledger({ id, chapter, title, lead, children }: { id: string; chapter: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} data-chapter={chapter} className="pf-sec pf-ledger" aria-labelledby={`${id}-title`}>
      <div className="wrap pf-ledger-in">
        <header className="pf-ledger-head">
          <h2 id={`${id}-title`} className="pf-h2">
            {title}
          </h2>
          {lead ? <p className="pf-sub">{lead}</p> : null}
        </header>
        <div>{children}</div>
      </div>
    </section>
  )
}

export function ProfileJobs() {
  const { t } = useI18n()
  const j = t.profile.jobs
  const openSheet = useOpenSheet()

  return (
    <Ledger id="experiencia" chapter={j.chapter} title={j.title} lead={j.lead}>
      <ol className="pf-rows">
        {j.items.map((job) => (
          <li key={job.role} className="pf-row">
            <p className="pf-when">
              <span>{job.dates}</span>
              <span>{job.place}</span>
            </p>
            <div>
              <h3 className="pf-h3">{job.role}</h3>
              <p className="pf-org">{job.org}</p>
              <ul className="pf-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="pf-stack">
                <span className="sr-only">{j.stack}: </span>
                {job.stack.join(" · ")}
              </p>
              {job.sheet ? (
                <button type="button" className="pj-action" aria-haspopup="dialog" onClick={() => openSheet(job.sheet)}>
                  {j.sheet}
                </button>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </Ledger>
  )
}

export function ProfileSkills() {
  const { t } = useI18n()
  const s = t.profile.skills
  return (
    <Ledger id="habilidades" chapter={s.chapter} title={s.title}>
      <dl className="pf-rows">
        {s.groups.map(({ title, items }) => (
          <div key={title} className="pf-row">
            <dt className="pf-when pf-when-label">{title}</dt>
            <dd className="pf-list">{items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </Ledger>
  )
}

export function ProfileEducation() {
  const { t } = useI18n()
  const e = t.profile.education
  return (
    <Ledger id="formacion" chapter={e.chapter} title={e.title}>
      <ol className="pf-rows">
        {e.items.map((item) => (
          <li key={item.title} className="pf-row">
            <p className="pf-when">
              <span>{item.dates}</span>
            </p>
            <div>
              <h3 className="pf-h3">
                {item.title}
                {item.note ? <span className="pf-note"> ({item.note})</span> : null}
              </h3>
              <p className="pf-org">{item.org}</p>
              <p className="pf-text">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <dl className="pf-rows">
        <div className="pf-row">
          <dt className="pf-when pf-when-label">{e.languages}</dt>
          <dd className="pf-list">{e.languageList.map(([name, level]) => `${name}, ${level}`).join(" · ")}</dd>
        </div>
      </dl>
    </Ledger>
  )
}

/* ------------------------------------------------------------------
 * Contacto: el correo es el foco, con un botón para copiarlo
 * ------------------------------------------------------------------ */

type CopyState = "idle" | "copied" | "failed"

export function ProfileContact() {
  const { t } = useI18n()
  const c = t.profile.contact
  const [state, setState] = useState<CopyState>("idle")
  const reset = useRef(0)

  useEffect(() => () => window.clearTimeout(reset.current), [])

  async function copy() {
    window.clearTimeout(reset.current)
    try {
      await navigator.clipboard.writeText(profile.email)
      setState("copied")
      reset.current = window.setTimeout(() => setState("idle"), 2000)
    } catch {
      setState("failed")
    }
  }

  const links = [
    { Icon: Github, label: "GitHub", value: profile.github.handle, href: profile.github.url },
    { Icon: Linkedin, label: "LinkedIn", value: profile.linkedin.handle, href: profile.linkedin.url },
  ]

  return (
    <section id="contacto" data-chapter={c.chapter} className="pf-sec pf-contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="pf-h2">
          {c.title}
        </h2>
        <p className="pf-sub">{c.lead}</p>
        <div className="pf-mail">
          <a className="pf-mail-link" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <button type="button" className="btn btn-line btn-sm" onClick={copy}>
            {state === "copied" ? <Check strokeWidth={1.5} aria-hidden="true" /> : <Copy strokeWidth={1.5} aria-hidden="true" />}
            {state === "copied" ? c.copied : c.copy}
          </button>
        </div>
        {/* El éxito se anuncia; el fallo, además, se ve */}
        <p role="status" className={state === "failed" ? "pf-copy-failed" : "sr-only"}>
          {state === "copied" ? c.copiedStatus : state === "failed" ? c.copyFailed : ""}
        </p>
        <ul className="pf-links">
          {links.map(({ Icon, label, value, href }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <Icon strokeWidth={1.5} aria-hidden="true" />
                {label}
                <span className="pf-handle">{value}</span>
                <span className="sr-only"> {t.common.newTab}</span>
              </a>
            </li>
          ))}
          {profile.cv ? (
            <li>
              <a href={profile.cv} download>
                <FileDown strokeWidth={1.5} aria-hidden="true" />
                {c.cv}
              </a>
            </li>
          ) : null}
        </ul>
      </div>
    </section>
  )
}
