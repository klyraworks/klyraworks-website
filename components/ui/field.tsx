import type { ComponentProps } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const control =
  "block w-full rounded-control border border-line-control bg-raised px-3.5 text-base text-fg " +
  "placeholder:text-fg-3 transition-[border-color,box-shadow] duration-150 ease-brand " +
  "hover:border-fg-2 focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring " +
  "aria-[invalid=true]:border-danger disabled:cursor-not-allowed disabled:opacity-60"

export function Label({ className, ...props }: ComponentProps<"label">) {
  return <label className={cn("mb-2 block text-[0.9375rem] font-medium text-fg", className)} {...props} />
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(control, "h-12", className)} {...props} />
}

export function Textarea({ className, rows = 5, ...props }: ComponentProps<"textarea">) {
  return <textarea rows={rows} className={cn(control, "min-h-32 resize-y py-3 leading-relaxed", className)} {...props} />
}

export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select className={cn(control, "h-12 appearance-none pr-10", className)} {...props}>
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        strokeWidth={1.5}
        className="pointer-events-none absolute top-1/2 right-3.5 size-[18px] -translate-y-1/2 text-fg-2"
      />
    </div>
  )
}

type FieldErrorProps = Omit<ComponentProps<"p">, "id"> & {
  /** Debe coincidir con el aria-describedby del control. */
  id: string
}

/** Mensaje de error bajo el campo. No renderiza nada si no hay mensaje. */
export function FieldError({ id, className, children, ...props }: FieldErrorProps) {
  if (!children) return null
  return (
    <p id={id} className={cn("type-caption mt-2 text-danger", className)} {...props}>
      {children}
    </p>
  )
}

/** Texto de ayuda opcional bajo el campo. */
export function FieldHint({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("type-caption mt-2 text-fg-3", className)} {...props} />
}
