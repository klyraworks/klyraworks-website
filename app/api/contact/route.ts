import { Resend } from "resend"
import { site } from "@/content/site"
import { buildContactEmail } from "@/lib/contact/email"
import { clientIp, rateLimit } from "@/lib/contact/rate-limit"
import { contactRequestSchema, toFieldErrors } from "@/lib/contact/schema"
import { getDictionary } from "@/lib/i18n/get-dictionary"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const MAX_BODY_BYTES = 10 * 1024
/** Envíos más rápidos que esto (desde que se mostró el formulario) se tratan como bots. */
const MIN_FILL_MS = 3000

const DEFAULT_FROM = "Klyra Works Web <web@klyraworks.com>"

type ApiError =
  | "forbidden_origin"
  | "payload_too_large"
  | "unsupported_media_type"
  | "rate_limited"
  | "invalid_json"
  | "validation"
  | "not_configured"
  | "send_failed"

function json(body: Record<string, unknown>, status = 200, headers?: HeadersInit) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } })
}

function fail(status: number, error: ApiError, extra?: Record<string, unknown>, headers?: HeadersInit) {
  return json({ ok: false, error, ...extra }, status, headers)
}

/** Logs sin datos personales: solo el evento y, si acaso, un código. */
function log(level: "warn" | "error", event: string, detail?: Record<string, string | number | null>) {
  console[level](`[contact] ${event}`, detail ? JSON.stringify(detail) : "")
}

function allowedOrigins(): Set<string> {
  const origins = new Set<string>()
  try {
    const url = new URL(site.url)
    origins.add(url.origin)
    // Acepta también la variante con/sin www del mismo dominio.
    const alt = new URL(url.origin)
    alt.hostname = url.hostname.startsWith("www.") ? url.hostname.slice(4) : `www.${url.hostname}`
    origins.add(alt.origin)
  } catch {
    log("error", "invalid_site_url")
  }
  return origins
}

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false
  if (allowedOrigins().has(origin)) return true
  if (process.env.NODE_ENV !== "production") {
    try {
      const { hostname } = new URL(origin)
      return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]"
    } catch {
      return false
    }
  }
  return false
}

export async function POST(request: Request) {
  // 1. Origen, tamaño y tipo de contenido.
  if (!isAllowedOrigin(request.headers.get("origin"))) {
    return fail(403, "forbidden_origin")
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0)
  if (declaredLength > MAX_BODY_BYTES) {
    return fail(413, "payload_too_large")
  }

  const contentType = request.headers.get("content-type") ?? ""
  if (!/^application\/json\b/i.test(contentType)) {
    return fail(415, "unsupported_media_type")
  }

  // 2. Límite por IP.
  const limited = rateLimit(clientIp(request.headers))
  if (!limited.ok) {
    log("warn", "rate_limited")
    return fail(429, "rate_limited", undefined, { "Retry-After": String(limited.retryAfter) })
  }

  // El content-length puede faltar (chunked): se comprueba también el cuerpo real.
  const raw = await request.text()
  if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
    return fail(413, "payload_too_large")
  }

  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return fail(400, "invalid_json")
  }

  // 3. Trampas para bots: se responde como si todo fuera bien, sin enviar nada.
  if (body && typeof body === "object") {
    const { website, startedAt } = body as { website?: unknown; startedAt?: unknown }
    const honeypotFilled = typeof website === "string" && website.length > 0
    const tooFast = typeof startedAt === "number" && Date.now() - startedAt < MIN_FILL_MS
    if (honeypotFilled || tooFast) {
      log("warn", "spam_discarded", { reason: honeypotFilled ? "honeypot" : "too_fast" })
      return json({ ok: true })
    }
  }

  // 4. Validación.
  const parsed = contactRequestSchema.safeParse(body)
  if (!parsed.success) {
    return fail(400, "validation", { errors: toFieldErrors(parsed.error) })
  }
  const data = parsed.data

  // 5. Envío con Resend.
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    log("error", "not_configured", { missing: "RESEND_API_KEY" })
    return fail(500, "not_configured")
  }

  const dict = await getDictionary(data.locale)
  const serviceLabel =
    data.service === "otro" ? dict.contact.form.service.other : dict.services.items[data.service].title
  const email = buildContactEmail({ ...data, serviceLabel })

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
      to: process.env.CONTACT_TO_EMAIL || site.email,
      replyTo: data.email,
      subject: email.subject,
      text: email.text,
      html: email.html,
    })
    if (error) {
      log("error", "send_failed", { code: error.name, status: error.statusCode })
      return fail(502, "send_failed")
    }
  } catch (err) {
    log("error", "send_failed", { code: err instanceof Error ? err.name : "unknown" })
    return fail(502, "send_failed")
  }

  return json({ ok: true })
}
