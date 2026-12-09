import Image from "next/image"
import { cn } from "@/lib/utils"
import logoLight from "@/public/logo-light.svg"

type LogoProps = {
  /** Muestra "Klyra Works" junto al isotipo. */
  withWordmark?: boolean
  className?: string
}

/**
 * El logo es crema (#F0E7D5) sin fondo: úsalo solo sobre superficies de tinta.
 * La imagen es decorativa (alt="") porque el nombre va como texto al lado
 * o en el aria-label del enlace que la envuelve.
 */
export function Logo({ withWordmark = true, className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image src={logoLight} alt="" width={32} height={32} className="size-8" />
      {withWordmark ? <span className="text-[1.0625rem] font-semibold tracking-[-0.01em]">Klyra Works</span> : null}
    </span>
  )
}
