# Composición de láminas

La lámina se mira de pie y en proyección. Si no se entiende en dos segundos, no
está lista. Una idea, tipografía grande, copy breve, un gráfico que explique y se
mueva con intención. Nunca una lámina que sea solo texto.

Referencia viva: `decks/001-vps-wordpress/index.html` (31 láminas).

> **Vigencia.** Recetario actualizado en diciembre de 2026 para la versión 12.4.0
> del deck 001. Si una receta choca con el HTML, mandan el HTML y
> `references/bitacora.md`. El deck muestra el recorrido técnico completo —dominio,
> DNS, llave SSH, VPS, firewall, CloudPanel, WordPress y correo—, cierra con el
> costo real a cinco años y con el intercambio honesto entre compartido y VPS.

---

## 1. Regla madre

**Titular → una bajada → un gráfico → fuente.**

- El titular enuncia la idea, en grande y sin punto final.
- La bajada contextualiza en una línea.
- El gráfico explica el concepto: ruta, tabla, comparación, terminal, puertos o
  mapa.
- La fuente se cita una vez, en `.source-line`, al pie, nunca por debajo de
  12 px.
- Si una línea no aporta nada nuevo, se elimina.
- El detalle operativo vive en el guion, no en la lámina.
- **El texto en pantalla es un ancla, no un guion.** El presentador habla y
  amplía; la lámina fija el concepto y el dato. La explicación y el matiz van en
  la bajada o en la voz, no como descripción dentro del gráfico. Si se puede
  decir en vivo, no se escribe.
- **Copy simple y preciso.** Frase corta, palabra común, una sola lectura. El
  gráfico muestra; el texto nombra. Sin eslóganes ni frases de relleno.

### Densidad del live 001

| Pieza | Qué lleva |
|---|---|
| Portada | Promesa en dos líneas. Sin bajada ni meta. |
| Tesis | Titular + bajada + tres cifras. |
| Filtro | Titular + cuatro tarjetas con icono y una nota de exclusión. |
| Ruta | Titular + bajada + ocho etapas animadas. |
| Contexto | Titular + bajada + cinco piezas o dos columnas. |
| Comparación | Titular + bajada + barras, tarjetas o tabla con cifras. |
| Acceso | Titular + bajada + puertos o puerta con pasos. |
| Técnica | Titular + bajada + terminal, archivo o panel. |
| Veredicto | Titular + bajada + dos columnas y una decisión. |
| Cierre | Wordmark + lema. Sin bajada. |

---

## 2. Lo que es AI slop en este proyecto

No usar:

- Eyebrows o kickers antes del titular (`LIVE 01`, `PASO 01`, `LA RUTA`).
- Números fantasma, contornos o números borrosos detrás del texto.
- Chips, píldoras o etiquetas decorativas dentro de la lámina.
- Recuadros con borde superior de color o cajas repetidas para “ordenar”.
- Tarjetas genéricas con botones o “call to action” en el centro.
- Líneas decorativas, subrayados y separadores fuera de las tablas.
- Texto de ayuda en el centro de la portada (“Usa ← → para navegar”).
- Letras pequeñas de relleno: notas, remates, microcopy, “desliza”.
- Repetir el mismo dato en titular, bajada y pie.
- Duplicar la fuente: una leyenda dentro de la lámina y otra al pie.
- Animaciones que no explican nada.
- Iconos de relleno: si el icono no identifica la pieza, sobra.

La jerarquía se construye con **tamaño, peso, color y espacio**, no con adornos.
La “vida” la pone el movimiento del gráfico, no un adorno.

---

## 3. Recetario por tipo

### 3.1 `cover` — Portada

```html
<h1 class="cover__line">Crear tu propio hosting VPS</h1>
<p class="cover__line cover__line--accent">en solo 15 minutos</p>
```

- Dos líneas: la segunda en cian.
- Sin bajada, sin meta, sin herramientas ni instrucciones.
- Alineada a la izquierda y centrada en vertical.
- El chrome vive fuera del marco y se oculta.

### 3.2 `statement` — Tesis con tres cifras

- Titular + bajada + tres `stats` con `value`, `label`, `note`.
- Las cifras son el argumento; no se repiten en la bajada.
- Máximo tres. Si hay cuatro, se agrupan o son dos láminas.
- La nota de cada cifra es contexto, no letra pequeña de relleno.

