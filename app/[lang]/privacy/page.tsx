import { LegalPage } from "@/components/legal/legal-page"
import privacy from "@/content/legal/en/privacy"
import { getDictionary } from "@/lib/i18n/get-dictionary"
import { legalMetadata, resolveLegalLocale } from "@/lib/legal/route"

// Solo /es y /en; /es/privacy redirige a /es/privacidad.
export const dynamicParams = false

type PageProps = { params: Promise<{ lang: string }> }

export function generateMetadata({ params }: PageProps) {
  return legalMetadata(params, "privacy")
}

export default async function Page({ params }: PageProps) {
  const lang = await resolveLegalLocale(params, "privacy", "en")
  const dict = await getDictionary(lang)
  return <LegalPage lang={lang} page={dict.legal.privacy} texts={dict.legal} document={privacy} />
}
