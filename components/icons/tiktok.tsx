import type { SVGProps } from "react"

type TikTokIconProps = SVGProps<SVGSVGElement> & {
  size?: number
}

/**
 * Glifo de TikTok (la nota con su curva), dibujado con trazo para casar con
 * los iconos de lucide. Trazado de Tabler Icons (MIT).
 * Decorativo por defecto (aria-hidden).
 */
export function TikTokIcon({ size = 18, strokeWidth = 1.5, ...props }: TikTokIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M21 7.917v4.034a9.948 9.948 0 0 1-5-1.951v4.5a6.5 6.5 0 1 1-8-6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z" />
    </svg>
  )
}
