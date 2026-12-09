import type { SVGProps } from "react"

type WhatsAppIconProps = SVGProps<SVGSVGElement> & {
  size?: number
}

/**
 * Glifo de WhatsApp: aro de burbuja con cola + auricular macizo, como el
 * logotipo original. El auricular relleno es lo que lo hace reconocible a
 * 18–24px; el aro va con trazo para casar con los iconos de lucide.
 * Decorativo por defecto (aria-hidden).
 */
export function WhatsAppIcon({ size = 18, strokeWidth = 1.5, ...props }: WhatsAppIconProps) {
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
      <path d="M3.5 20.5l1.3-4.1A8.75 8.75 0 1 1 8 19.4z" />
      <path
        fill="currentColor"
        stroke="none"
        d="M8.9 7.4c.4-.4 1.1-.4 1.4.1l1 1.9c.2.4.1.8-.1 1.1l-.6.7a6.6 6.6 0 0 0 2.9 2.9l.7-.6c.3-.3.7-.3 1.1-.1l1.9 1c.5.3.5 1 .1 1.4l-.8.8c-.6.6-1.6.8-2.5.4a10 10 0 0 1-5.4-5.4c-.4-.9-.2-1.9.4-2.5z"
      />
    </svg>
  )
}
