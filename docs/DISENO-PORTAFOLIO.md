# Diseño del portafolio · línea visual de Klyra Works

Este documento describe el sistema visual del sitio actual de Klyra Works (`app/proto.css`, `components/proto/*`) y, en la sección 10, cómo el portafolio personal parte de esa base con un vocabulario propio. Todo lo que aparece aquí sale del código en producción. Si algo no está aquí, la regla es mirar `app/proto.css` antes de inventar.

---

## 1. La idea en una frase

**El sitio es la versión web de los vídeos de Klyra Works.** Fondo de tinta con rejilla, rótulos en mayúsculas con una palabra resaltada en crema, piezas dibujadas con contorno grueso y sombra dura desplazada, como pegatinas. Nada de degradados, brillos ni desenfoques decorativos.

Principios que deciden cualquier duda:

1. **Plano y con peso.** Contornos de 2 px, sombras sólidas sin desenfoque, esquinas redondeadas medianas. Las cosas parecen recortadas y pegadas, no flotantes.
2. **Un acento y una señal, nada más.** Crema para lo destacado, naranja solo para la acción principal y lo activo. Verde y rojo solo cuando significan algo (correcto / pérdida).
3. **Se demuestra con piezas, no con fotos de stock.** Cada proyecto se explica con un "escenario": una pantalla, un ticket, un chat, dibujado en HTML/CSS con datos de ejemplo.
4. **El movimiento cuenta algo.** Los rótulos se escriben palabra por palabra y el resaltado se pinta; las cifras cuentan. Una sola curva, una sola vez, y nada si la persona pidió menos movimiento.
5. **Accesible por defecto.** Objetivos táctiles de 44 px, contraste comprobado en ambos temas, foco visible, enlace de salto.

---

## 2. Color

### 2.1 Tokens

Los dos temas comparten los mismos **papeles**; solo cambia el valor. Nunca uses un hexadecimal suelto en un componente: usa el token.

| Token | Oscuro (por defecto) | Claro | Papel |
|---|---|---|---|
| `--bg` | `#0F1219` | `#F2ECE0` | Fondo de página |
| `--surface` | `#161A23` | `#FBF9F4` | Tarjetas, escenarios, hover |
| `--raised` | `#1D2230` | `#E8DCC4` | Elemento elegido, bloques internos |
| `--line` | `#2A3040` | `#D6D0C4` | Filetes, bordes de contenedores |
| `--edge` | `#3A4355` | `#8D887D` | Borde de botones (3:1 sobre fondo) |
| `--outline` | `#2A3040` | `#0F1219` | Contorno de las piezas dibujadas |
| `--fg` | `#F4F1EA` | `#0F1219` | Texto principal |
| `--fg-2` | `#C9CDD8` | `#393E4B` | Texto de lectura, leads |
| `--fg-3` | `#8B93A7` | `#555A66` | Metadatos, eyebrows, etiquetas |
| `--accent` | `#F0E7D5` (crema) | `#0F1219` (tinta) | Resaltado, contornos, lo destacado |
| `--on-accent` | `#0F1219` | `#F0E7D5` | Texto sobre acento |
| `--signal` | `#FF8A00` | `#FF8A00` | CTA principal y lo activo |
| `--on-signal` | `#0F1219` | `#0F1219` | Texto sobre señal (7,9:1) |
| `--shade` | `#3A4256` | `#0F1219` | Sombra dura de las piezas |
| `--shade-ink` | `#3A4256` | `#D3C5A8` | Sombra de piezas rellenas de acento |
| `--screen` | `#0B0E14` | `#FFFDF9` | Interior de pantallas dibujadas |
| `--paper` / `--on-paper` | `#F0E7D5` / `#0F1219` | `#FFFDF9` / `#0F1219` | Tickets, documentos dibujados |
| `--paper-2` | `#4B5060` | `#555A66` | Texto secundario sobre papel |
| `--paper-err` | `#B42318` | `#B42318` | Error sobre papel (trazo a mano) |
| `--bar` | `#5C616D` | `#C9C2B4` | Barras de gráficos no destacadas |
| `--ok` | `#7FD8A6` | `#17643E` | Correcto / confirmado |
| `--err` / `--err-bg` | `#FF6B6B` / `#2A1A20` | `#A8221A` / `#F7E2DC` | Error / pérdida |
| `--grid` | `rgba(240,231,213,.045)` | `rgba(15,18,25,.05)` | Rejilla de fondo |
| `--hud-bg` | `rgba(15,18,25,.88)` | `rgba(242,236,224,.9)` | Cabecera e índice fijos |

`theme-color` del navegador: `#0F1219`.

### 2.2 Reglas de uso