### 3.2b `fit` — ¿Es para ti?

- Titular en pregunta + bajada de una línea + cuatro tarjetas 2×2.
- Cada tarjeta lleva icono Lucide en cian, una etiqueta corta («Quieres
  aprender») y una frase de una línea.
- Cierra con una nota cálida, no un botón: «No es para todo el mundo…».
- La nota lleva borde y fondo `--warn-*`; el icono de advertencia es el único
  bucle (`fitWarn`). Con movimiento reducido queda quieto.
- Va después de la portada: cualifica a la audiencia antes de la ruta.
- No lleva chips, eyebrows ni una quinta tarjeta.

### 3.3 `route` — Ruta de ocho etapas

- Titular + bajada + SVG de 1140×370 con ocho paradas fijas.
- Orden obligatorio: Dominio, DNS, Llave SSH, VPS, Firewall, Panel, WordPress,
  Correo.
- Los puntos crecen en orden, uno por uno; no hay trazo ni marcador que tape
  iconos. Con movimiento reducido quedan los ocho encendidos.
- Cada parada lleva icono y etiqueta `01 · Dominio`; no se añaden descripciones.
- La última parada puede llevar `soon: true` y el rótulo «próximamente» cuando
  el tema se trata más adelante, como el correo.

### 3.4 `domain` — El dominio

- El nombre y la extensión se separan visualmente: `tusitio` + `.com`.
- Debajo, dos etiquetas: «Nombre» y «Extensión», cada una con su nota.
- Cierra con una línea que aclara que el dominio se alquila y no guarda
  archivos ni correo.
- Todo centrado; el dominio es el protagonista, no el registrador.

### 3.5 `hosting` — El hosting

- Una casa dibujada con el dominio como techo.
- Dentro, dos piezas: archivos y base de datos.
- El correo se dibuja fuera de la caja, en tinta de aviso, con «No incluido en
  un VPS» y un conector punteado.
- La nota final separa compartido de VPS: cambia el dueño de la casa, no la
  dirección.
- Sin precios: esta lámina explica, no compara.

### 3.6 `dns` — El DNS

- Arriba, un flujo compacto que explica la idea en un vistazo:
  `tusitioweb.com` → `DNS` → `203.0.113.10`, con una nota corta bajo cada
  nodo («el nombre», «lo traduce», «la IP del VPS»). Es la definición, no un
  adorno: va sin líneas ni cajas extra.
- Debajo, la **zona DNS** como tabla real. La tabla desarrolla el flujo con
  los registros que lo hacen posible.
- Cabecera de zona con el dominio y el TTL; columnas `Tipo`, `Nombre`, `Valor`
  y `Uso`.
- Cinco filas: **A** al VPS, **CNAME** del `www`, **MX** del correo y dos
  **TXT** (SPF y DMARC). Las filas web van en cian; las de correo, en oro
  outlined.
- El `@` se lee como el dominio raíz directamente en la fila.
- No lleva leyenda debajo de la tabla: el TTL ya está en la cabecera y la
  bajada advierte que el cambio no es instantáneo.
- La IP es de documentación; nunca una IP real.

### 3.7 `requirements` — Qué compras

- Cinco piezas: CPU, RAM, disco, red, IP.
- Cada una con icono, etiqueta y una línea.
- Se compone en una fila de cinco o en rejilla equilibrada; no se deja un hueco
  asimétrico.
- El icono identifica; no decora.

### 3.8 `renewals` — Precio real, de menor a mayor

- Una sola lista ordenada por **precio mensual**, no por marca. Mezcla
  compartidos y VPS a propósito: así se ve dónde cae cada uno.
- Los compartidos muestran la **renovación**. Los VPS muestran el precio
  regular, sin promo, y llevan un chip «VPS» al lado del nombre.
- La barra se escala con el costo de 12 meses y el monto anual va a la derecha.
- Variante compacta (`renew-list--dense`) cuando hay más de siete filas: se
  reduce el aire vertical, no el tamaño de la letra.
- Si un proveedor no tiene el plan comparado (Hetzner no ofrece 1 GB), se dice
  en el plan y en el pie; no se inventa la fila.
- El pie lleva la fecha de corte y la aclaración de que los VPS no renuevan.

