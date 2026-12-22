/**
 * Reseñas de Klyra Works en Google.
 *
 * La página las pide en vivo a /api/reviews. Esta copia es lo que se ve si
 * falta la clave de Google o si Google no responde. El texto se copia TAL
 * CUAL está publicado, con sus erratas. Si la cuenta de Google no lleva un
 * nombre reconocible, se firma con el negocio del cliente.
 */
export const GOOGLE_PLACE_ID = "ChIJBQCya3u31JERSXpNXLEE8Qw"

export const reviewLinks = {
  read: "https://maps.app.goo.gl/MXfp9WiZHDxRGnar5",
  write: `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`,
}

export type Review = {
  author: string
  rating: number
  text: string
  /** Idioma en que se escribió, para los lectores de pantalla. */
  lang?: string
  /** Fecha ISO de publicación. */
  date: string
}

export type Reviews = { rating: number; total: number; items: Review[] }

/** Copiada de Google Maps el 22 de diciembre de 2026. */
export const reviewsSnapshot: Reviews = {
  rating: 5,
  total: 1,
  items: [
    {
      // Publicada desde la cuenta personal del cliente
      author: "Hydro Blast",
      rating: 5,
      text: "Mi página funciona de lo mejor me facilita tener más tiempo para más clientes, envío el link de la página y desde allí ellos realizan sus pedidos sin necesidad de enviar más de 30 fotos ya que eso aburre a los calientes",
      lang: "es",
      date: "2026-12-22",
    },
  ],
}
