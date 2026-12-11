# Bitácora de decisiones

Registro de las decisiones de diseño y su motivo. Sirve para no repetir errores
y para explicar por qué el deck se ve como se ve.

## 2026-12-11 — Deck 001 v12.4.0: ¿Es para ti el hosting VPS?

**Contexto.** El deck abría con la promesa y saltaba a la ruta sin decir para
quién es el VPS. La audiencia llegaba a la parte técnica sin saber si el live le
servía, y el mensaje se leía como una recomendación para todos.

**Decisión.** Se añade una lámina `fit` como 02, justo después de la portada:
titular en pregunta, cuatro tarjetas 2×2 con icono Lucide en cian y una nota
cálida de exclusión.

- **Quieres aprender:** vas a tocar el servidor y entender qué pasa.
- **Quieres ahorrar:** un VPS puede costar menos que varios compartidos.
- **Quieres mejores sitios:** recursos dedicados y margen para crecer.
- **Quieres tener el control:** tú decides software, correo y respaldos.
- **Nota:** «No es para todo el mundo: si no quieres administrar nada, el
  hosting compartido sigue siendo mejor.»

La nota usa `--warn-*` y su icono late con `fitWarn` (4.8 s), el único bucle de
la lámina. Las tarjetas entran escalonadas con `.anim`. El CSS vive en el shell
del 001 y en `decks/000-base`, así que la plantilla también hereda el tipo.

**Renumeración.** Al insertar la 02 se recorren las teclas: `1–9 0`, `q w e r y
u i o p` (11–19), `z x n` (20–22), `s d g h` (práctica 23–26) y `j k l c v`
(27–31). El modal, el contador y los rangos de QA se actualizan con el deck.
Base: 918 s, que siguen redondeando a 15 minutos.

**Motivo.** Cualificar antes de enseñar evita que alguien sin interés en
administrar termine con un VPS que no quiere mantener. La lámina dice que no
para todo el mundo sin convertir la nota en un botón ni en letra pequeña.

**Estado.** 31 láminas, v12.4.0. `deck:build` y `deck:check` limpios;
`title:audit` y `legibility:audit` en 0; medida a 1366×768, 1024×768,
1920×1080 y 1366×1024, dark y light.

## 2026-12-11 — Deck 001 v12.3.0: el texto en pantalla es un ancla, no un guion

**Contexto.** El live se presenta hablando: el presentador amplía cada idea. Las
láminas 09, 11, 14, 27 y 28 acumulaban descripciones, tags y notas que repetían
lo que se dice en voz alta, y la 14 ni siquiera dejaba clara la diferencia entre
compartido y VPS.

**Decisión.** Se establece la regla madre del copy: **la lámina fija el concepto
y el dato; la explicación va en la bajada o en la voz.** Si una frase se puede
decir en vivo, no se escribe dentro del gráfico. Se aplica en cinco láminas:

- **09 · Cloudflare.** Solo logo, nombre, chip «Plan gratis» y seis ventajas con
  icono y título. Sin tagline, descripciones ni nota.
- **11 · Alquilas una máquina.** Specs, IP y terminal. Sin microtextos por spec
  ni nota final.
- **14 · Compartido o VPS.** Dos tarjetas con nombre, dibujo, leyenda y hechos
  CPU/RAM/IP. La diferencia —«si un vecino consume…» / «nadie más usa…»— pasa a
  la bajada y al vivo. Se eliminan tags y frases dentro del gráfico.
- **27 · WordPress.** Panel de marca con logo y chip «Open source», la cifra
  38,2 % con un waffle 10×10 al lado y cinco razones: temas, CloudPanel,
  contenido, actualizaciones y comunidad. Se elimina la etiqueta bajo la cifra:
  no aportaba. El waffle vuelve adaptado al panel.
- **28 · WordPress gratis.** Dos tarjetas, software frente a servicio. La bajada
  integra qué es un CMS y qué es open source; se elimina el bloque aparte, los
  checks y la decisión al pie.

**Motivo.** Menos texto en pantalla deja respirar la figura y devuelve el ritmo
al presentador. El gráfico muestra; el texto nombra. La regla queda escrita en
`SKILL.md`, `composicion.md` y `design-system.md`.

**Estado.** 30 láminas, v12.3.0. `deck:build` y `deck:check` limpios; 1366×768 y
1024×768 sin desbordes reales; 1920×1080 y 1366×1024 limpios en 09, 11, 14, 27 y
28, claro y oscuro.

## 2026-12-11 — Plantilla 000 y swipe documentado

**Problema.** Cada live nuevo empezaba copiando el 001 a mano, y el swipe táctil
solo existía en el HTML del deck canónico; la skill no decía cómo heredarlo ni
qué gesto aceptaba.

**Decisión.**

- **`decks/000-base`** es la plantilla: shell completo, iconos, logos y seis
  láminas de ejemplo (portada, tesis, recorrido, requisitos, reparto y cierre).
  No se publica en el índice.
- **`npm run deck:new`** copia la plantilla, reescribe número, slug, título,
  período, canal, fechas, estado `draft` y versión `0.1.0`, y no copia
  `index.html`, `guion.md` ni `INDICE.md`.
- **El swipe vive en el shell**, no en las láminas: un dedo, ≤ 900 ms, ≥ 48 px
  horizontales y dominancia 1.4 sobre el vertical. Avanza o retrocede una lámina,
  no revela el chrome y se ignora con el modal abierto.
- La biblioteca queda en `chart-library.md` y `visual-library.md`; la guía de
  proyecto, en `docs/design.md`.

**Motivo.** Un deck nuevo debe nacer con el sistema resuelto y con el gesto
táctil incluido. La persona que presenta solo aporta tema, recorrido y fuentes.

**Estado.** Plantilla y comando probados con un deck 099 temporal; `deck:build`
y `deck:check` limpios y legibilidad en 0.

## 2026-12-10 — Deck 001 v11.1.0: una capa de práctica sin tocar las animaciones

**Contexto.** Las láminas 19–21 explican la llave, el firewall y el usuario con
animaciones que funcionan en vivo. Faltaba la secuencia real de comandos: el
orden, el archivo correcto y las comprobaciones antes de cerrar la puerta. La
propuesta de reemplazar 19–21 se descartó: se pierde lo que mejor se recuerda.

**Decisión.** Se suma un bloque opcional de cuatro terminales después de la 21,
antes de CloudPanel. El recorrido base sigue en 15 minutos (900 s); la práctica
suma 3:25 (205 s) y se marca como opcional en el chrome, el índice y el guion.
Teclas nuevas: `S`, `D`, `G`, `H`; CloudPanel, WordPress, costos y cierre pasan a
`C`, `V`, `N`, `K`. Total: 29 láminas.

- **22 · La llave en tu máquina.** `ssh-keygen -f ~/.ssh/my-ssh-key`, `cat` de la
  `.pub` y conexión con `-i` (privada) y `-p 22`. La pública es la que se pega en
  la web del proveedor; la privada no viaja.
- **23 · El usuario y su llave.** Actualizar, crear usuario, dar `sudo` y copiar
  `authorized_keys` con `install` (700/600). La ruta A —root copia la llave— es
  la principal por rapidez y por menos pasos. La ruta B —segunda llave y
  `ssh-copy-id`— queda como salida lateral, siempre antes de cerrar la
  contraseña. El orden es el contenido: sin llave para el usuario, el hardening
  deja fuera al usuario nuevo.
- **24 · Cierra el SSH.** `00-hardening.conf` en vez de `99-`: OpenSSH usa el
  primer valor y un `50-cloud-init.conf` puede ganar. La configuración cierra
  contraseña y teclado interactivo (`KbdInteractiveAuthentication no`), porque
  `UsePAM yes` puede dejar abierta esa vía aunque `PasswordAuthentication` esté
  en `no`. `sshd -t` valida sintaxis; `sshd -T` confirma la configuración
  efectiva. `systemctl reload ssh` y prueba desde una segunda terminal sin
  cerrar la primera.
- **25 · Los puertos en las dos capas.** UFW con 2026, 80/443 y 8443; el firewall
  del proveedor con los mismos puertos. El 22 se cierra solo cuando el 2026 ya
  funciona. 8443 se restringe a la IP del panel cuando se pueda.
- **CloudPanel** conserva su lámina y gana una nota: pide root por los scripts
  del instalador; otros paneles aceptan `sudo`. La regla es la documentación.

**Animación de terminal.** Revelado línea por línea al entrar: cada comando
aparece en `--text`, el anterior pasa a `--muted` y el cursor parpadea solo en la
línea activa. Una pasada, sin bucle; el único bucle es el cursor. `A` pausa y
`prefers-reduced-motion` muestra todas las líneas de golpe, sin cursor. La
terminal de práctica mide 17,1 px a 1366×768: por encima del piso de 12 px y por
debajo de los 21 px de la terminal de concepto, porque aquí manda la longitud de
los comandos y cada fila debe seguir siendo copiable.

