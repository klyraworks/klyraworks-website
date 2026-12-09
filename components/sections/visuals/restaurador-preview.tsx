import type { CSSProperties } from "react"
import type { Dictionary } from "@/content/dictionaries/types"
import { cn } from "@/lib/utils"
import { Bubble, ChatHeader, PaymentStatus } from "./chat"

type HeroPreviewTexts = Dictionary["hero"]["preview"]
type HistoryPreviewTexts = Dictionary["cases"]["items"]["restaurador"]["preview"]

/**
 * Visual del hero: el mensaje que el bot de Telegram de El Restaurador
 * devuelve al registrar un servicio, y la tarjeta "Servicios de hoy" del
 * panel web. Recreación en HTML con datos de ejemplo; lo visual es
 * decorativo (aria-hidden) y el <figcaption> lo describe.
 */
type RestauradorPreviewProps = {
  texts: HeroPreviewTexts
  className?: string
  style?: CSSProperties
}

export function RestauradorPreview({ texts, className, style }: RestauradorPreviewProps) {
  const { chat, panel } = texts
  const [headline, ...details] = chat.message.split(" · ")

  return (
    <figure className={className} style={style}>
      <div aria-hidden="true" className="rounded-panel border border-line bg-surface p-1.5">
        <div className="rounded-card bg-bg p-4 sm:p-5">
          <ChatHeader name={chat.botName} status={chat.botStatus} />
          <div className="mt-4">
            <Bubble from="bot" time={chat.time}>
              <span className="block">{headline}</span>
              {details.length ? (
                <span className="mt-1 block font-mono text-[0.8125rem] text-fg-2 tabular-nums">
                  {details.join(" · ")}
                </span>
              ) : null}
            </Bubble>
          </div>
        </div>

        <div className="mt-1.5 rounded-card bg-raised p-4 sm:p-5">
          <p className="text-[0.9375rem] font-medium text-fg">{panel.title}</p>
          <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-4 sm:grid-cols-[minmax(0,1fr)_auto_auto_auto] sm:gap-x-6">
            <div className="type-meta col-span-full grid grid-cols-subgrid pb-2 text-fg-3">
              <span>{panel.columns.service}</span>
              <span className="hidden sm:block">{panel.columns.plate}</span>
              <span className="text-right">{panel.columns.amount}</span>
              <span>{panel.columns.status}</span>
            </div>
            {panel.rows.map((row, index) => (
              <div
                key={row.plate}
                className={cn(
                  "col-span-full grid grid-cols-subgrid items-center border-t border-line py-3",
                  // En móvil la tarjeta se simplifica a dos filas.
                  index > 1 && "max-sm:hidden",
                )}
              >
                <span className="min-w-0">
                  <span className="block text-[0.9375rem] leading-snug text-fg">{row.service}</span>
                  <span className="type-meta block text-fg-3 sm:hidden">{row.plate}</span>
                </span>
                <span className="type-meta hidden text-fg-2 sm:block">{row.plate}</span>
                <span className="text-right text-[0.9375rem] text-fg tabular-nums">{row.amount}</span>
                <PaymentStatus paid={row.paid} label={row.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="type-caption mt-4 text-fg-3">{texts.caption}</figcaption>
    </figure>
  )
}

/**
 * Mini‑vista del caso 01: historial de un vehículo en el panel de
 * administración, con lo pendiente de cobro destacado.
 */
export function RestauradorHistoryPreview({ texts, className }: { texts: HistoryPreviewTexts; className?: string }) {
  return (
    <figure className={className}>
      <div
        aria-hidden="true"
        className="rounded-panel border border-line bg-raised p-5 shadow-paper-sm sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[0.9375rem] font-medium text-fg">{texts.title}</p>
            <p className="type-caption mt-0.5 text-fg-3">{texts.vehicle}</p>
          </div>
          {/* La placa, dibujada como una placa: el detalle de taller de esta vista. */}
          <span className="shrink-0 rounded-control border-2 border-fg px-2.5 py-1 font-mono text-[0.9375rem] leading-5 font-medium tracking-[0.06em] text-fg">
            {texts.plate}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-[auto_minmax(0,1fr)_auto] gap-x-4 sm:grid-cols-[auto_minmax(0,1fr)_auto_auto]">
          {texts.entries.map((entry) => (
            <div
              key={entry.date}
              className="col-span-full grid grid-cols-subgrid items-center border-t border-line py-3"
            >
              <span className="type-meta text-fg-3">{entry.date}</span>
              <span className="min-w-0">
                <span className="block truncate text-[0.9375rem] text-fg">{entry.service}</span>
                <span className="mt-0.5 block sm:hidden">
                  <PaymentStatus paid={entry.paid} label={entry.status} />
                </span>
              </span>
              <span className="text-right text-[0.9375rem] text-fg tabular-nums">{entry.amount}</span>
              <span className="hidden sm:block">
                <PaymentStatus paid={entry.paid} label={entry.status} />
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-baseline justify-between gap-4 border-t border-line-strong pt-4">
          <span className="text-[0.9375rem] text-fg-2">{texts.pendingLabel}</span>
          <span className="text-lg font-semibold text-fg tabular-nums">{texts.pendingAmount}</span>
        </div>
      </div>
      <figcaption className="sr-only">{texts.label}</figcaption>
    </figure>
  )
}
