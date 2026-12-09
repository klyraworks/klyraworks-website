import { ProtoNotFound } from "@/components/proto/not-found"
import { getDictionary } from "@/lib/i18n/get-dictionary"

/**
 * not-found.tsx no recibe params: cargamos los textos del 404 de ambos
 * idiomas y el componente cliente elige según el idioma de la página.
 */
export default async function NotFound() {
  const [es, en] = await Promise.all([getDictionary("es"), getDictionary("en")])
  return <ProtoNotFound texts={{ es: es.notFound, en: en.notFound }} />
}