**Costo.** El bloque no se mete en los 15 minutos. Si hay tiempo se hace; si no,
`C` salta a CloudPanel y la práctica queda en el deck para repetirla. La IP de
ejemplo se unifica en `203.0.113.10` (rango de documentación) para que los
comandos de las láminas 19, 21, 22, 23, 24 y 25 sean consistentes.

## 2026-12-08 — Deck 001 v2.0.0: comparar infraestructura, no instalar

**Contexto.** El deck anterior era un speedrun de instalación: dominio, DNS,
SSH, firewall, CloudPanel y WordPress. La audiencia no necesita otra instalación
guiada; necesita entender por qué el hosting barato deja de serlo y cómo se
compara un VPS con un compartido.

**Decisión.** Se reescribe el deck completo, sin crear uno nuevo:

- 20 láminas y 1200 s. Apertura, mercado, comparación, Vultr y cierre.
- Se retiran CloudPanel, WordPress y los comandos como contenido. El hardening
  vive aparte, en `vps-security-hardening-baseline.md`.
- Precios verificados de diciembre de 2026 para Vultr, DigitalOcean y Hetzner.
- Hetzner ya no tiene Cost-Optimized para nuevos despliegues en EE. UU.; se
  muestran CPX11, CPX21 y CPX31 con IPv4 incluida y conversión €1 ≈ $1,08.
- Vultr es recomendación editorial por cobertura, IPs y facturación. No hay
  afiliación que cambie el orden; los referidos se explican y no se suman.
- Se retiran los plazos no verificados de HostGator IA/Web, DreamHost y GoDaddy:
  se escriben «mensual», «según plazo» y «al renovar».
- El TCO es una tabla neutra, sin medallas.

**Marca.** El cian sigue siendo el único acento de interfaz. Los colores de
proveedor identifican marcas en el nombre, el monograma y el borde; para texto
pequeño se usa una tinta `-ink` medida por tema. Se separó el isotipo de Hetzner
(`hetzner-mark.svg`) del wordmark para que no domine tarjetas ni tablas.

**Animaciones rescatadas.** Se recuperó la lógica de la ruta y se mejoró:

- **Lámina 14:** ruta Miami → Santo Domingo dibujada en SVG, con un punto que
  recorre el arco. Reemplaza la ruta de nueve paradas del speedrun y explica la
  latencia sin prometer milisegundos.
- **Lámina 09:** los vecinos del compartido se encienden en onda; el VPS queda
  entero. Una sola animación con delays negativos, no dos bucles.
- **Lámina 08:** los LED del servidor parpadean desfasados para leerse como
  «encendido 24/7», no como tres luces sincronizadas.
- **Láminas 07, 16 y 18:** las barras crecen al entrar, con retardo escalonado.
  Es entrada, no bucle.
- `prefers-reduced-motion` deja la ruta completa, los LED fijos y las barras en
  su valor final.

**Documentación.** Se actualizaron `FUENTES.md`, `guion.md`, `paleta.md`,
`design-system.md`, `composicion.md`, `qa.md`, `deck-spec.md`, el índice y la
miniatura. La miniatura es la portada real: fondo plano, wordmark, dos líneas y
meta.

## 2026-12-07 — Se adopta la estructura de Racionalítico, no su piel

**Contexto.** El deck 001 funcionaba, pero se leía como una plantilla: láminas
de solo texto, tarjetas genéricas y diagramas que no se movían. La referencia
de Racionalítico usa una puesta en escena muy clara: una idea por lámina, un
gráfico que la explica y el texto justo.

**Decisión.** Se replica la **estructura y la mecánica**, no el diseño literal:

- `.stage` centrado por defecto; `.stage--data` a la izquierda cuando hay una
  lista, una terminal o una tabla que leer.
- Escala tipográfica única: titular `clamp(1.75rem, 3.1vw, 2.65rem)`, bajada
  `clamp(0.95rem, 1.25vw, 1.08rem)`, pie 0.76 rem.
- Escala de aire de seis pasos (`--space-1` a `--space-6`) y un
  `--graphic-gap` para separar titular y gráfico.
- Un gráfico por idea: cronómetro, ramas, ruta, dominio, DNS, interruptores,
  servidor, edificios, barras, tarjetas de firewall, llaves, terminal, waffle,
  flujo de correo y rutina.
- Cero láminas de solo texto después de la portada.

**Límite.** La inspiración es estructural. No se copian decks, datos, rojo,
miniaturas ni copy de Racionalítico. El repositorio fuente es solo lectura.

## 2026-12-07 — El shell se queda, pero el contenido manda

**Decisión.** Se conserva el chrome auto-ocultable del deck:

- `.chrome` invisible por defecto; `body.show-ui .chrome` lo muestra.
- Se revela con mouse o tap; navegar con teclado o swipe no lo muestra.
- Topbar y bottombar a 24/48; barra de progreso de 3 px; dots de 5 px.
- Modal de atajos, blackout, pantalla completa y tema con `T`.

**Motivo.** El chrome fuera del marco es lo que hace que la lámina mande. Una
versión a medias deja controles permanentes compitiendo con el contenido.

## 2026-12-07 — Portada limpia y sin animación

**Decisión.** La portada es solo la promesa, en tres líneas:

```html
<h1 class="hero">Crea tu propio<br />hosting VPS<span class="accent">en 10 minutos</span></h1>
```

Sin herramientas, sin subtítulo, sin ayuda y **sin `anim`**: la portada ya está
puesta cuando se abre la lámina. El título baja de escala respecto al rediseño
anterior para que no grite.

**Motivo.** Los controles viven en el chrome. La portada solo promete. Una
entrada animada en la primera lámina retrasa la única frase que el público
necesita leer.

## 2026-12-07 — Cronómetro de 20:00, no de 10:00

**Problema.** La lámina 02 usaba un cronómetro de 10:00, pero el live completo
dura más: el speedrun de configuración cabe en 10 minutos y la instalación de
CloudPanel corre aparte.

**Decisión.** El cronómetro marca **20:00** y se etiqueta «el live completo».
Va a la derecha; a la izquierda queda el texto «Lo que se te va es el tiempo, no
el control». El pie aclara que el speedrun cabe en 10 minutos y que CloudPanel
no cuenta en ese reloj.

**Motivo.** El reloj tiene que decir la verdad del formato, no solo la promesa
del titular. La promesa de 10 minutos se mantiene donde corresponde: el
speedrun.

## 2026-12-07 — La ruta tiene marcador y paradas

**Problema.** La ruta se dibujaba con `stroke-dashoffset`, pero no se veía un
objeto recorriéndola. En vivo era difícil seguir dónde iba la explicación.

**Decisión.** La lámina 04 usa un marcador circular que avanza por el `path` y
se detiene en cada una de las ocho paradas:

- Recorrido completo de unos 8 s, con pausa visual en cada parada.
- Las paradas visitadas conservan un anillo cian; la actual se marca con `.on`.
- El marcador lleva borde del color del fondo para verse dentro de la parada.
- Al salir de la lámina se cancela el `requestAnimationFrame`.
- Con movimiento reducido se pinta la ruta completa y las ocho paradas.

**Motivo.** El marcador da tiempo a explicar cada parada. Una línea que se
dibuja sola no se puede narrar.

## 2026-12-07 — Composición lámina por lámina

Se aplicó el feedback visual con estas reglas:

- **01:** portada centrada, sin animación, título menor.
- **02:** cronómetro 20:00 a la derecha; texto a la izquierda.
- **03:** centrado; el mapa de ramas baja de tamaño para dejar aire.
- **04:** ruta serpenteante con marcador; lista de apoyo.
- **05:** centrado; nombre y extensión separados por una línea perpendicular.
- **06:** centrado con márgenes; flujo DNS y riel de paquete.
- **07:** logo de Cloudflare grande; interruptores pequeños; el tercero se
  llama **Cloudflare Routing**, no «correo».
- **08:** VPS básico de 1 GB/1 core con etiqueta `IP:` y SVG de torre.
- **09:** centrado; edificios compartido y VPS.
- **10:** Hetzner en rojo de marca con corona; DigitalOcean y Vultr a $6.
- **11:** precios pegados a las barras; fuente y advertencia al pie.
- **12:** cuadrícula 2×2 y copys de una línea.
- **13:** puertos 80, 443 y 22 claros; tarjeta roja de «cerrado».
- **14:** llaves SSH rehechas: privada local, pública en el servidor.
- **15:** requisitos de CloudPanel + terminal de apoyo, con título largo.
- **16:** waffle + datos de open source y PHP.
- **17:** correo rehecho: flujo sitio → DNS/MX → correo, y dos columnas.
- **18:** mantenimiento en orden 5/15/25 + KPIs.
- **19:** barras con cortes anuales, más aire y fuente despegada al pie.

