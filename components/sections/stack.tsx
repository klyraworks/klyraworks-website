import { Bot, Database, MessageSquareText, PanelsTopLeft, type LucideIcon } from "lucide-react"
import { Section, SectionHeader } from "@/components/ui/section"
import type { Dictionary } from "@/content/dictionaries/types"
import { stackGroupIds, type StackGroupId } from "@/content/site"

const icons: Record<StackGroupId, LucideIcon> = {
  web: PanelsTopLeft,
  backend: Database,
  bots: Bot,
  ia: MessageSquareText,
}

/** Herramientas en 4 grupos (4/2/1 columnas) con etiquetas en mono. */
export function Stack({ dict }: { dict: Dictionary["stack"] }) {
  return (
    <Section tone="ink" aria-labelledby="stack-title" className="bg-surface">
      <SectionHeader titleId="stack-title" title={dict.title} lead={dict.lead} />
      <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {stackGroupIds.map((groupId) => {
          const Icon = icons[groupId]
          const group = dict.groups[groupId]
          return (
            <li key={groupId} className="reveal border-t border-line pt-6">
              <div className="flex items-center gap-2.5">
                <Icon aria-hidden="true" strokeWidth={1.5} className="size-[18px] shrink-0 text-fg-2" />
                <h3 className="text-[1.0625rem] leading-snug font-medium">{group.title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <li key={tech} className="type-meta rounded-control border border-line-strong px-2.5 py-1 text-fg-2">
                    {tech}
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
