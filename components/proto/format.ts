/* Utilidades de texto sin "use client": sirven en el servidor y en el cliente. */

/** fill("Parte {n} de {total}", { n: 2, total: 5 }) → "Parte 2 de 5" */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match))
}

/** Número con el formato del idioma de la página (<html lang>). */
export function formatNumber(value: number, decimals = 0, lang?: string): string {
  const locale = lang ?? (typeof document !== "undefined" ? document.documentElement.lang : "") ?? ""
  return value.toLocaleString(locale || "es-EC", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
}
