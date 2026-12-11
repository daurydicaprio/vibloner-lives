# Sistema de diseño de vibloner

Este archivo es la fuente de verdad del sistema visual. `docs/paleta.md` manda
en color; este documento manda en tipografía, espacio, composición, chrome,
movimiento e iconografía. Si una lámina no cumple una regla de aquí, se corrige
la lámina, no el sistema.

La referencia viva es `decks/001-vps-wordpress/shell.html`. El shell es el
contrato: el build solo inyecta láminas.

---

## 1. Principios

1. **Una idea por lámina.** Un titular, una bajada y un gráfico. Si hay dos
   ideas, son dos láminas.
2. **El gráfico explica.** Después de la portada, ninguna lámina es solo texto:
   cada concepto lleva una figura, un flujo o una comparación.
3. **La jerarquía se construye con tamaño, peso, color y aire.** No con líneas,
   cajas, sombras ni adornos.
4. **Un solo acento.** El cian marca la palabra o el dato que carga la idea. El
   resto es texto, superficie y borde. Los colores de proveedor son
   identificadores de marca, no acentos: viven en el nombre, el monograma y el
   borde de su bloque.
5. **El contenido no toca el chrome.** Margen vertical simétrico de
   `clamp(64px, 8vh, 96px)` y horizontal de `clamp(48px, 6vw, 96px)`.
6. **Legibilidad antes que densidad.** Si no cabe, se acorta el copy o se
   cambia la figura. Nunca se baja de 12 px.
7. **Movimiento que explica.** Una animación por lámina como máximo. `A` pausa;
   `prefers-reduced-motion` deja el estado final.

---

## 2. Tokens

Los valores viven en `:root` y `html[data-theme="light"]` del shell. No se
escriben colores literales en las láminas.

### 2.1 Color

| Token | Oscuro | Claro | Uso |
|---|---|---|---|
| `--bg` | `#0B0F11` | `#F4F7F8` | Fondo de la página |
| `--surface` | `#141B1E` | `#FFFFFF` | Tarjetas, terminal, superficies |
| `--elevated` | `#1B2428` | `#EAF1F3` | Hover y segundo nivel |
| `--border` | `#243034` | `#D7E2E5` | Bordes mínimos |
| `--border-strong` | `#35454B` | `#B9C9CE` | Énfasis y dots |
| `--text` | `#F2F6F7` | `#0B1416` | Texto principal |
| `--text-sec` | `#E4EDEF` | `#17292E` | Bajadas |
| `--muted` | `#93A0A5` | `#5C6B70` | Metadatos y chrome |
| `--accent` | `#69DFF9` | `#087A93` | Énfasis y rellenos |
| `--accent-text` | `#9BEDFF` | `#0B6E84` | Texto pequeño acentuado |
| `--accent-ink` | `#062A33` | `#FFFFFF` | Texto sobre cian |
| `--accent-soft` | `rgba(105,223,249,.12)` | `rgba(8,122,147,.10)` | Resplandor suave |
| `--danger` | `#FF5A5F` | `#B42318` | Bloqueo o negación |
| `--danger-text` | `#FF9A9D` | `#B42318` | Texto de bloqueo |
| `--term-bg` | `#080D0F` | `#0B1416` | Fondo de terminal |
| `--term-text` | `#DCE9EC` | `#E4EDEF` | Texto de terminal |

### 2.1.1 Color de marca

Cada proveedor tiene un original (logo y borde) y una tinta `-ink` para texto
pequeño. La tinta se elige por tema para pasar AA; el original no siempre lo
cumple. Tabla completa y ratios en `docs/paleta.md`.

| Token | Oscuro (`-ink`) | Claro (`-ink`) | Uso |
|---|---|---|---|
| `--brand-vultr` | `#4DA3FF` | `#005FCC` | Vultr |
| `--brand-do` | `#4DA3FF` | `#0066CC` | DigitalOcean |
| `--brand-hetzner` | `#FF5A6E` | `#C8102E` | Hetzner |
| `--brand-hostgator` | `#7FA2FF` | `#1D4ED8` | HostGator |
| `--brand-hostinger` | `#B9A2FF` | `#5B2BC4` | Hostinger |
| `--brand-bluehost` | `#7FA2FF` | `#1D4ED8` | Bluehost |
| `--brand-dreamhost` | `#4DA3FF` | `#005FCC` | DreamHost |
| `--brand-godaddy` | `#4DEDED` | `#007A7C` | GoDaddy |
| `--brand-xcloud` | `#7FAEFF` | `#0B57D0` | xCloud |
| `--brand-cloudpanel` | `#93ACFF` | `#1E40AF` | Reserva del sistema |

