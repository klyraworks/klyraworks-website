import type { ComponentProps, ReactNode } from "react"
import { cn } from "@/lib/utils"

export type Tone = "paper" | "ink"

type SectionProps = Omit<ComponentProps<"section">, "id"> & {
  tone: Tone
  id?: string
  /** Clases del contenedor interior (max-w-[75rem]). */
  containerClassName?: string
}

export function Section({ tone, id, className, containerClassName, children, ...props }: SectionProps) {
  return (
    <section
      id={id}
      data-tone={tone}
      aria-labelledby={id ? `${id}-title` : undefined}
      className={cn("py-20 lg:py-32", className)}
      {...props}
    >
      <div className={cn("container-site", containerClassName)}>{children}</div>
    </section>
  )
}

type SectionHeaderProps = {
  title: ReactNode
  lead?: ReactNode
  /** id del h2; usa `${sectionId}-title` para enlazarlo con aria-labelledby. */
  titleId?: string
  className?: string
}

export function SectionHeader({ title, lead, titleId, className }: SectionHeaderProps) {
  return (
    <header className={cn("reveal mb-12 max-w-3xl lg:mb-16", className)}>
      <h2 id={titleId} className="type-h2">
        {title}
      </h2>
      {lead ? <p className="type-lead mt-4 lg:mt-5">{lead}</p> : null}
    </header>
  )
}
