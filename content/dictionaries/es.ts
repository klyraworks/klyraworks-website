/**
 * Diccionario en español: fuente de verdad del copy.
 * `Dictionary` (types.ts) se deriva de este objeto; en.ts debe tener las mismas claves.
 * No usar `as const`: los textos deben quedar ensanchados a `string`.
 *
 * Marcadores: {year} en el copyright se sustituye en el componente.
 */
const es = {
  meta: {
    siteName: "Klyra Works",
    titleTemplate: "%s · Klyra Works",
    homeTitle: "Klyra Works · Software a la medida para pymes de Ecuador",
    homeDescription:
      "Estudio de La Maná, Cotopaxi. Creamos páginas web, sistemas y bots para pymes de Ecuador. Consultoría inicial gratuita.",
    ogImageAlt: "Klyra Works: software a la medida para pymes de Ecuador",
  },

  common: {
    skipToContent: "Saltar al contenido",
    homeLinkLabel: "Klyra Works, ir al inicio",
    opensInNewTab: "(se abre en una pestaña nueva)",
  },

  header: {
    nav: {
      label: "Principal",
      services: "Servicios",
      projects: "Proyectos",
      process: "Proceso",
      contact: "Contacto",
    },
    cta: "Cotizar proyecto",
    menuOpen: "Menú",
    menuClose: "Cerrar menú",
  },

  languageSwitcher: {
    label: "Idioma",
    names: {
      es: "Español",
      en: "English",
    },
  },

  hero: {
    title: "Software a la medida para que tu negocio trabaje mejor",
    lead: "Somos un estudio de La Maná, Cotopaxi. Creamos páginas web, sistemas y bots para pymes de Ecuador: herramientas sencillas que resuelven problemas concretos de tu día a día.",
    primaryCta: "Solicitar consultoría gratuita",
    secondaryCta: "Escribir por WhatsApp",
    meta: "Consultoría inicial gratuita · Atención de lunes a viernes, 8:00–18:00",
    preview: {
      caption: "Así funcionaba El Restaurador, uno de nuestros proyectos",
      chat: {
        botName: "El Restaurador",
        botStatus: "bot",
        message: "Servicio registrado: cambio de aceite · Placa PBX-1234 · $35,00",
        time: "09:42",
      },
      panel: {
        title: "Servicios de hoy",
        columns: {
          service: "Servicio",
          plate: "Placa",
          amount: "Monto",
          status: "Estado",
        },
        rows: [
          { service: "Cambio de aceite", plate: "PBX-1234", amount: "$35,00", status: "Pagado", paid: true },
          { service: "Alineación y balanceo", plate: "GSC-0871", amount: "$28,00", status: "Pendiente", paid: false },
          { service: "Cambio de pastillas de freno", plate: "MBA-2290", amount: "$60,00", status: "Pagado", paid: true },
        ],
      },
    },
  },

  services: {
    title: "Qué hacemos",
    lead: "Seis formas de ayudarte, desde tu primera página web hasta conectar los sistemas que ya usas.",
    items: {
      "desarrollo-medida": {
        title: "Desarrollo a la medida",
        description:
          "Sistemas hechos para la forma en que trabaja tu negocio: inventario, turnos, ventas o lo que necesites controlar.",
      },
      "paginas-web": {
        title: "Páginas web",
        description: "Sitios rápidos y claros que explican lo que ofreces y facilitan que te contacten.",
      },
      consultoria: {
        title: "Consultoría",
        description: "Te ayudamos a decidir qué tecnología conviene a tu negocio antes de invertir.",
      },
      "apps-moviles": {
        title: "Aplicaciones móviles",
        description: "Apps para que tus clientes o tu equipo resuelvan tareas desde el celular.",
      },
      integracion: {
        title: "Integración de sistemas",
        description:
          "Conectamos tus herramientas (hojas de cálculo, WhatsApp, Telegram, tus sistemas actuales) para que los datos no se copien a mano.",
      },
      soporte: {
        title: "Soporte y mantenimiento",
        description: "Seguimos contigo después del lanzamiento con ajustes, actualizaciones y respaldo.",
      },
    },
  },

  cases: {
    title: "Proyectos reales",
    lead: "Dos sistemas que construimos para resolver problemas concretos. Te contamos el problema, la solución y el resultado.",
    folioPrefix: "Caso",
    labels: {
      problem: "Problema",
      solution: "Solución",
      result: "Resultado",
      stack: "Tecnologías",
    },
    items: {
      restaurador: {
        title: "El Restaurador",
        kind: "Sistema para un taller de tricimotos",
        problem:
          "Los servicios y pagos del taller se anotaban a mano, y costaba saber qué se había hecho a cada vehículo y qué faltaba cobrar.",
        solution:
          "Un bot de Telegram para registrar cada servicio desde el celular y un panel web de administración para revisar el historial y controlar los pagos.",
        result: "El taller reunió los historiales y pagos en un solo lugar. El sistema estuvo en uso y ya no está activo.",
        stack: ["Next.js", "PostgreSQL", "Python", "Telegram API"],
        preview: {
          label: "Vista de ejemplo del panel de administración de El Restaurador",
          title: "Historial del vehículo",
          plate: "PBX-1234",
          vehicle: "Chevrolet Aveo · 2016",
          entries: [
            { date: "12 nov", service: "Cambio de aceite", amount: "$35,00", status: "Pagado", paid: true },
            { date: "28 oct", service: "Revisión de frenos", amount: "$20,00", status: "Pagado", paid: true },
            { date: "03 oct", service: "Cambio de batería", amount: "$95,00", status: "Pendiente", paid: false },
          ],
          pendingLabel: "Por cobrar",
          pendingAmount: "$95,00",
        },
      },
      finanzas: {
        title: "Bot de Finanzas Personales",
        kind: "Automatización",
        problem: "Llevar ingresos, gastos y metas de ahorro en hojas de cálculo era tedioso y se terminaba abandonando.",
        solution:
          "Un bot de Telegram al que le escribes como a una persona, por ejemplo “gasté 12 en almuerzo”, y que registra, clasifica y responde consultas sobre ingresos, egresos, metas y ahorros.",
        result: "Registrar un movimiento toma segundos y el resumen siempre está al día.",
        stack: ["Google Apps Script", "Telegram API", "IA"],
        preview: {
          label: "Conversación de ejemplo con el Bot de Finanzas Personales",
          botName: "Finanzas",
          /** Avance de la meta de ahorro que muestra la última respuesta (en %). */
          goalProgress: 53,
          messages: [
            { from: "user", text: "gasté 12 en almuerzo", time: "13:05" },
            {
              from: "bot",
              text: "Registrado: $12,00 en Alimentación. Este mes llevas $148,50 en esa categoría.",
              time: "13:05",
            },
            { from: "user", text: "¿cuánto me falta para la meta de la moto?", time: "13:06" },
            { from: "bot", text: "Llevas $640 de $1.200 (53 %). Te faltan $560.", time: "13:06" },
          ],
        },
      },
    },
  },

  process: {
    title: "Cómo trabajamos",
    steps: [
      {
        title: "Descubrimiento",
        description:
          "Conversamos sobre tu negocio y el problema que quieres resolver. Esta primera consultoría es gratuita.",
      },
      {
        title: "Diseño y planificación",
        description: "Definimos juntos qué vamos a construir, cómo se verá y en qué orden.",
      },
      {
        title: "Desarrollo",
        description: "Construimos la solución según lo acordado.",
      },
      {
        title: "Testing y QA",
        description: "Probamos todo en celulares y computadoras antes de entregarlo.",
      },
      {
        title: "Lanzamiento y soporte",
        description: "Publicamos, capacitamos a tu equipo y seguimos disponibles después del lanzamiento.",
      },
    ],
  },

  stack: {
    title: "Con qué construimos",
    lead: "Tecnología actual y probada, elegida según lo que tu proyecto necesita.",
    groups: {
      web: {
        title: "Web",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      },
      backend: {
        title: "Backend y datos",
        items: ["Python", "PostgreSQL"],
      },
      bots: {
        title: "Bots y automatización",
        items: ["Telegram", "WhatsApp", "Google Apps Script"],
      },
      ia: {
        title: "IA aplicada",
        items: ["Chatbots", "Asistentes integrados en tus productos"],
      },
    },
  },

  commitments: {
    title: "Lo que te garantizamos",
    items: [
      {
        title: "Consultoría inicial gratuita",
        description: "Antes de cotizar, entendemos tu negocio sin costo.",
      },
      {
        title: "Atención en horario laboral",
        description:
          "Te atendemos de lunes a viernes, de 8:00 a 18:00 (hora de Ecuador), por el canal que prefieras.",
      },
      {
        title: "Soporte después del lanzamiento",
        description: "No te dejamos solo cuando el proyecto sale al aire.",
      },
      {
        title: "Capacitación incluida",
        description: "Enseñamos a tu equipo a usar lo que construimos.",
      },
    ],
  },

  contact: {
    title: "Cuéntanos qué necesitas",
    lead: "Te atendemos de lunes a viernes, de 8:00 a 18:00. La primera consultoría es gratuita.",
    channels: {
      title: "Otros canales",
      whatsapp: "WhatsApp",
      email: "Correo",
      phone: "Teléfono",
      instagram: "Instagram",
      location: "Ubicación",
      locationValue: "La Maná, Cotopaxi, Ecuador",
      hours: "Lunes a viernes, 8:00–18:00 (hora de Ecuador)",
    },
    form: {
      name: { label: "Nombre", placeholder: "Tu nombre" },
      business: { label: "Negocio", placeholder: "Nombre de tu negocio" },
      email: { label: "Correo electrónico", placeholder: "tu@correo.com" },
      phone: { label: "Teléfono", optional: "(opcional)", placeholder: "+593 99 999 9999" },
      service: {
        label: "Servicio de interés",
        placeholder: "Elige una opción",
        other: "Otro o aún no lo sé",
      },
      message: {
        label: "Mensaje",
        placeholder: "Cuéntanos sobre tu negocio y qué te gustaría resolver",
      },
      honeypot: "No llenes este campo",
      privacyNotice: "Al enviar aceptas nuestra",
      privacyLink: "Política de privacidad",
      submit: "Enviar mensaje",
      sending: "Enviando…",
    },
    success: {
      title: "Mensaje enviado",
      text: "Recibimos tu mensaje. Te responderemos en nuestro horario de atención (lun–vie, 8:00–18:00).",
      whatsapp: "Si es urgente, escríbenos por WhatsApp",
    },
    failure: {
      title: "No pudimos enviar tu mensaje",
      text: "Inténtalo de nuevo en unos minutos o escríbenos directamente.",
      tooManyRequests: "Recibimos varios envíos seguidos. Espera unos minutos o escríbenos directamente.",
      email: "Escribir un correo",
      whatsapp: "Escribir por WhatsApp",
    },
    errors: {
      name_too_short: "Escribe tu nombre (mínimo 2 caracteres).",
      name_too_long: "El nombre es demasiado largo (máximo 80 caracteres).",
      business_too_short: "Escribe el nombre de tu negocio (mínimo 2 caracteres).",
      business_too_long: "El nombre del negocio es demasiado largo (máximo 120 caracteres).",
      email_invalid: "Escribe un correo válido, por ejemplo nombre@correo.com.",
      email_too_long: "El correo es demasiado largo (máximo 160 caracteres).",
      phone_invalid: "Escribe un teléfono válido, solo números, espacios o guiones.",
      service_required: "Elige el servicio que te interesa.",
      message_too_short: "Cuéntanos un poco más (mínimo 20 caracteres).",
      message_too_long: "El mensaje es demasiado largo (máximo 2000 caracteres).",
      invalid: "Revisa este campo.",
      summary: "Revisa los campos marcados.",
    },
  },

  footer: {
    tagline: "Software a la medida para pymes de Ecuador.",
    columns: {
      services: "Servicios",
      studio: "Estudio",
      contact: "Contacto",
      legal: "Legal",
    },
    studioLinks: {
      projects: "Proyectos",
      process: "Proceso",
      contact: "Contacto",
    },
    legalLinks: {
      privacy: "Política de privacidad",
      terms: "Términos de uso",
    },
    copyright: "© {year} Klyra Works · La Maná, Cotopaxi, Ecuador",
  },

  whatsapp: {
    message: "Hola, Klyra Works. Me gustaría cotizar un proyecto para mi negocio.",
    fabLabel: "Escribir por WhatsApp",
  },

  legal: {
    lastUpdated: "Última actualización",
    toc: "En esta página",
    backToHome: "Volver al inicio",
    privacy: {
      title: "Política de privacidad",
      description: "Cómo tratamos los datos que nos envías a través de klyraworks.com.",
    },
    terms: {
      title: "Términos de uso",
      description: "Condiciones de uso del sitio web de Klyra Works.",
    },
  },

  notFound: {
    title: "No encontramos esta página",
    text: "Puede que el enlace esté mal escrito o que la página ya no exista.",
    back: "Volver al inicio",
    metaTitle: "Página no encontrada",
  },
}

export default es
