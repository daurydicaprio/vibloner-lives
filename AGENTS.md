# AGENTS.md — Reglas del repositorio

Este repositorio publica el índice y los decks de **vibloner**. Cada deck es un
HTML autocontenido, offline, en español es-DO. La fuente de verdad de un deck es
`deck.json`; el HTML, `guion.md` y la miniatura se regeneran.

## Estructura

```text
decks/<NNN>-<slug>/      # deck.json + shell.html + FUENTES.md + resources/
assets/brand/            # logos, isotipo y paleta
assets/charts/           # plantillas SVG reutilizables
assets/icons/            # iconos compartidos
assets/og/               # imagen Open Graph
assets/shared/           # mapas y recursos comunes
assets/thumbs/           # miniaturas 1200×675
docs/                    # estructura, ciclo de vida, títulos, publicación, paleta, esquemas
.opencode/skills/vibloner-presentaciones/   # sistema visual, referencias y scripts
```

## Reglas no negociables

1. **No edites el HTML generado.** Edita `deck.json` y ejecuta
   `npm run deck:build -- <número|slug>`. La única excepción es `shell.html`,
   que contiene el chrome, los tokens, el CSS y el JS.
2. **Una idea por lámina.** Titular, una bajada, 1–3 datos y fuente. Sin
   kickers, eyebrows ni micro-etiquetas decorativas.
3. **Cada cifra es rastreable.** Debe existir en `FUENTES.md` o en el `source`
   de la lámina. Si cambia una cifra, actualiza todas sus apariciones.
4. **Títulos llanos.** Consulta `docs/titulos.md`. Sin dos puntos, sin doble
   pregunta, sin adjetivos vacíos y sin punto final.
5. **Sin líneas decorativas.** La jerarquía se construye con tamaño, peso,
   color y espacio. Las tablas de datos sí pueden conservar reglas horizontales.
6. **Fondos a sangre completa.** Si una lámina cambia el fondo, llega a los
   cuatro bordes del viewport.
7. **Una marca, un acento.** El cian es el único acento de interfaz. Los
   colores de proveedor identifican marcas y solo viven en su nombre, su
   monograma y el borde de su bloque; para texto pequeño se usa la tinta
   `-ink` medida para cada tema. El rojo `--danger` es semántico (bloqueo), no
   decorativo. Tokens y contrastes en `docs/paleta.md`.
8. **Animación que explica.** Máximo un bucle por lámina. `A` pausa;
   `prefers-reduced-motion` deja todo quieto.
9. **QA visual obligatorio.** 1366×768 y 1920×1080, light y dark, sin overflow.
10. **No versiones PDFs, `.qa/`, `public/`, `node_modules/` ni `data/raw/`.**
    Los originales pesados viven fuera del control de versiones.
11. **No renombres `data-key` ni reordenes láminas sin actualizar contador,
    modal y rangos de teclas.**
12. **Piso de legibilidad: 12 px a 1366×768.** Ningún texto funcional por
    debajo: títulos, bajadas, etiquetas, tablas, leyendas y números dentro de
    gráficos. Fuentes al pie y chrome son la única excepción. Si no cabe, se
    acorta o se elimina; no se reduce la letra. Ejecuta
    `npm run legibility:audit -- <deck> --include-svg`.
13. **La skill evoluciona con cada corrección.** Si un ajuste enseña una regla
    nueva, actualiza `SKILL.md`, `design-system.md`, `legibilidad.md` o
    `chart-library.md` y registra la decisión en `references/bitacora.md`.
14. **La miniatura del índice es la primera lámina.** Si cambia una portada,
    regenera el WebP en `assets/thumbs/` y actualiza la tarjeta del índice.
15. **La estructura del live 001 es fija.** Portada, tesis, ruta de ocho etapas,
    reparto, intercambio honesto, veredicto, dominio, DNS, hosting, qué compras,
    renovaciones, potencia, qué es un VPS, compartido contra VPS, tres VPS,
    cobertura, correo, fallos, llave SSH, firewall, usuario y SSH, práctica
    opcional de terminal, CloudPanel, WordPress, TCO y cierre. El deck muestra
    comandos y el orden real de instalación; no promete tiempos de propagación
    ni cifras no verificadas. La práctica 23–26 es opcional y no cuenta en los
    15 minutos base. No se copian la secuencia, los datos ni la marca de
    Racionalítico.
