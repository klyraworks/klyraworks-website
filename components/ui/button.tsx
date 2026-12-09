import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"

type ButtonVariant = "primary" | "accent" | "secondary" | "ghost"
type ButtonSize = "md" | "lg"

type ButtonStyleOptions = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

const base =
  "relative inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap rounded-control font-medium " +
  "transition-[background-color,border-color,color,transform] duration-150 ease-brand active:scale-[.98] " +
  "disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-[18px] [&_svg]:shrink-0"

const variants: Record<ButtonVariant, string> = {
  // Neutro: crema con texto tinta sobre tinta; tinta con texto crema sobre crema.
  primary: "bg-fg text-bg hover:bg-fg-2",
  // CTA principal: turquesa con texto tinta sobre tinta; #0B5F58 con texto blanco sobre crema.
  accent: "bg-accent text-on-accent hover:bg-accent-hover",
  secondary: "border border-line-strong bg-transparent text-fg hover:border-fg-3 hover:bg-surface",
  ghost: "bg-transparent text-fg hover:bg-surface",
}

const sizes: Record<ButtonSize, string> = {
  // 36px visibles; el pseudo-elemento amplía el área táctil a 44px.
  md: "h-9 px-4 text-[0.9375rem] after:absolute after:inset-x-0 after:-inset-y-1",
  lg: "h-12 px-6 text-base",
}

export function buttonClasses({ variant = "primary", size = "md", className }: ButtonStyleOptions = {}) {
  return cn(base, variants[variant], sizes[size], className)
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses({ variant, size, className })} {...props} />
}
