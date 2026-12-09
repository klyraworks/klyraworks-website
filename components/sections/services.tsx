import { Code2, Compass, Globe, LifeBuoy, Smartphone, Workflow, type LucideIcon } from "lucide-react"
import { Section, SectionHeader } from "@/components/ui/section"
import type { Dictionary } from "@/content/dictionaries/types"
import { anchors, serviceIds, type ServiceId } from "@/content/site"

const icons: Record<ServiceId, LucideIcon> = {
  "desarrollo-medida": Code2,
  "paginas-web": Globe,
  consultoria: Compass,
  "apps-moviles": Smartphone,
  integracion: Workflow,
  soporte: LifeBuoy,
}

/** Seis servicios en lista de dos columnas con separadores finos (no tarjetas). */
export function Services({ dict }: { dict: Dictionary["services"] }) {
  const id = anchors.services

  return (
    <Section tone="ink" id={id} className="border-t border-line">
      <SectionHeader titleId={`${id}-title`} title={dict.title} lead={dict.lead} />
      <ul className="grid sm:grid-cols-2 sm:gap-x-12 lg:gap-x-16">
        {serviceIds.map((serviceId) => {
          const Icon = icons[serviceId]
          const item = dict.items[serviceId]
          return (
            <li
              key={serviceId}
              className="reveal flex gap-4 border-b border-line py-7 first:border-t sm:nth-2:border-t lg:py-8"
            >
              <Icon aria-hidden="true" strokeWidth={1.5} className="mt-1 size-[18px] shrink-0 text-fg-2" />
              <div>
                <h3 className="type-h3">{item.title}</h3>
                <p className="mt-2 max-w-[30rem] text-fg-2">{item.description}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
