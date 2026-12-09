import type { CSSProperties } from "react"
import { WhatsAppIcon } from "@/components/icons/whatsapp"
import { buttonClasses } from "@/components/ui/button"
import type { Dictionary } from "@/content/dictionaries/types"
import { anchors } from "@/content/site"
import { whatsappUrl } from "@/lib/whatsapp"
import { RestauradorPreview } from "./visuals/restaurador-preview"

type HeroProps = {
  dict: Pick<Dictionary, "hero" | "whatsapp" | "common">
}

/** Orden de entrada escalonada (50ms por paso, ver .enter en globals.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties

export function Hero({ dict }: HeroProps) {
  const { hero } = dict

  return (
    <section
      data-tone="ink"
      aria-labelledby="hero-title"
      className="flex items-center py-16 sm:py-20 lg:min-h-[min(calc(100svh-4rem),52rem)] lg:py-24"
    >
      <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        <div>
          <h1 id="hero-title" className="type-h1 enter max-w-[34rem]" style={step(0)}>
            {hero.title}
          </h1>
          <p className="type-lead enter mt-6" style={step(1)}>
            {hero.lead}
          </p>
          <div className="enter mt-10 flex flex-col gap-3 sm:flex-row" style={step(2)}>
            <a href={`#${anchors.contact}`} className={buttonClasses({ variant: "accent", size: "lg" })}>
              {hero.primaryCta}
            </a>
            <a
              href={whatsappUrl(dict.whatsapp.message)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: "secondary", size: "lg" })}
            >
              <WhatsAppIcon />
              {hero.secondaryCta}
              <span className="sr-only">{dict.common.opensInNewTab}</span>
            </a>
          </div>
          <p className="type-meta enter mt-6 text-fg-3" style={step(3)}>
            {hero.meta}
          </p>
        </div>

        <RestauradorPreview texts={hero.preview} className="enter" style={step(4)} />
      </div>
    </section>
  )
}
