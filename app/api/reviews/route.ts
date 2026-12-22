import { z } from "zod"
import { GOOGLE_PLACE_ID, type Reviews } from "@/content/reviews"
import { clientIp, rateLimit } from "@/lib/contact/rate-limit"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

/** Lo que se usa de Places API (New). Google entrega como máximo 5 reseñas. */
const placeSchema = z.object({
  rating: z.number(),
  userRatingCount: z.number(),
  reviews: z
    .array(
      z.object({
        rating: z.number(),
        publishTime: z.string(),
        originalText: z.object({ text: z.string(), languageCode: z.string().optional() }).optional(),
        authorAttribution: z.object({ displayName: z.string() }),
      }),
    )
    .default([]),
})

const noStore = { "Cache-Control": "no-store" }
/** Sin datos en vivo, la página se queda con la copia de content/reviews.ts. */
const unavailable = () => new Response(null, { status: 204, headers: noStore })

/**
 * Reseñas en vivo. La clave se queda en el servidor. No se guarda la
 * respuesta: los términos de Google no permiten almacenar las reseñas.
 */
export async function GET(request: Request) {
  const key = process.env.GOOGLE_MAPS_API_KEY
  if (!key) return unavailable()
  if (!rateLimit(`reviews:${clientIp(request.headers)}`, { limit: 20, windowMs: 10 * 60 * 1000 }).ok) return unavailable()

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${GOOGLE_PLACE_ID}`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount,reviews" },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) throw new Error(`Google respondió ${res.status}`)
    const place = placeSchema.parse(await res.json())
    const data: Reviews = {
      rating: place.rating,
      total: place.userRatingCount,
      items: place.reviews
        .filter((r) => r.originalText?.text)
        .map((r) => ({
          author: r.authorAttribution.displayName,
          rating: r.rating,
          text: r.originalText?.text ?? "",
          lang: r.originalText?.languageCode,
          date: r.publishTime,
        })),
    }
    return Response.json(data, { headers: noStore })
  } catch (error) {
    console.error("[reviews]", error instanceof Error ? error.message : "error")
    return unavailable()
  }
}
