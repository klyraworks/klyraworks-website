import { Fragment } from "react"

/**
 * Rótulo al estilo de los subtítulos de los vídeos: cada palabra en un
 * <span class="w"> (para animarlas una a una) y lo marcado con **…**
 * dentro de un <mark> crema. "Un **panel** para el dueño".
 */
export function Words({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/).filter(Boolean)

  return (
    <>
      {parts.map((part, i) => {
        const marked = part.startsWith("**")
        const words = (marked ? part.slice(2, -2) : part).split(/\s+/).filter(Boolean)
        const leading = !marked && /^\s/.test(part) && i > 0
        const trailing = !marked && /\s$/.test(part) && i < parts.length - 1
        const spans = words.map((word, k) => (
          <Fragment key={k}>
            {k > 0 ? " " : null}
            <span className="w">{word}</span>
          </Fragment>
        ))
        return (
          <Fragment key={i}>
            {leading ? " " : null}
            {marked ? <mark>{spans}</mark> : spans}
            {trailing ? " " : null}
          </Fragment>
        )
      })}
    </>
  )
}

/** Texto plano del rótulo (para aria-label o metadatos). */
export function plain(text: string) {
  return text.replace(/\*\*/g, "")
}
