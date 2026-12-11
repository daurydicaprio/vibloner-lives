# vibloner-lives

Índice y decks de los lives de **vibloner**: IA, vibecoding, diseño UX/UI,
servidores VPS, WordPress, Linux, contenido, video, audio y podcast.

El primer live es **Crear tu propio hosting VPS**: dominio, DNS, llave SSH, VPS,
firewall, CloudPanel, WordPress y correo en 15 minutos. La segunda mitad compara
el costo real del hosting compartido con el de un VPS y cierra con una
recomendación editorial.

## Formato del live

El live dura **15 minutos** y se organiza en cuatro bloques:

1. **Apertura (2,1 min).** Portada, tesis y la ruta de ocho etapas.
2. **El mercado (5,1 min).** Qué compras, renovaciones de compartidos, la
   trampa de la promo, qué es un VPS y los tres proveedores.
3. **La ruta técnica (5,7 min).** Correo y puerto 25, escalera de precios, llave
   SSH, usuario con sudo, firewall, CloudPanel y WordPress listo.
4. **El precio real (2,2 min).** TCO a 60 meses, veredicto y cierre.

No hay speedrun ni instalación en vivo: los comandos se muestran y se explican,
pero el live no depende de una terminal en pantalla. La recomendación es
editorial: Vultr no paga por aparecer y los referidos no se suman al precio.

## Estructura

```text
vibloner-lives/
├── index.html                          # índice autocontenido
├── package.json                        # comandos del pipeline
├── assets/
│   ├── brand/                          # logos, isotipo y paleta
│   ├── charts/                         # plantillas SVG reutilizables
│   ├── icons/                          # iconos compartidos
│   ├── og/                             # imagen Open Graph
│   ├── shared/                         # mapas y recursos comunes
│   └── thumbs/                         # miniaturas 1200×675
├── decks/
│   └── 001-vps-wordpress/
│       ├── deck.json                   # fuente de verdad
│       ├── shell.html                  # chrome, tokens, CSS y JS
│       ├── index.html                  # generado; no editar
│       ├── guion.md                    # generado; no editar
│       ├── FUENTES.md                  # precios, cuotas, requisitos y fechas
│       └── resources/                  # SVGs fuente de referencia
├── docs/
│   ├── estructura.md
│   ├── ciclo-de-vida.md
│   ├── titulos.md
│   ├── publicacion.md
│   ├── paleta.md
│   ├── esquemas.md
│   └── handoff-vibloner.md
└── .opencode/skills/
    ├── vibloner-presentaciones/
    │   ├── SKILL.md
    │   ├── references/
    │   └── scripts/
    └── vibloner-verificacion/
        └── SKILL.md
```

El proyecto usa **Node estándar**, sin dependencias. El deck es un archivo
autocontenido: CSS, JS, sprite de iconos, logos del cierre y gráficos viajan
dentro del HTML. El índice y el favicon usan `assets/brand/` con ruta relativa,
también con `file://`.

Para que los enlaces relativos se comporten como en producción:

```bash
python3 -m http.server 8000
```

Luego abre `http://localhost:8000/`.

## Comandos

```bash
npm run deck:new -- 002-mi-live "Título del live"  # copia la plantilla 000
npm run deck:build -- 001           # deck.json → index.html + guion.md
npm run deck:check -- 001           # valida el HTML contra deck.json
npm run title:audit -- 001 --strict # titulares y bajadas
npm run legibility:audit -- 001     # texto < 12 px
npm run legibility:audit -- 001 --include-svg --strict
npm run deck:build:all              # reconstruye todos los decks
```

El build no toca el índice ni las miniaturas. `deck:new` copia
`decks/000-base/` y deja el deck en `draft` con versión `0.1.0`.

## Navegación

Cada deck es una presentación de pantalla completa: una lámina por vista, sin
scroll vertical. El chrome (barra superior, dots y contador) vive fuera del
marco: aparece con el mouse o con un toque, y se oculta solo a los 2 segundos
para dejar la lámina limpia. Cambiar de lámina con el teclado o con swipe no
muestra el chrome.

| Tecla | Acción |
|---|---|
| `→` `↓` `Espacio` `PageDown` | Siguiente lámina |
| `←` `↑` `Backspace` `PageUp` | Lámina anterior |
| `Home` / `End` | Primera / última |
| `1`–`9` y `0` | Láminas 1–10 |
| `Q` `W` `E` `R` `Y` `U` `I` `O` `P` | Láminas 11–19 |
| `Z` `X` `N` | Láminas 20–22 |
| `S` `D` `G` `H` | Práctica opcional, láminas 23–26 |
| `J` `K` `L` `C` `V` | Láminas 27–31 |
| `T` | Cambiar tema |
| `A` | Pausar o reanudar animaciones |
| `B` | Pantalla negra |
| `F` | Pantalla completa |
| `M` | Atajos |
| `Esc` | Cerrar atajos o negro |

