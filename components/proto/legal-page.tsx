import type { Metadata } from "next"
import type { LegalDocument } from "@/components/legal/legal-page"
import { privacyDoc } from "@/content/legal/en/privacy"
import { termsDoc } from "@/content/legal/en/terms"
import { privacidadDoc } from "@/content/legal/es/privacidad"
import { terminosDoc } from "@/content/legal/es/terminos"
import { protoDicts } from "@/content/proto"
import { htmlLang, type Locale } from "@/lib/i18n/config"
import { type LegalDoc, LegalView } from "./legal"
import { protoHref } from "./routes"
import { Foot } from "./sections"

/* Mismos textos que /es|/en/privacidad y /terminos; solo cambia el enlace
 * cruzado entre los dos documentos, para no salir del prototipo. */
const DOCS: Record<LegalDoc, Record<Locale, (otherHref: string) => LegalDocument>> = {
  privacy: { es: privacidadDoc, en: privacyDoc },
  terms: { es: terminosDoc, en: termsDoc },
}

const OTHER: Record<LegalDoc, LegalDoc> = { privacy: "terms", terms: "privacy" }

export function legalMetadata(doc: LegalDoc, locale: Locale): Metadata {
  const { title, description } = protoDicts[locale].legal[doc]
  return { title, description }
}

export function ProtoLegalPage({ doc, locale }: { doc: LegalDoc; locale: Locale }) {
  const { headline, description } = protoDicts[locale].legal[doc]
  const { updated, sections } = DOCS[doc][locale](protoHref(locale, OTHER[doc]))
  // La fecha se formatea aquí: la vista es un componente de cliente
  const updatedLabel = new Intl.DateTimeFormat(htmlLang[locale], { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${updated}T00:00:00Z`),
  )

  return (
    <>
      <main id="contenido" tabIndex={-1}>
        <LegalView
          current={doc}
          headline={headline}
          description={description}
          updated={updated}
          updatedLabel={updatedLabel}
          sections={sections}
        />
      </main>
      <Foot />
    </>
  )
}
