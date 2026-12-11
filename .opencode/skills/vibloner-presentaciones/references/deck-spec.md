# Contrato de `deck.json`

`deck.json` es la fuente de verdad del deck. El HTML, `guion.md` y la miniatura
se derivan de él. No se edita el HTML generado.

- Esquema: `references/deck.schema.json`.
- Build: `npm run deck:build -- <número|slug>`.
- Validación: `npm run deck:check -- <número|slug>`.

---

## 1. Estructura

```json
{
  "$schema": "../../.opencode/skills/vibloner-presentaciones/references/deck.schema.json",
  "slug": "001-vps-wordpress",
  "number": "001",
  "title": "Crear tu propio hosting VPS en 15 minutos — vibloner",
  "shortTitle": "Crear tu propio hosting VPS",
  "subtitle": "Dominio, DNS, llave SSH, VPS, firewall, CloudPanel, WordPress y el costo real frente al hosting compartido.",
  "lang": "es-DO",
  "theme": "dark",
  "html": "index.html",
  "meta": {
    "author": "vibloner",
    "series": "vibloner lives",
    "status": "ready",
    "version": "7.0.0",
    "created": "2026-12-07",
    "updated": "2026-12-09",
    "audience": "Dueños de proyectos, alumnos y emprendedores. Español dominicano, tuteo.",
    "promise": "15 minutos",
    "description": "Cómo crear tu propio hosting VPS en 15 minutos: dominio, llave SSH, VPS, firewall, CloudPanel, WordPress y comparación real de costos frente al hosting compartido."
  },
  "slides": []
}
```

### Campos

| Campo | Obligatorio | Regla |
|---|---|---|
| `slug` | Sí | Carpeta del deck sin el número, en kebab-case. |
| `number` | Recomendado | `001`, `002`… Debe coincidir con el prefijo de la carpeta. |
| `title` | Sí | Título completo para `<title>`; puede llevar `— vibloner`. |
| `shortTitle` | Recomendado | Título de tarjeta y guion, sin marca. |
| `subtitle` | Recomendado | Una frase; se usa si falta `meta.description`. |
| `lang` | Sí | `es-DO`. |
| `theme` | Sí | `dark` por defecto; `light` solo si el tema nace claro. |
| `html` | Sí | Normalmente `index.html`. |
| `meta.status` | Sí | `draft`, `review`, `ready`, `published`, `archived`. |
| `meta.version` | Sí | Semver. Sube en cada emisión o corrección. |
| `meta.updated` | Sí | `YYYY-MM-DD`. |
| `meta.audience` | Recomendado | Público y registro; lo usa el guion. |
| `meta.promise` | Recomendado | Duración o promesa corta del live. |
| `meta.description` | Sí | 140–160 caracteres, sin promesas vacías. |

El build también reescribe `<title>`, `description`, `og:title`,
`og:description`, `og:image:alt`, `twitter:title`, `twitter:description`,
`twitter:image:alt`, el bloque JSON-LD y el contador del chrome. Los textos del
`shell.html` son solo valores iniciales.

---

## 2. Lámina

```json
{
  "key": "q",
  "title": "Correo",
  "type": "mailgate",
  "duration": 34,
  "objective": "Entender por qué el puerto 25 viene cerrado y qué pide el proveedor para abrirlo.",
  "source": "Vultr · docs.vultr.com/support/products/compute/why-is-smtp-blocked",
  "copy": {}
}
```

| Campo | Obligatorio | Regla |
|---|---|---|
| `key` | Sí | Única. Define la tecla de navegación. |
| `title` | Sí | Nombre corto para el chrome, el guion y `data-title`. |
| `type` | Sí | Uno de los tipos del catálogo. |
| `duration` | Sí | Segundos. El total debe quedar entre 15 y 30 minutos. |
| `optional` | No | `true` marca práctica opcional: se suma aparte y no cuenta en la promesa base. |
| `practice` | No | Número de la práctica (1–4) para ordenar el bloque. |
| `objective` | Sí | Qué debe entender el público al terminar la lámina. |
| `source` | No | Fuente en pantalla, máximo 190 caracteres. Debe estar en `FUENTES.md`. |
| `reuse` | No | ID de la biblioteca `references/esquemas/`. Etiqueta de procedencia; no sustituye el `copy`. |
| `copy` | Sí | Contenido específico del tipo. |