- **El naranja nunca es texto.** Siempre es un relleno con texto de tinta encima. Un solo botón naranja por vista (la acción principal); en la cabecera es "Cotizar"/"Contactar".
- **La crema marca lo elegido o lo importante:** el `<mark>` de los rótulos, la pestaña activa, el paso actual, la barra de progreso, el contorno de dispositivos.
- **En el tema claro la crema pasa a tinta**: el acento es `#0F1219`, las piezas son hojas claras con contorno y sombra de tinta. El botón naranja suma un contorno interior de 2 px de tinta.
- Verde y rojo **solo con significado**. Los colores de marcas de terceros (p. ej. el azul de Telegram `--tg: #2AABEE`) solo dentro de su propio icono.
- Selección de texto: fondo `--accent`, texto `--on-accent`.

### 2.3 Tema

- Oscuro de partida. El claro se guarda en `localStorage` y se aplica con un script en `<head>` **antes del primer pintado** (ver `app/[lang]/layout.tsx`), con `data-theme="light"` en `<html>`.
- El interruptor es un `icon-btn` con `Sun`/`Moon` de Lucide (trazo 2) y `aria-label` que dice a qué tema cambia.

---

## 3. Tipografía

### 3.1 Familias

| Uso | Familia | Archivo | Variable |
|---|---|---|---|
| Todo el texto | **Bricolage Grotesque** (variable 200–800) | `app/fonts/bricolage-latin.woff2` | `--f-display` → `--disp` |
| Cifras, código, etiquetas técnicas | **JetBrains Mono** (variable 100–800) | `app/fonts/jetbrainsmono-latin.woff2` | `--f-mono` → `--mono` |
| Imágenes OG (servidor) | Instrument Sans 400/600 + IBM Plex Mono 500 | `assets/fonts/*.ttf` | (no aplica) |

Se sirven en local con `next/font/local` y `display: swap`. Respaldo: `"Segoe UI", system-ui, sans-serif` y `ui-monospace, Consolas, monospace`. Las cifras en mono llevan `font-variant-numeric: tabular-nums`.

### 3.2 El rótulo (firma de la marca)

Los títulos `h1`/`h2` usan la clase `.caption`, copia de los subtítulos de los vídeos:

```css
.caption { font-weight: 800; text-transform: uppercase; letter-spacing: -0.02em; line-height: 1.04; }
mark     { background: var(--accent) (como background-image, para animarlo);
           color: var(--on-accent); padding: 0 .14em; border-radius: .14em;
           box-decoration-break: clone; }
```

- En el texto se marca con `**…**`: `"Software a la medida para que tu negocio **trabaje mejor**"`. El componente `Words` (`components/proto/words.tsx`) envuelve cada palabra en `<span class="w">` y lo marcado en `<mark>`.
- **Una sola zona resaltada por rótulo**, de una a tres palabras: la que contesta "¿qué gano?".
- `h1, h2, h3` con `text-wrap: balance`; párrafos con `text-wrap: pretty`.

### 3.3 Escala

| Elemento | Tamaño | Peso / notas |
|---|---|---|
| `h1` portada | `clamp(2.25rem, 9.6vw, 3.5rem)` → ≥64rem: `clamp(3rem, 4.4vw, 4.5rem)` | `.caption` |
| `h1` página de caso | `clamp(2.5rem, 11vw, 5rem)` | `.caption` |
| `h2` de sección | `clamp(2rem, 7.4vw, 3.75rem)` | `.caption` |
| `h3` de caso | `clamp(1.75rem, 5vw, 2.75rem)` | `.caption` |
| Sello de cierre (`.stamp`) | `clamp(2.5rem, 11vw, 5.5rem)` | 800, girado −4° |
| `.lead` | `clamp(1.0625rem, 1.4vw, 1.25rem)` / 1.55 | `--fg-2` |
| Cuerpo | `1rem` / 1.5 | `--fg` |
| `h3` de lista (servicio, paso) | `1.1875rem` / 1.3 | 600 |
| Texto de tarjeta | `0.9375rem` / 1.55 | `--fg-2` |
| `.eyebrow` | `0.9375rem` | 500, `--fg-3`, **sin mayúsculas ni tracking** |
| Meta, pies | `0.875rem` | `--fg-3` |
| Chips mono (`.tech li`) | `0.8125rem` | mono, `--fg-2` |
| Logo | `0.9375rem` | 800, `letter-spacing: .12em`, mayúsculas |

El *eyebrow* es deliberadamente discreto: frase normal en gris, no mayúsculas espaciadas. Puede llevar el `.live-dot` (punto naranja fijo de 8 px con halo, **sin pulso**).

---

## 4. Maquetación

