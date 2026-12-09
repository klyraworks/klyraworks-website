import main from "@/content/dictionaries/es"

/*
 * Textos del prototipo en español. Cada idioma tiene un archivo con esta
 * misma forma (types.ts); para añadir uno basta con copiarlo y traducirlo.
 * Lo marcado con **…** es el realce de los rótulos y {n} se rellena con fill().
 * Los datos de los escenarios son de ejemplo: ilustran un negocio cualquiera.
 */

/** Del caso del sitio actual, solo lo que usa el prototipo */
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
  meta: {
    title: "Klyra Works · Prototipo de rediseño",
    description: "Prototipo del nuevo recorrido de klyraworks.com, con el lenguaje visual de los vídeos.",
  },

  common: {
    skip: "Saltar al contenido",
    newTab: "(se abre en una pestaña nueva)",
    waMessage: main.whatsapp.message,
    sample: "Datos de ejemplo",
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
    title: "Esto ya está **funcionando**",
    lead: "Dos sistemas que construimos para resolver problemas concretos. Cada caso tiene su página con el recorrido completo, escena por escena.",
    facts: { problem: "Problema", solution: "Solución", result: "Resultado" },
    tech: "Tecnologías",
    cta: "Ver el caso completo",
    items: {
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
            sub: "El mecánico registra cada trabajo con un mensaje de Telegram, desde el celular que ya usa. Sin apps nuevas que aprender.",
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
            sub: "Cada servicio se guarda con fecha, kilometraje y monto. La respuesta al cliente sale en segundos.",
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
            sub: "Con un código QR en el taller, el cliente consulta el historial de su vehículo sin preguntar a nadie. Es una ampliación que proponemos, todavía no está en el sistema.",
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
            sub: "El dueño revisa servicios, cobros y pendientes en un panel web, desde cualquier lugar.",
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
    form: "¿Prefieres un formulario? Usa el de la página actual",
  },

  foot: {
    line: "© 2026 Klyra Works · Prototipo de rediseño",
    nav: "Legal",
    privacy: "Privacidad",
    terms: "Términos",
    current: "Página actual",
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