### Teclas

| Láminas | Teclas |
|---|---|
| 1–10 | `1` `2` `3` `4` `5` `6` `7` `8` `9` `0` |
| 11–19 | `q` `w` `e` `r` `y` `u` `i` `o` `p` |
| 20–22 | `z` `x` `n` |
| 23–26 | `s` `d` `g` `h` (práctica opcional) |
| 27–31 | `j` `k` `l` `c` `v` |

Si se reordena o se añade una lámina, se actualizan las teclas, el contador, el
modal y los rangos de navegación. El build valida duplicados, no la semántica
del orden.

---

## 3. Catálogo de tipos

Los tipos que usa el deck 001. Todos viven en
`scripts/lib/renderers.mjs` y se validan en `spec.mjs`. No quedan tipos de
legado: el catálogo del código y el de este documento son el mismo.

### `cover`
Portada. La promesa y nada más.
`copy`: `line1`, `line2`.

### `statement`
Tesis con tres cifras grandes.
`copy`: `title`, `sub`, `stats[]` con `value`, `label`, `note`.

### `fit`
Filtro de audiencia: cuatro tarjetas 2×2 con icono, etiqueta y una frase, más
una nota de exclusión con icono de advertencia. La nota usa los tokens
`--warn-*` (cálida) y su icono late con `fitWarn`. Sin quinta tarjeta ni chips.
`copy`: `title`, `sub`, `items[]` con `icon`, `label`, `text`, y `note`.

### `route`
Ruta de ocho etapas. Las coordenadas están fijas en el renderer y exigen
exactamente ocho pasos en este orden. Una bola recorre el trazo, enciende cada
nodo al llegar y parpadea; los nodos ya visitados quedan encendidos.
`copy`: `title`, `sub`, `soonLabel?`, `steps[]` con `label`, `icon`, `soon?`.

### `domain`
Anatomía del dominio: nombre y extensión separados, cada uno dentro de su caja
y con su etiqueta.
`copy`: `title`, `sub`, `name`, `ext`, `labels[]` con `text`.

### `hosting`
El hosting como casa: dominio, archivos, base de datos y correo. El ítem con
`detached: true` se dibuja fuera de la caja, con línea de corte y conector.
`copy`: `title`, `sub`, `home`, `items[]` con `icon`, `label`, `text`, `detached?`.

### `dns`
Flujo compacto nombre → DNS → IP y, debajo, la zona como tabla con tipo,
nombre, valor y uso. El ejemplo canónico lleva A, CNAME, MX y dos TXT (SPF y
DMARC).
`copy`: `title`, `sub`, `zone`, `ttl`, `note?`; `rows[]` con `type`, `name`,
`value`, `use`, `tone?` (`web`, `mail`); `flow?` con `from`, `via` y `to`,
cada uno con `label` y `note`.

### `requirements`
Qué incluye la compra. Cinco piezas.
`copy`: `title`, `sub`, `items[]` con `icon`, `label`, `text`.

### `renewals`
Lista de precios mensuales. Puede mezclar compartidos y VPS; los VPS se marcan
con `kind: "vps"` y un chip. La barra se escala con el **costo anual**
(mensual × 12) y el monto anual va a la derecha. Con más de siete grupos se
activa la variante compacta.
`copy`: `title`, `sub`, `groups[]` con `name`, `tone`, `kind?` (`vps`),
`note?`, `plans[]` con `name`, `price` (uno o dos), `extra?`.

### `math`
Promo contra renovación: dos precios, un factor y cuatro barras.
`copy`: `title`, `sub`, `promo` y `renewal`, cada uno con `label`, `price`,
`note` (y `countFrom` / `countTo` para el count-up); `factor`, `close`,
`bars[]` con `name`, `value`, `display`, `tone` (`promo`, `real`, `vps`).

