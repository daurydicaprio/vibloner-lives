# Plantillas de gráficos

Plantillas SVG reutilizables para los decks de vibloner. Son **fuente**, no
runtime: cada deck incrusta el SVG que usa o lo replica en su shell.

## Convenciones

- `viewBox` explícito, sin `width`/`height` fijos.
- Colores por token (`currentColor` o variables CSS), nunca hex sueltos.
- Texto con `font-family` del sistema y tamaño efectivo ≥ 12 px.
- Sin fuentes, imágenes ni scripts remotos.
- `role="img"` y `aria-label` cuando el gráfico comunica información.
- Elementos decorativos con `aria-hidden="true"`.
- Nombres en kebab-case: `bars-comparison.svg`, `line-threshold.svg`.

## Familias previstas

| Archivo | Familia |
|---|---|
| `figures.svg` | 1–4 cifras grandes |
| `bars-comparison.svg` | Barras horizontales o verticales |
| `line-threshold.svg` | Serie temporal con umbral |
| `timeline.svg` | Eje de tiempo con hitos |
| `waffle.svg` | Proporción de 100 celdas |
| `steps.svg` | Proceso de 3–5 pasos |
| `flow.svg` | Flujo de nodos |

La Fase 2 crea las plantillas y las documenta en
`references/chart-library.md` y `references/visual-library.md`.
