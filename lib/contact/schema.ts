import { z } from "zod"
import { contactServiceOptions } from "@/content/site"
import { locales } from "@/lib/i18n/config"

/**
 * Esquema del formulario de contacto, compartido por el cliente y por
 * /api/contact. Los mensajes de error son códigos que coinciden con las
 * claves de `dict.contact.errors`; cada idioma los traduce.
 */

export const contactErrorCodes = [
  "name_too_short",
  "name_too_long",
  "business_too_short",
  "business_too_long",
  "email_invalid",
  "email_too_long",
  "phone_invalid",
  "service_required",
  "message_too_short",
  "message_too_long",
  "invalid",
] as const

export type ContactErrorCode = (typeof contactErrorCodes)[number]

export const PHONE_PATTERN = /^\+?[0-9\s-]{7,20}$/

const trimmed = z.string({ error: "invalid" }).trim()

/** Campos que rellena la persona (los que se validan en el cliente). */
export const contactFieldsSchema = z.object({
  name: trimmed.min(2, { error: "name_too_short" }).max(80, { error: "name_too_long" }),
  business: trimmed.min(2, { error: "business_too_short" }).max(120, { error: "business_too_long" }),
  email: trimmed
    .max(160, { error: "email_too_long" })
    .pipe(z.email({ error: "email_invalid" })),
  phone: z.preprocess(
    (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
    trimmed.regex(PHONE_PATTERN, { error: "phone_invalid" }).optional(),
  ),
  service: z.enum(contactServiceOptions, { error: "service_required" }),
  message: trimmed.min(20, { error: "message_too_short" }).max(2000, { error: "message_too_long" }),
})

/** Cuerpo completo que recibe la API. */
export const contactRequestSchema = contactFieldsSchema.extend({
  locale: z.enum(locales, { error: "invalid" }),
  /** Honeypot: debe llegar vacío. */
  website: z.string({ error: "invalid" }).max(0, { error: "invalid" }),
  /** Date.now() del momento en que se mostró el formulario. */
  startedAt: z.number({ error: "invalid" }).int().nonnegative(),
})

export type ContactFieldName = keyof z.input<typeof contactFieldsSchema>
export type ContactFields = z.output<typeof contactFieldsSchema>
export type ContactRequest = z.output<typeof contactRequestSchema>

export type ContactFieldErrors = Partial<Record<ContactFieldName, ContactErrorCode>>

/** Orden de los campos en pantalla (para enfocar el primero inválido). */
export const contactFieldOrder = ["name", "business", "email", "phone", "service", "message"] as const satisfies readonly ContactFieldName[]

function toCode(message: string | undefined): ContactErrorCode {
  return (contactErrorCodes as readonly string[]).includes(message ?? "") ? (message as ContactErrorCode) : "invalid"
}

/** Convierte los issues de zod en { campo: código }, quedándose con el primero de cada campo. */
export function toFieldErrors(error: z.ZodError): Record<string, ContactErrorCode> {
  const out: Record<string, ContactErrorCode> = {}
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "_form")
    if (!(key in out)) out[key] = toCode(issue.message)
  }
  return out
}

/** Valida un único campo (validación onBlur en el cliente). */
export function validateContactField(name: ContactFieldName, value: string): ContactErrorCode | undefined {
  const result = contactFieldsSchema.shape[name].safeParse(value)
  return result.success ? undefined : toCode(result.error.issues[0]?.message)
}
