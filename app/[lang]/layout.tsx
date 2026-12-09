import type { Metadata } from "next"
import type { ReactNode } from "react"
import { notFound } from "next/navigation"
import { Analytics } from "@vercel/analytics/next"
import { IBM_Plex_Mono, Instrument_Sans } from "next/font/google"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { SkipLink } from "@/components/layout/skip-link"
import { WhatsAppFab } from "@/components/layout/whatsapp-fab"
import { htmlLang, isLocale, locales } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n/get-dictionary"
import { buildPageMetadata, siteUrl } from "@/lib/seo/metadata"
import "../globals.css"

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument",
  display: "swap",
})

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
})

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const dict = await getDictionary(lang)
  const { meta } = dict

  // Base común; canonical, hreflang y og:url los define cada página
  // (así el 404 no hereda el canonical de la home).
  return {
    ...buildPageMetadata({ lang, dict, absoluteTitle: meta.homeTitle, description: meta.homeDescription }),
    metadataBase: siteUrl,
    applicationName: meta.siteName,
    title: { default: meta.homeTitle, template: meta.titleTemplate },
    icons: {
      // 32-oscuro (azul) para pestañas claras; 32-claro (crema) para pestañas oscuras.
      icon: [
        { url: "/32-oscuro.png", sizes: "32x32", type: "image/png", media: "(prefers-color-scheme: light)" },
        { url: "/32-claro.png", sizes: "32x32", type: "image/png", media: "(prefers-color-scheme: dark)" },
        { url: "/logo-light.svg", type: "image/svg+xml", media: "(prefers-color-scheme: dark)" },
      ],
      // Generado por app/apple-icon.tsx; se declara aquí porque los icons de este
      // layout sustituyen a los detectados en la raíz de app/ (favicon.ico sí se conserva).
      apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
    },
  }
}

type RootLayoutProps = {
  children: ReactNode
  params: Promise<{ lang: string }>
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = await getDictionary(lang)

  return (
    <html lang={htmlLang[lang]} className={`${instrument.variable} ${plexMono.variable}`}>
      <body>
        <SkipLink label={dict.common.skipToContent} />
        <SiteHeader lang={lang} dict={dict} />
        {children}
        <SiteFooter lang={lang} dict={dict} />
        <WhatsAppFab label={dict.whatsapp.fabLabel} message={dict.whatsapp.message} />
        {/* Vercel Web Analytics (sin cookies). Solo en Vercel: fuera de ahí
            /_vercel/insights/script.js no existe y daría un 404 en consola. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  )
}