16. **Briefing y mapa antes de láminas.** Antes de escribir copy de un live
    nuevo o de cambiar su estructura, pregunta qué se quiere transmitir y cómo
    será el recorrido; entrega el mapa de bloques y pide aprobación. Método:
    `references/flujo-live.md`.
17. **Verifica antes de maquetar.** Todo concepto, comando, puerto, versión o
    cifra pasa por la skill `vibloner-verificacion`. Una lámina no lleva un
    paso que no tenga veredicto y fuente.
18. **Sin microtexto decorativo.** Si una línea no cambia lo que la persona
    entiende o decide, se elimina. No se encoge para que quepa y no se usa como
    relleno visual. El piso de 12 px es el límite, no el objetivo.

## Ciclo de vida

Estados: `draft → review → ready → published → archived`.

Al crear un deck, pregunta: número, slug, título, período, fecha de emisión
planeada, canal y estado. Antes de escribir láminas, haz el briefing y el mapa
de flujo.

Al cerrar cualquier edición, pregunta:

1. ¿Cambió una cifra o una fuente? → actualiza `FUENTES.md`.
2. ¿Cambió el orden, una tecla o un título? → reconstruye y valida.
3. ¿Cambió una regla de estilo o apareció texto pequeño? → actualiza
   `design-system.md` / `legibilidad.md` y ejecuta
   `npm run legibility:audit -- <deck> --include-svg`.
4. ¿Cambió un titular o una bajada? → ejecuta
   `npm run title:audit -- <deck> --strict`.
5. ¿Es una corrección de una emisión publicada? → sube versión y registra en
   `HISTORIAL.md`.
6. ¿Se va a emitir ahora? → estado `ready` y fecha.
7. ¿Cambió la portada o el deck es nuevo? → regenera la miniatura y el índice.

## Comandos

```bash
npm run deck:new -- 002-mi-live "Título del live"  # copia la plantilla 000
npm run deck:build -- 001          # regenera index.html y guion.md
npm run deck:check -- 001          # valida deck.json contra el HTML generado
npm run title:audit -- 001 --strict
npm run legibility:audit -- 001 --include-svg
npm run legibility:audit -- --all --strict
npm run deck:build:all             # reconstruye todos los decks
```

`deck:new` copia `decks/000-base/` y reescribe número, slug, título, período,
canal, fechas, estado `draft` y versión `0.1.0`. Los comandos `deck:qa`,
`deck:context`, `deck:find`, `repo:check`, `thumbs:build` y `site:build`
todavía no existen en este repositorio.

## Documentación

- `docs/estructura.md` — árbol y convenciones.
- `docs/ciclo-de-vida.md` — emisión, versión y correcciones.
- `docs/titulos.md` — voz y títulos llanos.
- `docs/publicacion.md` — GitHub Pages y releases.
- `docs/design.md` — guía consolidada de diseño y arranque de un deck.
- `docs/paleta.md` — tokens y reglas de color.
- `docs/esquemas.md` — guía de la biblioteca reutilizable de VPS, dominio, DNS,
  Cloudflare, terminal, proveedores y herramientas.
- `docs/handoff-vibloner.md` — estado de traspaso del repo: qué está hecho, qué
  queda pendiente y qué reglas sigue el siguiente agente.
- `.opencode/skills/vibloner-presentaciones/SKILL.md` — sistema visual.
- `references/design-system.md` — tipografía, espacio, composición y movimiento.
- `references/legibilidad.md` — piso de 12 px y regla de microtexto.
- `references/flujo-live.md` — briefing, mapa de bloques y campo de batalla.
- `references/deck-spec.md` — contrato de `deck.json` y catálogo de tipos.
- `references/titles.md` — patrones de titular y auditoría.
- `references/chart-library.md` — biblioteca de gráficos.
- `references/visual-library.md` — catálogo de estilos, fondos y animaciones.
- `references/bitacora.md` — decisiones de estilo.
- `references/investigacion.md` — fuentes y verificación.
- `.opencode/skills/vibloner-verificacion/SKILL.md` — verificación técnica y
  corrección de conceptos.