## 2026-12-07 — Dos escalones de precio, dichos sin trampa

**Problema.** La lámina de VPS mostraba un plan de 2 GB y la de proveedores
también. Era honesto para CloudPanel, pero hacía que «probar un VPS» costara el
doble de lo que la persona va a pagar por el plan de entrada.

**Decisión.** El deck separa dos conversaciones:

- **Láminas 08, 10 y 11:** plan de entrada de ~$6 (1 vCPU/1 GB/25 GB), más
  Hetzner CX23 a €5,99 con 4 GB. Sirve para explicar qué es un VPS y comparar
  RAM por precio.
- **Lámina 19:** planes de **2 GB**, el mínimo de CloudPanel, para el TCO a
  cinco años.

El pie de las láminas 08, 10 y 11 avisa de que CloudPanel pide 2 GB y que hay
que subir un escalón. La lámina 10 no muestra letra menuda: el aviso va al pie,
a 0.76 rem (12.16 px), por encima del piso.

**Motivo.** Mostrar solo el plan caro espanta; mostrar solo el barato manda a
comprar una máquina que no instala el panel. Se muestran los dos, con el aviso
en el mismo plano.

## 2026-12-07 — Vultr sube a $6 en el plan de entrada

**Problema.** `FUENTES.md` tenía Vultr 1 GB a $5, pero la página de precios de
diciembre de 2026 anuncia Cloud Compute «Starting at $6/month» con NVMe. El
plan Regular de $5 sigue existiendo, pero no es el que se muestra.

**Decisión.** La lámina 11 y la 10 muestran **Vultr 1 GB a $6**. La ficha de
fuentes lo explica y conserva la nota del plan Regular de $5 como generación
anterior.

**Motivo.** Un deck no puede mezclar el precio de una generación con las specs
de otra. Si el plan que se recomienda es NVMe, se usa su precio.

## 2026-12-07 — Hetzner en rojo, pero con contraste AA

**Problema.** La tarjeta de Hetzner necesitaba distinguirse. El rojo de marca
`#D50C2D` sobre `#0B0F11` da **3.59:1**: sirve para texto grande, no para el
nombre ni la etiqueta del proveedor, que son texto pequeño.

**Decisión.** En oscuro, `--hetzner` sube a **`#FF5A6E`** (6.36:1 sobre el
fondo; 5.76:1 sobre `--surface`). En claro se queda **`#C8102E`** (5.46:1).

- El rojo de Hetzner solo se usa en su tarjeta: wordmark, corona, etiqueta y
  precio.
- DigitalOcean y Vultr van en neutro; sus etiquetas también.
- `--danger` (`#FF5A5F` oscuro / `#B42318` claro) es otra cosa: bloqueo,
  negación, firewall. No se intercambian.

**Motivo.** La marca del proveedor puede tener su color; la interfaz no. El
contraste se mide, no se estima.

## 2026-12-07 — CloudPanel: requisitos exactos

**Decisión.** La lámina 22 usa los requisitos oficiales, no un resumen vago:

- **Debian 12–13 o Ubuntu 22–26.**
- **2 GB de RAM mínimo**; con 1 GB el instalador se queda sin aire.
- **10 GB mínimo, 20 GB recomendado.** El mínimo oficial es 10 GB; 20 GB es el
  consejo para el panel, la base y el primer sitio.
- **MariaDB 11.4** al instalar, con `DB_ENGINE=MARIADB_11.4`. Es una opción
  documentada del instalador para Ubuntu 24.04.

La terminal va como apoyo, con el instalador oficial:

```bash
curl -sS https://installer.cloudpanel.io/ce/v2/install.sh -o install.sh
sudo DB_ENGINE=MARIADB_11.4 bash install.sh
```

**Motivo.** El comando de una línea `curl | sudo bash` era cómodo y peligroso.
El proyecto usa MariaDB para no atarse a la licencia de MySQL y para que la base
del sitio sea la misma que se documenta en el resto del curso.

## 2026-12-07 — WordPress: 38 %, 57 %, GPL y PHP

**Problema.** El deck anterior decía 43 %. La cifra no coincidía con la medición
de W3Techs de diciembre de 2026.

**Decisión.** Se usa **38 % de todos los sitios** y **57 % de los que usan un
gestor de contenido**. El waffle enciende 38 de 100 celdas. Al lado se añaden
cuatro hechos: **open source (GPL)**, **PHP 8.3**, **57 % de los CMS** y
**alcance mundial**.

**Motivo.** Un dato grande sin fuente envejece mal. Los hechos de contexto
evitan que la lámina sea solo una cifra.

## 2026-12-07 — El correo se explica con un flujo, no con islas

**Problema.** La metáfora de islas y un sobre flotando era bonita, pero en móvil
se apilaba y perdía la relación sitio → DNS → correo.

**Decisión.** La lámina 17 usa tres nodos en horizontal (**Tu sitio → DNS/MX →
Tu correo**) y dos columnas de decisión: **Sí, separar el correo** y **No,
montar el buzón en el VPS**. En móvil, los tres nodos se conservan en
horizontal con iconos y texto de 12 px; las columnas se apilan.

**Motivo.** El flujo dice la relación; las columnas dicen la decisión. La
metáfora no puede costar la legibilidad.

## 2026-12-07 — Mantenimiento en orden

**Decisión.** La lámina 18 cuenta la rutina en el orden en que se hace: **día 5
actualizar, día 15 mirar, día 25 respaldar**. Debajo, tres KPIs: 3 veces al mes,
15 minutos, 0 jefes.

**Motivo.** Una lista de tareas sin orden no es una rutina. El KPI de «0 jefes»
cierra la idea con humor, sin restarle seriedad al respaldo.

## 2026-12-07 — Costos a cinco años, con cortes anuales

**Decisión.** La lámina 19 compara **60 meses al precio de renovación** y usa
planes de **2 GB**:

| Proveedor | TCO |
|---|---|
| Hetzner CX23 | $390 |
| Bluehost | $599 |
| Vultr 2 GB | $600 |
| GoDaddy | $719 |
| DigitalOcean 2 GB | $720 |
| Hostinger | $779 |
| SiteGround | $1.079 |

Las barras llevan cortes de año 1 a año 5. El pie va despegado, con la cuenta
de 60 meses y la aclaración de que el VPS no incluye correo, respaldos ni
soporte.

**Motivo.** El precio de bienvenida es un anzuelo. A cinco años, Hetzner es el
más barato; Vultr y DigitalOcean quedan a la par del compartido. Los cortes
anuales dejan ver que la diferencia se acumula, no que aparece de golpe.

## 2026-12-07 — Responsive: cambiar la forma, no la letra

**Problema.** A 390 px, la terminal, el firewall, los proveedores y el correo se
apretaban o bajaban de 12 px.

**Decisión.**

- La terminal conserva scroll horizontal propio; el `body` no desborda.
- El firewall pasa a dos tarjetas apiladas con puertos en dos columnas.
- Los proveedores se apilan: nombre, etiqueta, specs y precio.
- El waffle baja a 10×10 con celdas de 12 px; los hechos quedan en dos
  columnas.
- El correo conserva los tres nodos en horizontal; las columnas se apilan.
- El hint y el botón de atajos se ocultan.
- Las barras de costos pasan a nombre/valor arriba y barra abajo.

**Motivo.** El piso de 12 px no se negocia. Si no cabe, se cambia la forma, no
el tamaño de la letra.

## 2026-12-07 — QA con Chromium headless, no con Playwright

**Problema.** El documento de QA citaba un script de Playwright que ya no está
instalado en la máquina. El deck se abría a mano, sin repetibilidad.

**Decisión.** El QA se hace con **Chromium 148 headless** y capturas:

```bash
chromium --headless --no-sandbox --disable-gpu --hide-scrollbars \
  --force-prefers-reduced-motion --window-size=1366,768 \
  --virtual-time-budget=3500 \
  --screenshot=slide-01.png \
  "file:///home/daury/projects/vibloner-lives/decks/001-vps-wordpress/index.html?slide=1&theme=light"
```

`?slide=N` y `?theme=light|dark` son ayudas de QA; no son parte de la
navegación normal. La navegación real sigue siendo teclado, dots y swipe. Al
recargar sin parámetros, el deck vuelve a la portada.

