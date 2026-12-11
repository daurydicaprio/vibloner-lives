# Índice de láminas — 000 Plantilla base de un live

Generado desde `deck.json` en cada build. No editar a mano.

- **Título:** Plantilla base de un live — vibloner
- **Bajada:** Seis láminas de ejemplo con el shell completo: portada, tesis, recorrido, requisitos, reparto y cierre.
- **Estado:** draft · versión 0.1.0
- **Láminas:** 6 · 15 minutos base (900 s)
- **Orden:** Portada → Tres reglas del sistema → El recorrido de un live → Antes de escribir → Quién hace qué → Cierre

## Tabla

| # | Tecla | Tipo | Título | Bajada | Duración |
|---|---|---|---|---|---|
| 01 | `1` | cover | Portada |  | 40s |
| 02 | `2` | statement | Tres reglas del sistema | La plantilla ya resuelve el diseño. Tú decides el tema, el recorrido y … | 180s |
| 03 | `3` | route | El recorrido de un live | De la promesa al cierre: ocho paradas, un solo hilo. | 150s |
| 04 | `4` | requirements | Antes de escribir | Cinco decisiones que evitan reescribir el deck a mitad del live. | 240s |
| 05 | `5` | split | Quién hace qué | El deck no presenta solo. Cada pieza tiene un dueño y un límite. | 180s |
| 06 | `6` | closing | Cierre |  | 110s |

## Detalle

### 01 · Portada

- **Tecla:** `1`
- **Tipo:** cover
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Abrir con el tema solo, en dos líneas grandes y sin texto pequeño.
- **Fuente:** no aplica.
- **Campos:** `line1` · `line2`
  - `line1`: Tu próximo live
  - `line2`: empieza aquí

### 02 · Tres reglas del sistema

- **Tecla:** `2`
- **Tipo:** statement
- **Modo:** recorrido base
- **Duración:** 180s
- **Objetivo:** Fijar las tres reglas que sostienen cualquier deck: una idea por lámina, piso de lectura y límite de duración.
- **Fuente:** Reglas del repositorio: references/design-system.md, references/legibilidad.md y AGENTS.md.
- **Campos:** `title` · `sub` · `stats`
  - `stats`: 3 × idea por lámina · piso de lectura · láminas como techo

### 03 · El recorrido de un live

- **Tecla:** `3`
- **Tipo:** route
- **Modo:** recorrido base
- **Duración:** 150s
- **Objetivo:** Mostrar las ocho paradas que convierten una idea en un deck publicable.
- **Fuente:** Recorrido editorial del repositorio: references/flujo-live.md.
- **Campos:** `title` · `sub` · `soonLabel` · `steps`
  - `soonLabel`: próximamente
  - `steps`: 8 × Portada · Tesis · Método · Concepto

### 04 · Antes de escribir

- **Tecla:** `4`
- **Tipo:** requirements
- **Modo:** recorrido base
- **Duración:** 240s
- **Objetivo:** Dejar claras las cinco decisiones que evitan reescribir el deck a mitad del live.
- **Fuente:** Ciclo de vida del deck: docs/ciclo-de-vida.md y references/deck-spec.md.
- **Campos:** `title` · `sub` · `items`
  - `items`: 5 × Tema · Público · Promesa · Cifras

### 05 · Quién hace qué

- **Tecla:** `5`
- **Tipo:** split
- **Modo:** recorrido base
- **Duración:** 180s
- **Objetivo:** Repartir responsabilidades entre el presentador, el deck, las fuentes y la publicación.
- **Fuente:** Reparto editorial del repositorio: AGENTS.md y docs/design.md.
- **Campos:** `title` · `sub` · `lanes`
  - `lanes`: 4 × Tú · Deck · Fuente · Índice

### 06 · Cierre

- **Tecla:** `6`
- **Tipo:** closing
- **Modo:** recorrido base
- **Duración:** 110s
- **Objetivo:** Cerrar con el lema de vibloner, sin agregar texto nuevo.
- **Fuente:** no aplica.
- **Campos:** `line` · `accent`
  - `line`: Aprende
  - `accent`: construyendo
