import main from "@/content/dictionaries/en"
import { pick } from "./es"
import type { ProtoDict } from "./types"

/* Textos del prototipo en inglés. Misma forma que es.ts. */

const en: ProtoDict = {
  meta: {
    title: "Klyra Works · Redesign prototype",
    description: "Prototype of the new klyraworks.com journey, in the visual language of our videos.",
  },

  common: {
    skip: "Skip to content",
    newTab: "(opens in a new tab)",
    waMessage: main.whatsapp.message,
    sample: "Sample data",
  },

  hud: {
    home: "Klyra Works, go to the home page",
    quote: "Get a quote",
    language: "Language",
    names: { ...main.languageSwitcher.names },
    toLight: "Use light theme",
    toDark: "Use dark theme",
  },

  hero: {
    chapter: "Home",
    eyebrow: "Software studio in La Maná, Cotopaxi",
    title: "Custom software that helps your business **run better**",
    lead: "Websites, systems and bots for small businesses in Ecuador. Simple tools, inside the apps your team already uses, for the real problems of your day.",
    cta: "Book a free consultation",
    wa: "Message us on WhatsApp",
    meta: "First consultation free. Monday to Friday, 8:00 am to 6:00 pm",
    devices: {
      dash: "Sales this week",
      today: "Today",
      orders: "Orders",
      owed: "Owed",
      systems: "Systems",
      business: "Your business",
      businessLine: "Orders and bookings online, every day",
      book: "Book now",
      web: "Websites",
      noteHead: "Your system · now",
      noteTitle: "Sale recorded",
      noteLine: "$24.50 at till 1",
      apps: "Bots and apps",
    },
  },

  problems: {
    chapter: "Problems",
    eyebrow: "Problems we solve",
    title: "What about **your business**?",
    lead: "We start with the problem that costs you time or money and build the simplest tool that solves it. These are some we've already explained in our videos.",
    tabs: "Problems",
    caja: {
      title: "The till doesn't add up",
      kind: "Sales and closing system",
      text: "Sales records and shift closings so you know where the difference is.",
      viz: {
        head: "Till closing",
        shift: "Afternoon shift",
        rows: [
          ["Cash", "$640.00"],
          ["Transfers", "$410.00"],
          ["Card", "$200.00"],
        ],
        expected: ["Expected", "$1,250.00"],
        counted: ["Counted", "$1,235.00"],
        diff: ["Difference", "-$15.00"],
        foot: "Closed by: ____________",
        note: "Where did the $15 go?",
      },
    },
    reservas: {
      title: "Double bookings",
      kind: "Online bookings",
      text: "Booking bots and systems that never sell the same spot twice.",
      viz: {
        head: "10:00 departure",
        date: "Sat, Oct 18",
        cols: ["Seat", "Customer", "Channel"],
        before: [
          ["04", "María V.", "In person"],
          ["07", "Pedro L.", "WhatsApp"],
        ],
        clash: [
          ["11", "Andrea M.", "WhatsApp"],
          ["11", "Carlos R.", "Phone call"],
        ],
        flag: "2 bookings, 1 seat",
        after: [
          ["12", "Lucía T.", "In person"],
          ["15", "Jorge P.", "WhatsApp"],
        ],
        note: "Who gets seat 11?",
      },
    },
    gastos: {
      title: "Expenses in a chat",
      kind: "Finance bot",
      text: "Like our Personal Finance Bot: you message it like you would a person and the expense is logged.",
      link: "See the finance bot case",
      viz: {
        card: "Food · October",
        amount: "$148.50",
        share: "58% of this month's spending",
      },
    },
    web: {
      title: "Your business online",
      kind: "Website",
      text: "Fast, clear websites that explain what you offer and make it easy for people to reach you.",
      viz: {
        url: "yourbusiness.ec",
        brand: "Your business",
        nav: ["Services", "Hours", "Location"],
        open: "Open · 8:00 am to 6:00 pm",
        title: "What you offer, clear at first glance",
        text: "Services, prices and directions in one place.",
        cta: "Message us",
        map: "Directions",
        toast: "New message",
        toastLine: "from your website",
      },
    },
  },

  services: {
    chapter: "Services",
    eyebrow: "Services",
    title: "What we **build**",
    lead: "Six ways we can help, from your first website to connecting the systems you already use.",
    items: [
      {
        title: "Custom development",
        text: "Systems built around the way your business works: inventory, shifts, sales or whatever you need to keep track of.",
      },
      { title: "Websites", text: "Fast, clear sites that explain what you offer and make it easy for people to reach you." },
      { title: "Consulting", text: "We help you decide which technology is right for your business before you invest." },
      { title: "Mobile apps", text: "Apps that let your customers or your team get things done from their phone." },
      {
        title: "Systems integration",
        text: "We connect your tools (spreadsheets, WhatsApp, Telegram, your current systems) so data no longer has to be copied by hand.",
      },
      { title: "Support and maintenance", text: "We stay with you after launch with adjustments, updates and backup." },
    ],
  },

  cases: {
    chapter: "Case studies",
    eyebrow: "Case studies",
    title: "This is already **working**",
    lead: "Two systems we built to solve specific problems. Each case has its own page with the full walkthrough, scene by scene.",
    facts: { problem: "Problem", solution: "Solution", result: "Result" },
    tech: "Technologies",
    cta: "See the full case",
    items: {
      "el-restaurador": {
        ...pick(main.cases.items.restaurador),
        headline: "El **Restaurador**",
        flow: ["Telegram", "Bot", "Web dashboard"],
        scenes: {
          problema: {
            label: "The problem",
            title: "Everything in a **notebook**",
            sub: "A repair shop with loyal customers and two mechanics. Services and payments were written down by hand, and it was hard to know what had been done to each vehicle.",
            steps: [
              "A regular customer comes in",
              "They ask what was done to their motorbike 8 months ago",
              "Someone has to search the notebook",
              "And the job in progress stops",
            ],
            viz: {
              ask: "What did you do to my bike 8 months ago?",
              running: "Repair in progress",
              paused: "Paused, searching the notebook",
              crew: "2 mechanics",
              minutes: "min",
            },
          },
          bot: {
            label: "The bot",
            title: "A bot in an app they **already use**",
            sub: "The mechanic logs each job with a Telegram message, from the phone they already carry. No new apps to learn.",
            steps: ["The bot asks for the job details", "The mechanic sends them in one message", "It's logged instantly"],
            viz: {
              name: "Shop bot",
              ask: "Send me the finished job",
              hint: "plate · amount · paid · job",
              message: "ABC-123 · $35 · paid · oil and filter change",
              typing: "ABC-123 · $35 · paid · oil and…",
              ok: "Logged: ABC-123, $35.00",
            },
          },
          historial: {
            label: "The history",
            title: "Every job is **on record**",
            sub: "Each service is saved with its date, mileage and amount. The customer gets an answer in seconds.",
            steps: ["The customer asks", "Their vehicle's history comes up", "Along with the date of their next service"],
            viz: {
              ask: "What did you do to my bike?",
              label: "History",
              rows: [
                { date: "Oct 14, 2026", km: "12,480 km", job: "Oil and filter change" },
                { date: "Jul 2, 2026", km: "11,200 km", job: "Brake check" },
                { date: "Mar 18, 2026", km: "9,100 km", job: "Chain replacement" },
              ],
              next: "Next: 15,480 km",
            },
          },
          escaneo: {
            label: "The customer",
            note: "Proposed extension",
            title: "Your customer **scans**",
            sub: "With a QR code in the shop, customers check their vehicle's history without asking anyone. It's an extension we're proposing; it isn't in the system yet.",
            steps: ["A QR code on the shop wall", "The customer scans it with their phone", "And sees their full history"],
            viz: {
              sign: "Your shop",
              scan: "Scan me",
              scanLine: "Your history, instantly",
              phone: "History · ABC-123",
              done: "Complete",
            },
          },
          panel: {
            label: "The dashboard",
            title: "A **dashboard** for the owner",
            sub: "The owner reviews services, payments and pending jobs on a web dashboard, from anywhere.",
            steps: ["Services and payments for the week", "And what's still owed, in plain sight"],
            viz: {
              label: "Shop dashboard",
              services: "Services",
              owed: "Owed",
              days: ["M", "T", "W", "T", "F", "S", "S"],
              debt: "Battery replacement",
              debtLine: "ABC-123 · pending",
            },
          },
        },
      },
      finanzas: {
        ...pick(main.cases.items.finanzas),
        headline: "Personal **finance** bot",
        flow: ["Telegram", "Bot", "Your accounts"],
        scenes: {
          problema: {
            label: "The problem",
            title: "The spreadsheet gets **abandoned**",
            sub: "Tracking income, expenses and savings goals in spreadsheets was tedious, and it ended up half done.",
            steps: ["Everything gets logged the first few days", "Then opening the sheet becomes a chore", "And the record is left half done"],
            viz: {
              title: "My October expenses",
              cols: ["Date", "Item", "Amount"],
              rows: [
                ["Oct 01", "Lunch", "$4.50"],
                ["Oct 01", "Bus", "$0.30"],
                ["Oct 02", "Coffee", "$1.25"],
                ["Oct 03", "Lunch", "$5.00"],
              ],
              stale: "No entries since Oct 03",
            },
          },
          chat: {
            label: "The bot",
            title: "You message it like a **person**",
            sub: "A Telegram bot you write to, for example “spent 12 on lunch”. It logs the expense and puts it in a category.",
            steps: ["You type the expense the way you'd say it", "The bot logs it in its category", "And tells you your total for the month"],
            viz: {
              name: "Finance",
              message: "spent 12 on lunch",
              ok: "Logged: $12.00 in Food",
              month: "You've spent $148.50 in that category this month.",
            },
          },
          resumen: {
            label: "The summary",
            title: "The summary is always **up to date**",
            sub: "Every transaction adds to its category. Logging one takes seconds, so the summary never falls behind.",
            steps: ["Each expense lands in its category", "And you see where the money goes"],
            viz: {
              label: "October expenses",
              categories: ["Food", "Utilities", "Transport", "Other"],
              total: "Monthly total",
            },
          },
          meta: {
            label: "The goals",
            title: "And you know how much is **left**",
            sub: "The bot also answers questions about income, expenses, goals and savings.",
            steps: ["You ask about your savings goal", "The bot works out your progress and what's left"],
            viz: {
              ask: "How much is left for my motorbike goal?",
              goal: "Goal: motorbike",
              of: "of $1,200",
              left: ["", " to go"],
            },
          },
        },
      },
    },
  },

  process: {
    chapter: "How we work",
    eyebrow: "Step by step",
    title: "How we **work**",
    step: "Step {n}",
    items: [
      { title: "Discovery", text: "We talk about your business and the problem. This first consultation is free." },
      { title: "Design and planning", text: "Together we define what we'll build, how it will look and in what order." },
      { title: "Development", text: "We build the solution as agreed and show you our progress along the way." },
      { title: "Testing", text: "We test everything on phones and computers before handing it over." },
      { title: "Launch and support", text: "We go live, train your team and stay available afterwards." },
    ],
  },

  contact: {
    chapter: "Contact",
    stamp: "LET'S TALK",
    title: "What problem do you want to **solve**?",
    lead: "Tell us how you work today. The first consultation is free, and we're available Monday to Friday, 8:00 am to 6:00 pm (Ecuador time).",
    wa: "Message us on WhatsApp",
    mail: "Send an email",
    email: "Email",
    phone: "Phone",
    location: "Location",
    country: "Ecuador",
    form: "Prefer a form? Use the one on the current site",
  },

  foot: {
    line: "© 2026 Klyra Works · Redesign prototype",
    nav: "Legal",
    privacy: "Privacy",
    terms: "Terms",
    current: "Current site",
  },

  story: {
    back: "All cases",
    eyebrow: "Case study · {kind}",
    flow: "How it works: {steps}",
    flowJoin: ", then ",
    index: "Parts of the case",
    now: "Part {n} of {total}: {label}",
    partOf: "Part {n} of {total}",
    chapter: "Part {n} · {label}",
    replay: "Replay the animation",
    replayPart: " for part {n}",
    next: "Another case",
    nextEyebrow: "Another case study · {kind}",
    nextCta: "See this case",
    metaTitle: "Case: {title}",
  },

  legal: {
    back: "Back to home",
    docs: "Legal documents",
    toc: main.legal.toc,
    updated: main.legal.lastUpdated,
    privacy: {
      label: "Privacy",
      headline: "Privacy **policy**",
      ...main.legal.privacy,
    },
    terms: {
      label: "Terms",
      headline: "Terms of **use**",
      ...main.legal.terms,
    },
  },
}

export default en
