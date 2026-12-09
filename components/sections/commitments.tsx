import { Section } from "@/components/ui/section"
import type { Dictionary } from "@/content/dictionaries/types"

/** Cuatro compromisos en filas con separador: título a la izquierda, explicación a la derecha. */
export function Commitments({ dict }: { dict: Dictionary["commitments"] }) {
  return (
    <Section tone="paper" aria-labelledby="commitments-title">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <h2 id="commitments-title" className="type-h2 reveal lg:col-span-4">
          {dict.title}
        </h2>
        <ul className="lg:col-span-8">
          {dict.items.map((item) => (
            <li
              key={item.title}
              className="reveal grid gap-2 border-t border-line py-6 last:border-b md:grid-cols-[16rem_minmax(0,1fr)] md:gap-8"
            >
              <h3 className="text-[1.0625rem] leading-snug font-medium">{item.title}</h3>
              <p className="text-fg-2">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