### 3.9 `math` — Promo contra renovación (retirado del deck 001)

- El tipo sigue en el renderer, pero el deck 001 ya no lo usa: la lista de
  `renewals` dice lo mismo con menos ceremonia.
- Si se recupera: etiqueta con el plan usado, dos precios enfrentados, factor
  grande y cuatro barras del mismo período.
- La barra no miente: misma unidad y mismo período.
- La conclusión va en `close`. No se afirma que el VPS siempre sea más barato.

### 3.10 `vps` — Qué es un VPS

- Izquierda: especificaciones primero (1 vCPU, 2 GB, 64 GB NVMe, 2 TB) y la IP
  de ejemplo.
- Derecha: torre dibujada en SVG con LED animados.
- La IP debe ser de documentación (`203.0.113.10`), nunca real.
- La ficha se lee de arriba abajo; el servidor acompaña, no compite.

### 3.11 `shared` — Compartido contra VPS

- Dos tarjetas enfrentadas con `VS` al centro. La diferencia se explica en la
  bajada; el gráfico muestra, no redacta.
- Cada tarjeta lleva nombre, dibujo con leyenda de dos colores y tres hechos
  (`CPU`, `RAM`, `IP`). Compartido: compartida, compartida, compartida. VPS:
  1 vCPU, 2 GB, propia.
- El dibujo del compartido reparte ocho sitios en la misma cuota; el del VPS
  deja una caja grande para tu web y capacidad libre punteada.
- Sin tags, sin frases dentro del gráfico y sin nota al pie: «si un vecino
  consume…» y «nadie más usa…» se dicen en la bajada o en vivo.

### 3.12 `providers` — Tres puertas

- Tres tarjetas: logo, sello, precio, especificación y siguiente escalón.
- Vultr primero y con corona editorial; DigitalOcean empata en precio; Hetzner
  da más vCPU y cuesta más.
- El color de marca vive en el logo, el nombre y el borde; el precio se mantiene
  neutro.
- La comparación es a 2 GB y en EE. UU. Se dice en la bajada.

### 3.13 `coverage` — Cobertura

- Mapa mundi con Santo Domingo como origen y pines de tres proveedores.
- Vultr va en cian; DigitalOcean, en anillo azul; Hetzner, en cuadrado rojo.
  Dentro del mapa no hay rótulos de ciudades ni logos.
- La columna derecha lleva tres piezas: el origen (Santo Domingo y las
  referencias del Caribe), el mini gráfico de barras «Regiones en América
  Latina» (Vultr 3, DigitalOcean 0, Hetzner 0) y la nota de latencia.
- Nada de píldoras «Cobertura de X» ni leyenda de logos al pie. El color del
  punto y de la barra identifica al proveedor; el nombre va escrito.
- Las posiciones se calculan con una proyección afín calibrada sobre los bbox
  reales del SVG de 950 × 620; no se colocan pines a ojo.
- No se promete latencia: el cierre pide medir ping antes de comprar.
- Los textos del panel derecho se mantienen en 12 px o más; si no caben, se
  acorta la nota, no se reduce la letra.

### 3.14 `mailgate` — Puerto 25

- Número `25` grande y bloqueado a la izquierda; tres requisitos y el resultado
  a la derecha.
- El candado y `--danger` marcan el bloqueo; el check y el cian marcan la
  salida aprobada.
- La bajada explica qué es el puerto 25 y por qué viene cerrado, no solo que
  está bloqueado.
- Los pasos son ticket (qué, desde qué dominio y para qué), SPF/DKIM/DMARC y
  volumen mensual. No se promete que el proveedor abra el puerto.

### 3.15 `ladder` — Escalera de precios

- Cuatro escalones con etiqueta, precio, especificación y barra proporcional.
- El escalón de 2 GB es el héroe; los demás siguen neutros.
- Las barras son proporcionales al precio; no hay medallas.
- Sin notas al pie: el mensaje es «pagas por lo que usas».

### 3.16 `ssh` — Llave SSH

- Terminal con `ssh-keygen -f ~/.ssh/my-ssh-key`,
  `ssh-copy-id -i ~/.ssh/my-ssh-key.pub` y la conexión con `-i` y `-p 22`.
