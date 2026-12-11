# 000 · Plantilla base

Plantilla para empezar un live de vibloner sin rearmar el sistema. Trae el shell
completo (tokens, chrome, temas, teclado, animaciones y sprite de iconos) y seis
láminas de ejemplo.

No se edita el HTML a mano. La fuente de verdad es `deck.json`:

```bash
npm run deck:build -- 000
npm run deck:check -- 000
npm run legibility:audit -- 000 --include-svg
```

## Crear un deck nuevo

```bash
npm run deck:new -- 002-mi-live "Título del live"
```

El comando copia esta plantilla a `decks/002-mi-live`, cambia número, slug,
título y fechas, deja el estado en `draft` y la versión en `0.1.0`. No copia
`index.html`, `guion.md` ni `INDICE.md`, que se regeneran.

Opciones:

```bash
npm run deck:new -- 002-mi-live "Título del live" \
  --period "2026–2027" \
  --date 2026-12-15 \
  --channel "YouTube" \
  --status draft
```

Después:

1. Edita `decks/002-mi-live/deck.json`: portada, tesis, recorrido y cierre.
2. Escribe `decks/002-mi-live/FUENTES.md` con cada cifra y su enlace.
3. Ejecuta `deck:build`, `deck:check` y `legibility:audit`.
4. Mide a 1366×768, 1024×768, 1920×1080 y 1366×1024, en dark y light.
5. Genera la miniatura con `npm run thumbs:build -- 002-mi-live --force`.

## Qué incluye

| Pieza | Archivo | Se toca |
|---|---|---|
| Copy y orden | `deck.json` | Sí |
| CSS, chrome, JS e iconos | `shell.html` | Solo si cambia el sistema |
| Logos e iconos fuente | `resources/` | Sí, al añadir marcas |
| Cifras y procedencia | `FUENTES.md` | Sí |
| HTML, guion e índice | `index.html`, `guion.md`, `INDICE.md` | Nunca; se regeneran |

## Reglas que la plantilla ya cumple

- Una idea por lámina: titular, una bajada, un gráfico y la fuente.
- El texto en pantalla es un ancla; la explicación va en la voz o en la bajada.
- Sin líneas decorativas, kickers, eyebrows ni microetiquetas.
- Una animación que explica por lámina; `A` pausa y `prefers-reduced-motion`
  deja el estado final.
- Piso de legibilidad de 12 px a 1366×768.
- Fondos a sangre completa y sin dependencias de red.

El detalle vive en `.opencode/skills/vibloner-presentaciones/` y en
`docs/design.md`.