**Límite del headless.** Chromium no baja de 500 px de viewport con
`--window-size`, aunque la captura salga a 390. El layout se calcula a 500 y se
recorta el borde derecho. Para validar 390 de verdad se usa CDP
(`Emulation.setDeviceMetricsOverride`) con un script de Node; el deck se
recorre igual, pero el ancho real es 390. Ese resultado es el que se registra.

**Motivo.** Chromium ya está en la máquina y no añade dependencias. Las capturas
permiten revisar las 20 láminas en los tres anchos y en los dos temas sin abrir
un servidor. El viewport real evita dar por bueno un móvil que nunca se midió.

## 2026-12-07 — Miniatura alineada con la portada

**Problema.** La miniatura mostraba «Hosting» con mayúscula y un lenguaje visual
que ya no coincidía con la portada nueva. Además, la tarjeta destacada del
índice recorta la imagen a una franja ancha (16:9 → ~3:1): el pie y la ruta de
la miniatura quedaban cortados, y a 390 px el wordmark chocaba con el número
«01» y con «Disponible».

**Decisión.** Se rehace la miniatura 1200×675 con una composición **crop-safe**:

- Wordmark de vibloner arriba y centrado.
- Título de la portada en el centro, en tres líneas.
- Ruta cian como firma, al pie.
- Sin pie «01 — VPS + WORDPRESS»: la tarjeta ya da número, estado y título, y a
  390 px ese texto quedaba por debajo del piso y se encimaba con la etiqueta.
- El PNG se genera desde el SVG con `rsvg-convert`, no con un editor.

Así, el recorte ancho de la tarjeta deja solo el título (limpio, centrado) y en
móvil se ve la pieza completa sin colisiones. El wordmark también se incrusta
en el SVG para que `rsvg-convert` lo renderice sin depender de un asset
externo.

**Motivo.** El índice no puede prometer algo distinto de lo que hay al entrar.
La miniatura y la portada comparten título, marca y acento, y el mismo archivo
sirve para la tarjeta y para `og:image` sin verse roto en ningún ancho.

## Estado

**Cerrado.**

- 20 láminas con contenido, gráficos y fuentes.
- Composición basada en Racionalítico, con escala tipográfica moderada y stage
  centrado/datos a la izquierda.
- 56 iconos Lucide en un sprite inline; logos de proveedor donde aportan.
- Hetzner en rojo de marca con contraste AA; DigitalOcean y Vultr en neutro.
- QA con Chromium headless en 1366×768 y 1920×1080, y con CDP a 390×844 real,
  claro y oscuro. Índice revisado a 390, 1366 y 1920.
- Recarga sin parámetros en la portada; ruta con marcador; pausa con `A`;
  movimiento reducido completo.
- Miniatura nueva en `assets/thumbs/001-vps-wordpress.png`, con composición
  crop-safe para la tarjeta y `og:image`.
- Índice, JSON-LD y metadatos con el título y la descripción unificados.
- `FUENTES.md` con los dos escalones de precio, requisitos, cuotas y fechas.

**Pendiente para el próximo live.**

- Reverificar precios y disponibilidad de Hetzner CX23.
- Confirmar el tipo de cambio euro/dólar usado en el TCO.
- Revisar la cuota de WordPress en W3Techs.
- Grabar las variantes de Hetzner y Vultr.
- Decidir si el deck se traduce o se duplica para otro idioma.

## 2026-12-08 — Fase 0: el tooling vuelve a la skill

**Problema.** `AGENTS.md` y la skill decían “no hay build”, pero el proyecto ya
tenía `package.json`, `deck.json` y scripts. El tooling vivía en `scripts/`, fuera
de la skill, y `build-deck` solo sabía construir el 001. El guion hardcodeaba
“live 001”, el orden y el público.

**Decisión.**

- Los scripts se mueven a
  `.opencode/skills/vibloner-presentaciones/scripts/`, con `lib/util.mjs`,
  `lib/decks.mjs`, `lib/spec.mjs`, `lib/shell.mjs` y `lib/renderers.mjs`.
- `build-deck` y `check-deck` resuelven el deck por número, slug o ruta.
- El guion se genera desde el `spec`: título, orden, público y duración.
- La validación se separa en `spec.mjs` y el chequeo del HTML en
  `check-deck.mjs`.
- Se añade `legibility-audit.mjs` adaptado al chrome y a las clases de vibloner.

**Motivo.** Una skill que documenta un pipeline que no controla se desincroniza
en la segunda edición. El número o el slug son la interfaz; la carpeta es un
detalle.

## 2026-12-08 — Fase 1: el sistema se documenta

**Decisión.** Se añaden `design-system.md`, `legibilidad.md`, `deck-spec.md` y
`titles.md`, y se crean `docs/estructura.md`, `docs/ciclo-de-vida.md`,
`docs/titulos.md` y `docs/publicacion.md`.

Reglas nuevas que quedan escritas:

- El piso de 12 px se audita con `legibility:audit --include-svg --strict`.
- El margen vertical es simétrico: `clamp(64px, 8vh, 96px)`.
- El titular no cierra con punto; la regla se aplica a láminas nuevas y se
  migra el 001 en la Fase 3.
- La promesa canónica es **20 minutos**; el speedrun de 10 es formato interno.
- `docs/paleta.md` se alinea con los tokens reales del shell (`--border`, no
  `--line`; no existe `--hero`).

**Deuda declarada.** Las medallas oro/plata/bronce de la lámina de costos, el
1 GB frente a los 2 GB de CloudPanel, el titular opinativo de CloudPanel y el
punto final de los títulos se corrigen en la Fase 3, no se maquillan en la
documentación.

**Estado.** Fase 0 y Fase 1 cerradas. `deck:check` sin hallazgos y
`legibility:audit` en 0 a 1366×768.


## 2026-12-08 — Precios de VPS de diciembre de 2026 y tabla neutral

**Problema.** El deck seguía contando que Hetzner daba 4 GB por €5,99 y que era
el más barato. En diciembre de 2026 los planes Cost-Optimized (CX/CAX) no están
disponibles para nuevos despliegues, Hetzner subió precios y la comparación
cambió. Mantener la narrativa anterior era afirmar algo falso.

**Decisión.**

- **Lámina 08:** ficha de 2 vCPU, 2 GB, 40 GB SSD y 1 TB. Es el mínimo cómodo
  para CloudPanel, no un plan de entrada de 1 GB.
- **Lámina 10:** mismo plan de 2 GB en EE. UU. Vultr `vhf-1c-2gb` $12,
  DigitalOcean Basic 2 GB $12 y Hetzner CPX11 €17,99 (~$19,50). Hetzner
  conserva su rojo de marca; los otros dos van en neutro.
- **Lámina 11:** barras de precio mensual. Vultr y DigitalOcean a $12; Hetzner
  a ~$19,50. Las dos opciones más baratas van en cian.
- **Lámina 19:** TCO a 60 meses de 2 GB y 4 GB. Vultr y DigitalOcean $720 y
  $1.440; Hetzner CPX11 $1.170 y CPX21 $2.100. Se retiran las medallas
  oro/plata/bronce y la comparación con hosting compartido.
- `FUENTES.md` se reescribe con tablas por proveedor, regiones, referidos y
  supuestos. Tipo de cambio: €1 ≈ $1,08.
- La lámina de costos deja de usar los tokens `--gold`, `--silver` y
  `--bronze`; también se retiran del shell.
- El `costs` renderer pierde la columna de rango y la lógica de medallas. La
  tabla arranca en el nombre del servicio.

**Motivo.** La comparación tiene que ser al mismo plan y a la misma región. Si
Hetzner da más vCPU, se dice; si cuesta más, también. El precio no se maquilla
para defender una recomendación vieja. La transparencia editorial incluye
declarar que los referidos no se suman al precio.

**Estado.** Láminas 08, 10, 11 y 19 actualizadas. `deck:build`,
`deck:check --strict` y `legibility:audit --strict` pasan sin hallazgos.

## 2026-12-09 — Deck 001 v3.0.0: el live vuelve a ser el recorrido completo

**Contexto.** La v2.0.0 comparaba infraestructura, pero el live prometido era
otro: crear un hosting VPS en 15 minutos. La audiencia pidió ver el flujo real
—dominio, llave, VPS, firewall, CloudPanel, WordPress y correo— y comparar el
costo contra el compartido sin quedarse en la teoría. La versión anterior se
percibía como «AI slop»: textos pequeños, láminas de tarjetas, mucha etiqueta y
poco recorrido.

**Decisión.** Se reescribe el deck completo en la misma carpeta:

- **20 láminas y 900 s exactos.** Apertura (01–03), el mercado (04–10), la ruta
  técnica (11–17) y el precio real (18–20).
- La apertura abandona la estructura genérica de «método» y entra directo con
  la portada, la tesis de la renovación y la ruta de ocho etapas.
