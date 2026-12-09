import { LegalPage } from "@/components/legal/legal-page"
import privacidad from "@/content/legal/es/privacidad"
import { getDictionary } from "@/lib/i18n/get-dictionary"
import { legalMetadata, resolveLegalLocale } from "@/lib/legal/route"

// Solo /es y /en; /en/privacidad redirige a /en/privacy.
export const dynamicParams = false

type PageProps = { params: Promise<{ lang: string }> }

export function generateMetadata({ params }: PageProps) {
  return legalMetadata(params, "privacy")
}

export default async function Page({ params }: PageProps) {
  const lang = await resolveLegalLocale(params, "privacy", "es")
  const dict = await getDictionary(lang)
  return <LegalPage lang={lang} page={dict.legal.privacy} texts={dict.legal} document={privacidad} />
}
