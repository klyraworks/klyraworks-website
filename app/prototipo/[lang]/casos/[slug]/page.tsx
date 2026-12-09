import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CASE_SLUGS, isCaseSlug } from "@/components/proto/case-meta"
import { CaseStory } from "@/components/proto/case-story"
import { fill } from "@/components/proto/format"
import { Closing, Foot } from "@/components/proto/sections"
import { protoDicts } from "@/content/proto"
import { isLocale } from "@/lib/i18n/config"

type Props = { params: Promise<{ lang: string; slug: string }> }

/* En inglés la ruta es /cases/…: el proxy la reescribe a esta carpeta. */
export const dynamicParams = false

export function generateStaticParams() {
  return CASE_SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params
  if (!isLocale(lang) || !isCaseSlug(slug)) return {}
  const t = protoDicts[lang]
  const c = t.cases.items[slug]
  return { title: fill(t.story.metaTitle, { title: c.title }), description: c.result }
}

/** Página de un caso: misma estructura que la home, con scroll libre. */
export default async function CasoPage({ params }: Props) {
  const { slug } = await params
  if (!isCaseSlug(slug)) notFound()

  return (
    <>
      <main id="contenido" tabIndex={-1}>
        <CaseStory slug={slug} />
        <Closing />
      </main>
      <Foot />
    </>
  )
}
