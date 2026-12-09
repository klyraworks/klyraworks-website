/* Dibujos vectoriales compartidos (los mismos trazos de los vídeos). */

import type { CSSProperties } from "react"

/**
 * Moto de línea del vídeo 002. Cada trazo con pathLength=1 para dibujarlo.
 * Toma el color de acento del tema (clase .ink).
 */
export function Moto({ className, style, stroke = 10 }: { className?: string; style?: CSSProperties; stroke?: number }) {
  return (
    <svg className={`ink ${className ?? ""}`} style={style} viewBox="0 0 700 440" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
        <circle className="dw" pathLength={1} cx="150" cy="300" r="82" />
        <circle className="dw" pathLength={1} cx="550" cy="300" r="82" />
        <circle className="dw" pathLength={1} cx="150" cy="300" r="22" />
        <circle className="dw" pathLength={1} cx="550" cy="300" r="22" />
        <path className="dw" pathLength={1} d="M150 300 L290 300 L350 190 L470 190" />
        <path className="dw" pathLength={1} d="M470 190 L500 240 L550 300" />
        <path className="dw" pathLength={1} d="M205 178 Q290 150 380 178 L470 178" />
        <path className="dw" pathLength={1} d="M488 150 L540 130 L590 138" />
        <rect className="dw" pathLength={1} x="300" y="262" width="120" height="84" rx="14" />
        <path className="dw" pathLength={1} d="M300 332 L200 338 L120 322" />
        <path className="dw" pathLength={1} d="M486 262 L560 232" />
      </g>
    </svg>
  )
}

/* Código QR decorativo: 25×25 módulos con los tres patrones de posición.
 * Determinista (mismo dibujo en servidor y cliente). No es escaneable. */
const N = 25
const cells: [number, number][] = (() => {
  const out: [number, number][] = []
  let seed = 20261208
  const rnd = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    return seed / 0x7fffffff
  }
  const inFinder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8)
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      if (inFinder(x, y)) continue
      if (rnd() > 0.5) out.push([x, y])
    }
  }
  return out
})()

function Finder({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x + 0.5} y={y + 0.5} width={6} height={6} fill="none" stroke="currentColor" strokeWidth={1} />
      <rect x={x + 2} y={y + 2} width={3} height={3} fill="currentColor" />
    </g>
  )
}

export function FakeQr({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${N} ${N}`} shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      <g fill="currentColor">
        {cells.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />
        ))}
      </g>
      <Finder x={0} y={0} />
      <Finder x={N - 7} y={0} />
      <Finder x={0} y={N - 7} />
    </svg>
  )
}