### `vps`
Qué es un VPS, con torre animada y ficha técnica.
`copy`: `title`, `sub`, `ip`, `specs[]` con `icon`, `value`, `unit`, `label`.

### `shared`
Compartido frente a VPS, con dos dibujos, leyenda de dos colores y tres hechos
por tarjeta. La diferencia se explica en `sub`; el gráfico no redacta.
`copy`: `title`, `sub`, `shared` y `vps`, cada uno con `name` y `facts[]` con
`label`, `value` (`CPU`, `RAM`, `IP`).

### `providers`
Tres proveedores y sus precios. El primero puede llevar corona.
`copy`: `title`, `sub`, `providers[]` con `name`, `tone`, `logo`, `tag`,
`price`, `note`, `specs`, `next`, `crown?`.

### `coverage`
Cobertura y regiones, con mapa mundi, pines de tres proveedores y barras de
presencia en América Latina. Sin rótulos ni logos dentro del mapa.
`copy`: `title`, `sub`, `home` con `name`, `lon`, `lat`; `projection` con
`xScale`, `xOffset`, `yScale`, `yOffset`; `lead`; `points[]` con `name`,
`lon`, `lat`, `tone`, `offset?`; `arcs[]` (nombres de ciudades); `latam[]` con
`name`, `tone`, `regions`, `note`; `note`.

### `mailgate`
Puerto 25: puerta cerrada, requisitos y resultado. El aviso de proveedores vive
dentro de `sub`; no se repite como nota al pie.
`copy`: `title`, `sub`, `port`, `state`, `steps[]` con `icon`, `label`,
`text`, `okTitle`, `okText`.

### `ladder`
Escalera de facturación por uso.
`copy`: `title`, `sub`, `rows[]` con `tag`, `price`, `spec`, `width` (0–100),
`hero?`.

### `ssh`
Llave SSH: comando, par de llaves y diagrama de viaje.
`copy`: `title`, `sub`, `command`, `private` y `public`, cada uno con `label`,
`text`; `points[]`.

### `sshuser`
Usuario con sudo y SSH endurecido: pasos, archivo de configuración y prueba de
acceso.
`copy`: `title`, `sub`, `steps[]` con `num`, `icon`, `label`, `code`; `config`
con `file`, `lines[]`; `test`.
Opcionales de `config`: `editor` (comando completo; por defecto `nano <file>`) y
`validate` (comando de validación; por defecto no se muestra).

### `terminal`
Práctica de comandos: terminal con revelado línea por línea, notas, checkpoint
y una salida lateral.
`copy`: `title`, `sub`, `lines[]` con `cmd` y `kind` opcional (`cmd`, `file`,
`comment`); `notes[]` con `icon`, `title`, `text`; `checkpoint`.
Opcionales: `web` con `icon`, `title`, `text`; `aside` con `icon`, `title`,
`text`.

La rejilla admite **como máximo cuatro celdas**: notas + checkpoint + `web` o
`aside`. Si hay dos notas y dos salidas, la segunda salida se descarta; se
recorta el copy antes de apilar una quinta tarjeta.

El texto puede llevar `code` entre backticks. La lámina usa `optional: true` y
`practice: 1–4`; el chrome muestra «PRÁCTICA · OPCIONAL».

### `firewall`
Puertos abiertos, limitados y cerrados, con escaneo animado. El aviso del
puerto 25 se integra en `sub`.
`copy`: `title`, `sub`, `ports[]` con `port`, `label`, `state`, `tone`
(`open`, `limit`, `closed`).

### `cloudpanel`
CloudPanel: requisitos, sistemas, instalación y panel en el navegador. El logo
local vive en `resources/cloudpanel-logo.svg` y el badge «Usar usuario ROOT» en
`rootBadge`; el comando no lleva `sudo`.
`copy`: `title`, `sub`, `requirements[]` con `value`, `unit`, `label`; `os`,
`osNote`, `command[]`, `stackTitle`, `stacks[]`, `includesTitle`, `includes[]`,
`panel` con `url`, `brand`, `stats[]`, `site`, `siteState`; `ports`,
`rootBadge`.