- **Contenedor `.wrap`:** `max-width: 76rem`, `padding-inline: 1.25rem` (2rem desde 64rem).
- **Secciones `.sec`:** `padding-block: 6rem`. Cabecera de sección `.sec-head` con `max-width: 44rem`: eyebrow → `h2` (margen 0.75rem) → lead (margen 1.25rem). Contenido de la sección a 3–3.5rem de la cabecera.
- **Portada:** `min-height: 100svh`, dos columnas `0.95fr 1.05fr` desde 64rem (texto | escenario), `gap: 3rem`.
- **Filas de caso:** dos columnas `1fr 1fr` desde 56rem, `gap: 4rem`; en las pares el escenario pasa a la izquierda (zigzag).
- **Listas tipo servicios:** 1 → 2 (40rem) → 3 columnas (64rem), cada ítem con filete superior de 2 px `--line`, icono de 2.75rem en caja `--surface` a la izquierda.
- **Puntos de corte usados:** 40rem, 44rem, 48rem, 56rem, 64rem (más ajustes finos a 22.5 y 23.75rem para el HUD). Mobile-first, siempre `min-width`.
- **Cabecera fija** de 64 px (`--hud-h`); `scroll-padding-top` la tiene en cuenta para que el foco nunca quede debajo.
- `overflow-x: clip` en secciones con piezas que entran desde fuera.

### 4.1 Rejilla de fondo (motivo de marca)

```css
body::before { position: fixed; inset: 0; z-index: -1;
  background-image: linear-gradient(var(--grid) 1px, transparent 1px),
                    linear-gradient(90deg, var(--grid) 1px, transparent 1px);
  background-size: 56px 56px; }
```

Dentro de un escenario se repite a la mitad (28 px). No se sustituye por puntos, ruido ni degradados.

---

## 5. Forma: bordes, radios y sombras

| Cosa | Valor |
|---|---|
| Borde estándar | `2px solid` (`--line` en contenedores, `--edge` en botones, `--outline` en piezas) |
| Contorno de dispositivos dibujados | grueso, en `--accent` (`0.8cqw` en escenarios, `0.5rem` en el teléfono grande) |
| Radio de botón / icon-btn | `12px` |
| Radio de pestaña, burbuja, pieza | `14px` |
| Radio de escenario contenedor | `20px` |
| Radio de chip | `8px`; nota/pegatina `10px`; píldoras `999px` |
| **Sombra dura** | `8px 8px 0 var(--shade)` en piezas grandes, `6px 6px 0` en tarjetas y notas. **Nunca con desenfoque.** |
| Giros | notas `+3°`, tarjetas laterales `−2°`, sello `−4°`. Solo en piezas "pegadas", nunca en texto de lectura. |

El único `backdrop-filter: blur(10px)` del sitio está en la cabecera y en el índice fijo, por legibilidad, no por estética.

---

## 6. Componentes

Todos existen en `app/proto.css`; para el portafolio se copian tal cual.

### Botones
- `.btn`: `min-height: 3rem`, `padding: 0 1.25rem`, radio 12px, peso 600, icono de 18 px con `gap: .5rem`. Al pulsar baja 1 px.
- `.btn-accent`: relleno `--signal`, texto `--on-signal`. Hover: mezcla 84 % señal + 16 % `--fg`.
- `.btn-line`: borde 2px `--edge`. Hover: borde `--accent`, fondo `--surface`.
- `.btn-sm`: 2.75rem de alto (para la cabecera).
- `.icon-btn`: 44×44, borde 2px `--edge`, radio 12px.
- `.text-link`: subrayado de 2px a 6px del texto, color `--edge`; en hover pasa a `--accent`. Alto mínimo 44px.
- Los hovers solo dentro de `@media (hover: hover)`.

### Cabecera (HUD)
Logo (isotipo como máscara CSS que toma `--accent` + "KLYRA WORKS") · píldora con la **parte actual** (el último `[data-chapter]` que cruzó el 40 % de la pantalla, visible desde 48rem) · idioma (código del otro idioma en mono) · tema · botón naranja. Debajo, **barra de progreso** de 4 px: pista `--line`, relleno `--accent` con `scaleX`.

### Pestañas con escenario (`.probs`)
Lista de pestañas (2×2 en móvil, columna de 19rem en escritorio) + escenario `--surface` con borde 2px y radio 20px. Pestaña activa: fondo `--raised`, borde `--fg`, número en caja crema. Roles ARIA `tablist/tab/tabpanel`, navegación con flechas. Alto fijo del texto para que nada salte.

