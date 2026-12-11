# QA del deck

Antes de publicar o cerrar una edición, el deck pasa por este checklist y por
las capturas de Chromium. Si algo falla, no se publica.

## 1. Matriz obligatoria

| Superficie | Ancho | Alto | Por qué |
|---|---|---|---|
| Deck | 1366 | 768 | Proyección base y laptop común |
| Deck | 1366 | 1024 | iPad Pro 12.9 horizontal |
| Deck | 1920 | 1080 | Pantalla grande / TV |
| Práctica | 1024 | 768 | iPad horizontal antiguo |
| Índice | 390 | 844 | Móvil |
| Índice | 1366 | 768 | Laptop común |
| Índice | 1920 | 1080 | Pantalla grande |

El deck es una pieza 16:9 de proyección: su matriz obligatoria es
**1366×768 y 1920×1080, en claro y oscuro** (4 combinaciones), más
**1366×1024** para el iPad. Las láminas de práctica (`sshuser` y `terminal`)
se revisan además a **1024×768**, donde el texto de la terminal baja a 12,8 px
pero no se parte. El índice es la puerta pública y sí se prueba también a
**390×844** (6 combinaciones). Cada superficie se revisa además con **movimiento
reducido**.

El deck se valida abriendo el archivo directamente:

```text
file:///home/daury/projects/vibloner-lives/decks/001-vps-wordpress/index.html
```

No se asume servidor local: iconos, estilos y gráficos están incrustados. El
logo de vibloner se carga con ruta relativa desde `../../assets/brand/`.

## 2. Herramientas

- **Chromium 148** (`/usr/bin/chromium`), headless.
- **Node 25** para hablar con Chromium por CDP cuando hace falta un viewport
  real de 390 px en el índice (ver abajo).
- **ImageMagick** (`montage`, `identify`, `magick`) para las hojas de contacto.
- No se usa Playwright: no está instalado y el deck no necesita dependencias.

Comando base para una captura:

```bash
chromium --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=1 --force-prefers-reduced-motion \
  --window-size=1366,768 --virtual-time-budget=7000 \
  --screenshot=/tmp/opencode/vibloner-deck/shots/slide-01.png \
  "file:///home/daury/projects/vibloner-lives/decks/001-vps-wordpress/index.html?slide=1&theme=dark"
```

`?slide=N` y `?theme=light|dark` son ayudas de QA. No son la navegación normal:
sin parámetros, el deck abre en la lámina 1 y respeta `vibloner-theme`.
`?theme` aplica el tema sin guardarlo en `localStorage`, para que una captura no
cambie la preferencia del usuario ni la del índice.

### `--virtual-time-budget` y los fantasmas del tema claro

Con `--virtual-time-budget=2500` algunas capturas en tema claro salen a medio
pintar: el texto aparece translúcido o «fantasma» aunque el CSS ya esté en su
estado final. No es un bug del deck. Para QA se usa **7000 ms**. Si una captura
sigue rara, se comprueba el color computado antes de tocar el CSS.

### El mínimo de 500 px de Chromium (índice)

Chromium headless no baja de **500 px de ancho de viewport** con
`--window-size`. Aunque la captura salga a 390 px, el layout se calcula a 500 y
la imagen recorta el borde derecho. Para validar el índice a 390 de verdad se usa
CDP:

```js
// node: WebSocket contra --remote-debugging-port
await send('Emulation.setDeviceMetricsOverride', {
  width: 390, height: 844, deviceScaleFactor: 1, mobile: true,
});
```

Un script de CDP contra el índice recorre el hero, la tarjeta del live y el pie,
mide desbordes y guarda las capturas a 390 reales. Ese es el resultado que vale;
el de `--window-size=390` solo sirve como aproximación. El deck no se valida a
390: es una pieza 16:9.

Hoja de contacto de las 29 láminas:

```bash
cd /tmp/opencode/vibloner-deck/shots
montage slide-*.png -tile 6x5 -geometry 480x270+4+4 \
  -background '#333' sheet-1366.png
```

## 3. Checklist manual

### Layout

