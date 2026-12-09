import type { Dictionary } from "@/content/dictionaries/types"
import { Bubble, ChatHeader } from "./chat"

type FinanzasPreviewTexts = Dictionary["cases"]["items"]["finanzas"]["preview"]

/**
 * Mini‑vista del caso 02: conversación de ejemplo con el bot de finanzas.
 * La última respuesta lleva la barra de avance de la meta de ahorro.
 */
export function FinanzasPreview({ texts, className }: { texts: FinanzasPreviewTexts; className?: string }) {
  const lastIndex = texts.messages.length - 1

  return (
    <figure className={className}>
      <div aria-hidden="true" className="rounded-panel border border-line bg-raised p-1.5 shadow-paper-sm">
        <ChatHeader name={texts.botName} status="bot" className="px-4 py-3" />
        <div className="space-y-3 rounded-card bg-bg p-4 sm:p-5">
          {texts.messages.map((message, index) => (
            <Bubble key={index} from={message.from === "user" ? "user" : "bot"} time={message.time}>
              {message.text}
              {index === lastIndex && message.from === "bot" ? (
                <span className="mt-3 block h-1.5 overflow-hidden rounded-full bg-line-strong">
                  <span className="block h-full bg-accent" style={{ width: `${texts.goalProgress}%` }} />
                </span>
              ) : null}
            </Bubble>
          ))}
        </div>
      </div>
      <figcaption className="sr-only">{texts.label}</figcaption>
    </figure>
  )
}
