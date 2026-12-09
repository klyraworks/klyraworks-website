/**
 * Construcción del correo que recibe el estudio por cada solicitud.
 * Módulo puro (sin dependencias de runtime) para poder probarlo con Node:
 * el envío con Resend vive en app/api/contact/route.ts.
 */
import type { ContactRequest } from "./schema"

type EmailLocale = ContactRequest["locale"]

const copy = {
  es: {
    subject: "Nueva solicitud web",
    heading: "Nueva solicitud desde klyraworks.com",
    name: "Nombre",
    business: "Negocio",
    email: "Correo",
    phone: "Teléfono",
    service: "Servicio",
    message: "Mensaje",
    language: "Idioma del sitio",
    languageValue: "Español",
    empty: "No indicado",
    replyHint: "Responde a este correo para contestar directamente a la persona.",
  },
  en: {
    subject: "New website enquiry",
    heading: "New enquiry from klyraworks.com",
    name: "Name",
    business: "Business",
    email: "Email",
    phone: "Phone",
    service: "Service",
    message: "Message",
    language: "Site language",
    languageValue: "English",
    empty: "Not provided",
    replyHint: "Reply to this email to answer the sender directly.",
  },
} as const satisfies Record<EmailLocale, Record<string, string>>

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
}

/** Escapa texto para insertarlo en HTML (contenido y atributos). */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char])
}

/** Quita saltos de línea y caracteres de control (para el asunto). */
function singleLine(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim()
}

export type ContactEmailInput = Pick<ContactRequest, "name" | "business" | "email" | "phone" | "message" | "locale"> & {
  /** Nombre del servicio ya traducido al idioma de origen. */
  serviceLabel: string
}

export type ContactEmail = {
  subject: string
  text: string
  html: string
}

export function buildContactEmail(input: ContactEmailInput): ContactEmail {
  const t = copy[input.locale]
  const phone = input.phone ?? t.empty

  const subject = singleLine(`${t.subject}: ${input.serviceLabel} · ${input.business}`).slice(0, 200)

  const rows: Array<[string, string]> = [
    [t.name, input.name],
    [t.business, input.business],
    [t.email, input.email],
    [t.phone, phone],
    [t.service, input.serviceLabel],
    [t.language, t.languageValue],
  ]

  const text = [
    t.heading,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    `${t.message}:`,
    input.message,
    "",
    "—",
    t.replyHint,
  ].join("\n")

  const cell = "padding:6px 16px 6px 0;vertical-align:top;"
  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><th scope="row" align="left" style="${cell}color:#5e6270;font-weight:500;white-space:nowrap;">${escapeHtml(label)}</th>` +
        `<td style="${cell}color:#0f1219;">${escapeHtml(value)}</td></tr>`,
    )
    .join("")

  const html = `<!doctype html>
<html lang="${input.locale}">
<body style="margin:0;padding:24px;background:#f7f3ea;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#0f1219;">
<div style="max-width:600px;margin:0 auto;background:#fcfaf5;border:1px solid #e4dccb;border-radius:14px;padding:24px;">
<h1 style="margin:0 0 16px;font-size:18px;font-weight:600;">${escapeHtml(t.heading)}</h1>
<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:16px;">${htmlRows}</table>
<h2 style="margin:0 0 8px;font-size:15px;font-weight:600;">${escapeHtml(t.message)}</h2>
<p style="margin:0 0 24px;white-space:pre-wrap;">${escapeHtml(input.message)}</p>
<p style="margin:0;font-size:13px;color:#5e6270;">${escapeHtml(t.replyHint)}</p>
</div>
</body>
</html>`

  return { subject, text, html }
}