- [ ] Sin scroll horizontal ni vertical en `html` ni en `body`.
- [ ] Ninguna lámina toca el topbar ni el bottombar.
- [ ] Ningún texto funcional por debajo de 12 px.
- [ ] Ningún microtexto decorativo; los avisos que no cambian la decisión se
      eliminaron, no se encogieron.
- [ ] Titular y bajada caben en una línea a 1366×768 o se acortaron.
- [ ] Los grupos guardan el ritmo mínimo: 12 px título→bajada, 22 px
      bajada→cuerpo, 20 px entre tarjetas.
- [ ] La cabecera arranca a la misma altura en todas las láminas; solo portada,
      cierre y correo se centran.
- [ ] La fuente al pie no choca con el último contenido en ninguna lámina.
- [ ] `title:audit --strict` sin hallazgos.
- [ ] Las tablas anchas (renovaciones, TCO) no desbordan a 1366.
- [ ] Las imágenes de marca cargan en ambos temas y con `file://`.
- [ ] El isotipo de Hetzner (`hetzner-mark.svg`) se ve a 24–34 px, sin wordmark
      gigante ni recorte.
- [ ] La portada cabe en 1366 y 1920 sin partir palabras.
- [ ] Las cinco piezas de requisitos se leen en una fila de cinco a 1366.
- [ ] Las renovaciones se leen en 3 × 2 sin apretar precios.
- [ ] El TCO cabe con siete filas, nombre, barras y total sin recortes; la
      fuente al pie no choca con la última fila.
- [ ] Las cuatro tarjetas de práctica tienen el mismo alto y la misma línea
      superior; no hay quinta tarjeta ni columna desigual.
- [ ] La terminal de práctica no parte comandos a 1366×768 ni a 1024×768; la
      fila completa manda.
- [ ] Los pines del mapa de cobertura no se solapan ni se salen del SVG; el
      panel derecho (origen, barras de América Latina y nota) no se recorta.
- [ ] El título del dominio, el hosting y el DNS quedan centrados y se leen como
      una sola idea, sin kicker.

### Chrome

- [ ] Al abrir, el chrome se ve y se oculta solo a los 2.4 s.
- [ ] El mouse lo revela.
- [ ] El toque lo revela en móvil.
- [ ] Cambiar de lámina con teclado o swipe **no** lo revela.
- [ ] El cursor se oculta cuando el chrome se oculta.
- [ ] El modal abierto impide el auto-ocultado.
- [ ] El logo del topbar se lee a 1366 y 1920; en el índice, también a 390.

### Navegación

- [ ] `→`, `↓`, `Espacio`, `PageDown`: siguiente.
- [ ] `←`, `↑`, `Backspace`, `PageUp`: anterior.
- [ ] `Home` / `End`: primera / última.
- [ ] `1`–`9` y `0`: láminas 1–10 por `data-key`.
- [ ] `Q` `W` `E` `R` `Y` `U` `I` `O` `P`: láminas 11–19.
- [ ] `Z` `X` `N`: láminas 20–22; `S` `D` `G` `H`: práctica 23–26;
      `J` `K` `L` `C` `V`: láminas 27–31.
- [ ] Los dots cambian de lámina.
- [ ] El swipe cambia de lámina en móvil: un dedo, ≤ 900 ms, ≥ 48 px
      horizontales y dominancia 1.4 sobre el vertical.
- [ ] Un toque corto revela el chrome; un swipe no.
- [ ] Con el modal abierto, el swipe no navega.
- [ ] Contador y barra de progreso sincronizados.
- [ ] **Al recargar sin parámetros, el deck vuelve a la lámina 1**, incluso si
      la URL trae un hash viejo.
- [ ] `?slide=N` abre la lámina N solo para QA.

### Tema y atajos

- [ ] `T` alterna claro/oscuro.
- [ ] El tema persiste en `vibloner-theme` al recargar.
- [ ] `M` abre y cierra atajos.
- [ ] `A` pausa y reanuda animaciones.
- [ ] `B` pone y quita el negro.
- [ ] `F` entra y sale de pantalla completa.
- [ ] `Esc` cierra modal y negro.
- [ ] El logo cambia de variante con el tema.
- [ ] Al cambiar de tema no aparece texto blanco transitorio sobre fondo
      claro.

