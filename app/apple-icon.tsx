import { ImageResponse } from "next/og"
import { loadLogoDataUri, ogColors } from "@/lib/seo/og-assets"

/** apple-touch-icon: símbolo crema sobre tinta (iOS no admite transparencia). */
export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default async function AppleIcon() {
  const logo = await loadLogoDataUri()
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: ogColors.ink,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- next/og no admite next/image */}
        <img src={logo} width={120} height={120} alt="" />
      </div>
    ),
    size,
  )
}
