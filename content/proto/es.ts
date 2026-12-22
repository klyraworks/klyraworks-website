import main from "@/content/dictionaries/es"

/*
 * Textos del sitio en español. Cada idioma tiene un archivo con esta
 * misma forma (types.ts); para añadir uno basta con copiarlo y traducirlo.
 * Lo marcado con **…** es el realce de los rótulos y {n} se rellena con fill().
 * Los datos de los escenarios son de ejemplo: ilustran un negocio cualquiera.
 */

/** Del caso del sitio actual, solo lo que usa este sitio */
type CaseText = { title: string; kind: string; problem: string; solution: string; result: string; stack: readonly string[] }

export const pick = ({ title, kind, problem, solution, result, stack }: CaseText) => ({
  title,
  kind,
  problem,
  solution,
  result,
  stack: [...stack],
})

const es = {

  common: {
    skip: "Saltar al contenido",
    newTab: "(se abre en una pestaña nueva)",
    waMessage: main.whatsapp.message,
    sample: "Datos de ejemplo",
    back: "Volver",
  },

  hud: {
    home: "Klyra Works, ir al inicio",
    quote: "Cotizar",
    language: "Idioma",
    names: { ...main.languageSwitcher.names },
    toLight: "Usar tema claro",
    toDark: "Usar tema oscuro",
  },

  hero: {
    chapter: "Inicio",
    eyebrow: "Estudio de software en La Maná, Cotopaxi",
    title: "Software a la medida para que tu negocio **trabaje mejor**",
    lead: "Páginas web, sistemas y bots para pymes de Ecuador. Herramientas sencillas, dentro de las apps que tu equipo ya usa, para problemas concretos de tu día a día.",
    cta: "Solicitar consultoría gratuita",
    wa: "Escribir por WhatsApp",
    meta: "Primera consultoría gratuita. Lunes a viernes, de 8:00 a 18:00",
    devices: {
      dash: "Ventas de la semana",
      today: "Hoy",
      orders: "Pedidos",
      owed: "Por cobrar",
      systems: "Sistemas",
      business: "Tu negocio",
      businessLine: "Pedidos y reservas en línea, todos los días",
      book: "Reservar",
      web: "Páginas web",
      noteHead: "Tu sistema · ahora",
      noteTitle: "Venta registrada",
      noteLine: "$24,50 en caja 1",
      apps: "Bots y apps",
    },
  },

  problems: {
    chapter: "Problemas",
    eyebrow: "Problemas que resolvemos",
    title: "¿Y en tu **negocio**?",
    lead: "Empezamos por el problema que te quita tiempo o dinero y construimos la herramienta más sencilla que lo resuelve. Estos son algunos que ya explicamos en nuestros vídeos.",
    tabs: "Problemas",
    caja: {
      title: "La caja no cuadra",
      kind: "Sistema de ventas y cierres",
      text: "Registro de ventas y cierres de turno para saber dónde está la diferencia.",
      viz: {
        head: "Cierre de caja",
        shift: "Turno tarde",
        rows: [
          ["Efectivo", "$640,00"],
          ["Transferencias", "$410,00"],
          ["Tarjeta", "$200,00"],
        ],
        expected: ["Esperado", "$1.250,00"],
        counted: ["Contado", "$1.235,00"],
        diff: ["Diferencia", "-$15,00"],
        foot: "Responsable: ____________",
        note: "¿Dónde quedaron los $15?",
      },
    },
    reservas: {
      title: "Reservas que se cruzan",
      kind: "Reservas en línea",
      text: "Bots y sistemas de reservas que nunca venden dos veces el mismo cupo.",
      viz: {
        head: "Salida 10:00",
        date: "sáb 18 oct",
        cols: ["Asiento", "Cliente", "Canal"],
        before: [
          ["04", "María V.", "Local"],
          ["07", "Pedro L.", "WhatsApp"],
        ],
        clash: [
          ["11", "Andrea M.", "WhatsApp"],
          ["11", "Carlos R.", "Llamada"],
        ],
        flag: "2 reservas, 1 asiento",
        after: [
          ["12", "Lucía T.", "Local"],
          ["15", "Jorge P.", "WhatsApp"],
        ],
        note: "¿Quién se queda con el 11?",
      },
    },
    gastos: {
      title: "Gastos en un chat",
      kind: "Bot de finanzas",
      text: "Como nuestro Bot de Finanzas Personales: le escribes como a una persona y el gasto queda registrado.",
      link: "Ver el caso del bot de finanzas",
      viz: {
        card: "Alimentación · octubre",
        amount: "$148,50",
        share: "58 % de tus gastos del mes",
      },
    },
    web: {
      title: "Tu negocio en internet",
      kind: "Página web",
      text: "Páginas web rápidas y claras que explican lo que ofreces y facilitan que te contacten.",
      viz: {
        url: "tunegocio.ec",
        brand: "Tu negocio",
        nav: ["Servicios", "Horarios", "Ubicación"],
        open: "Abierto · 8:00 a 18:00",
        title: "Lo que ofreces, claro desde el primer vistazo",
        text: "Servicios, precios y cómo llegar en un solo lugar.",
        cta: "Escríbenos",
        map: "Cómo llegar",
        toast: "Nuevo mensaje",
        toastLine: "desde tu página web",
      },
    },
  },

  services: {
    chapter: "Servicios",
    eyebrow: "Servicios",
    title: "Lo que **construimos**",
    lead: "Seis formas de ayudarte, desde tu primera página web hasta conectar los sistemas que ya usas.",
    items: [
      {
        title: "Desarrollo a la medida",
        text: "Sistemas hechos para la forma en que trabaja tu negocio: inventario, turnos, ventas o lo que necesites controlar.",
      },
      { title: "Páginas web", text: "Sitios rápidos y claros que explican lo que ofreces y facilitan que te contacten." },
      { title: "Consultoría", text: "Te ayudamos a decidir qué tecnología conviene a tu negocio antes de invertir." },
      { title: "Aplicaciones móviles", text: "Apps para que tus clientes o tu equipo resuelvan tareas desde el celular." },
      {
        title: "Integración de sistemas",
        text: "Conectamos tus herramientas (hojas de cálculo, WhatsApp, Telegram, tus sistemas actuales) para que los datos no se copien a mano.",
      },
      { title: "Soporte y mantenimiento", text: "Seguimos contigo después del lanzamiento con ajustes, actualizaciones y respaldo." },
    ],
  },

  cases: {
    chapter: "Casos reales",
    eyebrow: "Casos reales",
    title: "Sistemas **a medida**",
    lead: "Del registro de servicios en un taller a las finanzas personales. Explora los tres proyectos.",
    facts: { problem: "Problema", solution: "Solución", result: "Resultado" },
    tech: "Tecnologías",
    cta: "Ver el caso completo",
    brief: {
      supermoto: "Los mecánicos registraban cada servicio por Telegram y los clientes consultaban el historial de su moto con la placa.",
      "el-restaurador": "Los mecánicos registraban cada trabajo por Telegram y el dueño revisaba historiales y pagos en un panel. Ya no está activo.",
      finanzas: "Le escribes como a una persona y el bot registra el gasto, lo clasifica y te dice cuánto llevas.",
    },
    items: {
      // Funciones según el contrato (Anexo A). Sus datos operativos son confidenciales: los dibujos usan ejemplos
      supermoto: {
        title: "Super Moto",
        kind: "Sistema para un taller de motos",
        problem: "El taller necesitaba registrar sus servicios, darles seguimiento y permitir que cada cliente consultara el historial de su moto.",
        solution: "Un bot de Telegram para registrar los servicios, un portal de consulta por placa para los clientes y un panel web para el dueño.",
        result: "El sistema funcionó en el taller en agosto de 2026 y ya no está activo.",
        stack: ["Next.js", "PostgreSQL", "Python", "Telegram API"],
        headline: "Super **Moto**",
        flow: ["Telegram", "Bot", "Panel y portal"],
        scenes: {
          bot: {
            label: "El bot",
            title: "Un servicio, un **mensaje**",
            sub: "El mecánico enviaba la placa, el total, lo pendiente y el trabajo. El bot calculaba cuánto se había pagado.",
            steps: ["El bot indica el formato", "El mecánico envía el servicio en un mensaje", "Queda registrado con su saldo"],
            viz: {
              name: "Bot del taller",
              ask: "Envíame el servicio",
              hint: "placa · total · pendiente · trabajo",
              message: "ABC-123 35 10p cambio de aceite y filtro",
              typing: "ABC-123 35 10p cambio…",
              ok: "Registrado: $25,00 pagados, $10,00 pendientes",
            },
          },
          escaneo: {
            label: "El cliente",
            title: "El historial, con la **placa**",
            sub: "Cada cliente podía ver qué se le hizo a su moto y cuándo. Los montos y saldos nunca aparecían en el portal.",
            steps: ["El cliente abre el portal con un código QR", "Escribe la placa de su moto", "Y ve la fecha y el detalle de cada servicio"],
            viz: {
              sign: "Super Moto",
              scan: "Escanea",
              scanLine: "Consulta con tu placa",
              phone: "Historial · ABC-123",
              done: "Completo",
            },
          },
          panel: {
            label: "El panel",
            title: "Un **panel** para el dueño",
            sub: "Reunía servicios, clientes y vehículos. Solo el dueño y los encargados podían entrar.",
            steps: ["Servicios e historial por período", "Y los saldos pendientes, a la vista"],
            viz: {
              label: "Panel del taller",
              services: "Servicios",
              owed: "Por cobrar",
              days: ["L", "M", "X", "J", "V", "S", "D"],
              debt: "Cambio de batería",
              debtLine: "ABC-123 · pendiente",
            },
          },
        },
      },
      "el-restaurador": {
        ...pick(main.cases.items.restaurador),
        headline: "El **Restaurador**",
        flow: ["Telegram", "Bot", "Panel web"],
        scenes: {
          problema: {
            label: "El problema",
            title: "Todo en un **cuaderno**",
            sub: "Un taller con clientes fieles y dos mecánicos. Los servicios y los pagos se anotaban a mano, y costaba saber qué se había hecho a cada vehículo.",
            steps: [
              "Llega un cliente de siempre",
              "Pregunta qué le hicieron a su moto hace 8 meses",
              "Toca buscar en el cuaderno",
              "Y el trabajo en curso se detiene",
            ],
            viz: {
              ask: "¿Qué le hicieron a mi moto hace 8 meses?",
              running: "Reparación en curso",
              paused: "En pausa, buscando en el cuaderno",
              crew: "2 mecánicos",
              minutes: "min",
            },
          },
          bot: {
            label: "El bot",
            title: "Un bot en una app que **ya tienen**",
            sub: "El mecánico registraba cada trabajo con un mensaje de Telegram desde su celular.",
            steps: ["El bot pide los datos del trabajo", "El mecánico los envía en un mensaje", "Queda registrado al instante"],
            viz: {
              name: "Bot del taller",
              ask: "Envíame el trabajo terminado",
              hint: "placa · monto · pagado · trabajo",
              message: "ABC-123 · $35 · pagado · cambio de aceite y filtro",
              typing: "ABC-123 · $35 · pagado · cambio…",
              ok: "Registrado: ABC-123, $35,00",
            },
          },
          historial: {
            label: "El historial",
            title: "Cada trabajo queda **registrado**",
            sub: "Cada servicio quedaba registrado con fecha, kilometraje y monto. El taller podía responder al cliente en segundos.",
            steps: ["El cliente pregunta", "Aparece el historial de su vehículo", "Y la fecha de su próximo mantenimiento"],
            viz: {
              ask: "¿Qué le hicieron a mi moto?",
              label: "Historial",
              rows: [
                { date: "14 oct 2026", km: "12.480 km", job: "Cambio de aceite y filtro" },
                { date: "02 jul 2026", km: "11.200 km", job: "Revisión de frenos" },
                { date: "18 mar 2026", km: "9.100 km", job: "Cambio de cadena" },
              ],
              next: "Próximo: 15.480 km",
            },
          },
          escaneo: {
            label: "El cliente",
            note: "Propuesta de ampliación",
            title: "Tu cliente **escanea**",
            sub: "Propusimos que los clientes consultaran su historial con un código QR. Esta función no llegó a implementarse.",
            steps: ["Un código QR en la pared del taller", "El cliente lo escanea con su celular", "Y ve su historial completo"],
            viz: {
              sign: "Tu taller",
              scan: "Escanea",
              scanLine: "Tu historial al instante",
              phone: "Historial · ABC-123",
              done: "Completo",
            },
          },
          panel: {
            label: "El panel",
            title: "Un **panel** para el dueño",
            sub: "El dueño podía consultar los servicios, los cobros y los pagos pendientes desde el panel web.",
            steps: ["Servicios y cobros de la semana", "Y lo que falta cobrar, a la vista"],
            viz: {
              label: "Panel del taller",
              services: "Servicios",
              owed: "Por cobrar",
              days: ["L", "M", "X", "J", "V", "S", "D"],
              debt: "Cambio de batería",
              debtLine: "ABC-123 · pendiente",
            },
          },
        },
      },
      finanzas: {
        ...pick(main.cases.items.finanzas),
        headline: "Bot de **finanzas** personales",
        flow: ["Telegram", "Bot", "Tus cuentas"],
        scenes: {
          problema: {
            label: "El problema",
            title: "La hoja de cálculo se **abandona**",
            sub: "Llevar ingresos, gastos y metas de ahorro en hojas de cálculo era tedioso, y se terminaba dejando a medias.",
            steps: ["Los primeros días se anota todo", "Luego cuesta abrir la hoja", "Y el registro queda a medias"],
            viz: {
              title: "Mis gastos de octubre",
              cols: ["Fecha", "Concepto", "Monto"],
              rows: [
                ["01 oct", "Almuerzo", "$4,50"],
                ["01 oct", "Bus", "$0,30"],
                ["02 oct", "Café", "$1,25"],
                ["03 oct", "Almuerzo", "$5,00"],
              ],
              stale: "Sin registros desde el 03 oct",
            },
          },
          chat: {
            label: "El bot",
            title: "Le escribes como a una **persona**",
            sub: "Un bot de Telegram al que le escribes, por ejemplo “gasté 12 en almuerzo”. Él registra el gasto y lo clasifica.",
            steps: ["Escribes el gasto como lo dirías", "El bot lo registra en su categoría", "Y te dice cuánto llevas en el mes"],
            viz: {
              name: "Finanzas",
              message: "gasté 12 en almuerzo",
              ok: "Registrado: $12,00 en Alimentación",
              month: "Este mes llevas $148,50 en esa categoría.",
            },
          },
          resumen: {
            label: "El resumen",
            title: "El resumen siempre está al **día**",
            sub: "Cada movimiento suma a su categoría. Registrar uno toma segundos, así que el resumen no se queda atrás.",
            steps: ["Cada gasto cae en su categoría", "Y ves en qué se va el dinero"],
            viz: {
              label: "Gastos de octubre",
              categories: ["Alimentación", "Servicios", "Transporte", "Otros"],
              total: "Total del mes",
            },
          },
          meta: {
            label: "Las metas",
            title: "Y sabes cuánto te **falta**",
            sub: "El bot también responde consultas sobre ingresos, egresos, metas y ahorros.",
            steps: ["Preguntas por tu meta de ahorro", "El bot calcula tu avance y lo que falta"],
            viz: {
              ask: "¿Cuánto me falta para la meta de la moto?",
              goal: "Meta: moto",
              of: "de $1.200",
              /** Antes y después de la cifra resaltada */
              left: ["Te faltan ", ""],
            },
          },
        },
      },
    },
  },

  webs: {
    chapter: "Webs",
    eyebrow: "Sitios publicados",
    title: "Míralos **en línea**",
    lead: "Las pantallas son capturas de los sitios reales. Ábrelos y pruébalos.",
    pause: "Pausar animación",
    play: "Reproducir animación",
    sent: "Pedido listo para enviar",
    hydro: {
      kind: "Tienda de réplicas de hidrogel, Machala",
      name: "Hydro Blast",
      text: "El cliente elige en el catálogo y el pedido llega escrito al WhatsApp de la tienda, con modelos, colores y total.",
    },
    folio: {
      kind: "Portafolio de desarrollo",
      name: "Oscar Morán",
      text: "Proyectos interactivos, experiencia y formación. En español o en inglés, con tema claro u oscuro.",
      cta: "Ver el portafolio",
    },
  },

  reviews: {
    chapter: "Reseñas",
    eyebrow: "Reseñas en Google",
    title: "Lo que dicen **los clientes**",
    stars: "{n} de 5 estrellas",
    one: "{n} reseña en Google",
    many: "{n} reseñas en Google",
    write: "Escribir una reseña",
    read: "Ver en Google Maps",
    hint: "Para escribirla necesitas una cuenta de Google.",
    empty: "Todavía no hay reseñas con texto. Si trabajamos juntos, la tuya puede ser la primera.",
  },

  process: {
    chapter: "Cómo trabajamos",
    eyebrow: "Paso a paso",
    title: "Cómo **trabajamos**",
    step: "Paso {n}",
    items: [
      { title: "Descubrimiento", text: "Conversamos sobre tu negocio y el problema. Esta primera consultoría es gratuita." },
      { title: "Diseño y plan", text: "Definimos juntos qué vamos a construir, cómo se verá y en qué orden." },
      { title: "Desarrollo", text: "Construimos la solución según lo acordado y te mostramos avances." },
      { title: "Pruebas", text: "Probamos todo en celulares y computadoras antes de entregarlo." },
      { title: "Lanzamiento y soporte", text: "Publicamos, capacitamos a tu equipo y seguimos disponibles después." },
    ],
  },

  contact: {
    chapter: "Contacto",
    stamp: "HABLEMOS",
    title: "¿Qué problema quieres **resolver**?",
    lead: "Cuéntanos cómo trabajas hoy. La primera consultoría es gratuita y te atendemos de lunes a viernes, de 8:00 a 18:00 (hora de Ecuador).",
    wa: "Escribir por WhatsApp",
    mail: "Enviar un correo",
    email: "Correo",
    phone: "Teléfono",
    location: "Ubicación",
    country: "Ecuador",
    founder: {
      title: "¿Quién va a construir tu sistema?",
      lead: "Oscar Morán, fundador de Klyra Works y desarrollador full-stack. En su portafolio están sus proyectos, su experiencia y su formación.",
      cta: "Ver su portafolio",
    },
    sections: "Secciones de la página",
  },

  foot: {
    line: "© 2026 Klyra Works · La Maná, Ecuador",
    nav: "Legal",
    privacy: "Privacidad",
    terms: "Términos",
  },

  story: {
    back: "Todos los casos",
    eyebrow: "Caso real · {kind}",
    flow: "Cómo funciona: {steps}",
    flowJoin: ", luego ",
    index: "Partes del caso",
    now: "Parte {n} de {total}: {label}",
    partOf: "Parte {n} de {total}",
    chapter: "Parte {n} · {label}",
    replay: "Repetir la animación",
    replayPart: " de la parte {n}",
    next: "Otro caso",
    nextEyebrow: "Otro caso real · {kind}",
    nextCta: "Ver este caso",
    metaTitle: "Caso: {title}",
  },

  /* Portafolio de /es/oscarmoran. Datos fijos (enlaces, CV) en content/profile.ts */
  profile: {
    metaTitle: "Oscar Morán · Desarrollador FullStack",
    metaDescription:
      "Portafolio de Oscar Morán, desarrollador FullStack en Ecuador: Python, Django y Next.js en sistemas en producción, bots con IA y análisis de datos.",
    footLink: "Quién está detrás",
    hudCta: "Contacto",
    jobTitle: "Desarrollador FullStack",
    hero: {
      chapter: "Inicio",
      role: "Desarrollador FullStack · Python / Django · Ecuador",
      lead: "Construyo sistemas para problemas concretos: bots que registran el trabajo de un taller, paneles para el dueño y módulos administrativos en producción. Ahora estudio Ciencia de Datos para sumar análisis a lo que construyo.",
      cta: "Escribirme",
      projects: "Ver proyectos",
      ruler: "Trayectoria",
      steps: [
        ["2019", "Ingeniería en Software, UTEQ"],
        ["2024", "Primer sistema freelance, para un taller"],
        ["2024", "Desarrollador en EPUNEMI"],
        ["2025", "Ciencia de Datos, UEES"],
        ["Hoy", "Bots con IA y sistemas a la medida"],
      ],
    },
    projects: {
      chapter: "Proyectos",
      title: "Proyectos",
      lead: "Dos tienen su caso completo en Klyra Works. Los otros dos, su ficha aquí.",
      label: "Proyectos de Oscar Morán",
      slide: "{n} de {total}",
      prev: "Proyecto anterior",
      next: "Proyecto siguiente",
      goTo: "Ir al proyecto {n}: {name}",
      now: "Proyecto {n} de {total}: {name}",
      caseLink: "Ver el caso en Klyra Works",
      sheet: "Ver ficha",
      close: "Cerrar",
      openFuel: "Abrir el dashboard",
      sample: "Ejemplo",
      real: "Datos reales del bot",
      illustrative: "Forma ilustrativa",
      pause: "Pausar el carrusel",
      play: "Reanudar el carrusel",
      facts: { problem: "Problema", solution: "Solución", result: "Resultado", stack: "Tecnologías" },
      items: {
        "el-restaurador": {
          name: "El Restaurador",
          meta: "Bot y panel para un taller · Fuera de servicio",
          summary: "El sistema estuvo en uso y ya no está activo. Los mecánicos registraban trabajos en Telegram y el dueño revisaba los pagos en un panel.",
          stack: ["Python", "Next.js", "Railway", "Telegram API", "Claude"],
          // Mensaje y respuesta reales del bot (servicio #534) y la exportación de esa semana
          cover: {
            message: "26a 4 cambio de cable de acelerador",
            reply: "Servicio registrado #534",
            rows: [
              ["Tricimoto", "26 Amarilla (Quilotoa)"],
              ["Total", "$4.00"],
            ],
            week: "Semana 14–20 sep",
            services: "servicios",
            billed: "cobrado",
          },
        },
        finanzas: {
          name: "Bot de Finanzas Personales",
          meta: "Bot con IA · 2025 – hoy",
          summary: "Ingresos, gastos, metas y ahorros registrados escribiendo como a una persona. Un modelo de lenguaje interpreta cada mensaje.",
          stack: ["Google Apps Script", "Google Sheets", "Telegram API", "Claude"],
          // Respuestas reales del bot: balance de un mes y el avance de una meta
          cover: {
            message: "saldo",
            title: "Balance del mes",
            income: "Ingresos",
            expense: "Gastos",
            balance: "Balance",
            goal: "Meta: Universidad",
          },
        },
        combustible: {
          name: "Precios del combustible en Ecuador",
          meta: "Dashboard de datos · 2025",
          summary: "La evolución de los precios de 2020 a 2026, en el contexto de la eliminación de subsidios.",
          problem: "La eliminación de subsidios se discute sin ver los datos.",
          solution: "Una visualización interactiva de la evolución de los precios de 2020 a 2026, hecha con un dataset real.",
          result: "La subida, año por año, en un solo vistazo.",
          stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "shadcn/ui"],
          cover: {
            title: "Precio por galón (USD)",
            lines: ["Extra", "Diésel"],
            years: ["2020", "2022", "2024", "2026"],
            mark: "Fin del subsidio",
          },
        },
        taller: {
          name: "Sistema de gestión para taller",
          meta: "Sistema a la medida · 2024",
          summary: "Servicios, inventario con kardex, facturación y estados de cliente en un solo sistema.",
          problem: "Trabajos hechos que nunca se cobraban.",
          solution: "Control de servicios, inventario con kardex, facturación y estados de cliente, con registro automático de cada servicio.",
          result: "Se acabaron las pérdidas por trabajos sin facturar. Reportes en Excel y PDF e instalación local con Docker.",
          stack: ["Django", "PostgreSQL", "Ajax", "jQuery", "Docker"],
          cover: {
            head: "Servicios del día",
            cols: ["Servicio", "Estado"],
            rows: ["Cambio de aceite", "Pastillas de freno", "Alineación"],
            pending: "Pendiente",
            done: "Facturado",
            unbilled: "Sin facturar",
            stock: "Aceite 20W-50 en kardex",
          },
        },
      },
    },
    jobs: {
      chapter: "Experiencia",
      title: "Experiencia",
      lead: "Me incorporo rápido a equipos y stacks nuevos. Lo que más disfruto es encontrar el error que nadie encuentra.",
      stack: "Tecnologías",
      sheet: "Ver la ficha del proyecto",
      items: [
        {
          role: "Desarrollador Junior",
          org: "EPUNEMI · Equipo de Tecnología de la Información",
          place: "Guayaquil",
          dates: "ago 2024 – ago 2025",
          points: [
            "En mi segunda semana encontré la causa de un error crítico en los reportes de nómina y lo resolví procesando los datos que devolvía la consulta SQL heredada, sin tocar la lógica existente.",
            "Participé en el diseño de la base de datos y construí el módulo administrativo completo de la tienda virtual institucional.",
            "Acompañé a un pasante durante 3 meses: seguimiento del avance y buenas prácticas de programación.",
          ],
          stack: ["Django", "PostgreSQL", "JavaScript", "Ajax", "jQuery", "HTML5", "CSS3", "Bootstrap"],
        },
        {
          role: "Desarrollador freelance",
          org: "Sistema de gestión para taller mecánico",
          place: "Ecuador",
          dates: "2024",
          points: [
            "Diseñé y entregué un sistema administrativo completo: servicios, inventario con kardex, facturación y reportes. El registro automático de servicios acabó con los trabajos sin cobrar.",
          ],
          stack: ["Django", "PostgreSQL", "Ajax", "jQuery", "Docker"],
          sheet: "taller" as const,
        },
      ],
    },
    skills: {
      chapter: "Habilidades",
      title: "Habilidades",
      groups: [
        { title: "Backend", items: ["Python", "Django", "Django REST Framework", "SimpleJWT", "PostgreSQL", "SQL Server", "MySQL"] },
        { title: "Frontend", items: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "jQuery", "Ajax", "HTML5", "CSS3"] },
        { title: "Móvil", items: ["React Native", "Expo", "Supabase"] },
        { title: "Ciencia de datos", items: ["pandas", "NumPy", "Estadística aplicada", "Procesamiento de datasets"] },
        { title: "DevOps y otros", items: ["Docker", "Git", "GitHub", "Google Apps Script", "C#"] },
      ],
    },
    education: {
      chapter: "Formación",
      title: "Formación",
      items: [
        {
          title: "Ingeniería en Ciencia de Datos",
          note: "",
          org: "UEES · Universidad de Especialidades Espíritu Santo",
          dates: "2025 – hoy",
          text: "Análisis de datos masivos, estadística aplicada y proyectos de impacto social y económico.",
        },
        {
          title: "Ingeniería en Software",
          note: "cursada parcialmente",
          org: "UTEQ · Universidad Técnica Estatal de Quevedo",
          dates: "2019 – 2022",
          text: "Programación estructurada, estructuras de datos y fundamentos de desarrollo de software.",
        },
      ],
      languages: "Idiomas",
      languageList: [
        ["Español", "nativo"],
        ["Inglés", "intermedio, lectura y escucha"],
      ],
    },
    contact: {
      chapter: "Contacto",
      title: "Escríbeme",
      lead: "Busco proyectos y equipos donde el software resuelva algo concreto.",
      copy: "Copiar",
      copied: "Copiado",
      copiedStatus: "Correo copiado",
      copyFailed: "No se pudo copiar. Selecciona el correo a mano.",
      cv: "Descargar CV (PDF)",
    },
  },

  legal: {
    back: "Volver al inicio",
    docs: "Documentos legales",
    toc: main.legal.toc,
    updated: main.legal.lastUpdated,
    privacy: {
      label: "Privacidad",
      headline: "Política de **privacidad**",
      ...main.legal.privacy,
    },
    terms: {
      label: "Términos",
      headline: "Términos de **uso**",
      ...main.legal.terms,
    },
  },
}

export default es