### Accesibilidad

- [ ] Lámina activa con `aria-hidden="false"`; inactivas con
      `aria-hidden="true"` e `inert`.
- [ ] Modal con `aria-modal` y etiqueta correcta.
- [ ] Dots con `aria-label`.
- [ ] Foco visible en botones y enlaces.
- [ ] Contraste AA en texto principal, secundario, chrome y nombres de marca.
- [ ] Los SVG decorativos llevan `aria-hidden`; los informativos, `role="img"`
      y `aria-label`.

### Movimiento

- [ ] `prefers-reduced-motion`: sin transiciones, sin entradas, todo en estado
      final.
- [ ] Las barras, escalones y columnas están en su valor final.
- [ ] Sin bucles, parallax ni zoom decorativo.
- [ ] La pausa (`A`) congela también las barras y el medidor activo.
- [ ] La portada entra con la misma animación suave; no tiene bucles.
- [ ] La ruta de la lámina 03 deja los ocho puntos encendidos, sin trazo ni
      marcador.
- [ ] Los montos de las láminas 08 y 09 terminan en su cifra exacta.
- [ ] La terminal de la lámina 10 muestra el cursor fijo con movimiento
      reducido.

### Diagramas e iconos

- [ ] Los iconos heredan `currentColor` en claro y oscuro.
- [ ] El helper `ico()` conserva la clase `icon`; ningún icono sale gigante.
- [ ] Ningún `<use>` apunta a un símbolo inexistente.
- [ ] Ningún icono muestra el cuadro de «imagen rota».
- [ ] Dominio, hosting, DNS, mapa de cobertura, puerto 25, escalera, terminal
      SSH, firewall, CloudPanel y TCO caben a 1366 y 1920.
- [ ] En el índice, las rejillas de dos y tres columnas se apilan sin recortes
      a 390.

### Contenido y metadatos

- [ ] La apertura es 01 Portada, 02 Tesis, 03 Ruta de ocho etapas.
- [ ] Las láminas 04, 05 y 06 explican dominio, hosting y DNS sin mezclar los
      tres conceptos en una sola frase.
- [ ] La lámina 08 usa **precios de renovación**, no los de entrada, y Bluehost
      usa Starter / Business a 12 meses.
- [ ] La lámina 09 cuadra con `FUENTES.md`: $2,99 → $12,79 (4,3×), $35,88 y
      $153,48 contra $72 y $144.
- [ ] La lámina 12 compara 2 GB en EE. UU.: Vultr $12, DigitalOcean $12,
      Hetzner €17,99. Se dice que Hetzner da más vCPU.
- [ ] La lámina 15 usa la escalera de Vultr: $6, $12, $24 y $48.
- [ ] La lámina 17 muestra usuario con sudo, puerto 2026, solo llave y la prueba
      `ssh -p 2026`.
- [ ] La lámina 19 separa abierto, solo tu IP y cerrado; el 25 queda cerrado y
      la nota avisa que algunos proveedores lo bloquean.
- [ ] La lámina 20 declara CloudPanel como root, requisitos y panel en
      `https://IP:8443`; Ubuntu va en la misma línea que core, RAM y disco.
- [ ] La lámina 21 deja WordPress base listo en Vultr, DigitalOcean y Hetzner.
- [ ] La lámina 22 cuadra con `FUENTES.md`: $720, $720, $1.170, $1.097,40,
      $1.133,40, $1.019,40 y $1.799,40. Sin medallas.
- [ ] La lámina 16 dice la contra del VPS: tú lo administras.
- [ ] `<title>`, descripción, `og:image:alt` y JSON-LD coinciden con el copy.
- [ ] Canonical y `og:url` usan la misma URL.
- [ ] `og:image` del deck mide 1200×675; el del índice, 1200×630.
- [ ] El JSON-LD del deck es `PresentationDigitalDocument`, no `HowTo`.
- [ ] Los enlaces internos responden y la vuelta al índice es
      `../../index.html`.
- [ ] La tarjeta del índice y la miniatura coinciden con la portada.

## 4. Contraste de referencia

Medido con la fórmula WCAG sobre los tokens del deck:

| Par | Oscuro | Claro |
|---|---|---|
| Texto principal sobre fondo | 17.70:1 | 17.33:1 |
| Texto secundario sobre fondo | 16.19:1 | 14.00:1 |
| Texto apagado sobre fondo | 7.16:1 | 5.14:1 |
| Acento sobre fondo | 12.40:1 | 4.63:1 |
| Acento pequeño sobre fondo | 14.63:1 | 5.45:1 |
| Peligro sobre fondo | 6.31:1 | 6.11:1 |

Tintas de marca para texto pequeño:

| Marca | Oscuro | Claro |
|---|---|---|
| Vultr | 7.33:1 | 5.56:1 |
| DigitalOcean | 7.33:1 | 5.17:1 |
| Hetzner | 6.36:1 | 5.46:1 |
| HostGator | 7.81:1 | 6.22:1 |
| Hostinger | 8.87:1 | 7.54:1 |
| Bluehost | 7.81:1 | 6.22:1 |
| DreamHost | 7.33:1 | 5.56:1 |
| GoDaddy | 13.43:1 | 4.79:1 |
| xCloud | 8.62:1 | 5.93:1 |

El texto pequeño exige 4.5:1. Todas las tintas lo superan. Los originales no
siempre: Vultr `#007BFC` da 3.72:1 sobre el fondo claro, por eso no se usa para
texto.

## 5. Registro de la última pasada

**Fecha:** 9 de diciembre de 2026. **Deck 001 v4.0.0.**

**Método:** Chromium 148 headless con `?slide=1..23&theme=dark|light`,
`--force-prefers-reduced-motion`, a 1366×768 y 1920×1080. Total: **92 capturas**
(23 láminas × 4 combinaciones) y hojas de contacto por tema y tamaño. El índice
se capturó por separado.

**Resultado:**

- **0 desbordes** horizontales ni verticales visibles en 1366 y 1920, claro y
  oscuro.
- **0 textos funcionales por debajo de 12 px** (`legibility:audit --include-svg
  --strict`).
- Las 23 láminas se revisaron en las cuatro combinaciones, sin recortes ni
  solapamientos.
- La ruta de la lámina 03 enciende los ocho puntos en orden, sin trazo ni
  marcador; la terminal de la 10 conserva el cursor con movimiento reducido.
- Revisión específica de las láminas densas: **08** renovaciones 3 × 2, **09**
  trampa y barras, **10** terminal, **11** compartido contra VPS, **12** tres
  proveedores, **13** mapa y etiquetas, **14** puerto 25, **17** usuario y SSH,
  **18** puertos, **19** CloudPanel, **20** WordPress y **21** TCO de siete
  filas.
- **Índice:** tarjeta del live 01 correcta a 1366 y 1920, dark y light; la
  miniatura coincide con la portada y los chips son VPS · WordPress · CloudPanel
  · Correo · Costos.
- `deck:build`, `deck:check --strict` y `legibility:audit --include-svg
  --strict` pasan sin hallazgos.

**Correcciones de esta pasada:**

- Se añadieron las láminas 04 (dominio), 05 (hosting) y 06 (DNS), centradas y
  con una sola idea cada una.
- El puerto SSH del live es **2026** en las láminas 17, 18 y el guion; la IP de
  ejemplo es `MY-IP-SERVER`.
- El TCO usa **siete filas**: tres VPS y cuatro compartidos de gama media. El
  título y las filas se ajustaron para no chocar con la fuente al pie.
- La lámina 16 distingue el VPS con color de marca y un marco; el compartido va
  en gris y la promo en barra tenue.
- El chrome usa logo de 26 px y botones en píldora con borde y fondo.
- Se retiraron los tipos y el CSS de legado; el catálogo del renderer es el de
  la v4.0.0.

**Alcance:** el deck es una pieza 16:9. A 390 px no es superficie objetivo y las
láminas densas no se reflotan; el índice sí es responsive y se validó a 390.

**Pendiente conocido:** precios y disponibilidad se reverifican antes de emitir.
Si cambia una cifra, se actualizan `FUENTES.md`, el deck y la miniatura.


---

## 6. Registro de la pasada v5.0.0