Reglas:

- El cian es el único acento de interfaz. No hay naranjas, morados, verdes ni
  rojos decorativos.
- `--danger` es semántico y no se intercambia con `--brand-hetzner`.
- En claro, el cian brillante no se usa como texto pequeño: baja a
  `--accent-text`.
- Los logos de terceros conservan su color de marca; no se retintan.
- El color de marca no pinta botones, foco, progreso ni dots.
- Si una marca nueva no tiene tinta medida, se calcula el contraste antes de
  usarla en texto.

### 2.2 Tipografía

| Token | Valor | Uso |
|---|---|---|
| `--fs-title` (`.title`) | `clamp(2.05rem, 4.35vw, 3.9rem)` | Titular de lámina |
| `--fs-sub` (`.sub`) | `clamp(1.02rem, 1.5vw, 1.34rem)` | Bajada |
| `--cover` | `clamp(2.9rem, 5.55vw, 6.7rem)` | Portada |
| `--stat` | `clamp(2.1rem, 4.2vw, 3.8rem)` | Cifra de la tesis |
| `--term` | `clamp(1.32rem, 1.9vw, 1.6rem)` | Terminal SSH |
| `--term-practice` | `clamp(0.98rem, 1.25vw, 1.12rem)` | Terminal de práctica |
| `--source` | `0.76rem` | Fuente al pie (excepción) |
| `--lh-title` | `1.03` | Interlineado de titular |
| `--lh-body` | `1.4` | Interlineado de bajada |
| `--measure-sub` | `72ch` | Ancho máximo de la bajada |

El titular no baja de 2.05 rem y la bajada de 1.02 rem. Los textos funcionales
—etiquetas, tablas, puertos, precios y checks— se mantienen en 12 px o más a
1366×768. La única excepción es el chrome y la fuente al pie.

Familias:

- **Sans del sistema:** `system-ui, -apple-system, "Segoe UI", Roboto,
  sans-serif`. Sin fuentes descargadas: el deck funciona offline.
- **Mono:** `ui-monospace, "SFMono-Regular", Consolas, monospace`. Solo para
  terminal, IP, puertos, precios y datos tabulares.

Pesos: titular 900; subtítulo 500; cuerpo 500–700; dato grande 900. No se usan
pesos intermedios decorativos.

### 2.3 Espacio

| Token | Valor |
|---|---|
| `--space-1` | `clamp(6px, 0.8vh, 10px)` |
| `--space-2` | `clamp(10px, 1.4vh, 16px)` |
| `--space-3` | `clamp(16px, 2.2vh, 26px)` |
| `--space-4` | `clamp(24px, 3.4vh, 40px)` |
| `--space-5` | `clamp(34px, 4.8vh, 58px)` |
| `--stage-max` | `1560px` |
| `--stage-pad-top` | `clamp(64px, 8.4vh, 96px)` |
| `--stage-pad-bottom` | `clamp(92px, 11vh, 112px)` |
| `--stage-gap` | `clamp(22px, 3.2vh, 38px)` |
| `--pad-x` | `clamp(40px, 6vw, 108px)` |
| `--content-max` | `1180px` |
| `--practice-max` | `1280px` |
| `--practice-term-h` | `clamp(270px, 38vh, 400px)` |
| `--practice-card-min` | `clamp(86px, 10.5vh, 112px)` |
| `--radius-panel` | `14px` |
| `--radius-pill` | `999px` |

La cabecera se ancla arriba y el cuerpo empieza debajo: `.stage` usa
`justify-content: flex-start` y `.stage__body` conserva el mismo `gap`. Solo la
portada, el cierre y la lámina de correo (`stage--center`) se centran en
vertical. El margen inferior no es simétrico: reserva 92–112 px para que la
fuente al pie (`.source-line`, a 46 px del borde) y los dots nunca toquen el
contenido.

El espacio separa grupos; no decora. No se añaden líneas para “ordenar” lo que
el aire ya ordena. Las tablas de datos sí pueden conservar reglas horizontales.

Ritmo mínimo entre grupos a 1366×768: 12 px del titular a la bajada, 22 px de la
bajada al cuerpo, 20 px entre tarjetas y 10 px entre filas de una lista. Si dos
piezas se ven pegadas, se sube el `gap` del contenedor padre, no se baja la
letra. Si el aire provoca overflow, se acorta el copy o se parte la lámina.

---

## 3. Anatomía de una lámina

