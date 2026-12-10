"use client"

import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { type MouseEvent, useEffect } from "react"
import { defaultLocale } from "@/lib/i18n/config"
import { useI18n } from "./i18n"
import { protoAlternate } from "./routes"

/*
 * "Volver" lleva a la página anterior DENTRO del sitio. Para saber si hay
 * una, se guarda la pila de rutas visitadas en esta pestaña
 * (sessionStorage). Si se llegó desde fuera (un buscador, un enlace
 * compartido), no hay a dónde volver y el enlace usa su destino fijo.
 *
 * Las rutas se comparan sin idioma: /es/casos/x y /en/cases/x son la misma
 * página, así que cambiar de idioma no suma un paso a la pila.
 */

/** La misma página en cualquier idioma da la misma clave. */
const pageKey = (path: string) => protoAlternate(path, defaultLocale)

const KEY = "klyra:route-stack"

function load(): string[] {
  try {
    const raw = JSON.parse(sessionStorage.getItem(KEY) ?? "[]")
    return Array.isArray(raw) ? raw.filter((v) => typeof v === "string") : []
  } catch {
    return []
  }
}

function save(stack: string[]) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(stack.slice(-30)))
  } catch {
    // Sin almacenamiento (modo privado estricto): "Volver" usa su destino fijo
  }
}

let mounted = false

/** Lleva la pila de rutas. Va en la cabecera, que persiste entre páginas. */
export function useRouteStack() {
  const pathname = usePathname()
  useEffect(() => {
    let stack = load()
    // Primera carga de la pestaña: si no venimos del propio sitio, la pila empieza aquí
    if (!mounted) {
      mounted = true
      let internal = false
      try {
        internal = document.referrer !== "" && new URL(document.referrer).origin === location.origin
      } catch {}
      if (!internal) stack = []
    }
    const key = pageKey(pathname)
    const top = stack.at(-1)
    if (stack.length > 1 && pageKey(stack[stack.length - 2]) === key) {
      stack.pop() // se volvió atrás
      stack[stack.length - 1] = pathname
    } else if (top && pageKey(top) === key) {
      stack[stack.length - 1] = pathname // la misma página, quizá en otro idioma
    } else {
      stack.push(pathname)
    }
    save(stack)
  }, [pathname])
}

export function BackLink({ fallback, className = "text-link", ...rest }: { fallback: string; className?: string } & Record<`data-${string}`, unknown>) {
  const { t, locale } = useI18n()
  const router = useRouter()

  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    // Ctrl/Cmd/Shift o clic central: que el navegador abra el destino fijo
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const stack = load()
    const previous = stack.at(-2)
    if (!previous) return
    e.preventDefault()
    // Si la página anterior estaba en otro idioma, se abre en el actual
    const here = protoAlternate(previous, locale)
    if (here === previous) router.back()
    else router.push(here)
  }

  return (
    <Link href={fallback} className={className} onClick={onClick} {...rest}>
      <ArrowLeft aria-hidden="true" strokeWidth={2} />
      {t.common.back}
    </Link>
  )
}