- **La ruta es el mapa del live:** Dominio, DNS, Llave SSH, VPS, Firewall,
  Panel, WordPress, Correo. El orden visible es el orden de instalación.
- **El flujo técnico es real:** dominio → llave SSH → VPS → usuario con sudo y
  SSH endurecido → firewall → CloudPanel como root → WordPress base → correo.
- Se muestran comandos, no se ejecutan en vivo. El detalle operativo vive en la
  voz y en el guion.
- **CloudPanel es pieza central:** requisitos, instalación y panel en
  `https://IP:8443`. No es una mención al pasar.
- **WordPress queda listo en los tres VPS:** Vultr, DigitalOcean y Hetzner.
- **El compartido se compara con renovación, no con promo:** HostGator,
  Hostinger, SiteGround, Bluehost, DreamHost y GoDaddy.
- **La trampa de la promo** separa $2,99 de $12,79, muestra el salto de 4,3× y
  compara el año 2 con un VPS de 1 GB y otro de 2 GB.
- **El TCO** usa la renovación mensual × 60 y dibuja la promo como barra tenue
  del primer año. Nunca calcula el total con la promo.
- **El VPS básico recomendado es 1 vCPU y 2 GB**, el mínimo cómodo de
  CloudPanel. En la lámina 07 las especificaciones van antes que el servidor.

**Voz y composición.**

- Portada en dos líneas, sin bajada ni meta: «Crear tu propio hosting VPS» /
  «en solo 15 minutos».
- Titulares llanos, sin dos puntos, sin doble pregunta y sin jerga.
- Una idea por lámina; el detalle va al guion.
- Se eliminan las notas `.note`, las leyendas duplicadas y los recuadros con
  borde superior de color. La fuente queda solo en `.source-line`.
- El cian sigue siendo el acento de interfaz; los colores de proveedor
  identifican marcas y usan tinta `-ink` por tema.
- El cierre recupera el wordmark pequeño centrado y «Aprende construyendo.»,
  con logo blanco en oscuro y logo a color en claro.

**Animaciones.**

- Ruta de ocho etapas: trazo dibujado y marcador que la recorre (8.2 s).
- Llave SSH que viaja de la máquina al VPS (3.6 s).
- LED del servidor desfasados; sitios del compartido que laten; escaneo del
  firewall; pulso de cobertura; barras de promo y TCO que crecen.
- Una animación por lámina. `A` pausa; `prefers-reduced-motion` deja el estado
  final. Las capturas usan `--force-prefers-reduced-motion`.

**Herramientas.**

- `renderers.mjs` queda con los 20 tipos reales; se retiran los tipos de legado
  (`watch`, `branches`, `domain`, `dns`, `cloudflare`, `mail`, `maintenance`,
  `ram`, `tiers`, `spotlight`, `cards`).
- `spec.mjs` valida `sshuser` y el catálogo nuevo.
- `composeDeck` reescribe también `og:image:alt`, `twitter:image:alt` y el
  JSON-LD; el shell usa `timeRequired` y ya no arrastra el título viejo.
- `deck-spec.md` documenta los 20 tipos y sus campos reales; `composicion.md`,
  `chart-library.md`, `legibilidad.md` y `design-system.md` se alinean con la
  v3.0.0.

**Precios usados.**

- Compartidos: HostGator Hatchling $12,79 (promo $2,99); Hostinger Launch
  $10,99 (promo $1,99); SiteGround StartUp $17,99 (promo $2,99); Bluehost
  Inicial $9,99; DreamHost $7,99; GoDaddy ~$16,99 al renovar.
- VPS 2 GB: Vultr $12, DigitalOcean $12, Hetzner CPX11 €17,99 (~$19,50).
- TCO 60 meses: Vultr $720, HostGator $767,40, Hostinger $659,40, SiteGround
  $1.079,40, Bluehost $599,40.

**Estado.** `deck:build`, `deck:check --strict` y `legibility:audit
--include-svg --strict` pasan sin hallazgos. La batería completa de 80 capturas
(20 láminas × 1366/1920 × dark/light) y la tarjeta del índice a 1366 y 1920
quedaron revisadas el mismo 9 de diciembre. La miniatura coincide con la
portada. El deck es 16:9; el índice es la superficie que se valida también a
390×844.

## 2026-12-09 — Deck 001 v4.0.0: pulido visual y los conceptos que faltaban

**Contexto.** La v3.0.0 ya contaba el recorrido, pero en la revisión visual
quedaron cosas sin resolver: el chrome no tenía el peso del deck de referencia,
varios titulares y párrafos estaban descentrados, la ruta se veía como un trazo
que tapaba iconos, la lámina de cobertura usaba un globo con etiquetas juntas y
el TCO comparaba planes de entrada en vez de la gama media. Faltaban, además,
tres conceptos básicos: dominio, hosting y DNS.

**Decisión.** Se mantiene la carpeta y se sube a **23 láminas / 900 s**:

- **04 Dominio, 05 Hosting y 06 DNS** entran después de la ruta. Cada una tiene
  su propio tipo (`domain`, `hosting`, `dns`), copy centrado y una sola idea.
  La apertura 01–03 no se toca.
- **El puerto SSH del live es 2026** y la IP de ejemplo es `MY-IP-SERVER`; la IP
  `203.0.113.10` sigue siendo la de documentación. Se actualizan 17, 18,
  `FUENTES.md`, el guion y el modal.
- **El TCO usa siete filas:** Vultr, DigitalOcean y Hetzner, más Bluehost
  Business, HostGator Baby, Hostinger Grow y SiteGround GrowBig. La renovación
  es la base; la promo queda como barra tenue. Los VPS llevan color de marca y
  los compartidos gris.
- **Chrome:** logo a 26 px, botones INICIO / TEMA / ATAJOS en píldora con borde
  y fondo, dots de 5 px con el activo de 16 px, como el deck de referencia.
- **Movimiento:** la ruta ya no dibuja trazo ni marcador; los ocho puntos crecen
  en orden. Los montos de 08 y 09 suben con count-up. La terminal de 10 muestra
  `uptime` y un cursor que parpadea. Todo respeta `prefers-reduced-motion`.
- **Cobertura** pasa de globo a mapa mundi con tres pines y líneas punteadas;
  en claro el mapa baja a opacidad 0.24 y en oscuro se invierte con 0.42.
- **Bluehost** se actualiza con los precios de 12 meses aportados por el autor:
  Starter $4,99 / $13,79; Business $7,99 / $18,29; eCommerce $15,99 / $27,49.

**Motivo.** El live promete un recorrido y la v3 saltaba de la ruta a «qué
compras» sin explicar qué es un dominio, dónde vive la web ni qué hace el DNS.
Esos tres conceptos son la base para que el resto se entienda. El TCO, además,
tiene que comparar la misma gama de producto: el plan más barato de un
compartido no representa lo que un VPS de 2 GB entrega.

**Estado.** 23 láminas, 900 s exactos, `deck:build` y `deck:check --strict` sin
hallazgos. `legibility:audit --include-svg --strict` en 0. Se revisaron 92
capturas (23 × 1366/1920 × dark/light) y la tarjeta del índice. La miniatura se
regenera si cambia la portada. El precio y la disponibilidad se reverifican
antes de emitir.


## 2026-12-09 — Deck 001 v5.0.0: la ronda de claridad

**Contexto.** La v4.0.0 ya tenía los conceptos, pero la revisión de copy pidió
quitar notas pequeñas, separar el correo del VPS, comparar el plan intermedio y
explicar el reparto de servicios. También había que evitar afirmaciones legales
del tipo «miente» y hacer que la ruta se entendiera como un recorrido, no como
un trazo que aparece de golpe.

**Decisión.** Se sube a **24 láminas / 900 s** y versión **5.0.0**:

- **04 Dominio:** nombre y extensión van en cajas separadas con etiqueta
  «NOMBRE» / «EXTENSIÓN». El ejemplo único es `tusitioweb.com`.
- **05 Hosting:** archivos y base de datos quedan dentro de la caja; el correo
  se dibuja fuera, en rojo de aviso, con texto «No incluido en un VPS», línea de
  corte con topes perpendiculares y conector punteado.
- **06 DNS:** se añade una fila de ejemplo de registro A (`tusitioweb.com →
  203.0.113.10`, TTL Auto) para que la explicación no quede solo en abstracto.
- **08 Renovaciones:** el titular pasa a «La renovación es lo que cuenta»; no se
  dice que el proveedor mienta. Las barras se calculan con el costo de 12 meses
  y muestran el monto anual debajo.
