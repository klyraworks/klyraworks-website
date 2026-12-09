import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CaseStudies } from "@/components/sections/case-studies"
import { Commitments } from "@/components/sections/commitments"
import { Contact } from "@/components/sections/contact"
import { Hero } from "@/components/sections/hero"
import { Process } from "@/components/sections/process"
import { Services } from "@/components/sections/services"
import { Stack } from "@/components/sections/stack"
import { isLocale } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n/get-dictionary"
import { buildPageMetadata } from "@/lib/seo/metadata"
import { professionalServiceJsonLd } from "@/lib/seo/json-ld"
import { JsonLd } from "@/components/seo/json-ld"

// Solo /es y /en se prerenderizan; cualquier otro valor da 404.
// Va en la página y no en el layout: en el layout lo heredaría [...rest]
// y el 404 saldría fuera de nuestro layout (sin <html lang>).
export const dynamicParams = false

type PageProps = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = await getDictionary(lang)
  return buildPageMetadata({
    lang,
    routeKey: "home",
    dict,
    absoluteTitle: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
  })
}

export default async function Home({ params }: PageProps) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = await getDictionary(lang)

  return (
    <main id="contenido" tabIndex={-1} className="outline-none">
      <Hero dict={dict} />
      <Services dict={dict.services} />
      <CaseStudies dict={dict.cases} />
      <Process dict={dict.process} />
      <Stack dict={dict.stack} />
      <Commitments dict={dict.commitments} />
      <Contact lang={lang} dict={dict} />
      <JsonLd data={professionalServiceJsonLd(lang, dict)} />
    </main>
  )
}
