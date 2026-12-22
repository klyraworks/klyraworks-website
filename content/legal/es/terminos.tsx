import Link from "next/link"
import type { LegalDocument } from "@/components/legal/legal-page"
import { site } from "@/content/site"
import { localizedPath } from "@/lib/i18n/routes"

/** `privacyHref` cambia en el prototipo, que tiene sus propias páginas legales. */
export const terminosDoc = (privacyHref: string = localizedPath("privacy", "es")): LegalDocument => ({
  updated: "2026-12-22",
  sections: [
    {
      id: "objeto",
      title: "Sobre este sitio",
      content: (
        <>
          <p>
            klyraworks.com es el sitio web de Klyra Works, un estudio de desarrollo de software de{" "}
            {site.address.locality}, {site.address.region}, {site.address.country}. Aquí presentamos nuestros
            servicios y proyectos y te ofrecemos formas de contactarnos.
          </p>
          <p>
            Al usar el sitio aceptas estos términos. Podemos actualizarlos cuando haga falta; la versión vigente es
            siempre la publicada en esta página, con su fecha de actualización.
          </p>
        </>
      ),
    },
    {
      id: "uso-aceptable",
      title: "Uso aceptable",
      content: (
        <>
          <p>Puedes usar el sitio libremente para conocernos y escribirnos. Te pedimos que no:</p>
          <ul>
            <li>envíes información falsa o datos de otras personas sin su permiso;</li>
            <li>uses el formulario de contacto para enviar publicidad, spam o contenido ofensivo;</li>
            <li>intentes acceder sin autorización al sitio, alterarlo o afectar su funcionamiento;</li>
            <li>copies el contenido de forma automatizada o masiva.</li>
          </ul>
        </>
      ),
    },
    {
      id: "propiedad-intelectual",
      title: "Propiedad intelectual",
      content: (
        <>
          <p>
            Los textos, el diseño, el logotipo y el resto del contenido de este sitio son de Klyra Works o los usamos
            con permiso. No puedes reproducirlos ni usarlos con fines comerciales sin nuestra autorización por
            escrito.
          </p>
          <p>
            Las marcas y nombres de terceros que aparecen en el sitio pertenecen a sus respectivos titulares. La
            propiedad del software que desarrollamos para cada cliente se define en el contrato de ese proyecto.
          </p>
        </>
      ),
    },
    {
      id: "informacion-y-cotizaciones",
      title: "Información y cotizaciones",
      content: (
        <>
          <p>
            La información del sitio es orientativa y describe de forma general cómo trabajamos. No constituye una
            oferta vinculante.
          </p>
          <p>
            Los casos describen proyectos en el momento de su entrega o uso. Las animaciones son recreaciones
            ilustrativas. Las funciones y la disponibilidad actual de cada sitio o sistema pueden variar.
          </p>
          <p>
            Las cotizaciones y propuestas que te enviemos tampoco nos obligan por sí solas: cada proyecto se formaliza
            en un contrato aparte, que es el que fija el alcance, los plazos, el precio y las condiciones de entrega.
          </p>
        </>
      ),
    },
    {
      id: "enlaces-externos",
      title: "Enlaces externos",
      content: (
        <p>
          El sitio incluye enlaces a servicios de terceros, como WhatsApp, Instagram, Google Maps y los sitios de nuestros clientes. Al usarlos sales de nuestro
          sitio y pasan a aplicarse las condiciones y políticas de privacidad de cada servicio, sobre las que no
          tenemos control.
        </p>
      ),
    },
    {
      id: "responsabilidad",
      title: "Limitación de responsabilidad",
      content: (
        <p>
          Cuidamos que el sitio funcione bien y que su información sea correcta, pero no podemos garantizar que esté
          siempre disponible o libre de errores. En la medida en que lo permita la ley, Klyra Works no responde por
          daños derivados del uso del sitio o de la imposibilidad de usarlo, ni por el contenido de los sitios de
          terceros a los que enlazamos.
        </p>
      ),
    },
    {
      id: "ley-aplicable",
      title: "Ley aplicable",
      content: (
        <p>
          Estos términos se rigen por las leyes de la República del Ecuador. Si surge alguna diferencia, buscaremos
          primero resolverla de forma directa y amistosa; si no es posible, se someterá a los jueces competentes del
          Ecuador.
        </p>
      ),
    },
    {
      id: "contacto",
      title: "Contacto",
      content: (
        <p>
          Si tienes dudas sobre estos términos, escríbenos a <a href={`mailto:${site.email}`}>{site.email}</a>. Para
          saber cómo tratamos tus datos, consulta nuestra{" "}
          <Link href={privacyHref}>Política de privacidad</Link>.
        </p>
      ),
    },
  ],
})

const terminos = terminosDoc()

export default terminos

/*
 * Nota interna (no se muestra en la página): este texto es una base redactada
 * para el sitio y conviene que lo revise un abogado en Ecuador antes de
 * considerarlo definitivo (limitación de responsabilidad, jurisdicción).
 */
