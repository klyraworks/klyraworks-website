import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ProfileContact, ProfileEducation, ProfileHero, ProfileJobs, ProfileSkills } from "@/components/proto/profile"
import { ProfileProjects } from "@/components/proto/profile-projects"
import { ProjectSheet } from "@/components/proto/profile-sheet"
import { protoHref } from "@/components/proto/routes"
import { Foot } from "@/components/proto/sections"
import { JsonLd } from "@/components/seo/json-ld"
import { profile } from "@/content/profile"
import { protoDicts } from "@/content/proto"
import { defaultLocale, htmlLang, isLocale, locales } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n/get-dictionary"
import { personJsonLd } from "@/lib/seo/json-ld"
import { buildPageMetadata } from "@/lib/seo/metadata"
import "./portfolio.css"

// Solo /es y /en se prerenderizan; cualquier otro valor da 404.
export const dynamicParams = false

type PageProps = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const p = protoDicts[lang].profile
  const base = buildPageMetadata({
    lang,
    dict: await getDictionary(lang),
    absoluteTitle: p.metaTitle,
    description: p.metaDescription,
  })
  // canonical + hreflang (es-EC, en, x-default → ES), como las demás páginas
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [htmlLang[l], protoHref(l, "profile")]))
  languages["x-default"] = protoHref(defaultLocale, "profile")
  return {
    ...base,
    alternates: { canonical: protoHref(lang, "profile"), languages },
    openGraph: { ...base.openGraph, type: "profile", url: protoHref(lang, "profile") },
  }
}

/**
 * Portafolio personal dentro del sitio del estudio. Orden de un CV:
 * quién es, qué ha hecho, dónde, con qué, dónde estudió y el contacto.
 * Los casos que ya cuenta la home solo se enlazan desde el carrusel.
 */
export default async function ProfilePage({ params }: PageProps) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const p = protoDicts[lang].profile

  return (
    <>
      <main id="contenido" tabIndex={-1} className="pf">
        <ProjectSheet>
          <ProfileHero />
          <ProfileProjects />
          <ProfileJobs />
          <ProfileSkills />
          <ProfileEducation />
          <ProfileContact />
        </ProjectSheet>
        <JsonLd
          data={personJsonLd({
            lang,
            url: protoHref(lang, "profile"),
            name: profile.name,
            jobTitle: p.jobTitle,
            description: p.metaDescription,
            sameAs: [profile.github.url, profile.linkedin.url],
          })}
        />
      </main>
      <Foot />
    </>
  )
}
