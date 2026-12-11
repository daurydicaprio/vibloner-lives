# Ciclo de vida de un deck

Estados:

```text
draft → review → ready → published → archived
```

| Estado | Significa | Qué falta |
|---|---|---|
| `draft` | Se está escribiendo. | Contenido, fuentes, QA. |
| `review` | Contenido cerrado; falta revisión visual y de datos. | QA a cuatro tamaños, legibilidad, títulos. |
| `ready` | Aprobado para emitir. | Solo espera la fecha. |
| `published` | Ya se emitió. | Correcciones con versión nueva. |
| `archived` | Reemplazado o retirado. | Se conserva por historial. |

El estado vive en `deck.json → meta.status`. No se deduce del HTML.

## Versión

Semver en `meta.version`:

- **Mayor:** cambia la estructura o el orden de las láminas.
- **Menor:** se añade o se reemplaza una lámina.
- **Parche:** cambia un dato, un copy o una fuente.

Cada cambio actualiza `meta.updated` con la fecha real.

## Antes de escribir

0. **Alta.** `npm run deck:new -- 002-slug "Título"` copia `decks/000-base` y
   deja el deck en `draft`, versión `0.1.0`, con número, slug y fechas nuevas.
1. **Briefing.** Qué se quiere transmitir, cómo será el live, qué debe estar
   listo y qué puede fallar. Método: `references/flujo-live.md`.
2. **Mapa de flujo.** Bloques, láminas, minutos, en vivo y riesgos. Se aprueba
   antes de tocar `deck.json`.
3. **Verificación.** Cada concepto, comando, secuencia y cifra pasa por
   `vibloner-verificacion`.

## Antes de emitir

1. `npm run deck:check -- <deck>` sin errores.
2. `npm run title:audit -- <deck> --strict` sin hallazgos.
3. `npm run legibility:audit -- <deck> --include-svg` en 0.
4. QA visual a 1366×768, 1024×768, 1920×1080 y 1366×1024, dark y light.
5. `FUENTES.md` con fecha de corte y cada cifra en pantalla.
6. Miniatura regenerada si cambió la portada.
7. Estado `ready`.
8. Actualiza `meta.status`, `meta.version` y `meta.updated`; deja constancia
   de la emisión. El comando `deck:issue` todavía no existe en este repositorio.

## Correcciones después de publicar

Una emisión publicada no se sobrescribe en silencio.

1. Se anota qué cambió y por qué.
2. Se sube la versión (parche o menor).
3. Se registra en `HISTORIAL.md` del deck.
4. Se reconstruye y se vuelve a validar.
5. Si cambia una cifra, se actualiza `FUENTES.md` y todas sus apariciones.

El comando `npm run deck:revise -- <deck> --note "..." --slides 14,22`
todavía no existe en este repositorio; el registro se hace a mano.

## Cierre de una edición

Preguntas obligatorias:

1. ¿Cambió una cifra o una fuente? → `FUENTES.md` y `data/`.
2. ¿Cambió el orden, una tecla o un título? → reconstruir y validar.
3. ¿Cambió un titular o una bajada? → `title:audit --strict`.
4. ¿Apareció texto pequeño, microtexto o una regla nueva? → `legibilidad.md` /
   `design-system.md` y auditar.
5. ¿Cambió la portada? → regenerar miniatura.
6. ¿Se va a emitir ahora? → estado `ready` y fecha.