- **09 Descuento:** se usa Hostinger **Grow**, el plan intermedio, no el básico:
  promo $2,79, renovación $16,99, salto 6,1×, año 2 $203,88. El compartido va en
  `--warn-ink` (rojo suave) y el VPS en `--brand-vultr-ink` (azul de marca). Más
  aire entre bloques y barras.
- **13 Cobertura:** titular llano «Si tu servidor está cerca, tu web funciona
  mejor», píldora «Cobertura de Vultr» con logo y un párrafo que pide medir el
  ping antes de comprar.
- **14 Puerto 25:** se elimina el lock decorativo y la nota al pie; el 25 va en
  rojo, «Bloqueado por defecto» en píldora y el aviso de proveedores se integra
  en la bajada.
- **17 y 18:** el conjunto de usuario/SSH se alinea con la ventana; el aviso del
  puerto 25 del firewall queda dentro de la bajada, sin nota suelta.
- **19 CloudPanel:** se retiran los chips «Gratis / Ligero / Root»; la lámina
  respira y deja que la instalación y el panel sean los protagonistas.
- **20 WordPress:** la lámina deja de ser un navegador genérico y muestra el
  peso real: anillo 38,2 % de todos los sitios y barra 57,4 % de los sitios con
  gestor conocido (W3Techs, 9 dic 2026), más tres razones y el stack.
- **21 TCO:** titular «Hosting VPS versus Hosting compartido, ¿cuál es mejor?»
  y se quita la leyenda de VPS / Compartido / Promo.
- **22 Veredicto:** se añade «Sin correo incluido» como desventaja con icono y
  tinta de aviso, y una franja que explica que montar correo en el VPS no es
  recomendable.
- **23 Divide y vencerás:** nueva lámina `split` con cuatro carriles —VPS, DNS,
  correo y herramientas (Uptime Kuma, Listmonk, n8n, Chatwoot)— y un riel que
  recorre el reparto. El cierre pasa a 24 con la tecla `n`.
- **Fondo:** vuelve el degradado radial lento (`bgDrift`, 38 s) a sangre
  completa; `body.paused` lo detiene junto con el resto de animaciones.

**Motivo.** El espectador no necesita una nota al pie para entender una idea; la
idea tiene que estar en la lámina. El correo es el mejor ejemplo: si se dibuja
dentro de la caja, parece incluido. El plan intermedio evita una comparación
injusta contra el plan más barato. Y el reparto de servicios cierra la promesa:
el VPS se queda con la web, no con todo.

**Estado.** 24 láminas, 900 s exactos, `deck:build` y `deck:check --strict` sin
hallazgos. `legibility:audit --include-svg --strict` en 0 a 1366×768. La bola de
la ruta se verificó con tiempo real: recorre el trazo, enciende cada nodo y
parpadea al llegar; los nodos ya visitados quedan encendidos. Capturas en
1366×768 y 1920×1080, dark y light. La miniatura se regenera si cambia la
portada.

## 2026-12-09 — Deck 001 v6.0.0: cobertura multiproveedor y veredicto temprano

**Contexto.** La revisión del live pidió tres cosas de fondo: que la lámina de
cobertura mostrara más regiones relevantes para Latinoamérica y los puntos de
DigitalOcean y Hetzner; que el puerto 25 se explicara con más detalle; y que el
veredicto llegara antes de la ruta técnica, para que la decisión no apareciera
al final. También se corrigió la ficha de Hostinger: faltaba el precio regular y
el plazo de 48 meses de la renovación.

**Decisión.** Se sube a **v6.0.0** porque cambia el orden de las láminas:

- **13 Cobertura:** el mapa deja de ser «Cobertura de Vultr» y pasa a mostrar
  tres proveedores. Vultr en cian (Miami, Atlanta, Ciudad de México, São Paulo,
  Santiago, Madrid, Europa, Asia y Oceanía), DigitalOcean en anillo azul (Nueva
  York, Atlanta, Toronto, San Francisco, Ámsterdam) y Hetzner en cuadrado rojo
  (Ashburn y Hillsboro). Las posiciones se calculan con proyección
  equirectangular sobre el SVG de 950 × 620; antes estaban a ojo y Santo Domingo
  caía sobre Colombia. La píldora «Cobertura de Vultr» desaparece; en su lugar
  hay una leyenda de logos al pie del mapa. La copy de la derecha explica que
  Vultr es el único con región en América Latina y que la latencia se mide.
- **14 Correo:** el titular pasa a «El puerto 25 viene cerrado» y la bajada
  explica qué es el puerto, por qué se cierra y qué pide el proveedor. Los pasos
  concretan ticket, autenticación y volumen.
- **16 Veredicto:** la lámina se mueve desde el puesto 22 al 16, justo después de
  la escalera de facturación y antes de la ruta técnica. La secuencia queda:
  mercado y proveedores → decisión → construcción → costo a cinco años →
  reparto de servicios → cierre. Las teclas se reasignan en orden.
- **02, 08 y 22:** la fuente de Hostinger aclara que Grow usa la renovación de
  48 meses ($16,99) y que el precio regular es $18,99. La ficha de FUENTES añade
  la columna regular y los pagos por adelantado ($95,52, $133,92 y $383,52).

**Motivo.** Un latinoamericano necesita ver México, Brasil, Chile o Madrid en el
mapa, no solo Miami y Atlanta. Y el veredicto funciona mejor como bisagra: ya
viste el mercado y los proveedores, decides, y después aprendes a montarlo. El
costo a cinco años queda al final como refuerzo, no como sorpresa.

**Estado.** 24 láminas, 900 s, `deck:build`, `deck:check --strict` y
`legibility:audit --include-svg --strict` sin hallazgos. Capturas en 1366×768 y
1920×1080, dark y light. La miniatura no cambia porque la portada sigue igual.

## 2026-12-09 — Deck 001 v7.0.0: mapa corregido y el intercambio honesto

**Contexto.** Las capturas del live mostraron que varios pines del mapa caían
fuera de su país: la lámina 13 usaba una proyección equirectangular genérica
sobre el SVG, pero el mapa no está dibujado con esa proyección. Además, los
rótulos de ciudades y la leyenda de logos al pie ensuciaban el gráfico. En
paralelo, faltaba decir en voz alta que el hosting compartido no es el enemigo:
cada servicio tiene su público y la comodidad se paga.

**Decisión.** Se sube a **v7.0.0** porque cambia el mapa, añade una lámina y
mueve las teclas finales:

- **13 Cobertura:** se midieron los bbox reales de los países en el SVG y se
  ajustó una proyección afín (`x = 2,74223·lon + 451,757`;
  `y = −3,16025·lat + 338,810`), guardada en `copy.projection`. Los pines se
  recalculan con esa fórmula, no a ojo. Se eliminan los rótulos dentro del mapa
  y la leyenda de logos. La columna derecha pasa a tener tres piezas: el origen
  (Santo Domingo y las referencias del Caribe), el mini gráfico de barras
  «Regiones en América Latina» (Vultr 3, DigitalOcean 0, Hetzner 0) y la nota de
  latencia. El mapa gana ancho y el panel derecho explica sin competir.
- **23 No estoy en contra del compartido:** nueva lámina tipo `tradeoff` entre
  Costos y Divide y vencerás. Cuadrante de esfuerzo (x) y costo (y): compartido
  arriba a la izquierda, VPS abajo a la derecha, «Tú decides» en el centro. Tres
  puntos y una cita de cierre con carita. No introduce cifras nuevas; remite a
  las láminas 08, 09 y 22.
- **Teclas:** 23 = `k`, 24 = `v` (reparto) y 25 = `n` (cierre). El modal y los
  rangos se actualizan a 25 láminas.
- **Duraciones:** se recortan renovaciones, aritmética, veredicto, usuario,
  CloudPanel, costos y reparto para que la lámina nueva quepa sin pasar de
  900 s.
- **Aire a 1366:** el mapa y el cuadrante crecían solo por ancho y empujaban el
  contenido contra el topbar y la fuente. Ahora limitan su ancho por altura de
  viewport (`min(100%, calc((100vh - 440px) * ratio))`), sin tocar el tamaño de
  letra.

**Motivo.** Un mapa con puntos mal puestos no explica nada: el espectador
aprende a desconfiar del gráfico. La proyección calibrada y la ausencia de
rótulos devuelven el mapa a su función. La lámina nueva evita un falso
enfrentamiento: el compartido es cómodo y válido; el VPS es más barato a largo
plazo si estás dispuesto a aprender. Decirlo con honestidad cierra mejor que
una comparación triunfalista.

**Estado.** 25 láminas, 900 s, `deck:build` y `deck:check --strict` sin
hallazgos. `legibility:audit --include-svg --strict` en 0 a 1366×768. Capturas
de las láminas 13 y 23 en 1366×768 y 1920×1080, dark y light, sin desbordes ni
textos pequeños. La miniatura no cambia porque la portada sigue igual.

