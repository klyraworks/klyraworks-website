import { getDictionary } from "@/lib/i18n/get-dictionary"
import { NotFoundContent } from "@/components/layout/not-found-content"

/**
 * not-found.tsx no recibe params: cargamos solo los textos del 404 de ambos
 * idiomas y el componente cliente elige según la URL.
 */
export default async function NotFound() {
  const [es, en] = await Promise.all([getDictionary("es"), getDictionary("en")])
  return <NotFoundContent texts={{ es: es.notFound, en: en.notFound }} />
}
