# Contrato del shell

Este documento fija la mecánica del deck de vibloner. La referencia viva es
`decks/001-vps-wordpress/index.html`. Si el deck cambia, se actualiza este
archivo.

## 1. Anatomía

```html
<body class="show-ui">
  <div class="progress-bar chrome" id="progressBar" aria-hidden="true"></div>

  <header class="topbar chrome">
    <div class="brand-lockup">
      <img class="brand-mark brand-mark--dark" src="../../assets/brand/vibloner-logo-white.svg" alt="vibloner" />
      <img class="brand-mark brand-mark--light" src="../../assets/brand/vibloner-logo-colors.svg" alt="vibloner" />
    </div>
    <div class="slide-meta">
      <a class="ui-btn ui-btn--home" href="../../index.html">← INICIO</a>
      <span id="slideCounter">01 / 20</span>
      <button class="ui-btn" id="themeBtn" type="button">TEMA (T)</button>
      <button class="ui-btn ui-btn--help" id="helpBtn" type="button">ATAJOS (M)</button>
    </div>
  </header>

  <main class="deck" aria-label="Presentación">
    <section class="slide active" id="portada" data-key="1" data-title="Portada">
      <div class="stage">…</div>
    </section>
    <section class="slide" id="ruta" data-key="4" data-title="La ruta">
      <div class="stage">…</div>
    </section>
    …
  </main>

  <footer class="bottombar chrome">
    <div class="dots" id="dots" role="group" aria-label="Ir a una lámina"></div>
    <div class="hint-inline">…</div>
  </footer>

  <div class="blackout" id="blackout" aria-hidden="true"></div>

  <div class="modal" id="modal" role="dialog" aria-modal="true"
       aria-labelledby="modalTitle" aria-hidden="true" inert>
    <div class="modal-box">
      <h3 id="modalTitle">Atajos del deck</h3>
      …
    </div>
  </div>

  <script>…</script>
</body>
```

El deck es un archivo autocontenido: CSS, JS, sprite de iconos y logos de
proveedor viven en el HTML. Solo el logo de vibloner se carga desde
`../../assets/brand/` y funciona con `file://`.

## 2. Chrome que aparece y desaparece

```css
.chrome {
  opacity: 0;
  pointer-events: none;
  transition: opacity .28s ease;
}
body.show-ui .chrome { opacity: 1; pointer-events: auto; }

body {
  cursor: none;
  user-select: none;
}
body.show-ui { cursor: default; }
```

```js
var hideTimer = null;

function revealUI() {
  document.body.classList.add('show-ui');
  clearTimeout(hideTimer);
  hideTimer = setTimeout(function () {
    if (!modal.classList.contains('active')) {
      document.body.classList.remove('show-ui');
    }
  }, 2400);
}

document.addEventListener('mousemove', revealUI);
```

- El `<body>` arranca con `class="show-ui"` para que el chrome se vea al abrir.
- Al cargar se llama `revealUI()`, de modo que el chrome se oculta a los 2.4 s
  aunque el mouse no se mueva.
- **Cambiar de lámina no revela el chrome.** Ni las flechas, ni `1`–`9`, ni
  `Home`/`End`, ni el swipe. Solo el mouse y el tap lo muestran.
- El modal abierto bloquea el auto-ocultado.
- El cursor se oculta con el chrome. Es intencional: la lámina manda.

## 3. Topbar y bottombar

```css
.topbar {
  position: fixed;
  top: 22px;
  left: 44px;
  right: 44px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 30;
}
.bottombar {
  position: fixed;
  bottom: 22px;
  left: 44px;
  right: 44px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 30;
}
```

- Topbar: logo a la izquierda; `INICIO`, contador, tema y atajos a la derecha.
- Bottombar: dots a la izquierda; hint de teclas a la derecha.
- El logo del topbar mide **26 px** de alto: se lee en proyección sin robar
  espacio a la lámina.
- Los tres botones (`INICIO`, `TEMA`, `ATAJOS`) van en píldora con fondo
  `--surface`, borde `--border` y radio 999 px. El contador y el logo no llevan
  caja: flotan sobre la lámina.
- El contenido de la lámina no invade esas zonas.

## 4. Barra de progreso

```css
.progress-bar {
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  width: 0%;
  background: var(--accent);
  transition: width .35s cubic-bezier(.22, 1, .36, 1), opacity .28s ease;
  z-index: 50;
}
```

```js
progressBar.style.width = ((current + 1) / slides.length) * 100 + '%';
```

## 5. Dots

```css
.dots { display: flex; gap: 6px; align-items: center; }
.dot {
  width: 5px;
  height: 5px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--border-strong);
  cursor: pointer;
  transition: width .25s ease, background-color .25s ease;
}
.dot.active { width: 16px; background: var(--accent); }
```