### Piezas de escenario (`.pv`)
Una pieza grande que **sale del borde inferior y se corta**: contorno 2px `--outline`, sin borde inferior, radio `14px 14px 0 0`, sombra `8px 8px 0 var(--shade)`. A su lado, en pantallas ≥44rem:
- `.pv-note`: nota crema en mayúsculas 800, girada 3°, sombra `--shade-ink`. Una pregunta corta: *"¿Dónde quedaron los $15?"*
- `.pv-card`: tarjeta girada −2° con una cifra grande.
- `.pv-toast`: aviso que llega (notificación).
- `.ink-ring`: trazo a mano rojo (`--paper-err`) que encierra el dato clave y se dibuja al entrar.

Tipos de pieza ya hechos: `ticket` (papel, mono, filetes discontinuos), `agenda` (tabla con conflicto `.clash`), `hphone` (medio teléfono con chat), `site` (navegador con una web), `devices` (monitor + tablet + celular en la portada).

### Escenarios proporcionales (`.viz`, `.devices`)
Contenedor con `container-type: inline-size`; dentro **todo se mide en `cqw`**: el escenario es un lienzo de 100 unidades de ancho, como los 1080 px de los vídeos. Así la pieza escala entera. Primitivas: `.card`, `.card.inv`, `.tag` (mono 700 sobre crema), `.lbl`, `.plate`.

### Información de proyecto
- `.case-kind` (gris, 500) → `h3`/`h1` `.caption` → `dl.case-facts` (`dt` gris 600 0.875rem, `dd` `--fg-2`): **Problema · Solución · Resultado**.
- `ul.tech`: chips mono con borde 2px `--line`, radio 8px.
- `.flow`: diagrama de nodos circulares (borde 3px crema, el activo relleno) unidos por flechas crema.

### Proceso (`.rail`)
Pasos con icono en caja crema y número mono; una pista de 4px que se llena en crema al avanzar. Vertical en móvil, horizontal en escritorio. Los pasos aún no alcanzados (`.off`) llevan el icono sobre `--bg`.

### Página de caso
Hero de dos columnas → **índice fijo** (`.index`, bajo la cabecera, con fondo `--hud-bg`): segmentos iguales con número y barra que se llena; en móvil solo números. → **escenas** (`.scene-sec`): texto con pasos numerados a un lado, escenario al otro, botón `.replay` para repetir la animación. → `.next-case` al final.

### Cierre / contacto
Centrado. `.stamp` (sello con borde crema, girado −4°) → `h2` → lead → CTAs → `.channels` (canal con icono arriba y dato debajo) → pie `.foot` en 0.875rem.

### Iconos
**Lucide** (`lucide-react`), trazo **2.4** en piezas e iconos de interfaz destacados, **2** en botones de interfaz. Iconos de marca propios en `components/icons/`. Siempre `aria-hidden="true"` si acompañan texto.

---

## 7. Movimiento

Implementado con **GSAP + ScrollTrigger** (`components/proto/motion.ts`).

| Regla | Valor |
|---|---|
| Curva única | `power3.out` en JS = `cubic-bezier(0.22, 1, 0.36, 1)` en CSS (`--out`) |
| Transiciones de interfaz | 160 ms (color, borde, fondo); 120 ms (pulsar) |
| Entrada de rótulo (`captionIn`) | palabras: `yPercent 40 → 0`, opacidad, 0.5 s, `stagger 0.05`; luego el `<mark>` se pinta de izquierda a derecha (`background-size 0% → 100%`), 0.4 s |
| Disparo | al entrar en pantalla (`top 85%` para `h2`, `top 75%` para escenarios), **una sola vez** |
| Cifras (`countTo`) | cuentan desde 0 en ~0.9–1 s con `power2.out`, con el formato del idioma (1.250,00 / 1,250.00) |
| Barras | `scaleY 0 → 1`, `stagger 0.05` |
| Secuencias de escena | elementos entran de 0.35–0.6 s, escalonados 0.03–0.12 s |

Reglas firmes:
- **`prefers-reduced-motion: reduce`** → no se arma ninguna línea de tiempo; se muestra el estado final, las transiciones bajan a 0.01 ms y el botón "repetir" desaparece.
- **Sin JS nada queda oculto:** lo que espera animación tiene `animation: show 0s 2.5s forwards` como red de seguridad.
- Nada en bucle, nada que pulse, nada que se mueva con el cursor.

---

## 8. Accesibilidad