**Fecha:** 9 de diciembre de 2026. **Deck 001 v5.0.0.** **24 láminas.**

**Método:** Chromium headless con `?slide=1..24&theme=dark|light`,
`--force-prefers-reduced-motion`, a 1366×768 y 1920×1080. Para la bola de la
ruta se usó CDP con tiempo real (4 s y 8 s de animación) y se comprobó el estado
del DOM: `ball` avanzando, `running:true`, nodos `.on` acumulándose y parpadeo
`.is-hit` al llegar. Las capturas con `--virtual-time-budget` no sirven para
medir la bola porque congelan el reloj de la animación.

**Resultado:**

- **0 desbordes** en 1366 y 1920, claro y oscuro, en las 24 láminas.
- **0 textos funcionales por debajo de 12 px** (`legibility:audit --include-svg
  --strict`).
- La ruta recorre el trazo, enciende cada nodo y parpadea al llegar; la bola se
  pinta delante de los nodos y desaparece al terminar.
- La lámina 09 usa Hostinger Grow y conserva el aire entre bloques; el
  compartido va en rojo suave y el VPS en azul de marca.
- La lámina 21 muestra el anillo 38,2 % y la barra 57,4 % sin solapamientos.
- La lámina 16 marca «Sin correo incluido» como desventaja (icono y tinta de
  aviso), no como check.
- La lámina 23 reparte cuatro carriles y el riel no toca los bordes.
- Se revisaron específicamente **02, 04, 05, 06, 08, 09, 13, 14, 17, 18, 19,
  20, 21, 22 y 23** en ambos temas y tamaños.
- `deck:build`, `deck:check --strict` y `legibility:audit --include-svg
  --strict` pasan sin hallazgos.

**Correcciones de esta pasada:**

- Se cambió el ejemplo a `tusitioweb.com` desde la lámina 04.
- Se separó el correo del hosting con línea de corte, conector y aviso rojo.
- Se añadió el ejemplo de registro A y el mapa de cobertura multiproveedor.
- Se sustituyeron las notas pequeñas por copy dentro de la bajada.
- Se añadió la lámina 23 (`split`) y se movió el cierre a 24 con la tecla `n`.
- Se restauró el fondo con degradado animado lento y `body.paused`.

**Alcance:** el deck es una pieza 16:9; el índice se valida aparte a 390×844.
Precios, regiones y uso de WordPress se reverifican antes de emitir.

---

## 7. Registro de la pasada v7.0.0

**Fecha:** 9 de diciembre de 2026. **Deck 001 v7.0.0.** **25 láminas.**

**Método:** Chromium headless con `?slide=13` y `?slide=23`,
`--force-prefers-reduced-motion`, a 1366×768 y 1920×1080, en claro y oscuro.
Se revisaron además build, `deck:check --strict` y `legibility:audit
--include-svg --strict`.

**Resultado:**

- **0 desbordes** en las cuatro combinaciones de cada lámina revisada.
- **0 textos funcionales por debajo de 12 px** en el deck completo.
- **Lámina 13 (cobertura):** los pines se recalcularon con la proyección afín
  calibrada; ya no hay rótulos ni logos dentro del mapa. La columna derecha
  lleva origen, barras de América Latina (Vultr 3, DigitalOcean 0, Hetzner 0) y
  nota de latencia. El mapa no se solapa con el titular ni con la fuente.
- **Lámina 23 (tradeoff):** el cuadrante cabe completo; las burbujas
  «Compartido» y «VPS» no tocan los ejes ni el centro. Los tres puntos se leen a
  1366 y 1920. La cita cierra en dos líneas con la carita al final, sin
  desbordar la caja.
- **Corrección de aire:** en la primera captura a 1366 la fuente se montaba
  sobre el mapa (13) y sobre la cita (23). Se limitó el ancho de ambas figuras
  por altura de viewport, se recapturó y la fuente quedó separada.
- El TCO de la lámina 22 conserva sus siete filas y el total sin recortes tras
  mover el reparto a la 24 y el cierre a la 25.
- Las teclas `K`, `V` y `N` abren las láminas 23, 24 y 25; el modal muestra
  «25 láminas» y el grupo `Z X C K V N`.

