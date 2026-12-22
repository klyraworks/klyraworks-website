/**
 * Casos del prototipo. El slug es el mismo en todos los idiomas; los
 * textos (que salen del diccionario del sitio actual) están en content/proto.
 * Módulo sin "use client": la página (servidor) lo usa en generateStaticParams.
 */
export const CASE_SLUGS = ["supermoto", "finanzas", "el-restaurador"] as const

export type CaseSlug = (typeof CASE_SLUGS)[number]

export function isCaseSlug(slug: string): slug is CaseSlug {
  return (CASE_SLUGS as readonly string[]).includes(slug)
}