También se navega con los dots de la barra inferior y deslizando en móvil. Al
recargar, el deck vuelve a la lámina 1: no guarda la lámina en el hash.

## Cómo se compone un deck

- **Una idea por lámina.** Título, una bajada y un diagrama. El detalle vive en
  el guion, no en la pantalla.
- **Sin AI slop.** Nada de eyebrows, chips decorativos, números fantasma ni
  relleno. Después de la portada, ninguna lámina es solo texto: cada concepto
  lleva una tabla, un gráfico o una comparación que lo explica.
- **Iconos Lucide inline** en un sprite de `<symbol>` + `<use>`. Heredan el
  color del tema y funcionan con `file://`.
- **Gráficos propios** en CSS/SVG: ruta de ocho etapas, terminales, llave SSH,
  usuario y hardening, puertos del firewall, requisitos de CloudPanel,
  renovaciones, trampa de la promo, barras de precio, escalones, cobertura,
  puerta del puerto 25, TCO y veredicto de dos columnas.
- **Esquemas reutilizables.** Dominio, DNS, Cloudflare, terminal, SSH, firewall,
  proveedores y paneles viven en `references/esquemas/`. Se reutilizan por `id`
  y se actualizan desde la fuente central; la guía está en `docs/esquemas.md`.
- **Piso de 12 px.** Si no cabe, se acorta el copy o se cambia la forma; no se
  reduce la letra.
- **`prefers-reduced-motion`** deja todo quieto: las tablas y barras aparecen en
  su valor final, sin transiciones.

## Cómo añadir un live

1. Ejecuta `npm run deck:new -- 002-slug "Título del live"` con `--period`,
   `--date`, `--channel` y `--status` si ya los tienes.
2. Escribe la portada, la tesis, el recorrido y el cierre en `deck.json`.
3. Ajusta `shell.html` solo si el nuevo live necesita otro chrome o tokens.
4. Añade los logos e iconos que uses en `resources/`.
5. Registra cada cifra en `FUENTES.md` con URL y fecha de consulta.
6. Ejecuta `npm run deck:build -- 002` y `npm run deck:check -- 002`.
7. Mide y revisa a 1366×768, 1024×768, 1920×1080 y 1366×1024, en claro y
   oscuro.
8. Crea la miniatura 1200×675 en `assets/thumbs/` con la portada del deck.
9. Añade la tarjeta en `index.html` con número, estado, título, descripción,
   chips y enlace.
10. Actualiza el JSON-LD `ItemList` del índice.

El contrato completo está en la skill:
`references/deck-spec.md`.

## Tema

El selector claro/oscuro guarda la preferencia en `localStorage` con la clave
`vibloner-theme`. El índice y el deck comparten la clave, así que el tema se
mantiene al entrar y salir.

## Paleta

La paleta sale de los SVG de marca: cian `#69DFF9`, gris `#6A6C6C`, negro y
blanco. Los tokens, contrastes y reglas están en `docs/paleta.md`.

Regla rápida: el cian es el único acento de interfaz. En claro se usa un cian
más oscuro para texto pequeño. Los colores de proveedor identifican marcas en
nombres, monogramas y bordes; no sustituyen al cian. El rojo `--danger` queda
para lo cerrado o bloqueado, como el puerto 25. Cada marca tiene una tinta
`-ink` medida para AA en texto pequeño. No se añaden colores sueltos.

## Publicación

El sitio usa rutas relativas, así que sirve para GitHub Pages sin build. La URL
canónica provisional en los metadatos es:

```text
https://daurydicaprio.github.io/vibloner-lives/
```

Si cambia el usuario, el repositorio o el dominio, actualiza:

- `link rel="canonical"` y `og:url` en `index.html` y en el deck.
- Las URLs del JSON-LD.
- La imagen `og:image` si cambia la ruta.
- El enlace de GitHub del pie.

Para publicar en GitHub Pages: **Settings → Pages → Deploy from a branch →
`main` / root**. No hace falta build en el servidor.

Detalle: `docs/publicacion.md`.

## Qué no se copia

Este proyecto no arrastra los decks, datos, miniaturas ni el rojo de
Racionalítico. La estructura y la disciplina visual se inspiran en su sistema,
pero la marca, el copy, los tokens, los gráficos y el contenido son de
vibloner. El repositorio fuente es solo lectura.
