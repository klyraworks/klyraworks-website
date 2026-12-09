import { Hero } from "@/components/proto/hero"
import { Cases, Closing, Foot, Problems, Process, Services } from "@/components/proto/sections"

/**
 * Prototipo del rediseño con el lenguaje de los vídeos de Klyra Works.
 * Orden: el problema primero, luego lo que hacemos, la prueba (casos con
 * su propia página), cómo trabajamos y el contacto.
 * Vive aparte de /es y /en para comparar sin tocar la página actual.
 */
export default function PrototipoPage() {
  return (
    <>
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Problems />
        <Services />
        <Cases />
        <Process />
        <Closing />
      </main>
      <Foot />
    </>
  )
}