```
section.slide[data-key][data-title][data-source]
  .stage                 ← cabecera arriba, cuerpo debajo; 1560 px máximo
  .stage__body           ← cuerpo superior, mismo gap que la cabecera
  .stage--cover          ← portada alineada arriba/izquierda
  .stage--center         ← correo centrado en vertical
  .stage--closing        ← cierre centrado con wordmark
    h2.title.anim
    p.sub.anim.d1
    figura o gráfico .anim.d2
  .source-line           ← fuente al pie, generada desde `source`
```

Reglas:

- Un solo `h2.title` por lámina. La portada usa `h1.cover__line` y el cierre
  usa el wordmark más `p.closing__line`.
- La cabecera no se mueve entre láminas: el titular arranca siempre a la misma
  altura. El cuerpo empieza justo debajo, alineado arriba. No se centra la
  lámina completa; el aire sobrante queda al pie.
- La bajada va siempre después del titular y antes del gráfico.
- Titular y bajada buscan una sola línea. Si el texto no cabe, se acorta; no se
  parte en dos líneas ni se baja el tamaño. En láminas de una sola idea o tesis,
  ambos se centran.
- El titular sigue un patrón llano: qué es, qué pasa, cifra + significado o
  decisión + efecto. Sin metáfora que necesite la bajada, sin dos puntos, sin
  doble pregunta, sin adjetivos vacíos y sin punto final. Catálogo:
  `references/titles.md`.
- Sin microtexto decorativo. Si una línea no cambia lo que la persona entiende o
  decide, se elimina. No se encoge para rellenar. El texto en pantalla es un
  ancla: la explicación que el presentador puede decir en vivo no se escribe
  dentro del gráfico.
- La fuente va en `.source-line`, fuera del `.stage`; nunca dentro de la
  lámina ni duplicada como nota.
- Los `data-key`, `data-title` y `data-source` los genera el build. No se editan
  a mano en el HTML.
- No hay `.stage--data` ni `.stage--wide`: cada figura decide su propio grid
  interno y el ancho se limita dentro de su bloque.
- Las figuras simétricas se centran con el grid de su propio tipo.

---

## 4. Chrome y navegación

- Barra de progreso de 3 px en el borde superior.
- Topbar a `24px` de alto y `48px` de los lados; bottombar simétrico.
- `.chrome` invisible por defecto. Se muestra con mouse o tap y se oculta a los
  2 s. Navegar con teclado o swipe no lo muestra.
- Dots de 5 px; el activo mide 16 px.
- Teclas: flechas, espacio, PageUp/PageDown, Home/End, `1`–`9` y `0`, luego
  `Q W E R Y U I O P`, `Z X`, `S D G H`, `J K L C V`. `T` tema, `A` animación,
  `B` negro, `F` pantalla completa, `M` atajos, `Esc` cierra.
- Swipe: un dedo, ≤ 900 ms, ≥ 48 px horizontales, dominancia 1.4 sobre el
  vertical. Una lámina por gesto y sin revelar el chrome.
- El tema se guarda en `localStorage` con la clave `vibloner-theme`.
- En móvil, topbar y bottombar bajan a 16 px, el hint se oculta y los dots se
  centran.

Contrato completo: `references/shell.md`.

---

## 5. Gráficos

Cada gráfico debe responder una pregunta:

| Familia | Pregunta | Tipos |
|---|---|---|
| Comparación | ¿Cuánto frente a cuánto? | `statement`, `renewals`, `providers`, `ladder`, `costs`, `shared` |
| Rendimiento | ¿Qué rinde de verdad? | `power` |
| Proceso | ¿En qué orden? | `route`, `requirements`, `ssh`, `sshuser`, `cloudpanel`, `wordpress` |
| Acceso | ¿Qué está abierto y qué no? | `mailgate`, `firewall` |
| Cobertura | ¿Dónde está y qué tan cerca? | `coverage` |
| Contexto | ¿Qué compras? | `domain`, `hosting`, `dns`, `requirements`, `vps`, `coverage` |
| Servicio | ¿Qué cubre y cuánto cuesta? | `cloudflare`, `wpfree` |
| Decisión | ¿Qué elijo y por qué? | `verdict`, `tradeoff`, `split`, `closing` |

Reglas de figura:

- Trazo de 2 px como máximo; relleno suave solo para superficies.
- El dato importante va en `--accent`; el contexto en `--muted`.
- Sin sombras duras ni 3D. El fondo del shell puede llevar un degradado radial lento a sangre completa; las figuras no.
- Una figura no compite con el titular: el gráfico ocupa el tercio inferior o
  la mitad derecha.
