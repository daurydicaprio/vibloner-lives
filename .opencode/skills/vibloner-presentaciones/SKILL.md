---
name: vibloner — Presentaciones
description: Build, edit and audit vibloner live decks — single-file HTML presentations generated from deck.json, with auto-hiding chrome, keyboard navigation, dark theme by default (light optional), cyan accent, Spanish (es-DO) developer narrative. Use for any work on vibloner-lives decks, new live topics, slide copy, flow mapping, deck shell, charts, navigation, theme, thumbnails or QA. Always asks for a short brief and a flow map before writing slides, and hands technical claims to vibloner-verificacion.
---

# vibloner — Sistema de presentaciones

Sistema de presentaciones de **vibloner**: cada live es un deck que se proyecta
en vivo y se publica como un solo archivo HTML, sin red y sin dependencias de
runtime. El CSS, el JS, el sprite de iconos y los gráficos viajan dentro del
HTML.

La skill no es un catálogo de colores: es un **método de producción** con tres
fases que siempre van juntas:

1. **Briefing** — qué se quiere transmitir, cómo se recorre y qué debe estar
   listo antes de empezar.
2. **Investigar** — qué se va a enseñar, con qué herramientas, en qué versión,
   con qué comandos y de qué fuente sale cada dato.
3. **Componer** — cómo se convierte ese guion en láminas grandes, breves y
   navegables, con el shell y la marca de vibloner.

La referencia viva del shell es `decks/001-vps-wordpress/shell.html`. El deck
generado es `decks/001-vps-wordpress/index.html`; no se edita a mano.

---

## Arranque obligatorio

Ningún live nuevo y ningún cambio de estructura empieza por una lámina. La
skill primero **pregunta**, luego **propone un mapa** y solo después escribe.

### Paso 1. Pregunta breve

En un solo bloque, pide al autor que cuente:

1. **Qué quiere transmitir**: la promesa en una frase y el resultado observable.
2. **Cómo será el live**: bloques, orden, minutos; qué se cuenta y qué se
   demuestra.
3. **Qué debe estar listo antes**: dominio, cuenta, pago, DNS, llave, versión.
4. **Qué puede fallar o tardar**: pagos, propagación, instalación, puertos.
5. **Público y fuentes**: quién es y qué documentación tiene.

Si el autor ya lo contó, no lo vuelve a preguntar: resume lo entendido, marca
los huecos y pregunta solo lo que falta. El briefing no dura más de una pantalla.

### Paso 2. Propone el mapa

Con las respuestas, entrega una tabla de bloques: pregunta del público, láminas,
minutos, si se hace en vivo, prerrequisito y riesgo. Añade 2–3 propuestas con su
trade-off (añadir, partir, mover o eliminar una lámina). Pide aprobación antes de
tocar `deck.json`.

### Paso 3. Verifica antes de escribir

Cada paso técnico se pasa por la skill `vibloner-verificacion`. Una lámina no
lleva un comando, un puerto o una cifra que no tenga veredicto y fuente. Si el
concepto está mal, se corrige el concepto; no se maquilla con copy.

Método completo: `references/flujo-live.md`.

---

## 0. Reglas del repositorio

1. **`deck.json` es la fuente de verdad.** El HTML y `guion.md` se regeneran con
   `npm run deck:build -- <número|slug>`. Solo `shell.html` se edita a mano.
2. **Rutas relativas.** El índice vive en la raíz; los decks en
   `decks/<NNN>-<slug>/`. La vuelta al índice es `../../index.html`.
3. **Una marca, un acento.** El cian es el único acento de interfaz. Los
   colores de proveedor identifican marcas en nombre, monograma y borde; para
   texto pequeño se usa la tinta `-ink` del tema. Tokens en `docs/paleta.md`.
4. **Piso de legibilidad: 12 px.** Ningún texto funcional por debajo, ni en
   móvil. Si no cabe, se acorta o se elimina; no se reduce la letra.
5. **Contraste AA.** Texto principal y secundario deben cumplir AA en claro y
   oscuro. En claro, el cian brillante no se usa para texto pequeño.
6. **Sin overflow.** Valida a 1366×768, 1920×1080 y 390×844, en claro y oscuro.
   El código largo va en bloques con scroll horizontal, nunca en el body.