- Debajo, dos llaves: privada (se queda) y pública (viaja).
- A la derecha, diagrama de tu máquina → VPS con la llave viajando.
- Cuatro puntos de cierre: genera, copia la pública, conecta con la privada,
  nunca compartas la privada.

### 3.17 `sshuser` — Usuario con sudo y SSH endurecido

- Cabecera arriba; debajo, dos columnas que empiezan en la misma línea.
- Izquierda: cinco pasos numerados con icono, título y comando. Cierra con la
  prueba `ssh -i ~/.ssh/my-ssh-key -p 2026 vibloner@203.0.113.10`.
- Derecha: terminal con el archivo real. Primero `nano
  /etc/ssh/sshd_config.d/00-hardening.conf`; luego las cinco líneas del archivo
  (`Port 2026`, `PermitRootLogin no`, `PasswordAuthentication no`,
  `KbdInteractiveAuthentication no`, `PubkeyAuthentication yes`); al final,
  `sshd -t` si el copy lo pide.
- El editor y la validación salen de `config.editor` y `config.validate`; si no
  existen, el renderer usa `nano <file>` y no añade validación.
- No se muestran dos puertos ni una fila «22 → 2026». El puerto correcto vive en
  la bajada y en el archivo; la lámina enseña una sola verdad.

### 3.17b `terminal` — Práctica de comandos

- Terminal de altura fija (`--practice-term-h`) con una fila por comando,
  revelado línea por línea al entrar. Las filas empiezan arriba, como una
  terminal real; el aire sobrante queda dentro de la ventana.
- Debajo, una rejilla de **hasta cuatro tarjetas iguales**: notas con icono,
  checkpoint y una salida lateral (web del proveedor, ruta alternativa o
  advertencia). No hay columnas desiguales ni una quinta tarjeta.
- Tarjeta `term__bar` y fondo `--surface`; sin borde decorativo extra.
- La fila completa manda: si un comando no cabe, se parte con continuación antes
  de reducir la letra. Piso de 12 px; escala de práctica 15,7–17,9 px.
- El copy de cada tarjeta se limita a una frase corta: título de 1–3 palabras y
  texto de una línea (máximo dos). Si no cabe, se recorta; no se apila.
- `A` pausa el revelado; `prefers-reduced-motion` muestra todo, sin cursor.
- El chrome muestra `PRÁCTICA · OPCIONAL` cuando la lámina lleva `optional`.

### 3.18 `firewall` — Puertos

- Escudo y anillo de escaneo a la izquierda; cinco puertos a la derecha.
- Cada puerto lleva número, servicio y estado: abierto, solo tu IP o cerrado.
- `--danger` solo para el 25 cerrado; el resto usa neutro y cian. La nota al
  pie avisa que algunos proveedores bloquean el 25 y que se pregunte antes.
- No se listan puertos que no existan en el flujo.

### 3.19 `cloudpanel` — CloudPanel

- Izquierda: terminal con el comando de instalación como root, el comentario de
  verificación en tinta apagada y el stack en una caja aparte.
- Derecha: navegador con el logo de CloudPanel junto al nombre en la barra del
  panel, un sitio, una base de datos, un certificado y los puertos 80 · 443 ·
  8443.
- El badge «Usar usuario ROOT» va discreto en la barra de la terminal; el comando
  no lleva `sudo`. El instalador pide root; la documentación manda.
- Ambas ventanas se alinean por abajo; el panel es la pieza que convierte el VPS
  en hosting, no un detalle.
- Sin microtextos por requisito: los números y su etiqueta bastan.

### 3.19b `cloudflare` — Cloudflare

- Barra de marca arriba: logo, nombre y chip «Plan gratis».
- Debajo, seis ventajas en rejilla de tres por dos: icono y título. Sin
  descripciones, sin tagline y sin nota al pie.
- DNS, WAF, IP oculta, CDN, SSL y reglas se explican en la bajada o en vivo.
- El logo identifica la marca; el cian sigue mandando en el resto de la lámina.

### 3.20 `wordpress` — WordPress

- Panel de marca a la izquierda: logo, nombre, chip «Open source» y la cifra
  **38,2 %** con un waffle de 10×10 al lado. El waffle muestra 38 bloques
  encendidos de 100; sin leyenda ni etiqueta bajo la cifra, la fuente y el
  titular lo explican.
