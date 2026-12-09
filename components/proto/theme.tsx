"use client"

import { Moon, Sun } from "lucide-react"
import { useSyncExternalStore } from "react"
import { useI18n } from "./i18n"
import { THEME_KEY } from "./theme-key"

type Theme = "dark" | "light"

const EVENT = "klyra:theme"

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange)
  return () => window.removeEventListener(EVENT, onChange)
}

const current = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark")

/** Botón de tema. El oscuro es el predeterminado; la elección se guarda. */
export function ThemeToggle() {
  const { t } = useI18n()
  const theme = useSyncExternalStore(subscribe, current, () => "dark" as Theme)

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark"
    const root = document.documentElement
    if (next === "light") root.dataset.theme = "light"
    else delete root.dataset.theme
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      // Sin almacenamiento (modo privado estricto): el cambio vale para esta visita.
    }
    window.dispatchEvent(new Event(EVENT))
  }

  const label = theme === "dark" ? t.hud.toLight : t.hud.toDark

  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-label={label} title={label}>
      {theme === "dark" ? <Sun aria-hidden="true" strokeWidth={2} /> : <Moon aria-hidden="true" strokeWidth={2} />}
    </button>
  )
}
