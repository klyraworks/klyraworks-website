import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { notFound } from "next/navigation"
import type { ReactNode } from "react"
import { Hud } from "@/components/proto/hud"
import { ProtoI18n } from "@/components/proto/i18n"
import { THEME_KEY } from "@/components/proto/theme-key"
import { protoDicts } from "@/content/proto"
import { htmlLang, isLocale, locales } from "@/lib/i18n/config"
import "../proto.css"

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

/* Un layout raíz por idioma: /prototipo/es, /prototipo/en. El proxy manda
 * /prototipo al idioma de la cookie o del navegador. */
export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const { meta } = protoDicts[lang]
  return {
    title: { default: meta.title, template: "%s · Klyra Works" },
    description: meta.description,
    // Ruta de pruebas: que no se indexe ni compita con la home.
    robots: { index: false, follow: false },
    icons: {
      icon: [{ url: "/32-claro.png", sizes: "32x32", type: "image/png" }],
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
export default async function PrototipoLayout({ children, params }: Params & { children: ReactNode }) {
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
      </body>
    </html>
  )
}
