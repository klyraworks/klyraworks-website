import { ImageResponse } from "next/og"
import { site } from "@/content/site"
import { defaultLocale, isLocale } from "@/lib/i18n/config"
import { getDictionary } from "@/lib/i18n/get-dictionary"
import { OG_IMAGE_ID } from "@/lib/seo/metadata"
import { loadLogoDataUri, loadOgFonts, ogColors } from "@/lib/seo/og-assets"

/** Imagen Open Graph / Twitter por idioma (1200×630). La heredan la home y las legales. */
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

type Params = { lang: string }

// generateImageMetadata permite un alt traducido; la imagen queda en ogImagePath(lang).
export async function generateImageMetadata({ params }: { params: Params }) {
  const lang = isLocale(params.lang) ? params.lang : defaultLocale
  const { meta } = await getDictionary(lang)
  return [{ id: OG_IMAGE_ID, alt: meta.ogImageAlt, size, contentType }]
}

export default async function OpengraphImage({ params }: { params: Promise<Params> }) {
  const { lang: rawLang } = await params
  const lang = isLocale(rawLang) ? rawLang : defaultLocale
  const [{ hero }, logo, fonts] = await Promise.all([getDictionary(lang), loadLogoDataUri(), loadOgFonts()])

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: ogColors.ink,
          color: ogColors.cream,
          fontFamily: "Instrument Sans",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- next/og no admite next/image */}
            <img src={logo} width={64} height={64} alt="" />
            <span style={{ fontSize: 34, fontWeight: 600, letterSpacing: "-0.01em" }}>{site.name}</span>
          </div>
          <span style={{ fontFamily: "IBM Plex Mono", fontSize: 24, fontWeight: 500, color: ogColors.creamMuted }}>
            {site.domain}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          <div style={{ width: 72, height: 6, backgroundColor: ogColors.accent }} />
          <div
            style={{
              display: "flex",
              maxWidth: 960,
              fontSize: 72,
              fontWeight: 600,
              lineHeight: 1.06,
              letterSpacing: "-0.025em",
            }}
          >
            {hero.title}
          </div>
          <span style={{ fontFamily: "IBM Plex Mono", fontSize: 24, fontWeight: 500, color: ogColors.creamMuted }}>
            {`${site.address.locality} · ${site.address.region} · ${site.address.country}`}
          </span>
        </div>
      </div>
    ),
    { ...size, fonts },
  )
}