- Los SVG llevan `role="img"` y `aria-label` cuando comunican información.
- Los elementos decorativos llevan `aria-hidden="true"`.
- Las tablas de datos pueden conservar reglas horizontales; no se usan como
  decoración fuera de ellas.
- No se usan recuadros con borde superior de color, cajas repetidas ni
  micro-etiquetas decorativas. Cada figura tiene una sola lectura.
- La fuente no se repite dentro de la figura: vive en `.source-line`.

La biblioteca completa y sus recetas viven en `references/visual-library.md` y
`references/chart-library.md`. La guía de proyecto está en `docs/design.md`.

---

## 6. Movimiento

- Una animación por lámina como máximo, y solo si explica el dato.
- Entradas por opacidad y `translateY(14px)` con `--ease`.
- Duraciones: 0.58 s para entrada; 2.8–8.2 s para bucles de estado.
- Los ocho puntos de la ruta crecen en orden, sin trazo ni marcador; la llave
  viaja de la máquina al VPS; la terminal del VPS parpadea; el firewall escanea;
  el mapa de cobertura enciende sus pines; los montos de renovación suben con
  count-up, el waffle de WordPress se enciende bloque a bloque y las barras de
  la promo y del TCO crecen con retardo escalonado.
- Nada de parallax, rebotes ni animaciones infinitas que distraigan.
- `A` pausa todas las animaciones de la lámina activa.
- `prefers-reduced-motion: reduce` desactiva transiciones, animaciones y scroll
  suave; los gráficos aparecen en su estado final. Las capturas de QA usan
  `--force-prefers-reduced-motion` para que la ruta no salga a medio dibujar.

---

## 7. Iconografía

- Lucide, 24×24, trazo 1.75, `currentColor`.
- Sprite inline `<symbol>` + `<use>` para que funcione con `file://`.
- Nombres `i-<nombre>`; el renderer usa `ico('server')`.
- Un icono por idea. No se usan iconos como decoración de titular.
- Los logos de marca van como SVG incrustado o data URI, nunca como fuente
  remota.

---

## 8. Lo que no se hace

- Eyebrows, kickers o micro-etiquetas sobre el titular. La portada no lleva
  metadatos ni etiqueta superior: solo las dos líneas de la promesa.
- Números fantasma o contornos detrás de cada paso.
- Chips, píldoras o botones dentro de la lámina.
- Líneas decorativas, subrayados y separadores.
- Párrafos, notas al pie kilométricas o letras menores a 12 px.
- Microtexto decorativo: remates, avisos, “desliza”, aclaraciones que no cambian
  la decisión. Se elimina, no se encoge.
- Descripciones dentro del gráfico que el presentador puede decir en voz alta.
  El gráfico lleva el dato y la etiqueta mínima; la explicación va en la bajada.
- Colores fuera de tokens.
- Animaciones que no explican nada.
- Editar `index.html` a mano: se regenera desde `deck.json`.

---

## 9. Estado del sistema (diciembre de 2026)

Cerrado en la versión **12.4.0** del deck 001 (31 láminas):

1. El deck muestra el recorrido técnico completo: dominio, DNS, Cloudflare,
   llave SSH, VPS, firewall, CloudPanel, WordPress y correo. Los comandos se
   explican, no se ejecutan en vivo.
2. El cierre usa un wordmark pequeño centrado y el lema «Aprende construyendo.»;
   el logo cambia de blanco a color con el tema.
3. El TCO usa la renovación mensual × 60. La promo se dibuja aparte como barra
   tenue del primer año y nunca calcula el total.
4. Los precios son de diciembre de 2026 y están trazados en `FUENTES.md`.
5. La portada, el índice y la miniatura dicen «Crear tu propio hosting VPS» /
   «en solo 15 minutos».
6. Los colores de proveedor usan tintas `-ink` por tema para pasar AA.
7. El catálogo real tiene 29 tipos y está en `references/deck-spec.md`; no
   quedan tipos de legado en `renderers.mjs`.
8. La regla de copy es «el texto en pantalla es un ancla, no un guion»: la
   explicación vive en la bajada o en la voz del presentador.
9. La lámina 02 es un filtro `fit`: cuatro señales y una nota de que el VPS no
   es para todo el mundo. Va antes de la ruta.
10. La práctica opcional son las láminas 23–26; el resto es recorrido base.
11. La plantilla `decks/000-base` hereda el shell completo y `npm run deck:new`
    la copia con número, slug y título nuevos.
