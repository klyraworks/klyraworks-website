import { notFound } from "next/navigation"
import { ProtoLegalPage } from "@/components/proto/legal-page"
import { isLocale } from "@/lib/i18n/config"
import { legalMetadata } from "@/lib/legal/route"

type Props = { params: Promise<{ lang: string }> }

// Solo /es y /en. En inglés la ruta es /privacy: el proxy la reescribe a esta carpeta.
export const dynamicParams = false

export function generateMetadata({ params }: Props) {
  return legalMetadata(params, "privacy")
}

export default async function Page({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  return <ProtoLegalPage doc="privacy" locale={lang} />
}
