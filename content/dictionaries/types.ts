import type es from "./es"
import type { CaseId, ServiceId, StackGroupId } from "@/content/site"

/** Forma del diccionario, derivada de es.ts (los textos quedan como `string`). */
export type Dictionary = typeof es

/* Comprobaciones en tiempo de compilación: las claves del diccionario
 * deben coincidir exactamente con los ids de content/site.ts. */
type SameKeys<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false
type Assert<T extends true> = T

export type DictionaryKeyChecks = [
  Assert<SameKeys<keyof Dictionary["services"]["items"], ServiceId>>,
  Assert<SameKeys<keyof Dictionary["cases"]["items"], CaseId>>,
  Assert<SameKeys<keyof Dictionary["stack"]["groups"], StackGroupId>>,
]
