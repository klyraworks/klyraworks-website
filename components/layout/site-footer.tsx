import type { ReactNode } from "react"
import Link from "next/link"
import { Logo } from "@/components/brand/logo"
import type { Dictionary } from "@/content/dictionaries/types"
import { anchors, serviceIds, site } from "@/content/site"
import type { Locale } from "@/lib/i18n/config"
import { localizedPath } from "@/lib/i18n/routes"
import { whatsappUrl } from "@/lib/whatsapp"

type SiteFooterProps = {
  lang: Locale
  dict: Pick<Dictionary, "footer" | "services" | "contact" | "whatsapp" | "common">
}

const linkClass =
  "inline-flex min-h-11 items-center text-fg-2 transition-colors duration-150 ease-brand hover:text-fg lg:min-h-9"

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-[0.9375rem] font-medium text-fg">{title}</h2>
      <ul className="mt-3 text-[0.9375rem]">{children}</ul>
    </div>
  )
}

export function SiteFooter({ lang, dict }: SiteFooterProps) {
  const { footer } = dict
  const home = localizedPath("home", lang)
  const year = new Date().getFullYear()
  const newTab = <span className="sr-only"> {dict.common.opensInNewTab}</span>

  return (
    <footer data-tone="ink" className="border-t border-line">
      <div className="container-site py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <Link
              href={home}
              aria-label={dict.common.homeLinkLabel}
              className="-mx-1 inline-flex min-h-11 items-center rounded-control px-1"
            >
              <Logo />
            </Link>
            <p className="mt-4 max-w-xs text-fg-2">{footer.tagline}</p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-[1.1fr_0.8fr_1.3fr_1fr] lg:gap-8">
            <FooterColumn title={footer.columns.services}>
              {serviceIds.map((id) => (
                <li key={id}>
                  <a href={`${home}#${anchors.services}`} className={linkClass}>
                    {dict.services.items[id].title}
                  </a>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title={footer.columns.studio}>
              <li>
                <a href={`${home}#${anchors.projects}`} className={linkClass}>
                  {footer.studioLinks.projects}
                </a>
              </li>
              <li>
                <a href={`${home}#${anchors.process}`} className={linkClass}>
                  {footer.studioLinks.process}
                </a>
              </li>
              <li>
                <a href={`${home}#${anchors.contact}`} className={linkClass}>
                  {footer.studioLinks.contact}
                </a>
              </li>
            </FooterColumn>

            <FooterColumn title={footer.columns.contact}>
              <li>
                <a href={whatsappUrl(dict.whatsapp.message)} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {dict.contact.channels.whatsapp}
                  {newTab}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={linkClass}>
                  {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phone.e164}`} className={`${linkClass} tabular-nums`}>
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {site.instagram.handle}
                  {newTab}
                </a>
              </li>
            </FooterColumn>

            <FooterColumn title={footer.columns.legal}>
              <li>
                <Link href={localizedPath("privacy", lang)} className={linkClass}>
                  {footer.legalLinks.privacy}
                </Link>
              </li>
              <li>
                <Link href={localizedPath("terms", lang)} className={linkClass}>
                  {footer.legalLinks.terms}
                </Link>
              </li>
            </FooterColumn>
          </div>
        </div>

        <p className="type-caption mt-16 border-t border-line pt-6 text-fg-3 lg:mt-20">
          {footer.copyright.replace("{year}", String(year))}
        </p>
      </div>
    </footer>
  )
}
