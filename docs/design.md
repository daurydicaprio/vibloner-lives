# Diseño de vibloner lives

Guía de proyecto para componer y revisar un deck. El detalle operativo vive en
la skill `vibloner-presentaciones`; esta página resume las decisiones que no
cambian de un live a otro.

- Sistema visual completo: `.opencode/skills/vibloner-presentaciones/references/design-system.md`
- Recetas por tipo: `references/composicion.md`
- Biblioteca de gráficos: `references/chart-library.md`
- Biblioteca visual: `references/visual-library.md`
- Esquemas reutilizables (VPS, dominio, DNS, terminal, paneles): `references/esquemas/` + `docs/esquemas.md`
- Paleta y tokens: `docs/paleta.md`

---

## 1. Principios

1. **Una idea por lámina.** Titular, una bajada corta, un gráfico y la fuente.
2. **El texto en pantalla es un ancla, no un guion.** Quien presenta habla y
   amplía; la lámina fija el concepto y el dato. Si una frase se puede decir en
   vivo, no se escribe dentro del gráfico.
3. **Copy simple y preciso.** Frase corta, palabra común, una sola lectura. El
   gráfico muestra; el texto nombra.
4. **La jerarquía se construye con tamaño, peso, color y espacio.** Sin líneas
   decorativas, kickers, eyebrows ni microetiquetas.
5. **Cada cifra es rastreable.** Vive en `FUENTES.md` o en el `source` de la
   lámina.
6. **Una animación que explica.** Máximo un bucle por lámina; `A` pausa y
   `prefers-reduced-motion` deja el estado final.

---

## 2. Tokens

### Color

| Token | Uso |
|---|---|
| `--bg`, `--surface`, `--elevated` | Fondo, tarjeta y superficie elevada |
| `--text`, `--text-sec`, `--muted` | Texto principal, secundario y contexto |
| `--accent`, `--accent-text`, `--accent-soft`, `--accent-line` | Acento cian y sus tintas |
| `--border`, `--border-strong` | Separación de superficies |
| `--warn-soft`, `--warn-line`, `--warn-ink` | Aviso, bloqueo o límite |
| `--brand-*` | Identidad de proveedor; solo logo, nombre y borde |

- El cian es el único acento de interfaz.
- En claro, el cian brillante no se usa como texto pequeño: se usa `-ink`.
- El fondo puede llevar un resplandor radial lento a sangre completa; nunca
  dentro de un recuadro.

### Tipografía

| Pieza | Tamaño | Peso | Interlineado |
|---|---|---|---|
| Titular | 2.05–3.9 rem | 900 | 1.03 |
| Bajada | 1.02–1.34 rem | 500 | 1.4 |
| Cuerpo | 0.92–1.16 rem | 500–850 | 1.35–1.5 |
| Etiqueta de dato | 0.86–0.92 rem | 700–800 | 1.2–1.35 |
| Fuente al pie | 0.72 rem | 500 | 1.35 |
| Chrome | 0.68–0.72 rem | 600 | 1 |

Piso de legibilidad: **12 px a 1366×768**. Si no cabe, se acorta el texto o se
cambia la forma; no se reduce la letra.

### Espacio

- Margen vertical: `clamp(64px, 8.4vh, 100px)`, simétrico.
- Margen horizontal: `clamp(40px, 6vw, 108px)`.
- Ancho máximo del stage: `1560px`.
- El aire separa grupos; no se añaden líneas para ordenar lo que el espacio ya
  ordena.

---

## 3. Anatomía de una lámina

```text
section.slide[data-key][data-title][data-source]
  .stage                 cabecera arriba, cuerpo debajo
    h2.title
    p.sub
    figura o gráfico
  .source-line           fuente al pie, generada desde source
```

- Un solo `h2.title` por lámina. La portada usa `h1.cover__line`; el cierre usa
  el wordmark.
- La cabecera no se mueve entre láminas: el titular arranca a la misma altura.
- Titular y bajada buscan una sola línea. Si no caben, se acortan.
- La fuente va en `.source-line`, fuera del stage y una sola vez.

---

## 4. Componentes

