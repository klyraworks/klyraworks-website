import { ContactForm } from "@/components/contact/contact-form"
import { Section, SectionHeader } from "@/components/ui/section"
import type { Dictionary } from "@/content/dictionaries/types"
import { anchors, contactServiceOptions, site } from "@/content/site"
import type { Locale } from "@/lib/i18n/config"
import { localizedPath } from "@/lib/i18n/routes"
import { whatsappUrl } from "@/lib/whatsapp"

type ContactProps = {
  lang: Locale
  dict: Pick<Dictionary, "contact" | "services" | "whatsapp" | "common">
}

/** Contacto: formulario (7/12 columnas) y canales directos a la derecha. */
export function Contact({ lang, dict }: ContactProps) {
  const id = anchors.contact
  const { channels, form, success, failure, errors } = dict.contact
  const whatsapp = whatsappUrl(dict.whatsapp.message)
  const newTab = <span className="sr-only"> {dict.common.opensInNewTab}</span>
  // min-h-11: área táctil de 44px en móvil.
  const linkClass =
    "inline-flex min-h-11 items-center text-fg underline decoration-line-control underline-offset-4 transition-colors duration-150 ease-brand hover:decoration-accent"

  const serviceOptions = contactServiceOptions.map((value) => ({
    value,
    label: value === "otro" ? form.service.other : dict.services.items[value].title,
  }))

  const items = [
    {
      label: channels.whatsapp,
      value: (
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`${linkClass} tabular-nums`}>
          {site.whatsapp.display}
          {newTab}
        </a>
      ),
    },
    {
      label: channels.email,
      value: (
        <a href={`mailto:${site.email}`} className={`${linkClass} break-all`}>
          {site.email}
        </a>
      ),
    },
    {
      label: channels.phone,
      value: (
        <a href={`tel:${site.phone.e164}`} className={`${linkClass} tabular-nums`}>
          {site.phone.display}
        </a>
      ),
    },
    {
      label: channels.instagram,
      value: (
        <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {site.instagram.handle}
          {newTab}
        </a>
      ),
    },
    { label: channels.location, value: <span className="inline-flex min-h-11 items-center">{channels.locationValue}</span> },
  ]

  return (
    <Section tone="ink" id={id}>
      <SectionHeader titleId={`${id}-title`} title={dict.contact.title} lead={dict.contact.lead} />
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <ContactForm
            locale={lang}
            texts={{ form, success, failure, errors }}
            serviceOptions={serviceOptions}
            privacyHref={localizedPath("privacy", lang)}
            whatsappHref={whatsapp}
            email={site.email}
            opensInNewTab={dict.common.opensInNewTab}
          />
        </div>

        <aside aria-labelledby={`${id}-channels`} className="lg:col-span-4 lg:col-start-9">
          <h3 id={`${id}-channels`} className="type-h3">
            {channels.title}
          </h3>
          <dl className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-1">
            {items.map((item) => (
              <div key={item.label} className="border-t border-line py-3">
                <dt className="type-caption text-fg-3">{item.label}</dt>
                <dd className="text-[1.0625rem]">{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className="type-caption mt-4 border-t border-line pt-4 text-fg-3">{channels.hours}</p>
        </aside>
      </div>
    </Section>
  )
}
