import { Section, SectionHeader } from "@/components/ui/section"
import type { Dictionary } from "@/content/dictionaries/types"
import { anchors } from "@/content/site"

/** Cinco pasos como <ol>, con folio en mono y sin duraciones. */
export function Process({ dict }: { dict: Dictionary["process"] }) {
  const id = anchors.process

  return (
    <Section tone="ink" id={id}>
      <SectionHeader titleId={`${id}-title`} title={dict.title} />
      <ol className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-6">
        {dict.steps.map((step, index) => (
          <li key={step.title} className="reveal border-t border-line-strong pt-5 pb-10 lg:pb-0">
            <span aria-hidden="true" className="type-meta text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-6 text-[1.0625rem] leading-snug font-medium lg:mt-10">{step.title}</h3>
            <p className="mt-2 text-fg-2">{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