```js
slides.forEach(function (slide, index) {
  var dot = document.createElement('button');
  dot.className = 'dot';
  dot.type = 'button';
  dot.title = pad(index + 1) + ' · ' + slide.getAttribute('data-title');
  dot.setAttribute('aria-label', 'Ir a la lámina ' + (index + 1) + ': ' + slide.getAttribute('data-title'));
  dot.addEventListener('click', function () { goTo(index); revealUI(); });
  dotsBox.appendChild(dot);
});
```

- Los dots se generan desde las láminas, no se escriben a mano.
- El activo se marca con `.active` y `aria-current="true"`.

## 6. Hint y `kbd`

```css
.hint-inline {
  display: flex;
  gap: 10px;
  align-items: center;
  font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
  font-size: .75rem;
  color: var(--muted);
}
kbd {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 2px 6px;
  font-size: .75rem;
  color: var(--text-sec);
}
.hint-inline kbd + kbd { margin-left: 4px; }
```

- `kbd` a 12 px: cumple el piso de legibilidad.
- En móvil el hint se oculta; los dots se centran.

## 7. Modal de atajos

```css
.modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, .75);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity .2s ease;
}
.modal.active { opacity: 1; pointer-events: auto; }
.modal-box {
  width: 90%;
  max-width: 560px;
  max-height: 80vh;
  overflow: auto;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 28px 32px;
}
.s-row {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 8px 0;
  border-bottom: 1px solid var(--border);
  font-size: .85rem;
}
.s-row:last-child { border-bottom: none; }
```

```js
function setModal(open) {
  modal.classList.toggle('active', open);
  modal.setAttribute('aria-hidden', open ? 'false' : 'true');
  if (open) modal.removeAttribute('inert');
  else modal.setAttribute('inert', '');
  revealUI();
}
```

- El modal vive por encima del blackout (`z-index: 100` vs `90`).
- Se abre con `M` o con el botón `ATAJOS`.
- Se cierra con `M`, `Esc` o clic fuera.
- No lleva botón de cerrar: el teclado y el clic fuera bastan.

## 8. Blackout

```css
.blackout {
  position: fixed;
  inset: 0;
  background: #000;
  z-index: 90;
  opacity: 0;
  pointer-events: none;
  transition: opacity .2s ease;
}
.blackout.active { opacity: 1; pointer-events: auto; }
```

- `B` alterna.
- Clic en el negro lo quita.
- `Esc` lo quita.

## 9. Navegación y recarga

```js
function goTo(index) {
  if (index < 0 || index >= slides.length) return;

  if (current >= 0) {
    slides[current].classList.remove('active');
    slides[current].setAttribute('aria-hidden', 'true');
    slides[current].setAttribute('inert', '');
    dots[current].classList.remove('active');
    dots[current].removeAttribute('aria-current');
  }

  current = index;

  slides[current].classList.add('active');
  slides[current].setAttribute('aria-hidden', 'false');
  slides[current].removeAttribute('inert');
  dots[current].classList.add('active');
  dots[current].setAttribute('aria-current', 'true');

  progressBar.style.width = ((current + 1) / slides.length) * 100 + '%';
  counter.textContent = pad(current + 1) + ' / ' + pad(slides.length);

  if (slides[current].id === 'ruta') restartRoute();
  else stopRoute();
}
```

- La lámina activa lleva `.active`; las demás quedan con `aria-hidden` e
  `inert`.
- **No se escribe el hash.** `goTo()` no toca `location` ni `history`.
- Al cargar siempre se abre la lámina 1, aunque la URL traiga un hash viejo:
  el deck se comporta como Racionalítico. Recargar vuelve a la portada.
- Para QA se exponen `window.deckGoTo(n)` y `window.deckPause()`.

## 10. Teclado

| Tecla | Acción |
|---|---|
| `→`, `↓`, `Espacio`, `PageDown` | Siguiente |
| `←`, `↑`, `Backspace`, `PageUp` | Anterior |
| `Home` | Primera |
| `End` | Última |
| `1`–`9` y `0` | Láminas 1–10 por `data-key` |
| `Q` `W` `E` `R` `Y` `U` `I` `O` `P` | Láminas 11–19 |
| `D` | Lámina 20 |
| `T` | Tema |
| `A` | Pausar o reanudar animaciones |
| `B` | Negro |
| `F` | Pantalla completa |
| `M` | Atajos |
| `Esc` | Cerrar modal/negro |

Reglas:

- Ignora `Ctrl`, `Cmd`, `Alt` y `event.repeat`.
- No secuestres `Espacio` cuando el foco está en un botón o enlace.
- **El teclado no revela el chrome.** Navegar con flechas, dígitos o
  `Home`/`End` deja la lámina limpia. El chrome solo vuelve con el mouse o con
  un tap.

## 11. Tema

```js
var themeKey = 'vibloner-theme';

function syncTheme() {
  var dark = document.documentElement.dataset.theme !== 'light';
  themeBtn.setAttribute('aria-label', dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
  themeColor.setAttribute('content', dark ? '#0B0F11' : '#F4F7F8');
}

function toggleTheme() {
  var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem(themeKey, next); } catch (err) {}
  syncTheme();
}
```

En el `<head>`, antes del CSS:

```html
<script>
  try {
    var savedTheme = localStorage.getItem('vibloner-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      document.documentElement.dataset.theme = savedTheme;
    }
  } catch (err) {}
</script>
```

- Oscuro por defecto.
- La clave es `vibloner-theme`, compartida con el índice.
- El logo cambia por CSS: blanco en oscuro, color en claro.

## 12. Animaciones con estado

Las animaciones de entrada y de bucle las dispara `.slide.active`. El shell no
las controla una por una: cada lámina define sus `@keyframes` y el estado final.

- **Ruta (lámina 3):** `startRoute()` enciende los ocho `.stop` con un `setTimeout`
  escalonado (240 ms + 360 ms por punto); no hay `path` ni marcador. Al salir,
  `stopRoute()` limpia los timers. Con movimiento reducido o pausa, enciende los
  ocho de una vez.
- **Montos (láminas 8 y 9):** `startCounts()` lee `data-count`, `data-decimals`
  y `data-prefix` y anima la cifra con `requestAnimationFrame` durante 950 ms.
  Con movimiento reducido escribe la cifra final.
- **Pausa (`A`):** agrega `body.paused`; el CSS detiene las animaciones de la
  lámina activa con `animation-play-state: paused`.
- Las animaciones de bucle (llave SSH, LED del servidor, cursor de la terminal,
  sitios del compartido, escaneo del firewall) viven en CSS y se reinician al
  volver a la lámina porque el navegador recalcula el estado de `.active`.

## 13. Móvil

```css
@media (max-width: 760px) {
  .slide { padding: 56px 20px; }
  .topbar { top: 14px; left: 16px; right: 16px; }
  .bottombar { bottom: 14px; left: 16px; right: 16px; justify-content: center; }
  .hint-inline { display: none; }
  .slide-meta { gap: 8px; }
  .ui-btn { padding: 6px 9px; font-size: .8rem; }
  .ui-btn--help { display: none; }
  .brand-mark { height: 30px; }
}
@media (max-width: 420px) {
  .slide { padding: 50px 16px; }
  .slide-meta { gap: 6px; }
  .ui-btn { padding: 5px 8px; }
}
```

- El hint y el botón de atajos no tienen sentido en táctil: se ocultan.
- El tema y el inicio siguen accesibles.
- Los dots se centran.
- El swipe cambia de lámina sin revelar el chrome; un tap sí lo revela.
- La ruta se convierte en una lista de ocho paradas; el mapa SVG se oculta.
- El bloque de la terminal conserva scroll horizontal propio; el `body` nunca
  desborda.

### Contrato del swipe

El gesto vive en el shell, no en cada deck. Un deck nuevo lo hereda al copiar
`shell.html`; no hay que pegar código en las láminas.

| Regla | Valor |
|---|---|
| Dedos | Uno; con dos o más no se activa |
| Duración máxima | 900 ms |
| Recorrido horizontal mínimo | 48 px |
| Dominancia horizontal | `abs(dx) ≥ abs(dy) × 1.4` |
| Bloqueo de scroll | A partir de 16 px horizontales, `preventDefault()` |
| Modal abierto | El gesto no se activa |
| Dirección | `dx < 0` avanza; `dx > 0` retrocede |

- `touchstart` guarda origen y hora; `touchmove` decide si el gesto es
  horizontal; `touchend` compara y llama a `goTo()`.
- Un toque corto no navega: revela el chrome, igual que `mousemove`.
- El swipe no muestra el chrome ni reinicia el temporizador de ocultado.
- `touchcancel` descarta el gesto para no dejar estado sucio.
- En QA se prueba en un viewport táctil real o emulado: una lámina por gesto,
  sin dobles saltos y sin revelar la barra.

## 14. Movimiento reducido

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }
  .slide, .slide .anim { transition: none !important; }
  .slide .anim { opacity: 1; transform: none; }
  .route__progress { stroke-dashoffset: 0 !important; }
  .route__marker, .ssh__flying, .share__site, .srv__light { opacity: 1 !important; }
  .fw__scan, .cov__pulse { display: none !important; }
  .trap-bar__track i, .ladder__track i, .tco__bar i { width: var(--w) !important; }
}
```

- Sin entradas, sin fades, sin desplazamientos.
- La ruta aparece completa, con las ocho paradas encendidas.
- Los paquetes del firewall quedan quietos y visibles.
- Las barras y medidores están en su valor final.
- El chrome sigue apareciendo y desapareciendo, pero de forma instantánea.
- No hay bucles ni animaciones decorativas.

## 15. Qué no se toca

- La posición del topbar y del bottombar.
- El tamaño de los dots.
- La barra de progreso de 3 px.
- La clave `vibloner-theme`.
- La estructura `slide → stage`, sin `stage--left`.
- El `aria-hidden` + `inert` de las láminas inactivas.
- La ausencia de hash: recargar siempre vuelve a la lámina 1.

Si una corrección necesita cambiar uno de estos contratos, se actualiza este
documento y la bitácora.