- Foco: `outline: 3px solid var(--accent); outline-offset: 3px; border-radius: 6px`.
- Enlace "Saltar al contenido" (`.skip`) a `#contenido`, que es el `<main>`.
- Objetivos táctiles ≥ 44 px (botones, icon-btn, text-link, pestañas).
- Contrastes calculados en ambos temas (anotados en los comentarios de `proto.css`); `--edge` da 3:1 sobre el fondo para los bordes de controles.
- Escenarios decorativos con `aria-hidden`; los datos que importan también están en texto.
- Rótulos con `Words`: el texto plano (`plain()`) se usa para `aria-label` y metadatos.
- Bilingüe con `/es` y `/en`, `hreflang`, y el idioma recordado en cookie.

---

## 9. Voz y textos

- Tuteo, frases cortas, concreto. Se habla del problema del cliente antes que de la tecnología.
- Rótulos que prometen un resultado: *"¿Y en tu **negocio**?"*, *"Software a la medida para que tu negocio **trabaje mejor**"*.
- Eyebrows que sitúan: *"Estudio de software en La Maná, Cotopaxi"*, *"Problemas que resolvemos"*.
- Notas de escenario en forma de pregunta incómoda: *"¿Quién se queda con el 11?"*.
- Datos de ejemplo verosímiles y locales (dólares, nombres, horarios de Ecuador), marcados como "Datos de ejemplo".
- Todo texto vive en diccionarios (`content/proto/es.ts`, `en.ts`), nunca en el componente. `**…**` para el realce, `{n}` para variables.

---

## 10. El portafolio (`/[lang]/oscarmoran`)

### 10.1 Dirección

El portafolio es una página **dentro del sitio del estudio**, no un sitio aparte:

| Idioma | URL |
|---|---|
| Español | `klyraworks.com/es/oscarmoran` |
| Inglés | `klyraworks.com/en/oscarmoran` |
| Sin idioma | `klyraworks.com/oscarmoran` → el proxy redirige (307) a `/es` o `/en` según cookie y navegador |

- **Página:** `app/[lang]/oscarmoran/page.tsx`, con `dynamicParams = false`. Como carpeta concreta gana a `app/[lang]/[...rest]` (el 404).
- **Enlaces:** `protoHref(locale, "profile")` devuelve `/{lang}/oscarmoran` (`SEGMENTS.profile` en `components/proto/routes.ts`).
- **Textos:** bloque `profile` en `content/proto/es.ts` y `en.ts`, con la misma forma en los dos. Los datos fijos (correo, GitHub, LinkedIn, CV, URL del dashboard) viven en `content/profile.ts`; con `null`, el elemento no se muestra.
- **SEO:** título `Oscar Morán · Desarrollador FullStack`, canonical, `hreflang` (es-EC, en, x-default), entrada en `app/sitemap.ts` (prioridad 0.5) y JSON-LD `Person` con `jobTitle`, `worksFor` → Klyra Works y `sameAs` → GitHub y LinkedIn.
- **Cabecera:** la misma del sitio. En esta página el botón naranja dice "Contacto" (no "Cotizar") y lleva a `#contacto`. La píldora toma los `data-chapter` de la página.
- **Pie:** el mismo del sitio. El enlace "Quién está detrás" lleva aquí y marca `aria-current="page"` cuando ya se está en la página.

### 10.2 Misma familia, otro vocabulario

La primera versión reutilizaba la rejilla, las pegatinas, las sombras duras y los escenarios de la home, y se leía como una sección más del estudio. El portafolio es de una persona: comparte la base y cambia la forma de hablar.

| Se comparte | No se usa aquí |
|---|---|
| Tokens de color y los dos temas | Rejilla de fondo (`body:has(main.pf)::before { display: none }`) |
| Bricolage Grotesque y JetBrains Mono | Rótulos en mayúsculas con `<mark>`, `.caption`, `Words` |
| Curva `--out`, `.wrap`, `.btn`, `.icon-btn`, anillo de foco | Contornos de 2 px y sombras duras desplazadas |
| Cabecera, pie, tema, i18n | Pegatinas, notas, `.ink-ring`, sellos, escenarios de la home |

Reglas propias (todas en `app/[lang]/oscarmoran/portfolio.css`, bajo `.pf`):

- **Hilos, no contornos.** Bordes de 1 px en `--fg` al 10 % (`--hair`) o al 20 % (`--hair-strong`). La profundidad sale de los escalones de superficie (`--bg` → `--surface` → `--screen`); en tema claro, una sombra neutra pequeña.
- **Títulos en minúscula de oración**, peso 500 (600 solo para el nombre). Botones en 500.
- **El acento es el naranja de la marca** (`--pf-accent`, que toma `--signal`; texto encima en `--on-signal`). Marca la acción principal ("Escribirme") y lo que está al frente: el hilo de la tarjeta central, el segmento activo, el punto "Hoy", el mensaje de quien escribe en los chats, la línea principal del gráfico y la cifra cobrada. **En tema claro** pasa a `#b35500` con texto blanco: el `#ff8a00` no llega a 3:1 sobre papel en líneas y textos pequeños; el tono oscuro da 4,9:1 sobre `--screen` y 5,0:1 con blanco encima.
- **Firma:** la regla de años de la portada. Es el único motivo repetido (los filetes cortos de las listas de logros vienen de ella).
- **Diales:** ENERGY 2 / RHYTHM 3 / MOTION 2. Cada sección tiene una composición distinta: portada tipográfica, carril horizontal, registros a dos columnas, correo a gran tamaño.

