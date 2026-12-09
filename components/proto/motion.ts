"use client"

import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { type RefObject, useEffect, useLayoutEffect } from "react"
import { formatNumber } from "./format"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export { gsap, ScrollTrigger }

/** Una sola curva de salida para todo el prototipo (equivale a --out en CSS). */
export const EASE = "power3.out"

/** useLayoutEffect en el cliente (evita el aviso en SSR). */
export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

/** Deja un rótulo listo para captionIn: palabras ocultas y resaltado sin pintar. */
export function captionHide(el: Element) {
  gsap.set(el.querySelectorAll(".w"), { autoAlpha: 0, yPercent: 40 })
  gsap.set(el.querySelectorAll("mark"), { backgroundSize: "0% 100%" })
}

/**
 * Entrada de un rótulo: las palabras suben una a una y el <mark> se pinta
 * de izquierda a derecha, como los subtítulos de los vídeos.
 */
export function captionIn(el: Element, at = 0, tl = gsap.timeline()) {
  const words = el.querySelectorAll(".w")
  const marks = el.querySelectorAll("mark")
  tl.fromTo(
    words,
    { yPercent: 40, autoAlpha: 0 },
    { yPercent: 0, autoAlpha: 1, duration: 0.5, ease: EASE, stagger: 0.05 },
    at,
  )
  if (marks.length) {
    tl.fromTo(
      marks,
      { backgroundSize: "0% 100%" },
      { backgroundSize: "100% 100%", duration: 0.4, ease: EASE, stagger: 0.1 },
      at + Math.min(words.length * 0.05, 0.3),
    )
  }
  return tl
}

/** Cifra que cuenta hasta su valor, con el formato de Ecuador (1.250). */
export function countTo(el: Element | null, to: number, opts: { prefix?: string; decimals?: number; duration?: number } = {}) {
  const box = { v: 0 }
  const digits = opts.decimals ?? 0
  // Formato del idioma de la página: 1.250,00 en español, 1,250.00 en inglés
  const fmt = (v: number) => `${opts.prefix ?? ""}${formatNumber(v, digits)}`
  return gsap.fromTo(
    box,
    { v: 0 },
    {
      v: to,
      duration: opts.duration ?? 1,
      ease: "power2.out",
      onStart: () => {
        if (el) el.textContent = fmt(0)
      },
      onUpdate: () => {
        if (el) el.textContent = fmt(box.v)
      },
    },
  )
}

/**
 * Reproduce una línea de tiempo una vez cuando su contenedor entra en
 * pantalla. Con movimiento reducido no se arma: queda el estado final.
 */
export function playOnView(trigger: Element, tl: gsap.core.Timeline, start = "top 75%") {
  return ScrollTrigger.create({ trigger, start, once: true, onEnter: () => void tl.play(0) })
}

type Query = (selector: string) => HTMLElement[]

/**
 * Los <h2> de una sección se escriben al entrar en pantalla, una sola vez.
 * `extra` arma el resto de animaciones de la sección en el mismo contexto.
 */
export function useHeadingIn(root: RefObject<HTMLElement | null>, extra?: (q: Query) => void) {
  useIsoLayoutEffect(() => {
    const el = root.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el) as Query
      q("h2").forEach((h) => {
        captionHide(h)
        ScrollTrigger.create({ trigger: h, start: "top 85%", once: true, onEnter: () => void captionIn(h) })
      })
      extra?.(q)
    }, el)
    return () => ctx.revert()
    // Se arma una vez por montaje: root y extra no cambian entre renders.
  }, [])
}
