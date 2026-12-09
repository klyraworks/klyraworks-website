import "server-only"
import { readFile } from "node:fs/promises"
import path from "node:path"

/**
 * Recursos para las imágenes generadas con next/og (OG y apple-icon).
 * Las fuentes (OFL) están en assets/fonts para no depender de Google Fonts
 * durante el build; si faltaran, se usa la fuente por defecto de next/og.
 */
const root = process.cwd()

/** Colores de marca para imágenes generadas (no pueden leer las variables CSS). */
export const ogColors = {
  ink: "#0F1219",
  cream: "#F0E7D5",
  creamMuted: "#B9B3A6",
  accent: "#2DD4BF",
} as const

export async function loadLogoDataUri(): Promise<string> {
  const svg = await readFile(path.join(root, "public", "logo-light.svg"))
  return `data:image/svg+xml;base64,${svg.toString("base64")}`
}

type OgFont = { name: string; data: Buffer; weight: 400 | 500 | 600; style: "normal" }

const fontFiles = [
  { name: "Instrument Sans", file: "InstrumentSans-Regular.ttf", weight: 400 },
  { name: "Instrument Sans", file: "InstrumentSans-SemiBold.ttf", weight: 600 },
  { name: "IBM Plex Mono", file: "IBMPlexMono-Medium.ttf", weight: 500 },
] as const

export async function loadOgFonts(): Promise<OgFont[]> {
  const fonts = await Promise.all(
    fontFiles.map(async ({ name, file, weight }): Promise<OgFont | null> => {
      try {
        const data = await readFile(path.join(root, "assets", "fonts", file))
        return { name, data, weight, style: "normal" }
      } catch {
        console.warn(`[og] Fuente no disponible: ${file}; se usa la de next/og.`)
        return null
      }
    }),
  )
  return fonts.filter((font): font is OgFont => font !== null)
}
