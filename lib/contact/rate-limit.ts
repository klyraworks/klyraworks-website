import "server-only"

/**
 * Límite de envíos en memoria, por IP, con ventana deslizante.
 * Es por instancia (en Vercel cada lambda tiene su propio mapa): suficiente
 * para frenar abusos sencillos. Si aparece spam real, migrar a Upstash.
 */

type RateLimitResult = { ok: true; remaining: number } | { ok: false; retryAfter: number }

export const CONTACT_RATE_LIMIT = { limit: 5, windowMs: 10 * 60 * 1000 } as const

const MAX_KEYS = 5000
const hits = new Map<string, number[]>()

export function rateLimit(
  key: string,
  { limit, windowMs }: { limit: number; windowMs: number } = CONTACT_RATE_LIMIT,
  now = Date.now(),
): RateLimitResult {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)

  if (recent.length >= limit) {
    hits.set(key, recent)
    const retryAfter = Math.max(1, Math.ceil((recent[0] + windowMs - now) / 1000))
    return { ok: false, retryAfter }
  }

  recent.push(now)
  hits.set(key, recent)
  if (hits.size > MAX_KEYS) prune(now, windowMs)
  return { ok: true, remaining: limit - recent.length }
}

/** Limpia entradas caducadas para que el mapa no crezca sin control. */
function prune(now: number, windowMs: number) {
  for (const [key, times] of hits) {
    if (times.every((t) => now - t >= windowMs)) hits.delete(key)
  }
  // Si sigue lleno (muchas IPs activas a la vez), descarta las más antiguas.
  while (hits.size > MAX_KEYS) {
    const oldest = hits.keys().next().value
    if (oldest === undefined) break
    hits.delete(oldest)
  }
}

/** IP del cliente según las cabeceras del proxy (Vercel rellena x-forwarded-for). */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim()
  return forwarded || headers.get("x-real-ip")?.trim() || "unknown"
}