### 10.3 Estructura

Una página larga, en el orden en que alguien que contrata lee un CV:

```
/[lang]/oscarmoran   main.pf
  ├─ Portada      #inicio       rol, nombre, una frase, dos acciones, regla de años
  ├─ Proyectos    #proyectos    carrusel de 4, tres a la vista con El Restaurador al centro
  ├─ Experiencia  #experiencia  registro fecha | contenido; el freelance abre la ficha del taller
  ├─ Habilidades  #habilidades  registro grupo | lista
  ├─ Formación    #formacion    registro fecha | contenido y una fila de idiomas
  └─ Contacto     #contacto     correo grande con botón para copiarlo, GitHub, LinkedIn, CV si existe
```

### 10.4 Portada

- Rol en mono, el nombre como `h1` a `clamp(3.25rem, 12vw, 8.5rem)`, una frase en `--fg-2` y dos acciones: "Escribirme" (principal, a `#contacto`) y "Ver proyectos" (hilo, a `#proyectos`). Sin foto, sin escenario: la portada es tipográfica.
- **Regla de años** (`ol.pf-ruler`, con `aria-label`): 2019 UTEQ · 2024 primer sistema freelance · 2024 EPUNEMI · 2025 UEES · Hoy. Vertical en el celular, horizontal desde 56rem. Cada año cuelga de la línea con un filete corto; "Hoy" lleva el punto en acento.
- **Volver** (`components/proto/back-link.tsx`) encima del rol: lleva a la página anterior del sitio. La cabecera guarda la pila de rutas de la pestaña (sessionStorage); si se llegó desde fuera, el enlace va a la home. El mismo enlace está en los casos (a `#casos` si no hay página anterior) y en las páginas legales.
- **Una sola entrada:** el texto sube 10 px escalonado, la línea se traza (`scaleX` o `scaleY` según la orientación) y los años aparecen. Antes de hidratar, esos elementos están ocultos por CSS (`.pf-hero:not([data-ready])`), con la misma salida de 2,5 s que la home por si JS no arranca. Con movimiento reducido no hay entrada.

### 10.5 Proyectos: carrusel

La home ya cuenta El Restaurador y el Bot de Finanzas escena por escena. Aquí no se repite: su tarjeta lleva resumen, tecnologías y "Ver el caso en Klyra Works". El dashboard de combustible y el sistema del taller no tienen página, así que su tarjeta va más cargada (línea de resultado) y abre una ficha en modal.

Orden: Bot de Finanzas, **El Restaurador**, Combustible, Taller. El Restaurador es el proyecto principal y el carrusel empieza con él al centro y un vecino a cada lado (`featuredProject` en `content/profile.ts`).

**Mecánica** (`components/proto/profile-projects.tsx`):

- **Tres a la vista.** Desde 80rem caben tres tarjetas enteras (`min(27rem, (100cqw - 14rem) / 3)`); el margen que sobra es de las flechas y el carril se desvanece en él (`mask-image`) para que no asome la cuarta. Entre 48 y 80rem, la central (30rem) con los lados asomando; en el celular, la central con 3,5rem de margen a cada lado, lo justo para las flechas de 44 px.
- **La del centro manda:** snap al centro, escala 1 frente a 0,92 de los lados, hilo en acento (`data-active`) y su portada se arma; las laterales atenúan la portada, nunca el texto.
- Desplazamiento nativo con `scroll-snap`: tacto, trackpad y rueda funcionan sin código. Encima: **flechas a los lados** (a media altura de las portadas, dan la vuelta del último al primero), segmentos, contador `02 / 04`, teclas ← → dentro del carrusel y arrastre con ratón (sin snap mientras se arrastra; el clic del final del arrastre no abre nada).
- Varios clics seguidos acumulan: se avanza desde la tarjeta pedida, no desde la que está a medio camino.
- **Avance automático cada 6 s.** El segmento activo se llena con el tiempo que falta (`--progress`). Se detiene con el botón Pausar/Reanudar, con el puntero sobre el carrusel, con el foco de teclado dentro, con la ficha abierta, fuera de pantalla o con la pestaña oculta; un cambio a mano reinicia la cuenta. Con movimiento reducido arranca en pausa.
- Cada portada se vuelve a armar cada vez que su tarjeta pasa al centro; la que sale queda completa.
- Con movimiento reducido: sin escala, sin atenuar, sin armar portadas y saltos instantáneos.

