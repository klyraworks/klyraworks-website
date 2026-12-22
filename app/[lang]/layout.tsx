import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { notFound } from "next/navigation"
import type { ReactNode } from "react"
import { Hud } from "@/components/proto/hud"
import { ProtoI18n } from "@/components/proto/i18n"
import { THEME_KEY } from "@/components/proto/theme-key"
import { protoDicts } from "@/content/proto"
import { htmlLang, isLocale, locales } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n/get-dictionary"
import { buildPageMetadata, siteUrl } from "@/lib/seo/metadata"
import "../proto.css"
import "../proof.css"

/* Tipografías de los vídeos de Klyra Works (OFL 1.1), servidas en local. */
const display = localFont({
  src: "../fonts/bricolage-latin.woff2",
  weight: "200 800",
  variable: "--f-display",
  display: "swap",
})

const mono = localFont({
  src: "../fonts/jetbrainsmono-latin.woff2",
  weight: "100 800",
  variable: "--f-mono",
  display: "swap",
})

type Params = { params: Promise<{ lang: string }> }

/* Un layout raíz por idioma: /es y /en. El proxy manda / al idioma de la
 * cookie o del navegador. dynamicParams va en las páginas: aquí lo heredaría
 * [...rest] y el 404 saldría fuera de este layout. */
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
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
      // Generado por app/apple-icon.tsx; se declara aquí porque estos icons
      // sustituyen a los detectados en la raíz de app/ (favicon.ico sí se conserva).
      apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
    },
  }
}

export const viewport: Viewport = {
  themeColor: "#0F1219",
}

/* El tema oscuro es el de partida. Si la persona eligió el claro, se aplica
 * antes del primer pintado para que no parpadee. */
const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="light")document.documentElement.dataset.theme="light"}catch(e){}`

/* La cabecera vive aquí y no en cada página: así el primer elemento de la
 * página es su contenido y Next.js vuelve arriba al cambiar de ruta.
 * data-scroll-behavior: Next quita el desplazamiento suave al navegar. */
export default async function SiteLayout({ children, params }: Params & { children: ReactNode }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const t = protoDicts[lang]

  return (
    <html
      lang={htmlLang[lang]}
      className={`${display.variable} ${mono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="kp">
        <ProtoI18n locale={lang} t={t}>
          <a className="skip" href="#contenido">
            {t.common.skip}
          </a>
          <Hud />
          {children}
        </ProtoI18n>
        {/* Vercel Web Analytics (sin cookies). Solo en Vercel: fuera de ahí
            /_vercel/insights/script.js no existe y daría un 404 en consola. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  )
}
