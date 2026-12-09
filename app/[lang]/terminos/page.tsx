import { LegalPage } from "@/components/legal/legal-page"
import terminos from "@/content/legal/es/terminos"
import { getDictionary } from "@/lib/i18n/get-dictionary"
import { legalMetadata, resolveLegalLocale } from "@/lib/legal/route"

// Solo /es y /en; /en/terminos redirige a /en/terms.
export const dynamicParams = false

type PageProps = { params: Promise<{ lang: string }> }

export function generateMetadata({ params }: PageProps) {
  return legalMetadata(params, "terms")
}

export default async function Page({ params }: PageProps) {
  const lang = await resolveLegalLocale(params, "terms", "es")
  const dict = await getDictionary(lang)
  return <LegalPage lang={lang} page={dict.legal.terms} texts={dict.legal} document={terminos} />
}