| Componente | Clase | Regla |
|---|---|---|
| Cabecera | `.head`, `.title`, `.sub` | Titular y bajada; centrada en láminas de una idea |
| Tarjeta | `.card`, `.share__card`, `.wf__card` | Superficie con `--surface`, borde suave; sin sombra dura |
| Chip | `.chip`, `.wp__chip`, `.cf__free` | Identifica estado o plan; nunca decora el titular |
| Hechos | `.share__facts` | Etiqueta pequeña + valor; tres por tarjeta |
| Terminal | `.term__bar`, `.term__code` | Fondo `--surface`, tres luces, comando legible |
| Navegador | `.browser` | Barra con URL, cuerpo con marca, datos y sitio |
| Panel de marca | `.wp__brand`, `.cf__brand` | Logo, nombre y chip; el logo no se retinta |
| Cifra | `.wp__pct`, `.stat__value` | Número grande; la unidad va en `small` |
| Waffle | `.wp__waffle` | 10×10; bloques encendidos = porcentaje |
| Ruta | `.route` | Ocho paradas fijas; icono y etiqueta, sin descripción |
| Tabla | `.zone`, `.costs__table` | Reglas horizontales permitidas; sin cebras decorativas |

Reglas de tarjeta:

- Una tarjeta no lleva más de un título, una línea de contexto y tres hechos.
- Las tarjetas de una fila comparten altura; el contenido se reparte con
  `space-between`, no con relleno.
- El acento marca la opción recomendada; la otra no se caricaturiza.

---

## 5. Gráficos

Cada gráfico responde una pregunta. El catálogo vivo está en
`references/chart-library.md`; los tipos de `copy`, en `references/deck-spec.md`.

| Familia | Pregunta | Tipos |
|---|---|---|
| Comparación | ¿Cuánto frente a cuánto? | `statement`, `renewals`, `providers`, `ladder`, `costs`, `shared` |
| Rendimiento | ¿Qué rinde de verdad? | `power` |
| Proceso | ¿En qué orden? | `route`, `requirements`, `ssh`, `sshuser`, `terminal`, `cloudpanel`, `wordpress` |
| Acceso | ¿Qué está abierto y qué no? | `mailgate`, `firewall` |
| Cobertura | ¿Dónde está y qué tan cerca? | `coverage` |
| Contexto | ¿Qué compras? | `domain`, `hosting`, `dns`, `requirements`, `vps`, `coverage` |
| Servicio | ¿Qué cubre y cuánto cuesta? | `cloudflare`, `wpfree` |
| Decisión | ¿Qué elijo y por qué? | `verdict`, `tradeoff`, `split`, `closing` |

- Trazo de 2 px como máximo; relleno suave solo para superficies.
- El dato importante va en `--accent`; el contexto, en `--muted`.
- Sin sombras duras, 3D ni degradados decorativos dentro de la figura.
- Los SVG informativos llevan `role="img"` y `aria-label`; lo decorativo,
  `aria-hidden="true"`.

---

## 6. Movimiento

- Entradas por opacidad y `translateY(14px)` con `--ease`, 0.58 s.
- Bucles de estado: 2.8–8.2 s; máximo uno por lámina.
- La ruta enciende nodos, la llave viaja, la terminal parpadea, el firewall
  escanea, el waffle se enciende y las barras crecen.
- `A` pausa; `prefers-reduced-motion` deja todo quieto y legible.

---

## 7. Empezar un deck

```bash
npm run deck:new -- 002-mi-live "Título del live"
npm run deck:build -- 002
npm run deck:check -- 002
npm run legibility:audit -- 002 --include-svg
```

`deck:new` copia `decks/000-base`, renombra número, slug y título, y deja el
estado en `draft` y la versión en `0.1.0`. La plantilla trae el shell completo,
los iconos y un recorrido de ejemplo de seis láminas.

Orden de trabajo:

1. Briefing y mapa de bloques (`references/flujo-live.md`).
2. Verificar conceptos, comandos y cifras (`vibloner-verificacion`).
3. Escribir `deck.json` y `FUENTES.md`.
4. Construir, validar y medir.
5. Revisar 1366×768, 1024×768, 1920×1080 y 1366×1024, claro y oscuro.
6. Regenerar la miniatura si cambia la portada.

---

## 8. Checklist de cierre

- [ ] Una idea por lámina; el titular se entiende sin la bajada.
- [ ] Hay un gráfico, una terminal o una tabla, no solo texto.
- [ ] La explicación está en la bajada o en la voz, no dentro del gráfico.
- [ ] Cada cifra aparece en `FUENTES.md` o en `source`.
- [ ] Ningún texto funcional por debajo de 12 px a 1366×768.
- [ ] Sin overflow en 1366×768, 1024×768, 1920×1080 y 1366×1024.
- [ ] Sin líneas decorativas, chips de relleno ni microtexto.
- [ ] La animación se entiende con `prefers-reduced-motion`.
- [ ] `deck:check`, `title:audit` y `legibility:audit` limpios.
- [ ] La miniatura corresponde a la primera lámina.
