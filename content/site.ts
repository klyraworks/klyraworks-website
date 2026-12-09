/**
 * Datos del estudio que no cambian con el idioma.
 * Los textos traducibles viven en content/dictionaries.
 */
export const site = {
  name: "Klyra Works",
  /** Origen canónico; `||` para que una variable vacía no rompa new URL(). */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://klyraworks.com",
  /** Dominio público, para mostrar (no depende del entorno). */
  domain: "klyraworks.com",
  email: "contacto@klyraworks.com",
  phone: {
    display: "+593 98 301 9855",
    e164: "+593983019855",
  },
  whatsapp: {
    /** Número para wa.me (sin "+" ni espacios). */
    number: "593983019855",
    display: "+593 98 301 9855",
  },
  instagram: {
    handle: "@klyra.works.ec",
    url: "https://www.instagram.com/klyra.works.ec/",
  },
  tiktok: {
    handle: "@klyra.works",
    url: "https://www.tiktok.com/@klyra.works",
  },
  address: {
    locality: "La Maná",
    region: "Cotopaxi",
    country: "Ecuador",
    countryCode: "EC",
  },
} as const

/** Orden de los servicios (sección, footer y <select> del formulario). */
export const serviceIds = [
  "desarrollo-medida",
  "paginas-web",
  "consultoria",
  "apps-moviles",
  "integracion",
  "soporte",
] as const

export type ServiceId = (typeof serviceIds)[number]

/** Opciones del formulario: los 6 servicios más "otro". */
export const contactServiceOptions = [...serviceIds, "otro"] as const

export type ContactServiceOption = (typeof contactServiceOptions)[number]

export const caseIds = ["restaurador", "finanzas"] as const

export type CaseId = (typeof caseIds)[number]

export const stackGroupIds = ["web", "backend", "bots", "ia"] as const

export type StackGroupId = (typeof stackGroupIds)[number]

/** Anclas de la home, iguales en ambos idiomas. */
export const anchors = {
  services: "servicios",
  projects: "proyectos",
  process: "proceso",
  contact: "contacto",
} as const
