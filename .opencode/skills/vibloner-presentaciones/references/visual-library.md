# Biblioteca visual

Estado: **inventario del sistema actual, deck 001 v12.4.0 (31 láminas)**. La
biblioteca se amplía con cada deck; las recetas viven en `composicion.md` y los
tokens en `design-system.md`.

## 1. Estilos de lámina

| Estilo | Clase | Cuándo |
|---|---|---|
| Base | `.stage` | Todas las láminas; centrado vertical y 1560 px máximo |
| Portada | `.stage--cover` | Solo la 01; dos líneas alineadas a la izquierda |
| Filtro | `.stage--fit` | Cuatro señales y una nota de exclusión |
| Cierre | `.stage--closing` | Solo la última; wordmark y lema centrados |
| Requisitos | `.stage--req` | Cinco piezas de una compra o un método |
| WordPress | `.stage--wp` | Panel de marca, cifra y tarjetas de razones |
| Costos | `.stage--costs` | Tabla TCO de siete filas |
| Proveedores | `.stage--providers` | Tres tarjetas de proveedor |

Regla: el estilo lo decide la figura, no la costumbre. No hay `.stage--data`
ni `.stage--wide`: el ancho y la alineación se resuelven dentro de cada bloque.

## 2. Fondos

- Fondo base `--bg`.
- Resplandor radial cian en la portada y el cierre, con opacidad ≤ .14.
- Nunca una imagen de fondo: el deck debe pesar poco y funcionar offline.
- Si una lámina cambia el fondo, llega a los cuatro bordes del viewport.

## 3. Animaciones

| Nombre | Uso | Duración |
|---|---|---|
| Entrada `.anim` + `.d1`–`.d4` | Texto y bloques | 0.58 s, escalonada 80 ms |
| `stopGrow` | Puntos de la ruta, en orden | 0.4 s cada uno |
| `countUp` | Montos de renovación y promo | 1.1 s, una vez |
| `sshKeyTravel` | Llave SSH | 3.6 s, bucle |
| `blink` / `ledPulse` | LED del servidor | 2.8 s, bucle |
| `cursorBlink` / `termBlink` | Terminal | 1.1 s, bucle |
| `sitePulse` | Sitios del compartido | 3.4 s, bucle |
| `scan` | Anillo del firewall | 4.2 s, bucle |
| `wpIn` | Bloques del waffle de WordPress | 0.34 s, escalonado 5 ms |
| `powerDraw` | Anillos de potencia | 1.2 s, una vez |
| `barGrow` | Barras de promo, escalera y TCO | 0.9 s, una vez |
| `railTravel` | Riel del reparto | 5.2 s, bucle |
| `fitWarn` | Icono de la nota en `fit` | 4.8 s, bucle |
| `bgDrift` | Resplandor de fondo | 18 s, bucle |

Reglas:

- Máximo un bucle por lámina.
- La animación explica un cambio de estado; no decora.
- `A` pausa; `prefers-reduced-motion` desactiva.
- El estado final debe ser legible sin animación.

## 4. Assets

| Carpeta | Contenido | Runtime |
|---|---|---|
| `assets/brand/` | Logos, isotipo, muestra de paleta | Sí, ruta relativa |
| `assets/charts/` | Plantillas SVG de gráficos | Fuente, no runtime |
| `assets/icons/` | Iconos compartidos | Fuente, se incrustan |
| `assets/shared/` | Mapas y recursos comunes | Fuente, se incrustan |
| `assets/thumbs/` | Miniaturas 1200×675 | Sí, índice |
| `decks/<slug>/resources/` | Logos e iconos del deck | Se incrustan como data URI |

## 5. Iconografía

- Lucide 24×24, trazo 1.75.
- Sprite inline con `id="i-<nombre>"`.
- El icono hereda `currentColor`.
- Un icono por idea; nunca como adorno de titular.
- Los logos de marca no se retintan.

## 6. Estado del catálogo

1. El deck 001 usa 29 tipos propios, documentados en `references/deck-spec.md`.
2. Las animaciones reales son las de la tabla de la sección 3; no quedan bucles
   del speedrun.
3. Los diagramas del 001 viven en `renderers.mjs` y su CSS en `shell.html`.
4. La plantilla `decks/000-base` hereda el shell completo y sirve de punto de
   partida; `npm run deck:new` la copia y renombra.
5. Pendiente: extraer a `assets/charts/` las plantillas que se repitan en un
   segundo deck.