**Accesibilidad:** `role="region"` con nombre, cada tarjeta es un grupo "n de 4: nombre", los segmentos marcan `aria-current`, el botón de pausa cambia su nombre ("Pausar el carrusel" / "Reanudar el carrusel") y cada cambio pedido a mano se anuncia en `aria-live="polite"`; los automáticos no, para no interrumpir. `.pj-slide` es `position: relative` para que el texto oculto no se salga del carril.

**Portadas** (`components/proto/profile-covers.tsx`). Dibujadas en código en lugar de usar las capturas: las capturas traen emojis, burbujas moradas de Telegram y texto demasiado pequeño para una tarjeta. Se replica su estructura con las piezas de la página y **los datos reales de las capturas**. Estado final en el HTML y una línea de tiempo pausada que las arma:

| Proyecto | Qué dibuja | Etiqueta |
|---|---|---|
| El Restaurador | El mensaje del mecánico ("26a 4 cambio de cable de acelerador"), "escribiendo…", la respuesta del bot (servicio #534, tricimoto, $4,00) y la semana 14–20 sep: 30 servicios, $188,50 cobrado, que cuentan desde cero | "Datos reales del bot" |
| Bot de Finanzas | "saldo" y el balance del mes con barras (ingresos $210,87, gastos $195,99, balance $14,88 en verde) y la meta Universidad ($133,68 de $170) | "Datos reales del bot" |
| Combustible | Dos líneas (Extra, Diésel) 2020–2026 que se trazan, el área de la principal, un punto por tramo, el corte del subsidio y una sola onda en el último año | "Forma ilustrativa": sin cifras; las reales viven en el dashboard |
| Taller | Servicios del día que pasan de Pendiente a Facturado, "sin facturar" de 3 a 0 y el kardex de aceite de 14 a 11 | "Ejemplo" |

Las cifras se escriben con `formatNumber` según el idioma (coma decimal en español). En el carrusel la portada tiene alto fijo (18rem) para que los textos de las cuatro tarjetas empiecen a la misma altura. Cualquier portada nueva tiene que caber en 18rem a 375 px y en escritorio.

### 10.6 Ficha del proyecto (modal)

`components/proto/profile-sheet.tsx`. Un solo `<dialog>` nativo para toda la página; el carrusel y la experiencia lo abren con `useOpenSheet()`.

- `showModal()`: el foco entra (al botón Cerrar), queda encerrado y Escape cierra. Clic en el fondo también cierra. Al cerrar, el foco vuelve al botón que la abrió.
- Ancho `min(100% - 2rem, 68rem)`, relleno de 2,5rem desde 48rem, portada a la izquierda (1,15fr, mínimo 22rem de alto) y los datos a la derecha.
- **Entrada en tres tiempos** (GSAP, en `profile-sheet.tsx`): el panel sube 40 px y crece desde 0,94 (0,55 s); luego entran el tipo y el nombre, el botón Cerrar gira a su sitio, la portada aparece y los datos bajan uno a uno; la portada se arma a los 0,5 s. El fondo se oscurece al 72 % con CSS.
- **Salida** con CSS, más corta que la entrada (200 ms): baja 0,75rem, se encoge a 0,97 y se desvanece. Si se cierra a media entrada, la animación se deshace al pedir el cierre (botón, fondo o Escape) para que la salida parta limpia. Con movimiento reducido, solo un fundido. La página no se desplaza detrás (`html:has(.pf-sheet[open])`).
- Contenido: tipo y año, nombre, la portada (se arma al abrir), Problema / Solución / Resultado / Tecnologías y, si `profile.fuelUrl` existe, "Abrir el dashboard".

### 10.7 Registros y contacto

- **Registros** (experiencia, habilidades, formación): título a la izquierda (16rem, fijo mientras se leen sus filas) y filas `9rem | 1fr` separadas por hilos. Fechas y lugar en mono `--fg-3`. Las tecnologías van en una línea mono separada por puntos, no en chips. Sin iconos y sin barras de nivel.
- **Contacto:** "Escríbeme", una frase y el correo como enlace a gran tamaño. Al lado, "Copiar": pasa a "Copiado" 2 s y lo anuncia `role="status"`; si el navegador no deja copiar, el aviso se ve en `--err`. Debajo, GitHub y LinkedIn con su usuario. El CV aparece solo cuando `profile.cv` tiene ruta. El teléfono no se publica.

### 10.8 Archivos

| Qué | Dónde |
|---|---|
| Página, metadatos, JSON-LD | `app/[lang]/oscarmoran/page.tsx` |
| Estilos del portafolio | `app/[lang]/oscarmoran/portfolio.css` |
| Portada, registros, contacto | `components/proto/profile.tsx` |
| Carrusel | `components/proto/profile-projects.tsx` |
| Ficha en modal | `components/proto/profile-sheet.tsx` |
| Portadas de los proyectos | `components/proto/profile-covers.tsx` |
| Datos fijos | `content/profile.ts` |
| Textos | bloque `profile` en `content/proto/es.ts` y `en.ts` |

### 10.9 Lo que no se hace

- Degradados, brillos, glassmorphism, sombras difusas, blobs.
- Reutilizar escenarios o pegatinas de la home, o repetir el texto de un caso que ya está publicado.
- Animaciones en bucle. El avance automático del carrusel es la única excepción y siempre tiene pausa visible.
- Cifras sin fuente: el gráfico de combustible no lleva números hasta tener el dataset.
- Eyebrows en mayúsculas con tracking amplio, emojis como iconos, insignias "Nuevo ✨".
- Barras de nivel, porcentajes o estrellas en habilidades.

### 10.10 Pendiente

- [ ] ¿El sistema freelance de 2024 y El Restaurador son el mismo taller? Si lo son, se funden en una sola tarjeta y la experiencia freelance enlaza a ese caso.
- [ ] URL pública del dashboard de combustible (`profile.fuelUrl`) y fuente del dataset.
- [ ] CV en PDF en `public/` con nombre estable (`profile.cv`).
- [ ] Erratas del CV: el bot de finanzas dice `20254 -- Presente` (debería ser `2025`) y `NextJs` debería ser `Next.js`. El enlace "Portafolio" del CV debe apuntar a `klyraworks.com/es/oscarmoran`.
- [ ] Confirmar los canales públicos: hoy son correo, GitHub y LinkedIn.

---

## 11. Plantilla mínima

```css
:root {
  --bg:#0f1219; --surface:#161a23; --raised:#1d2230; --line:#2a3040; --edge:#3a4355;
  --outline:#2a3040; --fg:#f4f1ea; --fg-2:#c9cdd8; --fg-3:#8b93a7;
  --accent:#f0e7d5; --on-accent:#0f1219; --signal:#ff8a00; --on-signal:#0f1219;
  --shade:#3a4256; --shade-ink:#3a4256; --screen:#0b0e14;
  --ok:#7fd8a6; --err:#ff6b6b; --grid:rgba(240,231,213,.045); --hud-bg:rgba(15,18,25,.88);
  --disp: var(--f-display), "Segoe UI", system-ui, sans-serif;
  --mono: var(--f-mono), ui-monospace, Consolas, monospace;
  --hud-h: 64px; --out: cubic-bezier(.22,1,.36,1);
  color-scheme: dark;
}
[data-theme="light"] {
  --bg:#f2ece0; --surface:#fbf9f4; --raised:#e8dcc4; --line:#d6d0c4; --edge:#8d887d;
  --outline:#0f1219; --fg:#0f1219; --fg-2:#393e4b; --fg-3:#555a66;
  --accent:#0f1219; --on-accent:#f0e7d5; --shade:#0f1219; --shade-ink:#d3c5a8; --screen:#fffdf9;
  --ok:#17643e; --err:#a8221a; --grid:rgba(15,18,25,.05); --hud-bg:rgba(242,236,224,.9);
  color-scheme: light;
}
```

```tsx
<section className="sec" data-chapter="Proyectos" ref={root}>
  <div className="wrap">
    <header className="sec-head">
      <p className="eyebrow">Trabajo reciente</p>
      <h2 className="caption"><Words text="Proyectos que ya **funcionan**" /></h2>
      <p className="lead">…</p>
    </header>
    {/* .cases > .case-row … */}
  </div>
</section>
```

---

## 12. Referencias en el código

| Qué | Dónde |
|---|---|
| Tokens, componentes y escenarios | `app/proto.css` |
| Fuentes, tema antes del pintado, layout raíz | `app/[lang]/layout.tsx` |
| Rótulos con realce | `components/proto/words.tsx` |
| Curva, entradas, contadores | `components/proto/motion.ts` |
| Cabecera con parte actual y progreso | `components/proto/hud.tsx` |
| Secciones de la home | `components/proto/sections.tsx`, `hero.tsx` |
| Página de caso por escenas | `components/proto/case-story.tsx`, `scenes*.tsx` |
| Textos | `content/proto/es.ts`, `content/proto/en.ts` |