## 2026-12-09 — Deck 001 v9.0.0: el orden se simplifica y el precio se ordena

**Contexto.** La revisión final del live pidió menos ceremonia y más claridad:
la apertura debía llegar antes a la decisión, la comparación de precios tenía
que incluir VPS y ordenarse de menor a mayor, y varias láminas explicaban de más
o repetían una idea. La ronda anterior había dejado la lista de renovaciones sin
los VPS y el DNS como una cadena decorativa separada del ejemplo real.

**Decisión.** Se sube a **v9.0.0** con **24 láminas** y 900 s:

- **Orden:** apertura y decisión (01–05), conceptos (06–09), mercado (10–14),
  correo (15), ruta técnica (16–22), costo (23) y cierre (24). «Divide y
  vencerás» sube a la 04 y «No estoy en contra del compartido» a la 05: la
  arquitectura y el intercambio se entienden antes de comprar.
- **02 Tesis:** cuatro renovaciones anuales de mayor a menor —SiteGround,
  HostGator, Hostinger y Vultr— con la corona en el VPS.
- **05 Tradeoff:** se retira la cita de cierre y el cuadrante. Quedan dos
  tarjetas —«Cómodo pero caro» y «Trabajoso pero barato»— y una sola frase
  final en una línea, con «Tú decides» en acento.
- **07 DNS:** el flujo compacto `tusitioweb.com` → `DNS` → `203.0.113.10`
  vuelve a explicar la idea de un vistazo; debajo, la zona real con A, CNAME,
  MX y dos TXT (SPF y DMARC) desarrolla el detalle. La tabla no reemplaza a la
  definición: la complementa.
- **10 Renovaciones:** la lámina pasa a llamarse «El VPS es diferente» y mezcla
  once filas de compartidos y VPS ordenadas por precio mensual ascendente. Los
  VPS llevan chip y no renuevan; Hetzner entra con su mínimo de 2 GB. La
  variante compacta reduce aire, no letra.
- **11 Qué es un VPS:** se retira la lámina `math` («El descuento tiene fecha»).
  La lista de la 10 dice lo mismo con menos ceremonia; el tipo sigue disponible
  en el renderer pero el deck 001 ya no lo usa.
- **19–20 SSH y firewall:** el SSH se queda en el **puerto 22** de fábrica. El
  cambio a un puerto alto se explica después, como mejora opcional, y el
  firewall muestra 22, 80, 443 y 8443.
- **15 Correo:** el titular pasa a «¿Y el puerto para correos electrónicos?».
- **23 Costos:** el TCO sigue a 60 meses, con renovación y sin promo.

**Motivo.** Un live de quince minutos no gana por acumular diagramas. Gana
cuando cada lámina responde una pregunta y el orden acompaña la decisión. La
lista única de precios evita comparar compartidos entre sí y olvidar el VPS; el
DNS con definición y tabla enseña el concepto y el ejemplo en la misma lámina.

**Estado.** 24 láminas, 900 s, `deck:build`, `deck:check --strict` y
`legibility:audit --include-svg --strict` sin hallazgos. Capturas de las 24
láminas en 1366×768 y de 05, 07 y 10 en 1920×1080, dark y light. La miniatura
no cambia porque la portada sigue igual.

## 2026-12-09 — Deck 001 v9.1.0: el rendimiento entra al argumento

**Contexto.** La revisión del live pidió una lámina que respondiera una objeción
previsible: «el compartido me da más núcleos por el mismo precio». Faltaba
mostrar que, a igual factura, la potencia real también cuenta. En paralelo se
cerraron tres ajustes de lectura: la tesis centrada, el copy del VPS con «Más
trabajo» y una nota de rendimiento más simple y visible.

**Decisión.** Se sube a **v9.1.0** con **25 láminas** y 900 s:

- **11 Potencia real (`power`):** nueva lámina. Cinco anillos ordenados de mayor
  a menor rendimiento, con el VPS de $12 al 100 %. El arco sólido marca el
  mínimo del rango y el arco tenue, el máximo. La nota cierra con «hasta 3
  veces más rápido en un solo hilo», en tamaño de lectura y color de acento. La
  fuente en pantalla aclara que es una estimación editorial, no un benchmark.
- **Duración:** la lámina nueva toma 35 s. Se recortan renovals (50), coverage
  (25), sshuser (40), firewall (35), cloudpanel (40) y costs (40) para conservar
  los 900 s exactos.
- **Teclas:** `q` abre la nueva lámina; el resto se desplaza. Mapa final:
  `1–9`, `0`, `q w e r y u i o p`, `z x c v n k`.
- **02 Tesis:** título y bajada centrados; el aire interno de los círculos sube
  para que valor, nombre y cuenta no se lean como un bloque apretado.
- **05 Tradeoff:** el card del VPS pasa de «Trabajoso pero barato» a «Más
  trabajo, más control». Mantiene el contraste honesto con «Cómodo pero caro»
  sin sonar a queja.
- **11 Título:** «El VPS no solo es más económico». Deja de ser una negación
  del precio y pasa a sumar el rendimiento como argumento.

**Motivo.** El precio solo no sostiene la decisión: un compartido puede costar
parecido y prometer más núcleos. La lámina de rendimiento responde con rangos y
arquitectura, no con milisegundos inventados. La nota grande y en acento
convierte la conclusión en lo que se recuerda; la advertencia queda como letra
secundaria. El nuevo titular del VPS abre la idea en vez de cerrarla.

**Estado.** 25 láminas, 900 s, `deck:build`, `deck:check --strict` y
`legibility:audit --include-svg --strict` sin hallazgos. Capturas de 02, 05 y 11
en 1366×768 y 1920×1080, dark y light, sin desbordes. La miniatura no cambia
porque la portada sigue igual.

## 2026-12-09 — Método: briefing, mapa de flujo y verificación

**Contexto.** El deck 001 ya estaba cerrado, pero la skill seguía siendo un
recetario de composición: no obligaba a preguntar qué se quería transmitir ni
cómo se recorrería el live. El autor pidió que la skill preguntara, ordenara las
láminas según su flujo, propusiera mejoras y corrigiera conceptos antes de
maquetar. También pidió títulos con un patrón comprensible y menos letra pequeña
de relleno.

**Decisión.**

- **Arranque obligatorio.** La skill ahora pregunta, en un solo bloque, qué se
  quiere transmitir, cómo será el live, qué debe estar listo, qué puede fallar y
  quién es el público. Si el autor ya lo contó, resume y marca huecos. Después
  entrega un **mapa de bloques** (pregunta, láminas, minutos, en vivo,
  prerrequisito y riesgo) y pide aprobación antes de tocar `deck.json`.
- **Método de flujo.** Nueva referencia `references/flujo-live.md`: briefing,
  mapa, orden por dependencia del campo de batalla y ejemplo 001 con
  correcciones.
- **Skill hermana.** Nueva skill `vibloner-verificacion`: revisa concepto,
  comando, secuencia y cifra; emite veredicto (correcto, parcial, incorrecto, no
  verificable) con fuente y confianza. El deck no recibe un paso sin veredicto.
- **Auditoría de títulos.** Nuevo `scripts/title-audit.mjs` y comando
  `npm run title:audit -- <deck> --strict`. Revisa longitud, dos puntos, doble
  pregunta, punto final, mayúsculas de énfasis, clickbait, adjetivos vacíos,
  títulos repetidos y bajadas largas.
- **Títulos con patrón.** `references/titles.md` fija cuatro fórmulas: qué es,
  qué pasa, cifra + significado y decisión + efecto. Añade el test del novato y
  el test de la línea.
- **Microtexto y ritmo.** El piso de 12 px sigue siendo el límite, no el
  objetivo. El microtexto decorativo se elimina, no se encoge. Se fijan mínimos
  de aire: 12 px título→bajada, 22 px bajada→figura, 20 px entre tarjetas,
  10 px entre filas.
- **Correcciones al flujo 001.** El DNS del panel va antes de instalar; el
  firewall se abre en dos capas; el SSH se prueba desde otra sesión antes de
  cerrar la actual; el correo se explica como entregabilidad, no como carencia.

**Motivo.** Una lámina no arregla un flujo mal ordenado. Preguntar primero evita
inventar temas y pasos; verificar antes de maquetar evita enseñar un comando
inseguro; el patrón de título evita metáforas que solo entiende el autor. La
letra pequeña no es densidad: es deuda visual.

**Estado.** El deck 001 sigue en **25 láminas, v9.1.0, 900 s**. No cambió el
copy ni el HTML; solo se actualizaron método, referencias y scripts. `title:audit
--strict`, `deck:check --strict` y `legibility:audit --include-svg --strict`
pasan sin hallazgos. La portada y la miniatura no cambian.

