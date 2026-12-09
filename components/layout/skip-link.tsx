/** Primer elemento enfocable de cada página: salta el header y va al <main id="contenido">. */
export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#contenido"
      data-tone="ink"
      className="sr-only rounded-control px-4 py-3 font-medium focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
    >
      {label}
    </a>
  )
}