- Cinco razones a la derecha, cada una con icono, título y una línea: temas y
  plugins, CloudPanel lo instala, contenido, actualizaciones y comunidad.
- La columna de razones se estira a la altura del panel y reparte el aire entre
  tarjetas (`justify-content: space-between`); el bloque no queda más corto que
  el panel.
- La cifra se verifica en W3Techs y se fecha en `FUENTES.md`.

### 3.20b `wpfree` — WordPress gratis, sí y no

- Dos tarjetas: **WordPress.org** (el software, open source, gratis) y
  **WordPress.com** (el servicio, plan gratis con límites y planes pagos).
- La bajada integra qué es un CMS y qué significa open source; no se añade un
  bloque aparte ni puntos debajo.
- Cada tarjeta lleva etiqueta, badge (`Open source` / `Desde $0`), titular y un
  párrafo. Sin listas de checks ni decisión al pie.
- El contraste es de modelo, no de precio: software libre frente a servicio
  alojado.

### 3.21 `costs` — TCO a cinco años

- Tabla de tres columnas: servicio, año 1 (promo y renovación) y 60 meses.
- Siete filas: tres VPS (Vultr, DigitalOcean, Hetzner) y cuatro compartidos de
  gama media (Bluehost Business, HostGator Baby, Hostinger Grow, SiteGround
  GrowBig).
- Cada fila muestra nombre, plan y precio mensual; las barras comparan la
  renovación anual y el total.
- La promo es una barra tenue del primer año; **nunca** calcula el total.
- Ordenada por preferencia editorial, no por gasto. Los VPS llevan color de
  marca; los compartidos van en gris para que el contraste sea evidente.
- Sin medallas ni tokens de oro, plata o bronce.

### 3.21b `power` — El VPS no solo es más económico

- Cinco anillos en fila, ordenados de mayor a menor potencia real. El VPS de
  $12 es la referencia al 100 %; los demás se leen como porcentaje del VPS.
- El arco sólido marca el mínimo del rango y el arco tenue, el máximo. El
  número central muestra el rango completo («85–95 %»), no un promedio
  inventado.
- Cada anillo usa la tinta de marca del proveedor; el nombre y el plan van
  debajo, sin tarjetas ni bordes.
- Una nota grande, en color de acento, cierra la idea: «hasta 3 veces más rápido
  en un solo hilo». Sin letra pequeña debajo.
- La fuente en pantalla dice «no es un benchmark»: es una estimación editorial
  por arquitectura, no una medición propia.

### 3.22 `verdict` — Decisión

- Dos columnas: VPS (acento, con marco decorativo) y compartido (neutro).
- Los puntos son consecuencias, no eslóganes; la contra del VPS se dice: tú lo
  administras y el correo va aparte. La desventaja usa icono y tinta de aviso,
  nunca un check.
- Debajo de las columnas, una franja de aviso explica que un VPS no incluye
  correo y que montarlo ahí no es recomendable.
- La decisión cierra al pie, en una línea: «VPS para control. Compartido para
  simplicidad.» El orden es columnas → franja de correo → decisión; la frase no
  se interpone entre las columnas y el aviso.
- No hay tres columnas ni una tarjeta de “recomendado”.

### 3.23 `tradeoff` — No estoy en contra del compartido

- Dos tarjetas grandes enfrentadas con un `VS` al centro: «Cómodo pero caro»
  frente a «Más trabajo, más control».
- Cada tarjeta lleva etiqueta con icono, titular grande y una línea de texto.
  El VPS va en acento; el compartido no se caricaturiza.
- Debajo, una sola frase de cierre en una línea: «Tú decides: por tu tiempo y
  por lo que quieras aprender». La primera parte va en acento y el resto en
  tinta normal; no lleva segundo recuadro ni cita larga, porque repetía el
  titular.
- Sin cifras nuevas: los montos viven en las láminas 10 y 23.

### 3.24 `split` — Reparto de servicios

- Cuatro carriles: servidor web (VPS), DNS, correo y herramientas.
- El VPS va en acento; los otros tres explican que viven aparte.
- Herramientas se listan con su uso: Uptime Kuma (monitoreo), Listmonk
  (boletines), n8n (automatización) y Chatwoot (soporte).
- Un riel superior recorre los carriles; no es una línea decorativa, marca el
  reparto de responsabilidades.
