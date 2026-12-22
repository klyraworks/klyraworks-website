import Link from "next/link"
import type { LegalDocument } from "@/components/legal/legal-page"
import { site } from "@/content/site"
import { localizedPath } from "@/lib/i18n/routes"

const email = (
  <a href={`mailto:${site.email}`}>{site.email}</a>
)

/** `termsHref` cambia en el prototipo, que tiene sus propias páginas legales. */
export const privacidadDoc = (termsHref: string = localizedPath("terms", "es")): LegalDocument => ({
  updated: "2026-12-22",
  sections: [
    {
      id: "responsable",
      title: "Quiénes somos",
      content: (
        <>
          <p>
            Klyra Works es un estudio de desarrollo de software con sede en {site.address.locality},{" "}
            {site.address.region}, {site.address.country}. Somos los responsables de los datos personales que nos
            envías a través de este sitio web y de nuestros canales de contacto.
          </p>
          <p>Para cualquier tema relacionado con tus datos puedes escribirnos a {email}.</p>
        </>
      ),
    },
    {
      id: "datos",
      title: "Qué datos recogemos",
      content: (
        <>
          <p>Solo recogemos los datos que necesitamos para atenderte:</p>
          <ul>
            <li>
              <strong>Formulario de contacto:</strong> tu nombre, el nombre de tu negocio, tu correo electrónico,
              tu teléfono (si decides darlo), el servicio que te interesa y el mensaje que nos escribes.
            </li>
            <li>
              <strong>WhatsApp y correo electrónico:</strong> los datos que tú mismo nos compartes al escribirnos,
              como tu nombre, tu número o tu dirección de correo y el contenido de la conversación.
            </li>
            <li>
              <strong>Métricas de uso del sitio:</strong> usamos Vercel Web Analytics para saber, de forma agregada,
              qué páginas se visitan, desde qué país y con qué tipo de dispositivo o navegador. Esta herramienta no
              usa cookies y no nos permite identificarte personalmente.
            </li>
          </ul>
          <p>
            Este sitio no usa cookies de publicidad ni de seguimiento. Solo guardamos en tu navegador el idioma que
            eliges (español o inglés) para mostrarte el sitio en ese idioma la próxima vez.
          </p>
        </>
      ),
    },
    {
      id: "finalidad",
      title: "Para qué los usamos",
      content: (
        <>
          <p>
            Usamos tus datos únicamente para responder a tu consulta, entender lo que necesita tu negocio y, si
            corresponde, prepararte una cotización. Las métricas agregadas nos sirven para mejorar el sitio.
          </p>
          <p>
            No vendemos tus datos, no los alquilamos y no los usamos para enviarte publicidad ni para crear perfiles
            de ti.
          </p>
        </>
      ),
    },
    {
      id: "base-legal",
      title: "Base legal",
      content: (
        <p>
          Tratamos tus datos con base en tu consentimiento, que nos das al enviarnos el formulario o al escribirnos
          por WhatsApp o correo, conforme a la Ley Orgánica de Protección de Datos Personales del Ecuador (2021).
          Puedes retirar tu consentimiento cuando quieras escribiéndonos a {email}.
        </p>
      ),
    },
    {
      id: "encargados",
      title: "Con quién los compartimos",
      content: (
        <>
          <p>
            No compartimos tus datos con terceros para sus propios fines. Para que el sitio funcione nos apoyamos en
            dos proveedores que tratan datos por cuenta nuestra:
          </p>
          <ul>
            <li>
              <strong>Resend:</strong> envía a nuestro correo el mensaje que escribes en el formulario de contacto.
            </li>
            <li>
              <strong>Vercel:</strong> aloja este sitio web y nos ofrece las métricas agregadas de uso.
            </li>
          </ul>
          <p>
            Ambos proveedores tienen servidores en Estados Unidos, por lo que tus datos pueden transferirse a ese
            país. Solo trabajamos con proveedores que aplican medidas de seguridad y confidencialidad adecuadas.
          </p>
          <p>
            Las reseñas que mostramos son públicas en Google Maps; nuestro servidor las consulta y no enviamos a Google datos de tu visita. Si abres los enlaces a Google, se aplica la política de privacidad de Google.
            Si nos escribes por WhatsApp, esa conversación también se rige por las condiciones y la política de
            privacidad de WhatsApp.
          </p>
        </>
      ),
    },
    {
      id: "conservacion",
      title: "Cuánto tiempo los guardamos",
      content: (
        <p>
          Guardamos tus datos durante 12 meses desde nuestro último contacto contigo. Pasado ese plazo los
          eliminamos, salvo que hayamos iniciado una relación comercial: en ese caso los conservamos mientras dure y
          durante el tiempo que nos exija la ley.
        </p>
      ),
    },
    {
      id: "derechos",
      title: "Tus derechos",
      content: (
        <>
          <p>Sobre tus datos personales tienes derecho a:</p>
          <ul>
            <li>
              <strong>Acceso:</strong> saber qué datos tenemos sobre ti.
            </li>
            <li>
              <strong>Rectificación:</strong> corregir datos incorrectos o incompletos.
            </li>
            <li>
              <strong>Eliminación:</strong> pedirnos que borremos tus datos.
            </li>
            <li>
              <strong>Oposición:</strong> pedirnos que dejemos de usar tus datos.
            </li>
            <li>
              <strong>Portabilidad:</strong> recibir tus datos en un formato de uso común.
            </li>
          </ul>
          <p>
            Para ejercerlos, escríbenos a {email} indicando qué necesitas. Te responderemos en un plazo razonable y
            dentro de los plazos que fija la ley. Si consideras que no atendimos bien tu solicitud, puedes presentar
            un reclamo ante la Superintendencia de Protección de Datos Personales.
          </p>
        </>
      ),
    },
    {
      id: "seguridad",
      title: "Seguridad",
      content: (
        <p>
          Protegemos tus datos con medidas técnicas y organizativas razonables: el sitio funciona solo con conexión
          cifrada (HTTPS), el acceso a los mensajes está limitado a nuestro equipo y no guardamos más información de la
          necesaria. Ningún sistema es infalible, pero si ocurriera un incidente que afecte a tus datos te lo
          comunicaríamos.
        </p>
      ),
    },
    {
      id: "menores",
      title: "Menores de edad",
      content: (
        <p>
          Este sitio está pensado para negocios. No recogemos a sabiendas datos de menores de 18 años. Si crees que un
          menor nos ha enviado sus datos, escríbenos y los eliminaremos.
        </p>
      ),
    },
    {
      id: "cambios",
      title: "Cambios en esta política",
      content: (
        <p>
          Podemos actualizar esta política cuando cambien nuestros servicios o la ley. Publicaremos aquí la nueva
          versión con su fecha de actualización. Para el uso del sitio en general, consulta también nuestros{" "}
          <Link href={termsHref}>Términos de uso</Link>.
        </p>
      ),
    },
  ],
})

const privacidad = privacidadDoc()

export default privacidad

/*
 * Nota interna (no se muestra en la página): este texto es una base redactada
 * para el sitio y conviene que lo revise un abogado en Ecuador antes de
 * considerarlo definitivo (LOPDP, transferencias internacionales, plazos).
 */