7. **`prefers-reduced-motion` deja todo quieto.** Sin animaciones, sin scroll
   suave y sin zoom de tarjetas.
8. **El tema se guarda en `vibloner-theme`.** Índice y deck comparten la clave.
9. **Cada live tiene su tarjeta.** Número, estado, título, descripción, chips y
   enlace. Las tarjetas próximas no son enlaces.
10. **Actualiza el JSON-LD.** El índice usa `ItemList`; cada deck usa
    `PresentationDigitalDocument`. Si cambia una URL, se actualiza en los
    metadatos y en el JSON-LD.
11. **No copies decks, datos ni la marca de Racionalítico.** La inspiración es
    estructural; la marca y el contenido son de vibloner.
12. **No edites el repositorio fuente.**
    `/home/daury/projects/racionalitico-lives` es solo lectura.

---

## 0.1 Público y flujo

El público del live es un **completo novato**. No asumas conocimiento previo:
ni facturación de hosting, ni qué es un VPS, ni qué es una renovación. Cada
término se explica antes de usarlo, en una línea, sin condescendencia.

El flujo de cada live es **entender → decidir**:

1. **Primero el problema.** Se explica qué le pasa a la factura, por qué el
   precio de entrada no es el precio real y qué se está comprando.
2. **Después la comparación.** Se ponen los números en la misma unidad y en el
   mismo período; se dice qué cambia y qué no.
3. **Empezar por lo básico.** Qué es, cuánto cuesta, qué incluye, quién
   mantiene, qué pasa al crecer.
4. **No esconder la contra.** Si una opción exige administración, se dice antes
   de recomendarla.

El autor entrega el guion y el orden, pero la skill no se queda esperando:
pregunta, propone el mapa y marca los huecos. Hasta que el flujo esté aprobado,
no se inventan temas, pasos ni transiciones: las láminas se quedan en su forma
mínima y se pide el contenido.

---

## 1. Investigar y componer

### 1.1 Investigar

Antes de escribir una lámina, define la afirmación y verifica cada pieza:

- **Herramienta y versión.** Vultr, DigitalOcean, Hetzner, CloudPanel, etc. No
  mezcles versiones, planes ni monedas.
- **Requisitos.** Región, RAM, disco, tráfico, IPv4, sistema operativo, puertos
  y permisos.
- **Cifra exacta.** Copiada de la página oficial, con la moneda y el período
  correctos. Nunca inventes un precio ni un plazo.
- **Resultado esperado.** Qué obtiene la persona y qué no está incluido.
- **Trampa probable.** Qué sube al renovar, qué se cobra aparte y cómo se
  comprueba.
- **Fuente.** Página oficial de precios, documentación o changelog. Fecha de
  acceso y fecha de corte.

La salida de esta fase es un **guion por lámina** y una **ficha de fuente** por
dato o comando. No se rellena una lámina con memoria ni con “debería
funcionar”.

Antes de convertir una ficha en lámina, se pasa por la skill
`vibloner-verificacion`: comprueba el concepto, el comando, la secuencia y la
cifra contra la fuente oficial. Una corrección de esa skill puede cambiar el
guion; no se ignora para no rehacer una lámina.

Método completo: `references/investigacion.md`.
Plantilla de guion: `references/guion.md`.

### 1.2 Componer

El guion se convierte en láminas con estas reglas:

- **Una idea por lámina.** Titular enorme, una bajada corta, 1–3 datos.
- **Cabecera fija, cuerpo arriba.** El titular arranca siempre a la misma altura
  y el cuerpo empieza justo debajo, alineado arriba. Solo portada, cierre y
  correo se centran en vertical. El aire sobrante queda al pie, no entre la
  cabecera y la figura. Tokens: `--stage-pad-top`, `--stage-pad-bottom`,
  `--stage-gap`.
- **Titular y bajada en una línea.** Siempre que el contenido lo permita, el
  titular y la bajada ocupan una sola línea. Si no caben, se acorta el texto; no
  se parte en dos líneas ni se reduce la letra. Cuando la lámina presenta una
  sola idea o una tesis, ambos se centran.
