import { site } from "@/content/site"

/** Enlace wa.me al número del estudio, con el mensaje inicial ya escrito si se pasa. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${site.whatsapp.number}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