## 2026-12-10 — Deck 001 v10.0.0: el orden sigue el flujo real

**Contexto.** El autor contó el orden real del live: dominio listo, llave SSH,
firewall del proveedor, VPS, actualizar y verificar herramientas, usuario con
sudo, cambiar el puerto SSH, probar desde otra sesión, UFW, panel con subdominio
ya resuelto, DNS explicado, WordPress y correo aparte. El deck tenía el usuario
antes del firewall y el panel antes del subdominio.

**Decisión.**

- **Se intercambian las láminas 20 y 21.** Ahora 20 es **Firewall** (`z`) y 21
  es **Usuario y SSH** (`x`). Las teclas no cambian de posición: cambia el
  contenido que ocupan.
- **Firewall (20).** Puerto SSH 2026, 80, 443 y 8443 solo para la IP propia; 25
  cerrado. La bajada dice «Dos capas: proveedor y servidor» para que no se
  confunda el grupo del proveedor con UFW.
- **Usuario y SSH (21).** Cuatro pasos: actualizar, crear usuario, dar sudo y
  copiar la llave. El archivo de endurecimiento usa `Port 2026`,
  `PermitRootLogin no`, `PasswordAuthentication no` y `PubkeyAuthentication
  yes`. La prueba es `ssh -p 2026` desde otra sesión; la actual no se cierra.
- **Llave SSH (19).** La bajada dice que el dominio ya está listo.
- **CloudPanel (22).** El subdominio del panel resuelve antes de instalar; la
  URL es `https://panel.tusitioweb.com:8443`.
- **Ruta (03).** El firewall pasa antes del VPS, en el orden real de
  dependencia. La bajada enumera la ruta en ese orden.
- **Título de la 21.** «Entra como tú y prueba el acceso», para que quepa en una
  línea también a 1920×1080.
- **Versión.** Sube a **v10.0.0** porque cambió el orden de las láminas.
- **Índice.** Se rehace minimalista: sin kicker, sin chips, sin gradiente, sin
  tarjetas con fondo; tipografía grande, una columna de lectura y una línea de
  separación antes de los próximos lives. Se conservan miniaturas, enlaces,
  JSON-LD, tema claro/oscuro y persistencia.

**Motivo.** El deck se veía en un orden que no era el de ejecución. Un novato
que siga las láminas al pie de la letra crea el VPS antes del firewall y pide el
certificado antes de que el DNS resuelva. El orden de la lámina tiene que poder
seguirse con el dedo.

**Estado.** 25 láminas, 900 s, v10.0.0. `deck:build`, `deck:check --strict`,
`title:audit --strict` y `legibility:audit --include-svg --strict` sin
hallazgos. Capturas de 03, 20, 21 y 22 a 1366×768 y 1920×1080, claro y oscuro.
Índice revisado a 1366×2400, 1920×1080 y 390 px.

## 2026-12-10 — v11: el live se reordena, se poda y se hace legible

**Problema.** La emisión se alargaba y varias láminas explicaban lo mismo con
otra forma. El veredicto llegaba antes de la comparación que lo sostenía; la
escalera de precios repetía la tabla de proveedores y de costos; y la portada
del índice pesaba más que el live.

**Decisión.**

- **Veredicto en 06**, justo después de «No estoy en contra del compartido».
  Las teclas se reasignan por posición: `1 2 3 4 5 6 7 8 9 0 q w e r y u i o p
  z x c v n k`.
- **«Facturación» se sustituye por «Qué puede fallar» (18).** Cinco síntomas
  con su arreglo: DNS, 8443, SSL, SSH y correo. Se diagnostica la capa, no se
  reinstala.
- **Requisitos (10)** deja de ser una lista con números y pasa a cinco tarjetas
  horizontales: CPU, RAM, disco, red e IP. El titular es «Alquilas una
  máquina».
- **Compartido o VPS (14)** gana leyendas en las ilustraciones y viñetas
  alineadas a la izquierda; la comparación se lee sin explicar el dibujo.
- **Cobertura (16)** usa el viewBox real del mapa (950×620), un solo pin local
  pequeño con pulso y una sola etiqueta: «República Dominicana». Las regiones
  se cuentan a la derecha; no se dibujan barras.
- **Correo (17)** convierte los tres pasos y «Si te lo aprueban» en cuatro
  tarjetas del mismo ancho y alto. La aprobación conserva el color de acento y
  el check.
- **Llave SSH (19)** centra titular y bajada, acerca la terminal al diagrama y
  separa las llaves: privada local en cian, pública en el VPS en el rojo de la
  lámina anterior. La terminal muestra los tres comandos: generar el par con
  `-f ~/.ssh/my-ssh-key`, copiar la pública con `ssh-copy-id -i
  ~/.ssh/my-ssh-key.pub` y conectar con `-i ~/.ssh/my-ssh-key -p 22`. La `.pub`
  solo se usa para copiar; la conexión usa la privada, que no lleva extensión. Una llavecita viaja por la línea punteada desde tu
  máquina hasta el VPS, con un halo suave; es el único bucle de la lámina.
- **Firewall (20)** muestra el puerto **22** por defecto, no el 2026.
- **Usuario y SSH (21)** integra `nano` en la instalación de lo básico, quita
  los chips de chequeo y alinea los cinco pasos con la terminal.
- **CloudPanel (22)** usa **MariaDB 11.4**, requisitos con iconos y una ventana
  de instalación más ancha.
- **WordPress (23)** cambia el anillo por un waffle de 100 bloques: 38
  encendidos. Sin barra de CMS ni stack bajo el nombre.
- **Costos (24)** separa la tabla del párrafo y usa Hostinger **Unlimited**
  ($16,99/mes de renovación).
- **Índice raíz** se reduce a hero corto, un live destacado y una lista de
  próximos sin miniaturas.
- **`INDICE.md`** se genera en cada build con posición, tecla, tipo, título,
  bajada, duración, objetivo, fuente, campos y resumen de datos.

**Motivo.** El live se sigue con el dedo: cada lámina responde una pregunta y
deja una sola idea. El índice de láminas permite decidir qué se queda sin leer
el HTML.

**Estado.** 25 láminas, 900 s, v11.0.0.

## 2026-12-10 — v11.2: cabecera fija, cuerpo arriba y práctica en rejilla

**Problema.** El bloque técnico se sentía pegado y, a la vez, despegado de la
parte superior: cada lámina centraba su propio contenido, así que el titular y
la terminal cambiaban de altura. La práctica acumulaba texto en columnas
desiguales y la lámina 21 mostraba un cambio de puerto que no aportaba.

**Decisión.**

- **El stage deja de centrarse.** `.stage` alinea arriba; `.stage__body` empieza
  debajo de la cabecera con el mismo `gap`. Solo portada, cierre y correo
  (`stage--center`) se centran.
- **La base reserva la fuente.** `--stage-pad-bottom` sube a
  `clamp(92px, 11vh, 112px)` para que `.source-line` y los dots nunca toquen el
  contenido. El margen deja de ser simétrico a propósito.
- **La práctica es una rejilla de cuatro.** `terminal` aplana sus notas,
  checkpoint y salida en tarjetas iguales (`--practice-card-min`), máximo cuatro.
  Se eliminó la tarjeta de llave por defecto de la 22 para no apilar una quinta.
- **La terminal tiene altura propia.** `--practice-term-h:
  clamp(270px, 38vh, 400px)`; las filas empiezan arriba, como una terminal real.
  El texto se recortó en 22–25 y la 24 ya no repite el archivo de la 21: solo
  valida (`sshd -t`), recarga y prueba.
- **La 21 enseña el archivo completo.** `config.editor` añade `nano
  /etc/ssh/sshd_config.d/00-hardening.conf`; `config.validate` añade `sshd -t`.
  El puerto correcto (2026) vive en la bajada y en el archivo, no en una fila
  «22 → 2026».
- **iPad horizontal.** Entre 900 y 1100 px, `sshuser` conserva las dos columnas
  con tipografía comprimida (0,8 rem) en vez de apilarse y desbordar a 768 px de
  alto.

**Motivo.** La lámina se lee de arriba abajo: primero la idea, después la
prueba. La alineación superior es estable entre láminas y el aire sobrante queda
al pie, no entre la cabecera y la figura. La práctica se copia sin apretar.

**Estado.** 29 láminas, 900 s + 3:25 de práctica, v11.2.0. `deck:build`,
`deck:check`, `title:audit --strict` y `legibility:audit --include-svg
--strict` sin hallazgos. Capturas de 21–25 a 1366×768 y 1920×1080, claro y
oscuro; 21–25 a 1024×768 sin desbordes.