- **Titular llano y con patrón.** El titular sigue una de las fórmulas de
  `references/titles.md`: qué es, qué pasa, cifra + significado o decisión +
  efecto. Se lee en voz alta sin trabarse y un novato lo repite al día
  siguiente. Sin metáforas que necesiten la bajada para entenderse, sin dos
  puntos, sin doble pregunta y sin adjetivos vacíos.
- **Sin AI slop.** Nada de eyebrows, kickers, microetiquetas, chips
  decorativos, números fantasma, líneas decorativas ni letras pequeñas de
  relleno.
- **Sin microtexto de relleno.** Si una línea no cambia lo que la persona
  entiende o decide, se elimina. No se baja la letra para que quepa: se quita el
  texto. Las etiquetas de dato se quedan; los remates, avisos y “desliza” se
  van.
- **El texto en pantalla es un ancla, no un guion.** Quien presenta habla y
  amplía; la lámina solo fija el concepto y el dato. La explicación, el matiz y
  el ejemplo van en la bajada o en la voz del presentador, nunca como
  descripción dentro del gráfico. Si una frase se puede decir en vivo, no se
  escribe en la lámina.
- **Copy simple, claro y preciso.** Frases cortas, palabras de todos los días y
  una sola lectura posible. Sin eslóganes, sin frases de relleno y sin
  metáforas que necesiten explicación. El gráfico muestra; el texto nombra.
- **Titular → una bajada → datos → fuente.** Si una línea no aporta, se
  elimina.
- **El chrome vive fuera del marco.** Topbar y bottombar en los bordes, se
  ocultan solos a los 2 s y vuelven con el mouse o con un toque. Cambiar de
  lámina con el teclado o con swipe **no** los muestra.
- **La portada lleva solo la promesa.** Dos líneas grandes, la segunda en cian;
  sin bajada, sin meta, sin herramientas ni ayuda en el centro.
- **La práctica es una rejilla, no una columna.** Las láminas `terminal` usan
  una terminal de altura fija (`--practice-term-h`) y debajo hasta cuatro
  tarjetas iguales: notas, checkpoint y una salida. Sin columnas desiguales ni
  quinta tarjeta. El copy de cada tarjeta es una frase corta.
- **La marca manda.** Fondo plano, cian, logo y tipografía de vibloner. Los
  colores de proveedor identifican marcas; no sustituyen al cian.

Recetas y escala: `references/composicion.md`.
Sistema visual: `references/design-system.md`.
Contrato del shell: `references/shell.md`.
Tokens: `docs/paleta.md` y `references/paleta.md`.

---

## 2. Flujo de trabajo

1. **Leer el contexto.** `AGENTS.md`, `docs/paleta.md`, el deck actual, el
   índice y esta skill.
2. **Briefing.** Pregunta qué se quiere transmitir y cómo será el live. Si ya
   lo contaron, resume y marca huecos. No escribas láminas todavía.
3. **Mapa de flujo.** Bloques, orden, minutos, en vivo, prerrequisitos y
   riesgos. Propón 2–3 mejoras y pide aprobación. Método:
   `references/flujo-live.md`.
4. **Verificar.** Pasa cada paso por `vibloner-verificacion`. Corrige el
   concepto antes de escribir el copy.
5. **Investigar cifras.** Herramientas, versiones, requisitos, comandos,
   precios y tiempos. Escribe el guion.
6. **Editar `deck.json`.** Una lámina a la vez, con su `objective` y su
   `source`.
7. **Construir y validar.** `deck:build`, `deck:check`, `title:audit`,
   `legibility:audit`.
8. **QA visual.** Dos tamaños, dos temas, chrome, navegación, tema persistente,
   movimiento reducido, overflow y contraste.
9. **Cerrar.** Actualiza la tarjeta del índice, la miniatura, el JSON-LD y el
   README si cambió una URL o un copy.
10. **Registrar.** Anota la decisión en `references/bitacora.md`.

---

## 3. Pipeline

```bash
npm run deck:build -- 001
npm run deck:check -- 001
npm run title:audit -- 001 --strict
npm run legibility:audit -- 001 --include-svg
npm run deck:build:all
```

