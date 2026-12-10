# Paleta y contraste

La fuente de verdad es `docs/paleta.md`. Este archivo resume lo que el deck
necesita y cómo se comprueba. Si hay conflicto, manda `docs/paleta.md`.

## 1. Origen

- Cian del isotipo: `#69DFF9`.
- Gris del wordmark: `#6A6C6C`.
- Negro, blanco y gris claro de las variantes del logo.

El cian es el **único acento** de la interfaz. Los colores de proveedor son
identificadores de marca, no acentos: viven en el nombre, el monograma y el
borde del bloque. El rojo `--danger` queda para lo cerrado o bloqueado, como el
puerto 25. No se introducen naranjas, morados, verdes ni otros rojos.

## 2. Tokens del deck

| Token | Oscuro | Claro | Uso |
|---|---|---|---|
| `--bg` | `#0B0F11` | `#F4F7F8` | Fondo |
| `--surface` | `#141B1E` | `#FFFFFF` | Tarjetas, terminal, superficies |
| `--elevated` | `#1B2428` | `#EAF1F3` | Hover y segundo nivel |
| `--text` | `#F2F6F7` | `#0A0E10` | Texto principal |
| `--text-sec` | `#E4EDEF` | `#243136` | Bajadas |
| `--muted` | `#93A0A5` | `#5B6B72` | Chrome y metadatos |
| `--border` | `#243034` | `#D6E0E3` | Bordes mínimos |
| `--border-strong` | `#35454B` | `#B8C7CC` | Dots y énfasis |
| `--accent` | `#69DFF9` | `#007C99` | Texto grande y rellenos |
| `--accent-text` | `#9BEDFF` | `#05647A` | Texto pequeño acentuado y foco |
| `--accent-ink` | `#062A33` | `#FFFFFF` | Texto sobre cian |
| `--accent-soft` | `rgba(105,223,249,.12)` | `rgba(0,124,153,.10)` | Resplandor suave |
| `--danger` | `#FF5A5F` | `#B42318` | Bloqueo, negación, borde de aviso |
| `--danger-text` | `#FF9A9D` | `#B42318` | Texto de bloqueo |
| `--term-bg` | `#080D0F` | `#0B1416` | Fondo de terminal |
| `--term-text` | `#DCE9EC` | `#E4EDEF` | Texto de terminal |

### Colores de marca

Cada proveedor tiene su original (logo y borde) y una tinta `-ink` para texto
pequeño. Las tintas cumplen AA sobre el fondo de su tema; las originales no
siempre. El detalle y los ratios viven en `docs/paleta.md`.

| Marca | Original | Tinta oscura | Tinta clara |
|---|---|---|---|
| Vultr | `#007BFC` | `#4DA3FF` | `#005FCC` |
| DigitalOcean | `#0080FF` | `#4DA3FF` | `#0066CC` |
| Hetzner | `#D50C2D` | `#FF5A6E` | `#C8102E` |
| HostGator | `#1D4ED8` + `#FFD100` | `#7FA2FF` | `#1D4ED8` |
| Hostinger | `#673DE6` | `#B9A2FF` | `#5B2BC4` |
| Bluehost | `#2962FF` | `#7FA2FF` | `#1D4ED8` |
| DreamHost | `#0073EC` | `#4DA3FF` | `#005FCC` |
| GoDaddy | `#1BDBDB` + `#00A4A6` | `#4DEDED` | `#007A7C` |
| xCloud | `#1A73E8` | `#7FAEFF` | `#0B57D0` |
| CloudPanel | `#1E40AF` | `#93ACFF` | `#1E40AF` |

## 3. Reglas

1. **Cian para énfasis, no para superficies grandes.** La única superficie cian
   es la barra con scroll, translúcida.
2. **Dos cianes según el fondo.** En oscuro, `#69DFF9` sirve para texto grande y
   pequeño. En claro no cumple AA sobre blanco: `--accent` baja a `#087A93` y
   `--accent-text` a `#0B6E84`.
