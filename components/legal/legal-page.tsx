import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import type { Dictionary } from "@/content/dictionaries/types"
import { htmlLang, type Locale } from "@/lib/i18n/config"
import { localizedPath } from "@/lib/i18n/routes"

export type LegalSection = {
  /** Ancla de la sección, en el idioma de la página. */
  id: string
  title: string
  content: ReactNode
}

export type LegalDocument = {
  /** Fecha de la última actualización, ISO (AAAA-MM-DD). */
  updated: string
  sections: LegalSection[]
}

type LegalPageProps = {
  lang: Locale
  /** Título y descripción del diccionario (dict.legal.privacy | dict.legal.terms). */
  page: { title: string; description: string }
  texts: Pick<Dictionary["legal"], "lastUpdated" | "toc" | "backToHome">
  document: LegalDocument
}

const pad = (n: number) => String(n).padStart(2, "0")

function formatDate(iso: string, lang: Locale) {
  return new Intl.DateTimeFormat(htmlLang[lang], { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  )
}

/**
 * Plantilla de las páginas legales: cabecera con h1 y fecha, índice de
 * secciones (fijo a la izquierda en escritorio) y columna de lectura de 38rem:
 * con Instrument Sans, 68ch daban ~90 caracteres por línea; 38rem deja ~70–75.
 */
export function LegalPage({ lang, page, texts, document }: LegalPageProps) {
  const { sections } = document

  return (
    <main id="contenido" tabIndex={-1} data-tone="ink" className="outline-none">
      <div className="container-site grid gap-10 py-14 lg:grid-cols-[15rem_minmax(0,38rem)] lg:gap-x-16 lg:gap-y-14 lg:py-24 xl:gap-x-24">
        <header className="max-w-[38rem] border-b border-line pb-10 lg:col-start-2 lg:row-start-1 lg:pb-12">
          <Link
            href={localizedPath("home", lang)}
            className="-ml-1 inline-flex min-h-11 items-center gap-2 rounded-control px-1 text-[0.9375rem] text-fg-2 transition-colors duration-150 ease-brand hover:text-fg"
          >
            <ArrowLeft aria-hidden="true" size={18} strokeWidth={1.5} />
            {texts.backToHome}
          </Link>
          <h1 className="type-h1 mt-6">{page.title}</h1>
          <p className="type-lead mt-5">{page.description}</p>
          <p className="type-meta mt-6 text-fg-3">
            {texts.lastUpdated}: <time dateTime={document.updated}>{formatDate(document.updated, lang)}</time>
          </p>
        </header>

        <nav
          aria-labelledby="indice-title"
          className="max-w-[38rem] rounded-card border border-line bg-surface p-5 lg:sticky lg:top-24 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-start lg:rounded-none lg:border-0 lg:border-l lg:bg-transparent lg:py-1 lg:pr-0 lg:pl-5"
        >
          <h2 id="indice-title" className="type-meta text-fg-3">
            {texts.toc}
          </h2>
          <ol className="mt-3 text-[0.9375rem]">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="flex min-h-11 items-baseline gap-3 py-2.5 text-fg-2 transition-colors duration-150 ease-brand hover:text-fg lg:min-h-9 lg:py-1.5"
                >
                  <span aria-hidden="true" className="type-meta shrink-0 text-accent">
                    {pad(index + 1)}
                  </span>
                  <span>{section.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="legal-prose max-w-[38rem] lg:col-start-2">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`} className="type-h3 flex items-baseline gap-3">
                <span aria-hidden="true" className="type-meta shrink-0 text-accent">
                  {pad(index + 1)}
                </span>
                <span>{section.title}</span>
              </h2>
              {section.content}
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}