- `deck:build` lee `decks/<slug>/deck.json`, renderiza las láminas e inyecta el
  HTML en `shell.html` en el marcador `{{SLIDES}}`. También regenera
  `guion.md`.
- `deck:check` compara el HTML generado con `deck.json`: láminas, teclas,
  títulos, fuentes, contador, metadatos y frescura del guion.
- `title:audit` revisa longitud, dos puntos, doble pregunta, punto final,
  mayúsculas de énfasis, clickbait, adjetivos vacíos, títulos repetidos y
  bajadas largas.
- `legibility:audit` mide con Chromium headless a 1366×768 y reporta texto por
  debajo de 12 px. `--strict` falla con hallazgos.
- El build incrusta los recursos de `decks/<slug>/resources/` como data URI.
  El deck sigue funcionando con `file://`.

El contrato completo de `deck.json` y el catálogo de tipos están en
`references/deck-spec.md`.

---

## 4. Estructura del deck

```text
decks/<NNN>-<slug>/
├── deck.json          ← fuente de verdad
├── shell.html         ← chrome, tokens, CSS y JS
├── index.html         ← generado; no editar
├── guion.md           ← generado; no editar
├── FUENTES.md         ← precios, cuotas, requisitos y fechas
└── resources/
    ├── icons/         ← SVG Lucide enmascarables
    └── *.svg          ← logos de marcas
```

Anatomía del HTML generado:

```text
<html lang="es-DO" data-theme="dark">
  <head> metadatos + JSON-LD + script de tema + <style> </head>
  <body class="show-ui">
    .progress-bar.chrome
    header.topbar.chrome
      .brand-lockup (logo)
      .slide-meta (INICIO · contador · TEMA · ATAJOS)
    main.deck
      section.slide[data-key][data-title][data-source]
        .stage (centrado vertical) | .stage--cover | .stage--closing
    footer.bottombar.chrome
      .dots
      .hint-inline
    .source-line
    .blackout
    .modal (atajos)
    <script> navegación, tema, chrome, atajos </script>
  </body>
</html>
```

El deck 001 usa veinticinco láminas. El detalle operativo vive en
`references/guion.md`; las cifras, en `decks/001-vps-wordpress/FUENTES.md`.

---

## 5. Láminas y gráficos

Tipos actuales (live 001 v12.4.0): `cover`, `fit`, `statement`, `route`,
`split`, `tradeoff`, `domain`, `dns`, `hosting`, `requirements`, `renewals`,
`power`, `vps`, `shared`, `providers`, `coverage`, `mailgate`, `ladder`,
`verdict`, `ssh`, `sshuser`, `terminal`, `firewall`, `cloudpanel`,
`cloudflare`, `wordpress`, `wpfree`, `costs`, `troubleshoot`, `closing`.

`math` sigue en el renderer, pero el deck 001 ya no lo usa: la lista de
`renewals` cumple esa función.

Cada tipo tiene su renderer en `scripts/lib/renderers.mjs` y su CSS en
`shell.html`. El catálogo con los campos de `copy` está en
`references/deck-spec.md`. No quedan tipos de legado en el código: el catálogo
del renderer y el documento son el mismo.

Familias de gráficos:

| Familia | Pregunta | Tipos |
|---|---|---|
| Comparación | ¿Cuánto frente a cuánto? | `statement`, `providers`, `costs`, `renewals`, `ladder`, `shared` |
| Rendimiento | ¿Qué rinde de verdad? | `power` |
| Proceso | ¿En qué orden? | `route`, `requirements`, `ssh`, `sshuser`, `terminal`, `cloudpanel`, `wordpress` |
| Acceso | ¿Qué está abierto y qué no? | `mailgate`, `firewall` |
| Cobertura | ¿Dónde está y qué tan cerca? | `coverage` |
| Contexto | ¿Qué compras? | `domain`, `hosting`, `dns`, `requirements`, `vps`, `coverage` |
| Servicio | ¿Qué cubre y cuánto cuesta? | `cloudflare`, `wpfree` |
| Decisión | ¿Qué elijo y por qué? | `verdict`, `tradeoff`, `split`, `closing` |