3. **Texto sobre cian.** En oscuro, `--accent-ink` (`#062A33`); en claro,
   blanco. Nunca blanco sobre el cian brillante.
4. **El logo no cambia de color.** En oscuro, variante blanca; en claro, la de
   color (gris + cian).
5. **La bajada usa `--text-sec` con opacidad `.74`.** No se baja de ahí sin
   comprobar contraste.
6. **Ningún color suelto.** Todo sale de estos tokens.
7. **El rojo de Hetzner no es el rojo de peligro.** `--brand-hetzner` identifica
   al proveedor; `--danger` marca lo que está cerrado o bloqueado. No se
   intercambian.
8. **Sin medallas.** La lámina de costos usa barras neutras y cifras. No hay
   oro, plata ni bronce; esos tokens no existen en el sistema.
9. **Marca no es acento.** El color del proveedor va en nombre, monograma y
   borde. Botones, foco, progreso y dots siguen en cian.
10. **Texto pequeño con tinta `-ink`.** Si falta una tinta medida, se calcula el
    contraste antes de publicar.

## 4. Contraste comprobado

| Combinación | Ratio | Cumple |
|---|---|---|
| Texto principal oscuro | 17.7:1 | AA / AAA |
| Texto principal claro | 17.3:1 | AA / AAA |
| Texto secundario (token) oscuro | 16.2:1 | AA / AAA |
| Texto secundario (token) claro | 14.0:1 | AA / AAA |
| Texto apagado oscuro | 7.1:1 | AA / AAA |
| Texto apagado claro | 5.1:1 | AA |
| Acento pequeño claro (`#0B6E84`) | 5.4:1 | AA |
| Blanco sobre barra cian | 7.8:1 | AA / AAA |
| Hetzner oscuro (`#FF5A6E`) | 6.36:1 | AA |
| Hetzner claro (`#C8102E`) | 5.46:1 | AA |
| Peligro oscuro (`#FF5A5F`) | 6.31:1 | AA |
| Peligro claro (`#B42318`) | 6.11:1 | AA |

La bajada usa `--text-sec` con opacidad `.74`: el resultado efectivo ronda
9:1 en oscuro y 6.5:1 en claro, así que sigue cumpliendo AA. El token solo no
es lo que se lee; se mide el color compuesto.

Al cambiar un token, se recalcula el ratio antes de publicar.

## 5. Uso por pieza

| Pieza | Color |
|---|---|
| Hero y declaración | `--text` |
| Palabra de acento (grande) | `--accent` |
| Bajada | `--text-sec` al `.74` |
| Chrome (contador, hint) | `--muted` |
| Botones del chrome | `--surface`, `--border`, `--text-sec` |
| Hover del chrome | `--accent` en borde y texto |
| Dots inactivos | `--border-strong` |
| Dot activo | `--accent` |
| Barra de progreso | `--accent` |
| Modal | `--surface`, `--border` |
| Foco | `--accent-text` (outline de 2 px) |
| Fondo | `--bg` plano |

## 6. Fondo

El fondo es **plano**: `--bg` en todo el viewport. No hay radiales, patrones,
texturas ni degradados de fondo. La jerarquía la hacen el tamaño, el peso, el
color y el espacio, no un resplandor.

- Si una lámina cambia el fondo, llega a los cuatro bordes.
- No se añaden degradados decorativos.
- Cualquier superficie nueva sale de `--surface` o `--elevated`.

## 7. Cómo comprobar

1. Abrir el deck en claro y oscuro.
2. Medir el texto pequeño sobre su fondo real (no sobre el token puro).
3. Confirmar AA: 4.5:1 para texto normal, 3:1 para texto grande (≥ 24 px o
   ≥ 18.66 px en negrita).
4. Revisar que el acento pequeño en claro use `--accent-text`, no `--accent`.
5. Revisar foco visible en ambos temas.
