/**
 * Datos del portafolio de /[lang]/oscarmoran que no cambian con el idioma.
 * Los textos traducibles viven en content/proto (bloque `profile`).
 */
export const profile = {
  name: "Oscar Morán",
  /** CV en PDF dentro de public/ (p. ej. "/oscar-moran-cv.pdf"). null oculta el enlace. */
  cv: null as string | null,
  email: "oscar_gomez2018@hotmail.com",
  github: {
    handle: "zelenmun",
    url: "https://github.com/zelenmun",
  },
  linkedin: {
    handle: "oscar-moran-gomez",
    url: "https://www.linkedin.com/in/oscar-moran-gomez",
  },
  /** Dashboard de combustible publicado. null oculta el enlace de su ficha. */
  fuelUrl: null as string | null,
} as const

/** Orden del carrusel de proyectos. */
// Orden del carrusel: El Restaurador va segundo para empezar al centro, con un vecino a cada lado
export const profileProjects = ["finanzas", "el-restaurador", "combustible", "taller"] as const
export const featuredProject = "el-restaurador" satisfies (typeof profileProjects)[number]

export type ProfileProject = (typeof profileProjects)[number]

/** Proyectos con caso completo en la home: su tarjeta solo enlaza allí. */
export const linkedCases = ["el-restaurador", "finanzas"] as const satisfies readonly ProfileProject[]

/** Proyectos sin página propia: su ficha se abre en un modal. */
export type SheetProject = Exclude<ProfileProject, (typeof linkedCases)[number]>

export function isLinkedCase(key: ProfileProject): key is (typeof linkedCases)[number] {
  return (linkedCases as readonly string[]).includes(key)
}