La biblioteca viva está en `references/chart-library.md` (inventario, formas de
datos y animaciones) y `references/visual-library.md` (estilos, fondos y
assets). La guía de proyecto, con tokens y componentes, está en `docs/design.md`.

Reglas de figura:

- Trazo de 2 px como máximo; relleno suave solo para superficies.
- El dato importante va en `--accent`; el contexto en `--muted`.
- Nada de sombras, degradados decorativos ni 3D.
- Una figura no compite con el titular.
- Los SVG informativos llevan `role="img"` y `aria-label`; los decorativos,
  `aria-hidden="true"`.

---

## 6. Chrome y navegación

- `.chrome` arranca invisible (`opacity: 0; pointer-events: none`).
- `body.show-ui .chrome` lo muestra.
- `revealUI()` añade `show-ui`, reinicia un temporizador y lo quita a los
  2000 ms si el modal está cerrado.
- Se dispara con `mousemove` y con un toque (tap). **Cambiar de lámina con el
  teclado o con swipe no revela el chrome**: la lámina manda.
- Topbar: `top: 24px; left: 48px; right: 48px`.
- Bottombar: `bottom: 24px; left: 48px; right: 48px`.
- Barra de progreso: 3 px, ancho proporcional a la lámina.
- Dots: 5 px; activo de 16 px.
- Modal de atajos con `M`; negro con `B`; fullscreen con `F`; tema con `T`;
  animación con `A`.
- En móvil: topbar y bottombar a 16 px, hint oculto, ayuda oculta, dots
  centrados.
- Swipe táctil en el shell: un dedo, ≤ 900 ms, ≥ 48 px horizontales y
  dominancia 1.4 sobre el vertical. Avanza o retrocede una lámina, no revela el
  chrome y se ignora con el modal abierto. Un deck nuevo lo hereda al copiar
  `shell.html`; el contrato exacto está en `references/shell.md`.
- El cursor se oculta cuando el chrome se oculta (`cursor: none`), como en una
  presentación.

Contrato completo: `references/shell.md`.

---

## 7. Composición visual

### 7.1 Lo que sí

- Titulares de 900 de peso, interlineado cerrado y tracking negativo.
- Una sola idea por lámina; el presentador habla, la lámina no escribe un
  párrafo.
- Acento cian en la palabra que carga la idea: `real`, `barato`, `control`,
  `predecible`, `construyendo`.
- Fondo plano de vibloner y superficies frías.
- Aire: el contenido no toca el chrome.
- Cierre con el wordmark y el lema “Aprende construyendo.”

### 7.2 Lo que no

- Eyebrows, kickers o micro-etiquetas sobre el titular. La portada puede llevar
  una línea de metadatos debajo de la bajada.
- Números fantasma, contornos o números borrosos delante de cada paso.
- Chips, píldoras decorativas, botones dentro de la lámina.
- Líneas decorativas, subrayados, separadores fuera de las tablas.
- Texto de ayuda en el centro de la portada.
- Párrafos, notas al pie kilométricas, letras menores a 12 px.
- Microtexto decorativo: remates, avisos, “desliza”, “usa las flechas”,
  aclaraciones que no cambian la decisión. Si no aporta, se elimina; no se
  encoge.
- Descripciones dentro del gráfico que el presentador puede decir en voz alta.
  El gráfico lleva el dato y la etiqueta mínima; la explicación va en la bajada.
- Colores fuera de `docs/paleta.md`.
- Animaciones que no explican nada.

### 7.3 Escala

| Pieza | Tamaño | Peso | Interlineado |
|---|---|---|---|
| Titular | `--fs-title` · 2.05–3.9 rem | 900 | 1.03 |
| Bajada | `--fs-sub` · 1.02–1.34 rem | 500 | 1.4 |
| Cuerpo | 0.92–1.16 rem | 500–850 | 1.35–1.5 |
| Etiqueta de dato | 0.86–0.92 rem | 700–800 | 1.2–1.35 |
| Microtexto de relleno | no existe | — | — |
| Fuente al pie | 0.72 rem | 500 | 1.35 |
| Chrome | 0.68–0.72 rem | 600 | 1 |

