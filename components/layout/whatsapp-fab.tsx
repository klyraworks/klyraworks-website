import { WhatsAppIcon } from "@/components/icons/whatsapp"
import { whatsappUrl } from "@/lib/whatsapp"

type WhatsAppFabProps = {
  label: string
  message: string
}

/** Botón flotante de WhatsApp: tinta con glifo crema, 56px, sin animación. */
export function WhatsAppFab({ label, message }: WhatsAppFabProps) {
  return (
    <a
      data-tone="ink"
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex size-14 items-center justify-center rounded-card border border-line-strong text-fg transition-[background-color,transform] duration-150 ease-brand hover:bg-surface active:scale-[.98] sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon size={24} strokeWidth={1.75} />
    </a>
  )
}
