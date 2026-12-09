import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/** Iniciales para el avatar del bot: "El Restaurador" → "ER", "Finanzas" → "F". */
function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("")
}

/** Cabecera de chat de Telegram: avatar, nombre del bot y "bot". */
export function ChatHeader({ name, status, className }: { name: string; status: string; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="type-meta inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-fg font-medium text-bg">
        {initials(name)}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-[0.9375rem] leading-5 font-medium text-fg">{name}</span>
        <span className="type-meta text-fg-3">{status}</span>
      </span>
    </div>
  )
}

type BubbleProps = {
  from: "bot" | "user"
  time: string
  children: ReactNode
  className?: string
}

/** Burbuja de mensaje. La del usuario va a la derecha en tinta; la del bot, a la izquierda. */
export function Bubble({ from, time, children, className }: BubbleProps) {
  const isUser = from === "user"
  return (
    <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[88%] rounded-card px-4 py-3 text-[0.9375rem] leading-snug",
          isUser ? "rounded-br-control bg-fg text-bg" : "rounded-bl-control border border-line bg-raised text-fg",
          className,
        )}
      >
        {children}
        <span className={cn("type-meta mt-1 block text-right", isUser ? "text-bg/70" : "text-fg-3")}>{time}</span>
      </div>
    </div>
  )
}

/** Estado de cobro: punto relleno de éxito si está pagado; anillo neutro si está pendiente. */
export function PaymentStatus({ paid, label }: { paid: boolean; label: string }) {
  return (
    <span className="type-caption inline-flex items-center gap-1.5 whitespace-nowrap text-fg-2">
      <span
        aria-hidden="true"
        className={cn("size-1.5 rounded-full", paid ? "bg-success" : "border border-fg-2 bg-transparent")}
      />
      {label}
    </span>
  )
}