- La idea: el VPS se queda con la web, no con todo.

### 3.25 `closing` — Cierre

- Wordmark pequeño centrado y el lema «Aprende construyendo.»
- En oscuro se usa el logo blanco; en claro, el logo a color.
- Sin bajada, sin botón, sin suscripción.
- El resplandor cian va detrás del conjunto, a sangre completa.

---

## 4. Escala y aire

| Pieza | Valor |
|---|---|
| Titular (`.title`) | `clamp(2.05rem, 4.35vw, 3.9rem)` |
| Bajada (`.sub`) | `clamp(1.02rem, 1.5vw, 1.34rem)` |
| Portada | `clamp(2.9rem, 5.55vw, 6.7rem)` |
| Cifra de tesis | `clamp(2.1rem, 4.2vw, 3.8rem)` |
| Terminal | `clamp(1.32rem, 1.9vw, 1.6rem)` |
| Fuente al pie | `0.76rem` (excepción) |
| Margen vertical | `clamp(64px, 8.4vh, 100px)` |
| Margen horizontal | `clamp(40px, 6vw, 108px)` |
| Ancho de stage | `1560px` |

El margen es simétrico: el contenido no invade el topbar ni los dots. El aire
separa grupos; no se añaden líneas para ordenar lo que el espacio ya ordena.

---

## 5. Responsive

- **1920×1080:** el stage se centra y no supera `1560px`; cada figura decide su
  ancho máximo interno para no estirarse.
- **1366×768:** es el piso de referencia. Todo texto funcional mide 12 px o más.
- **≤900 px:** las rejillas de dos y tres columnas pasan a una; las tablas se
  convierten en filas apiladas.
- **≤700 px:** el chrome baja a 16 px y el hint se oculta.
- Las figuras altas (mapa de cobertura, cuadrante de intercambio) limitan su
  ancho por la altura del viewport: `width: min(100%, calc((100vh - 440px) *
  ratio))`. Así no empujan el titular contra el topbar ni la fuente contra el
  gráfico a 1366×768.
- Si algo no cabe, se acorta el copy o se cambia la forma. No se reduce la letra.

---

## 6. Color

- El cian es el único acento de interfaz.
- Los colores de proveedor identifican marcas: logo, nombre y borde.
- Para texto pequeño se usa la tinta `-ink` del tema.
- `--danger` es bloqueo; `--brand-hetzner` es marca. No se intercambian.
- El fondo puede llevar un degradado radial lento y a sangre completa, nunca
  dentro de un recuadro. Las sombras se reservan para separar superficies.

---

## 7. Iconos

- Lucide 24×24, trazo 1.75, `currentColor`.
- Sprite inline `<symbol>` + `<use>`; funciona con `file://`.
- El helper `ico(nombre, clase)` conserva siempre la clase `icon`.
- Un icono por idea. No se usa como viñeta decorativa.
- Los logos de marca van como SVG local, nunca como fuente remota; se incrustan
  como data URI en el build.

---

## 8. Movimiento

- Una animación por lámina como máximo, y solo si explica el dato.
- Entradas por opacidad y `translateY(14px)` con `--ease`.
- Duraciones: 0.58 s para entrada; 2.8–8.2 s para bucles de estado.
- La bola recorre la ruta y enciende cada nodo, la llave viaja, los LED laten,
  el firewall escanea, el anillo de WordPress se llena y las barras crecen.
  Nada más.
- `A` pausa la lámina activa.
- `prefers-reduced-motion: reduce` deja el estado final sin transición y oculta
  la bola y el riel animado.

---

## 9. Checklist de una lámina

- [ ] Una sola idea; el titular se entiende sin la bajada.
- [ ] Hay un gráfico, una terminal o una tabla, no solo texto.
- [ ] La cifra protagonista es rastreable en `FUENTES.md`.
- [ ] El color de marca no sustituye al cian.
- [ ] Ningún texto funcional por debajo de 12 px a 1366×768.
- [ ] Sin overflow en 1366×768 ni en 1920×1080, dark y light.
- [ ] La fuente aparece una sola vez, en `.source-line`.
- [ ] Sin recuadros con borde superior, notas pequeñas ni etiquetas decorativas.
- [ ] La animación se entiende con `prefers-reduced-motion`.