**Correcciones de esta pasada:**

- Se corrigieron las coordenadas del mapa y se eliminó la leyenda de logos.
- Se reorganizó la lámina 13 en mapa + panel derecho con barras.
- Se añadió la lámina 23 (`tradeoff`) y se renumeraron reparto (24) y cierre
  (25).
- Se ajustaron duraciones para mantener 900 s exactos.

**Alcance:** la portada no cambió; la miniatura del índice no requiere
regeneración. Precios, regiones y uso de WordPress se reverifican antes de
emitir.

---

## 8. Registro de la pasada v9.0.0

**Fecha:** 9 de diciembre de 2026. **Deck 001 v9.0.0.** **24 láminas.**

**Método:** Chromium headless con `?slide=1..24&theme=dark|light`,
`--force-prefers-reduced-motion`, a 1366×768 y 1920×1080. Se revisaron build,
`deck:check --strict` y `legibility:audit --include-svg --strict`.

**Resultado:**

- **0 desbordes** en las 24 láminas a 1366×768, claro y oscuro.
- **0 textos funcionales por debajo de 12 px** en todo el deck, SVG incluido.
- **05 Tradeoff:** las dos tarjetas caben sin tocar el `VS`; la frase final
  queda en una sola línea con «Tú decides» en acento, sin desbordar a 1366 ni a
  1920.
- **07 DNS:** el flujo compacto y la zona de cinco filas conviven sin invadir el
  topbar ni la fuente; la nota del `@` queda separada de la tabla.
- **10 Renovaciones:** las once filas se leen a 1366 con la variante compacta;
  los chips «VPS» no parten el nombre y el pie explica a Hetzner.
- **02 Tesis:** los cuatro círculos van de mayor a menor y la corona del VPS no
  toca el borde de la tarjeta.
- **19–20 SSH y firewall:** el puerto 22 aparece en ambos y el cambio de puerto
  queda como mejora posterior, no como requisito.
- Las teclas `1`–`9`, `0`, `Q W E R Y U I O P`, `Z X C V N` abren las 24
  láminas; el modal muestra «24 láminas» y el rango `20–24`.

**Correcciones de esta pasada:**

- Se reordenaron las láminas y se retiró `math` (11).
- Se reescribieron `dns`, `renewals`, `tradeoff`, `requirements`, `shared`,
  `providers`, `coverage` y `wordpress`.
- Se actualizó la lista de once precios y el TCO.
- Se dejó el SSH en el puerto 22 y se movió el cambio de puerto al texto.
- Se regeneró `FUENTES.md` con la numeración nueva.

**Alcance:** la portada no cambió; la miniatura del índice no requiere
regeneración. Precios, regiones y uso de WordPress se reverifican antes de
emitir.

---

## 9. Registro de la pasada v9.1.0

**Fecha:** 9 de diciembre de 2026. **Deck 001 v9.1.0.** **25 láminas.**

**Método:** Chromium headless con `?slide=2,5,11&theme=dark|light`,
`--force-prefers-reduced-motion`, a 1366×768 y 1920×1080. Se revisaron build,
`deck:check --strict` y `legibility:audit --include-svg --strict`.

**Resultado:**

- **0 desbordes** en las láminas 02, 05 y 11 a 1366×768 y 1920×1080, claro y
  oscuro.
- **0 textos funcionales por debajo de 12 px** en todo el deck, SVG incluido.
- **02 Tesis:** título y bajada centrados. El interior de los círculos gana
  aire entre valor, nombre y cuenta; la corona del VPS no toca el borde.
- **05 Tradeoff:** «Más trabajo, más control» cabe en dos líneas dentro del card
  y conserva el contraste con «Cómodo pero caro»; la frase final sigue en una
  sola línea.
- **11 Potencia real:** los cinco anillos y sus rangos se leen a 1366. La nota
  «hasta 3 veces más rápido» va en tamaño de lectura y acento de marca; la
  advertencia queda como línea secundaria. La fuente no invade los dots.
- Las teclas `1`–`9`, `0`, `Q W E R Y U I O P`, `Z X C V N K` abren las 25
  láminas; el modal muestra «25 láminas» y el rango `20–25`.

