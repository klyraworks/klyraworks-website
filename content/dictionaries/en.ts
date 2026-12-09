import type { Dictionary } from "./types"

/**
 * English dictionary. Must match the shape of es.ts (a missing key breaks the build).
 * Placeholders: {year} in the copyright is replaced in the component.
 */
const en: Dictionary = {
  meta: {
    siteName: "Klyra Works",
    titleTemplate: "%s · Klyra Works",
    homeTitle: "Klyra Works · Custom software for small businesses in Ecuador",
    homeDescription:
      "A studio based in La Maná, Cotopaxi. We build websites, systems and bots for small businesses in Ecuador. Free initial consultation.",
    ogImageAlt: "Klyra Works: custom software for small businesses in Ecuador",
  },

  common: {
    skipToContent: "Skip to content",
    homeLinkLabel: "Klyra Works, go to home page",
    opensInNewTab: "(opens in a new tab)",
  },

  header: {
    nav: {
      label: "Main",
      services: "Services",
      projects: "Projects",
      process: "Process",
      contact: "Contact",
    },
    cta: "Get a quote",
    menuOpen: "Menu",
    menuClose: "Close menu",
  },

  languageSwitcher: {
    label: "Language",
    names: {
      es: "Español",
      en: "English",
    },
  },

  hero: {
    title: "Custom software that helps your business run better",
    lead: "We're a studio based in La Maná, Cotopaxi, Ecuador. We build websites, systems and bots for small businesses: simple tools that solve real day-to-day problems.",
    primaryCta: "Get a free consultation",
    secondaryCta: "Message us on WhatsApp",
    meta: "Free initial consultation · Monday to Friday, 8:00 am – 6:00 pm",
    preview: {
      caption: "This is how El Restaurador, one of our projects, works",
      chat: {
        botName: "El Restaurador",
        botStatus: "bot",
        message: "Service logged: oil change · Plate PBX-1234 · $35.00",
        time: "9:42 am",
      },
      panel: {
        title: "Today's services",
        columns: {
          service: "Service",
          plate: "Plate",
          amount: "Amount",
          status: "Status",
        },
        rows: [
          { service: "Oil change", plate: "PBX-1234", amount: "$35.00", status: "Paid", paid: true },
          { service: "Wheel alignment and balancing", plate: "GSC-0871", amount: "$28.00", status: "Pending", paid: false },
          { service: "Brake pad replacement", plate: "MBA-2290", amount: "$60.00", status: "Paid", paid: true },
        ],
      },
    },
  },

  services: {
    title: "What we do",
    lead: "Six ways we can help, from your first website to connecting the systems you already use.",
    items: {
      "desarrollo-medida": {
        title: "Custom development",
        description:
          "Systems built around the way your business works: inventory, scheduling, sales or whatever you need to keep track of.",
      },
      "paginas-web": {
        title: "Websites",
        description: "Fast, clear sites that explain what you offer and make it easy for people to reach you.",
      },
      consultoria: {
        title: "Consulting",
        description: "We help you decide which technology is right for your business before you invest.",
      },
      "apps-moviles": {
        title: "Mobile apps",
        description: "Apps that let your customers or your team get things done from their phone.",
      },
      integracion: {
        title: "Systems integration",
        description:
          "We connect your tools (spreadsheets, WhatsApp, Telegram, your current systems) so data no longer has to be copied by hand.",
      },
      soporte: {
        title: "Support and maintenance",
        description: "We stay with you after launch with adjustments, updates and backup.",
      },
    },
  },

  cases: {
    title: "Real projects",
    lead: "Two systems we built to solve specific problems. Here's the problem, the solution and the result.",
    folioPrefix: "Case",
    labels: {
      problem: "Problem",
      solution: "Solution",
      result: "Result",
      stack: "Technologies",
    },
    items: {
      restaurador: {
        title: "El Restaurador",
        kind: "Management system for an auto repair shop",
        problem:
          "The shop's services and payments were written down by hand, and it was hard to know what had been done to each vehicle and what was still unpaid.",
        solution:
          "A Telegram bot to log every service from a phone, plus a web admin panel to review the history and keep track of payments.",
        result: "All of the shop's information in one place, available at any time.",
        stack: ["Next.js", "PostgreSQL", "Python", "Telegram API"],
        preview: {
          label: "Sample view of the El Restaurador admin panel",
          title: "Vehicle history",
          plate: "PBX-1234",
          vehicle: "Chevrolet Aveo · 2016",
          entries: [
            { date: "Nov 12", service: "Oil change", amount: "$35.00", status: "Paid", paid: true },
            { date: "Oct 28", service: "Brake inspection", amount: "$20.00", status: "Paid", paid: true },
            { date: "Oct 3", service: "Battery replacement", amount: "$95.00", status: "Pending", paid: false },
          ],
          pendingLabel: "Outstanding",
          pendingAmount: "$95.00",
        },
      },
      finanzas: {
        title: "Personal Finance Bot",
        kind: "Automation",
        problem: "Tracking income, expenses and savings goals in spreadsheets was tedious, and people ended up giving up.",
        solution:
          "A Telegram bot you message like you would a person, for example “spent 12 on lunch”, that logs, categorizes and answers questions about income, expenses, goals and savings.",
        result: "Logging a transaction takes seconds and the summary is always up to date.",
        stack: ["Google Apps Script", "Telegram API", "AI"],
        preview: {
          label: "Sample conversation with the Personal Finance Bot",
          botName: "Finances",
          /** Avance de la meta de ahorro que muestra la última respuesta (en %). */
          goalProgress: 53,
          messages: [
            { from: "user", text: "spent 12 on lunch", time: "1:05 pm" },
            {
              from: "bot",
              text: "Logged: $12.00 in Food. You've spent $148.50 in that category this month.",
              time: "1:05 pm",
            },
            { from: "user", text: "how much is left for the motorcycle goal?", time: "1:06 pm" },
            { from: "bot", text: "You have $640 of $1,200 (53%). $560 to go.", time: "1:06 pm" },
          ],
        },
      },
    },
  },

  process: {
    title: "How we work",
    steps: [
      {
        title: "Discovery",
        description: "We talk about your business and the problem you want to solve. This first consultation is free.",
      },
      {
        title: "Design and planning",
        description: "Together we define what we'll build, how it will look and in what order.",
      },
      {
        title: "Development",
        description: "We build the solution as agreed.",
      },
      {
        title: "Testing and QA",
        description: "We test everything on phones and computers before handing it over.",
      },
      {
        title: "Launch and support",
        description: "We go live, train your team and stay available after launch.",
      },
    ],
  },

  stack: {
    title: "What we build with",
    lead: "Modern, proven technology, chosen based on what your project needs.",
    groups: {
      web: {
        title: "Web",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      },
      backend: {
        title: "Backend and data",
        items: ["Python", "PostgreSQL"],
      },
      bots: {
        title: "Bots and automation",
        items: ["Telegram", "WhatsApp", "Google Apps Script"],
      },
      ia: {
        title: "Applied AI",
        items: ["Chatbots", "Assistants built into your products"],
      },
    },
  },

  commitments: {
    title: "What we guarantee",
    items: [
      {
        title: "Free initial consultation",
        description: "Before we quote, we get to know your business at no cost.",
      },
      {
        title: "Available during business hours",
        description:
          "We're available Monday to Friday, 8:00 am – 6:00 pm (Ecuador time), on whichever channel you prefer.",
      },
      {
        title: "Support after launch",
        description: "We don't leave you on your own once the project goes live.",
      },
      {
        title: "Training included",
        description: "We teach your team how to use what we build.",
      },
    ],
  },

  contact: {
    title: "Tell us what you need",
    lead: "We're available Monday to Friday, 8:00 am – 6:00 pm. The first consultation is free.",
    channels: {
      title: "Other channels",
      whatsapp: "WhatsApp",
      email: "Email",
      phone: "Phone",
      instagram: "Instagram",
      location: "Location",
      locationValue: "La Maná, Cotopaxi, Ecuador",
      hours: "Monday to Friday, 8:00 am – 6:00 pm (Ecuador time)",
    },
    form: {
      name: { label: "Name", placeholder: "Your name" },
      business: { label: "Business", placeholder: "Your business name" },
      email: { label: "Email", placeholder: "you@example.com" },
      phone: { label: "Phone", optional: "(optional)", placeholder: "+593 99 999 9999" },
      service: {
        label: "Service you're interested in",
        placeholder: "Choose an option",
        other: "Other or not sure yet",
      },
      message: {
        label: "Message",
        placeholder: "Tell us about your business and what you'd like to solve",
      },
      honeypot: "Leave this field empty",
      privacyNotice: "By sending this form you accept our",
      privacyLink: "Privacy policy",
      submit: "Send message",
      sending: "Sending…",
    },
    success: {
      title: "Message sent",
      text: "We received your message. We'll get back to you during our business hours (Mon–Fri, 8:00 am – 6:00 pm, Ecuador time).",
      whatsapp: "If it's urgent, message us on WhatsApp",
    },
    failure: {
      title: "We couldn't send your message",
      text: "Please try again in a few minutes or contact us directly.",
      tooManyRequests: "We received several messages in a row. Please wait a few minutes or contact us directly.",
      email: "Send an email",
      whatsapp: "Message us on WhatsApp",
    },
    errors: {
      name_too_short: "Enter your name (at least 2 characters).",
      name_too_long: "The name is too long (80 characters max).",
      business_too_short: "Enter your business name (at least 2 characters).",
      business_too_long: "The business name is too long (120 characters max).",
      email_invalid: "Enter a valid email, for example name@example.com.",
      email_too_long: "The email is too long (160 characters max).",
      phone_invalid: "Enter a valid phone number using only digits, spaces or dashes.",
      service_required: "Choose the service you're interested in.",
      message_too_short: "Tell us a bit more (at least 20 characters).",
      message_too_long: "The message is too long (2000 characters max).",
      invalid: "Please check this field.",
      summary: "Please check the highlighted fields.",
    },
  },

  footer: {
    tagline: "Custom software for small businesses in Ecuador.",
    columns: {
      services: "Services",
      studio: "Studio",
      contact: "Contact",
      legal: "Legal",
    },
    studioLinks: {
      projects: "Projects",
      process: "Process",
      contact: "Contact",
    },
    legalLinks: {
      privacy: "Privacy policy",
      terms: "Terms of use",
    },
    copyright: "© {year} Klyra Works · La Maná, Cotopaxi, Ecuador",
  },

  whatsapp: {
    message: "Hi Klyra Works, I'd like a quote for a project for my business.",
    fabLabel: "Message us on WhatsApp",
  },

  legal: {
    lastUpdated: "Last updated",
    toc: "On this page",
    backToHome: "Back to home",
    privacy: {
      title: "Privacy policy",
      description: "How we handle the information you send us through klyraworks.com.",
    },
    terms: {
      title: "Terms of use",
      description: "Terms for using the Klyra Works website.",
    },
  },

  notFound: {
    title: "We couldn't find this page",
    text: "The link may be mistyped, or the page may no longer exist.",
    back: "Back to home",
    metaTitle: "Page not found",
  },
}

export default en