Una etiqueta de dato (unidad, período, puerto, nombre de columna) puede bajar a
0.86 rem si es necesaria. Un adorno no baja: se borra. El piso de 12 px es el
límite absoluto, no el objetivo.

Recetas por tipo: `references/composicion.md`.

---

## 8. QA obligatorio

Antes de cerrar una edición:

- [ ] 1366×768, 1920×1080 y 390×844.
- [ ] Claro y oscuro.
- [ ] Sin overflow horizontal ni vertical.
- [ ] Ningún texto funcional < 12 px.
- [ ] Ningún microtexto decorativo: si una línea no cambia la decisión, se
      eliminó en vez de encogerse.
- [ ] `title:audit --strict` sin hallazgos.
- [ ] Contraste AA en texto principal, secundario y chrome.
- [ ] Chrome oculto a los 2 s; aparece con mouse y con toque.
- [ ] Flechas, espacio, PageUp/PageDown, Home/End, `1`–`9`, dots y swipe.
- [ ] Contador, barra de progreso y estado sincronizados.
- [ ] `T` cambia el tema y `vibloner-theme` persiste al recargar.
- [ ] `M` abre y cierra atajos; `B` negro; `F` fullscreen; `Esc` cierra.
- [ ] `prefers-reduced-motion` deja todo en estado final.
- [ ] Imágenes de marca cargan en ambos temas.
- [ ] Iconos enmascarados heredan `currentColor` en claro y oscuro.
- [ ] Diagramas (ruta, compartido, barras, puertos, terminal, TCO, veredicto)
      se ven completos y sin animación con movimiento reducido.
- [ ] JSON-LD y metadatos coinciden con el copy y las URLs.

Checklist detallado: `references/qa.md`.

---

## 9. Cómo añadir un live

1. Ejecuta `npm run deck:new -- 002-slug "Título del live"`. Copia
   `decks/000-base/` con el shell completo, iconos y logos, y deja número, slug,
   título, fechas, estado `draft` y versión `0.1.0`. No copia archivos
   generados.
2. **Briefing y mapa de flujo.** Pregunta qué se quiere transmitir y cómo será
   el live; entrega el mapa de bloques y pide aprobación.
3. **Verifica** los pasos técnicos con `vibloner-verificacion`.
4. Ajusta `shortTitle`, `subtitle` y `meta`; escribe la portada, la tesis y la
   ruta de etapas.
5. Llena las láminas en `deck.json`, una a una, con `objective` y `source`.
6. Añade solo los iconos y logos que uses en `resources/`.
7. Ejecuta `deck:build`, `deck:check`, `title:audit` y `legibility:audit`.
8. Crea la miniatura 1200×675 en `assets/thumbs/`.
9. Añade la tarjeta en `index.html` y actualiza el `ItemList`.
10. Valida los cuatro anchos y los dos temas.

Detalle: `references/indice.md`.

---

## 10. Archivos de la skill

| Archivo | Para qué |
|---|---|
| `references/design-system.md` | Tokens, tipografía, espacio, composición, chrome, movimiento e iconografía. |
| `references/legibilidad.md` | Piso de 12 px, excepciones, auditoría y correcciones. |
| `references/flujo-live.md` | Briefing, mapa de bloques, orden del campo de batalla y ejemplo 001. |
| `references/deck-spec.md` | Contrato de `deck.json` y catálogo de tipos. |
| `references/titles.md` | Voz, patrones y títulos llanos. |
| `references/shell.md` | Contrato exacto del chrome, navegación, tema y móvil. |
| `references/composicion.md` | Recetario por tipo: portada, declaración, comparación, veredicto y cierre. |
| `references/investigacion.md` | Jerarquía de fuentes y verificación. |
| `references/guion.md` | Plantilla de guion y estado del live 001. |
| `references/qa.md` | Checklist y QA con Chromium headless. |
| `references/indice.md` | Tarjeta, miniatura, JSON-LD y publicación. |
| `references/paleta.md` | Resumen de tokens y contraste. |
| `references/bitacora.md` | Decisiones de estilo y su motivo. |
| `references/esquemas/` | Biblioteca reutilizable: conceptos, terminal, herramientas, animaciones, proveedores y precios. |
| `references/deck.schema.json` | Esquema JSON de `deck.json`. |
| `decks/000-base/` | Plantilla: shell completo y seis láminas de ejemplo. |
| `scripts/new-deck.mjs` | Copia la plantilla y crea un deck en `draft`. |
| `scripts/build-deck.mjs` | Build por número o slug. |
| `scripts/check-deck.mjs` | Validación del HTML contra el spec. |
| `scripts/title-audit.mjs` | Auditoría de titulares y bajadas. |
| `scripts/legibility-audit.mjs` | Auditoría de texto pequeño. |
| **`vibloner-verificacion`** | Skill hermana: verifica concepto, comando, secuencia y cifra. |