**Correcciones de esta pasada:**

- Se añadió `power` al renderer, a `SLIDE_TYPES`, al esquema y a la
  documentación.
- Se centró la tesis y se amplió el aire interno de los círculos.
- Se cambió el copy del card VPS a «Más trabajo, más control».
- Se retituló la lámina 11 y se simplificó su nota.
- Se reasignaron teclas y duraciones para mantener 900 s.
- Se actualizó `FUENTES.md` con la sección 3.1 y la numeración de 25 láminas.

**Alcance:** la portada no cambió; la miniatura del índice no requiere
regeneración. La estimación de rendimiento se revisa antes de emitir.

## 10. Registro de la pasada v10.0.0

**Fecha:** 10 de diciembre de 2026. **Deck 001 v10.0.0.** **25 láminas.**

Cambio: se intercambian firewall (20) y usuario/SSH (21); la ruta 03 pone el
firewall antes del VPS; CloudPanel pide el subdominio resuelto antes de instalar.

**Método.** `deck:build -- 001`, `deck:check --strict`,
`title:audit --strict` y `legibility:audit --include-svg --strict`. Capturas con
Chromium headless a 1366×768 y 1920×1080, claro y oscuro, con movimiento
reducido.

**Resultado:**

- **0 hallazgos** en las cuatro validaciones.
- **03 Ruta:** el orden 01 dominio → 02 DNS → 03 llave → 04 firewall → 05 VPS →
  06 panel → 07 WordPress → 08 correo se lee completo a 1366 y 1920; los rótulos
  no se pisan.
- **20 Firewall:** las cinco filas de puertos caben sin recorte; el 25 conserva
  el tono de cerrado.
- **21 Usuario y SSH:** los cuatro pasos, el archivo de configuración y las
  cuatro comprobaciones caben a 1366; el título y la bajada quedan en una línea
  a 1366 y 1920.
- **22 CloudPanel:** requisitos, comando, URL del subdominio y sitio de ejemplo
  caben sin desbordar el terminal.
- **Índice:** 1366×2400, 1920×1080 y 390 px; sin scroll horizontal, sin
  microtexto decorativo y con el tema persistente.

## 11. Registro de la pasada v11.1.0

**Fecha:** 10 de diciembre de 2026. **Deck 001 v11.1.0.** **29 láminas**
(15 minutos base + 3:25 de práctica opcional).

Cambio: se suma el bloque `terminal` 22–25 después de la 21, sin tocar las
animaciones de 19–21. CloudPanel, WordPress, costos y cierre se renumeran a
26–29 y cambian a `C V N K`; la práctica usa `S D G H`.

**Método.** `deck:build -- 001`, `deck:check --strict`,
`title:audit --strict` y `legibility:audit --include-svg --strict`. Capturas con
Chromium headless a 1366×768 y 1920×1080, claro y oscuro, con movimiento
reducido. Se revisó además el revelado sin movimiento reducido con
`--virtual-time-budget=1300` y `5200`.

**Resultado:**

- **0 hallazgos** en las cuatro validaciones.
- **22–25:** el terminal, las notas, el checkpoint y la salida lateral caben a
  1366 y 1920, claro y oscuro. La fila más larga (`install` de
  `authorized_keys`) se lee completa con el cursor.
- **Revelado:** a 1,3 s se ven tres líneas; a 5,2 s, todas. Las anteriores pasan
  a `--muted`, la activa conserva `--text` y el cursor acompaña la línea que
  acaba de aparecer. Movimiento reducido muestra todo de golpe.
- **Chrome:** el sello «PRÁCTICA · OPCIONAL» aparece solo en 22–25; los 29 dots
  caben a 1366.
- **21 y 26:** el archivo `00-hardening.conf` con
  `KbdInteractiveAuthentication no` y la nota de root frente a `sudo` caben sin
  recortar la terminal ni la fuente al pie.
- **Modal:** «29 láminas» y los rangos `20–21`, `22–25`, `26–29`.

**Alcance:** la portada no cambió; la miniatura del índice no requiere
regeneración. La práctica no altera los 15 minutos base.