### `wordpress`
WordPress: panel de marca con logo, nombre y chip; cifra de uso con waffle
10×10; y cinco razones con icono, título y una línea.
`copy`: `title`, `sub`, `brand`, `chip`, `usage`, `reasons[]` con `icon`,
`title`, `text`.

### `cloudflare`
Cloudflare: barra de marca con logo, nombre y plan gratis; seis ventajas con
icono y título, sin descripciones ni nota.
`copy`: `title`, `sub`, `brand`, `free`, `benefits[]` con `icon`, `title`.

### `wpfree`
WordPress gratis, sí y no: dos tarjetas, software frente a servicio. El CMS y
el open source se explican en `sub`, no en un bloque aparte.
`copy`: `title`, `sub`, `options[]` con `tone` (`org` o `com`), `label`,
`badge`, `head`, `text`.

### `costs`
TCO a cinco años: barras de promo, de renovación anual y de total a 60 meses.
`copy`: `title`, `sub`, `rows[]` con `name`, `plan`, `tone`, `logo?`,
`monthly`, `promo` (mensual o `null`), `renewal` (mensual), `total60`.

### `power`
Rendimiento relativo en anillos: un VPS de referencia al 100 % y los demás por
debajo, con rango mínimo–máximo. El arco sólido marca el mínimo y el arco tenue,
el máximo. Las series usan el color de marca de cada proveedor.
`copy`: `title`, `sub`, `note` (y `caveat` opcional); `rows[]` con `name`, `plan`, `tone`,
`from`, `to` (porcentajes) y `center?` (etiqueta del anillo; por defecto
«del VPS»).

### `verdict`
Veredicto de dos columnas, una decisión final y el aviso de correo. Un punto
puede ser texto o `{ text, tone: "warn", icon }` para marcar una desventaja.
`copy`: `title`, `sub`, `columns[]` con `name`, `tag`, `tone`
(`accent` o `plain`), `points[]`; `decision`, `mail` con `title`, `text`.

### `tradeoff`
Intercambio honesto entre compartido y VPS: dos tarjetas enfrentadas (`VS`) y
una frase de cierre. No introduce cifras nuevas.
`copy`: `title`, `sub`, `options[]` con `tone`, `label`, `head`, `text`;
`decision` (la parte antes de los dos puntos se pinta en acento).

### `split`
Reparto de responsabilidades en cuatro carriles: VPS, DNS, correo y
herramientas. El primer carril puede ir en acento; el último admite una lista
de herramientas.
`copy`: `title`, `sub`, `lanes[]` con `role`, `name`, `text`, `icon`,
`tone?` (`accent`), `tools[]` con `name`, `use`.

### `closing`
Cierre con el wordmark de vibloner y el lema.
`copy`: `line`, `accent`.

---

## 4. Reglas de contenido

1. **Una idea por lámina.** Si el `objective` necesita dos frases, son dos
   láminas.
2. **El copy se escapa.** No se acepta HTML dentro de `copy`; el renderer
   escapa todo. Para acentuar, el tipo ya define qué campo va en cian.
3. **Las cifras son rastreables.** Toda cifra en pantalla debe estar en
   `FUENTES.md` o en el `source` de la lámina.
4. **Los recursos viven en `resources/`.** Logos y SVG de proveedor se
   incrustan como data URI; no se enlazan a la red. Los `logo` del copy son
   nombres de archivo dentro de `decks/<deck>/resources/`.
5. **Sin rutas absolutas.** Todo es relativo al deck.
6. **Sin texto menor a 12 px.** Ver `legibilidad.md`.
7. **La fuente va en el chrome.** Se escribe una sola vez en `source`; no se
   duplica como nota dentro de la lámina.

---

## 5. Flujo de edición

```bash
npm run deck:build -- 001
npm run deck:check -- 001
npm run legibility:audit -- 001 --include-svg
```

1. Edita `deck.json`.
2. Construye.
3. Valida HTML, guion y metadatos.
4. Audita legibilidad.
5. Revisa a 1366×768, 1024×768, 1920×1080 y 1366×1024, dark y light.
6. Si cambió la portada, regenera la miniatura.
