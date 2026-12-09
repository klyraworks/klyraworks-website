import { site } from "@/content/site"
import type { Dictionary } from "@/content/dictionaries/types"
import { htmlLang, type Locale } from "@/lib/i18n/config"
import { localizedPath } from "@/lib/i18n/routes"
import { absoluteUrl, ogImagePath } from "./metadata"

/** Datos estructurados del estudio para la home (schema.org/ProfessionalService). Sin ratings ni reseñas. */
export function professionalServiceJsonLd(lang: Locale, dict: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${absoluteUrl("/")}#organization`,
    name: site.name,
    description: dict.meta.homeDescription,
    url: absoluteUrl(localizedPath("home", lang)),
    email: site.email,
    telephone: site.phone.e164,
    logo: absoluteUrl("/logo-dark.svg"),
    image: absoluteUrl(ogImagePath(lang)),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.countryCode,
    },
    areaServed: { "@type": "Country", name: site.address.country },
    sameAs: [site.instagram.url],
    inLanguage: htmlLang[lang],
  }
}
