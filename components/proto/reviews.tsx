"use client"

import { ArrowUpRight, PenLine } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { type Reviews as Data, reviewLinks, reviewsSnapshot } from "@/content/reviews"
import { fill, formatNumber } from "./format"
import { useI18n } from "./i18n"
import { countTo, EASE, gsap, ScrollTrigger, useHeadingIn } from "./motion"
import { Words } from "./words"

const STAR = "M12 1.8 15.1 8.4 22.3 9.3 17 14.3 18.4 21.4 12 17.9 5.6 21.4 7 14.3 1.7 9.3 8.9 8.4Z"

/** Estrellas de la calificación: el relleno llega hasta la nota exacta. */
function Stars({ value, label }: { value: number; label: string }) {
  return (
    <span className="stars" role="img" aria-label={label}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden="true">
          <path className="star-off" d={STAR} />
          <path className="star-on" d={STAR} style={{ clipPath: `inset(0 ${100 - Math.min(1, Math.max(0, value - i)) * 100}% 0 0)` }} />
        </svg>
      ))}
    </span>
  )
}

/**
 * Reseñas de Google. Empieza con la copia guardada y, al acercarse la
 * sección, la cambia por las reseñas en vivo de /api/reviews. Si la
 * consulta falla, la copia se queda: nunca hay un hueco ni un error a la vista.
 */
export function Reviews() {
  const { t, lang } = useI18n()
  const r = t.reviews
  const [data, setData] = useState<Data>(reviewsSnapshot)
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const abort = new AbortController()
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        fetch("/api/reviews", { signal: abort.signal })
          .then((res) => (res.status === 200 ? (res.json() as Promise<Data>) : null))
          .then((live) => live && setData(live))
          .catch(() => {})
      },
      { rootMargin: "800px" },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      abort.abort()
    }
  }, [])

  useHeadingIn(root, (q) => {
    const stars = q(".score .star-on")
    gsap.set(stars, { scale: 0, rotation: -40, transformOrigin: "50% 50%" })
    gsap.set(q(".note"), { autoAlpha: 0, y: 48, rotation: 5 })
    ScrollTrigger.create({
      trigger: q(".reviews-grid")[0],
      start: "top 75%",
      once: true,
      onEnter: () => {
        const n = q(".score-n")[0]
        countTo(n, Number(n.dataset.value), { decimals: 1 })
        // Las estrellas se estampan una a una mientras sube la nota
        gsap.to(stars, { scale: 1, rotation: 0, duration: 0.45, ease: "back.out(2.2)", stagger: 0.12, delay: 0.15 })
        gsap.to(q(".note"), { autoAlpha: 1, y: 0, rotation: 0, duration: 0.7, ease: EASE, stagger: 0.12, delay: 0.3, clearProps: "transform" })
      },
    })
  })

  const stars = (value: number) => fill(r.stars, { n: formatNumber(value, value % 1 ? 1 : 0, lang) })

  return (
    <section ref={root} id="resenas" data-chapter={r.chapter} className="sec reviews" aria-labelledby="reviews-title">
      <div className="wrap reviews-grid">
        <div>
          <p className="eyebrow">{r.eyebrow}</p>
          <h2 id="reviews-title" className="caption">
            <Words text={r.title} />
          </h2>
          {data.total > 0 && (
            <div className="score">
              {/* key: el conteo cambia el texto por fuera de React; con otra nota, el nodo se rehace */}
              <span key={data.rating} className="score-n" data-value={data.rating}>
                {formatNumber(data.rating, 1, lang)}
              </span>
              <div>
                <Stars value={data.rating} label={stars(data.rating)} />
                <p>{fill(data.total === 1 ? r.one : r.many, { n: data.total })}</p>
              </div>
            </div>
          )}
          <div className="reviews-ctas">
            <a className="btn btn-accent" href={reviewLinks.write} target="_blank" rel="noopener noreferrer">
              <PenLine aria-hidden="true" />
              {r.write}
              <span className="sr-only"> {t.common.newTab}</span>
            </a>
            <a className="btn btn-line" href={reviewLinks.read} target="_blank" rel="noopener noreferrer">
              {r.read}
              <ArrowUpRight aria-hidden="true" />
              <span className="sr-only"> {t.common.newTab}</span>
            </a>
          </div>
          <p className="reviews-hint">{r.hint}</p>
        </div>

        {data.items.length > 0 ? (
          <ul className="notes" data-count={data.items.length}>
            {data.items.map((item) => (
              <li key={`${item.author}${item.date}`}>
                <figure className="note">
                  <Stars value={item.rating} label={stars(item.rating)} />
                  <blockquote lang={item.lang}>{item.text}</blockquote>
                  <figcaption>
                    <b>{item.author}</b>
                    <span>
                      Google Maps ·{" "}
                      <time dateTime={item.date}>
                        {new Date(item.date).toLocaleDateString(lang, { month: "long", year: "numeric", timeZone: "UTC" })}
                      </time>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <p className="notes-empty">{r.empty}</p>
        )}
      </div>
    </section>
  )
}
