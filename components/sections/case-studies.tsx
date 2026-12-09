import { Section, SectionHeader } from "@/components/ui/section"
import type { Dictionary } from "@/content/dictionaries/types"
import { anchors, caseIds, type CaseId } from "@/content/site"
import { cn } from "@/lib/utils"
import { FinanzasPreview } from "./visuals/finanzas-preview"
import { RestauradorHistoryPreview } from "./visuals/restaurador-preview"

type CasesDict = Dictionary["cases"]

function CasePreview({ caseId, dict, className }: { caseId: CaseId; dict: CasesDict; className?: string }) {
  switch (caseId) {
    case "restaurador":
      return <RestauradorHistoryPreview texts={dict.items.restaurador.preview} className={className} />
    case "finanzas":
      return <FinanzasPreview texts={dict.items.finanzas.preview} className={className} />
  }
}

/** Casos de estudio: folio, problema/solución/resultado, stack y mini‑vista en lados alternos. */
export function CaseStudies({ dict }: { dict: CasesDict }) {
  const id = anchors.projects

  return (
    <Section tone="paper" id={id}>
      <SectionHeader titleId={`${id}-title`} title={dict.title} lead={dict.lead} />
      <div className="space-y-20 lg:space-y-28">
        {caseIds.map((caseId, index) => {
          const item = dict.items[caseId]
          const folio = `${dict.folioPrefix} ${String(index + 1).padStart(2, "0")}`
          const flipped = index % 2 === 1
          const titleId = `caso-${caseId}-title`

          return (
            <article
              key={caseId}
              aria-labelledby={titleId}
              className="reveal grid items-center gap-10 border-t border-line-strong pt-10 lg:grid-cols-12 lg:gap-8 lg:pt-12"
            >
              <div className={cn("lg:col-span-6 lg:row-start-1", flipped ? "lg:col-start-7" : "lg:col-start-1")}>
                <p className="type-meta text-accent">{folio}</p>
                <h3 id={titleId} className="type-h3 mt-3">
                  {item.title}
                </h3>
                <p className="mt-2 text-fg-2">{item.kind}</p>

                <dl className="mt-8 space-y-5">
                  {(["problem", "solution", "result"] as const).map((key) => (
                    <div key={key} className="grid gap-1 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4">
                      <dt className="font-medium text-fg">{dict.labels[key]}</dt>
                      <dd className="text-fg-2">{item[key]}</dd>
                    </div>
                  ))}
                  <div className="grid gap-2 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4">
                    <dt className="font-medium text-fg">{dict.labels.stack}</dt>
                    <dd>
                      <ul className="flex flex-wrap gap-2">
                        {item.stack.map((tech) => (
                          <li
                            key={tech}
                            className="type-meta rounded-control border border-line-strong px-2.5 py-1 text-fg-2"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
              </div>

              <CasePreview
                caseId={caseId}
                dict={dict}
                className={cn(
                  "w-full max-w-[34rem] lg:col-span-5 lg:row-start-1 lg:max-w-none",
                  flipped ? "lg:col-start-1" : "lg:col-start-8",
                )}
              />
            </article>
          )
        })}
      </div>
    </Section>
  )
}