---

## 11. Estado actual del deck 001

- **31 láminas cerradas**, versión **12.4.0**, 918 s base (15 minutos) + 205 s
  de práctica opcional (3:25).
- **Promesa canónica:** crear tu propio hosting VPS en 15 minutos.
- **Portada:** `Crear tu propio hosting VPS` / `en solo 15 minutos`.
- **Filtro de audiencia (02):** `fit` con cuatro señales —aprender, ahorrar,
  mejores sitios y control— y la nota «No es para todo el mundo». Va después de
  la portada para cualificar antes de la ruta.
- **Estructura:** portada y filtro (01–02), ruta y decisión (03–07), conceptos
  (08–12), el mercado (13–18), diagnóstico (19), la ruta técnica (20–22), la
  práctica opcional (23–26), panel y WordPress (27–29), el precio real (30) y
  cierre (31).
- **Práctica opcional:** 23 llave local, 24 usuario y llave, 25 hardening con
  `00-hardening.conf`, 26 puertos en UFW y proveedor. Teclas `s d g h`; el
  chrome muestra «PRÁCTICA · OPCIONAL» y el live puede saltar a `J`.
- **Flujo:** el mapa de bloques y el orden práctico del campo de batalla viven
  en `references/flujo-live.md`. El DNS del panel va antes de instalar; el
  firewall se abre en dos capas; el SSH se prueba desde otra sesión antes de
  cerrar la actual.
- **Diagramas:** ruta de ocho etapas, reparto de servicios en cuatro carriles,
  dos tarjetas de intercambio, anatomía del dominio, zona DNS con A/CNAME/MX/
  TXT, hosting como casa, qué compras, precio real de menor a mayor con VPS y
  compartidos, anillos de rendimiento real, torre de VPS, compartido contra VPS,
  tres proveedores, mapa de cobertura con rótulos y barras de América Latina,
  puerto 25, escalera de precios, llave SSH, usuario y hardening, firewall,
  CloudPanel con logo, Cloudflare con seis ventajas, WordPress con panel de
  marca y waffle 10×10, WordPress gratis en dos tarjetas y TCO de siete filas.
- **Cierre:** wordmark pequeño centrado y el lema “Aprende construyendo.”
- **Animaciones:** una bola recorre la ruta y enciende cada nodo, los montos
  suben con count-up, la terminal del VPS parpadea, la llave viaja, la práctica
  revela una línea de comando a la vez con las anteriores en gris, el waffle de
  WordPress se enciende bloque a bloque y el fondo deriva despacio. En la 02 el
  icono de advertencia late (`fitWarn`) como único bucle. Una por lámina;
  movimiento reducido deja el estado final.
- **Teclas:** `1–9 0`, `q w e r y u i o p` (11–19), `z x n` (20–22),
  `s d g h` (práctica 23–26), `j k l c v` (27–31); se evitan las letras que el
  navegador captura como atajo.
- **Iconos:** sprite Lucide inline con `currentColor`.
- **Precios:** verificados y fechados en `FUENTES.md` (diciembre de 2026).
- **Público:** completo novato, español dominicano, tuteo, directo.
- **QA:** `deck:check`, `title:audit --strict` y
  `legibility:audit --include-svg` sin hallazgos; capturas a 1366×768,
  1024×768, 1920×1080 y 1366×1024, dark y light.
- **Verificación:** cada paso técnico tiene ficha en `FUENTES.md` y pasa por la
  skill `vibloner-verificacion` antes de llegar a una lámina.

La decisión y el motivo están en `references/bitacora.md`.
