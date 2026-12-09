/**
 * Inserta datos estructurados. Se escapa "<" para que ningún texto pueda
 * cerrar el <script> (p. ej. "</script>") e inyectar HTML.
 */
export function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c")
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
