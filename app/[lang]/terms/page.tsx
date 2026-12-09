import { LegalPage } from "@/components/legal/legal-page"
import terms from "@/content/legal/en/terms"
import { getDictionary } from "@/lib/i18n/get-dictionary"
import { legalMetadata, resolveLegalLocale } from "@/lib/legal/route"

// Solo /es y /en; /es/terms redirige a /es/terminos.
export const dynamicParams = false

type PageProps = { params: Promise<{ lang: string }> }

export function generateMetadata({ params }: PageProps) {
  return legalMetadata(params, "terms")
}

export default async function Page({ params }: PageProps) {
  const lang = await resolveLegalLocale(params, "terms", "en")
  const dict = await getDictionary(lang)
  return <LegalPage lang={lang} page={dict.legal.terms} texts={dict.legal} document={terms} />
}
