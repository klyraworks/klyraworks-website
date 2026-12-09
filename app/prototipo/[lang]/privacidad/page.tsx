import { notFound } from "next/navigation"
import { legalMetadata, ProtoLegalPage } from "@/components/proto/legal-page"
import { isLocale } from "@/lib/i18n/config"

type Props = { params: Promise<{ lang: string }> }

/* En inglés la ruta es /privacy: el proxy la reescribe a esta carpeta. */
export async function generateMetadata({ params }: Props) {
  const { lang } = await params
  return isLocale(lang) ? legalMetadata("privacy", lang) : {}
}

export default async function Page({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  return <ProtoLegalPage doc="privacy" locale={lang} />
}
