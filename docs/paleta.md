# Paleta de vibloner

La paleta sale de los SVG de marca:

- Cian del isotipo: `#69DFF9`.
- Gris del wordmark: `#6A6C6C`.
- Negro, blanco y gris claro de las variantes del logo.

El cian es el **único acento** de la interfaz. El gris y los neutros fríos
sostienen las superficies. Los colores de proveedor son **identificadores de
marca**, no acentos: viven en su nombre, su monograma y el borde de su bloque.
Hay además un rojo semántico de bloqueo/negación (`--danger`) para lo que está
cerrado, como el puerto 25. No se introducen naranjas, morados ni rojos fuera de
esos usos.

> Sin medallas. La lámina de costos compara con barras neutras y cifras; no usa
> oro, plata ni bronce. Esos tokens se retiraron del shell y no forman parte del
> sistema.

## Tokens

Los valores viven en `decks/<slug>/shell.html`. Esta tabla es la referencia
humana; si hay conflicto, manda el shell y se corrige este archivo.

| Token | Oscuro | Claro | Uso |
|---|---|---|---|
| `--bg` | `#0B0F11` | `#F4F7F8` | Fondo de la página |
| `--surface` | `#141B1E` | `#FFFFFF` | Tarjetas, terminal, superficies |
| `--elevated` | `#1B2428` | `#EAF1F3` | Hover y segundo nivel |
| `--border` | `#243034` | `#D6E0E3` | Bordes mínimos |
| `--border-strong` | `#35454B` | `#B8C7CC` | Énfasis y dots |
| `--text` | `#F2F6F7` | `#0A0E10` | Texto principal |
| `--text-sec` | `#E4EDEF` | `#243136` | Bajadas |
| `--muted` | `#93A0A5` | `#5B6B72` | Metadatos y chrome |
| `--accent` | `#69DFF9` | `#007C99` | Texto grande y rellenos |
| `--accent-text` | `#9BEDFF` | `#05647A` | Texto pequeño acentuado y foco |
| `--accent-ink` | `#062A33` | `#FFFFFF` | Texto sobre cian |
| `--accent-soft` | `rgba(105,223,249,.12)` | `rgba(0,124,153,.10)` | Resplandor suave |
| `--danger` | `#FF5A5F` | `#B42318` | Bloqueo, negación, borde de aviso |
| `--danger-text` | `#FF9A9D` | `#B42318` | Texto de bloqueo |
| `--term-bg` | `#080D0F` | `#0B1416` | Fondo de terminal |
| `--term-text` | `#DCE9EC` | `#E4EDEF` | Texto de terminal |

## Colores de marca

Los colores de proveedor identifican marcas: viven en el nombre, el monograma,
el borde del bloque y el logo. **No sustituyen al cian**: el acento de
interfaz sigue siendo `--accent`. Cada marca tiene dos valores: el original para
logos y bordes, y una tinta `-ink` para texto pequeño que cumple AA en cada tema.

| Marca | Original | Tinta oscura | Tinta clara | Uso en el deck |
|---|---|---|---|---|
| Vultr | `#007BFC` | `#5BAEFF` | `#0067D6` | Nombre, borde, barras y logo |
| DigitalOcean | `#0080FF` | `#5BAEFF` | `#0067D6` | Nombre y logo |
| Hetzner | `#D50C2D` | `#FF6B80` | `#C00A28` | Nombre, borde y precio |
| HostGator | `#1D4ED8` + `#FFD100` | `#8FB0FF` | `#1D4ED8` | Nombre |
| Hostinger | `#673DE6` | `#B9A2FF` | `#5A32D8` | Nombre |
| SiteGround | `#F26B2A` | `#FFA375` | `#C24A0F` | Nombre |
| Bluehost | `#2962FF` | `#8FB0FF` | `#2050D8` | Nombre |
| DreamHost | `#0073EC` | `#62B6FF` | `#0063C7` | Nombre |
| GoDaddy | `#00A4A6` | `#4DEDED` | `#007E80` | Nombre |
| CloudPanel | `#1E40AF` | `#93ACFF` | `#1E40AF` | Reserva del sistema |

Contraste de las tintas (WCAG, texto normal): todas superan 4.5:1 sobre su
fondo. Las originales no siempre lo cumplen —Vultr `#007BFC` da 3.72:1 sobre
`#F4F7F8`—, por eso no se usan para texto.

## Reglas

1. **Cian para énfasis, no para superficies grandes.** La única superficie cian
   es la barra con scroll, translúcida.
2. **Dos cianes según el fondo.** En oscuro, `#69DFF9` sirve para texto grande y
   pequeño. En claro no cumple AA sobre blanco: `--accent` baja a `#087A93` y
   `--accent-text` a `#0B6E84`.
3. **Texto sobre cian.** En oscuro, `--accent-ink` (`#062A33`); en claro,
   blanco. Nunca blanco sobre el cian brillante.
4. **El logo no cambia de color.** En oscuro, variante blanca; en claro, la de
   color (gris + cian). Sobre la barra con scroll, siempre la blanca.
5. **La bajada usa `--text-sec` con opacidad `.74`.** No se baja de ahí sin
   comprobar contraste.
6. **Ningún color suelto.** Todo sale de estos tokens.
7. **El rojo de Hetzner no es el rojo de peligro.** `--brand-hetzner` identifica
   al proveedor; `--danger` marca lo que está cerrado o bloqueado. No se
   intercambian.
8. **Los logos de terceros conservan su color de marca.** No se retintan.
9. **El color de marca no invade la interfaz.** El nombre, el borde del bloque y
   el logo pueden llevarlo; los botones, el foco, la barra de progreso y los
   dots siguen en cian.
10. **Para texto pequeño se usa la tinta `-ink`.** La original se reserva para
    logos y bordes. Si una marca nueva no tiene tinta medida, se calcula el
    contraste antes de usarla.

## Contraste comprobado

| Combinación | Ratio | Cumple |
|---|---|---|
| Texto principal sobre `--bg` (oscuro) | 17.7:1 | AA/AAA |
| Texto principal sobre `--bg` (claro) | 17.3:1 | AA/AAA |
| Texto secundario sobre `--bg` (oscuro) | 16.2:1 | AA/AAA |
| Texto secundario sobre `--bg` (claro) | 14.0:1 | AA/AAA |
| `--muted` sobre `--bg` (oscuro) | 7.1:1 | AA |
| `--muted` sobre `--bg` (claro) | 5.1:1 | AA |
| `--accent-text` sobre blanco (claro) | 5.4:1 | AA |
| Blanco sobre barra cian | 7.8:1 | AA/AAA |
| `--hetzner` sobre `--bg` (oscuro) | 6.36:1 | AA |
| `--hetzner` sobre `--bg` (claro) | 5.46:1 | AA |
| `--danger` sobre `--bg` (oscuro) | 6.31:1 | AA |
| `--danger` sobre `--bg` (claro) | 6.11:1 | AA |

## Archivos

- `assets/brand/vibloner-paleta.svg` — muestra visual de los tokens.
- `assets/brand/vibloner-logo-white.svg` — logo para fondo oscuro.
- `assets/brand/vibloner-logo-colors.svg` — logo para fondo claro.
- `assets/brand/vibloner-isotipo.svg` — favicon y marca corta.

Si llega una guía de marca oficial, se actualizan los tokens del shell y este
archivo; no se añaden colores sueltos.

Tipografía, espacio, composición y movimiento: `references/design-system.md` en
la skill.
