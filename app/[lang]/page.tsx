import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Hero } from "@/components/proto/hero"
import { Cases, Closing, Foot, Problems, Process, Services } from "@/components/proto/sections"
import { Reviews } from "@/components/proto/reviews"
import { Showcase } from "@/components/proto/showcase"
import { JsonLd } from "@/components/seo/json-ld"
import { isLocale } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n/get-dictionary"
import { professionalServiceJsonLd } from "@/lib/seo/json-ld"
import { buildPageMetadata } from "@/lib/seo/metadata"

// Solo /es y /en se prerenderizan; cualquier otro valor da 404.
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

/**
 * Home con el lenguaje de los vídeos de Klyra Works.
 * Orden: el problema primero, luego lo que hacemos, la prueba (casos con
 * su propia página y sitios publicados), cómo trabajamos, lo que dicen
 * los clientes y el contacto.
 */
export default async function Home({ params }: PageProps) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = await getDictionary(lang)

  return (
    <>
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Problems />
        <Services />
        <Cases />
        <Showcase />
        <Process />
        <Reviews />
        <Closing />
        <JsonLd data={professionalServiceJsonLd(lang, dict)} />
      </main>
      <Foot />
    </>
  )
}
