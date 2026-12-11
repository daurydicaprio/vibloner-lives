# Estructura del repositorio

vibloner-lives publica un índice y varios decks. Cada deck es un HTML
autocontenido, offline, generado desde `deck.json`.

```text
vibloner-lives/
├── index.html                         # índice del sitio
├── package.json                       # comandos del pipeline
├── AGENTS.md                          # reglas para agentes
├── README.md                          # uso y publicación
├── assets/
│   ├── brand/                         # logos, isotipo y paleta
│   ├── charts/                        # plantillas SVG reutilizables
│   ├── icons/                         # iconos compartidos
│   ├── og/                            # imagen Open Graph
│   ├── shared/                        # mapas y recursos comunes
│   └── thumbs/                        # miniaturas 1200×675
├── decks/
│   ├── 000-base/                      # plantilla: no se publica
│   │   ├── deck.json                  # seis láminas de ejemplo
│   │   ├── shell.html                 # shell completo
│   │   ├── README.md                  # cómo usar la plantilla
│   │   ├── FUENTES.md                 # reglas citadas
│   │   └── resources/                 # iconos y logos
│   └── 001-vps-wordpress/
│       ├── deck.json                  # fuente de verdad
│       ├── shell.html                 # chrome, CSS y JS del deck
│       ├── index.html                 # generado; no editar
│       ├── guion.md                   # generado; no editar
│       ├── FUENTES.md                 # cifras y procedencia
│       └── resources/                 # logos e iconos fuente
├── docs/
│   ├── estructura.md
│   ├── ciclo-de-vida.md
│   ├── titulos.md
│   ├── publicacion.md
│   ├── design.md
│   ├── paleta.md
│   └── esquemas.md
└── .opencode/skills/
    ├── vibloner-presentaciones/
    │   ├── SKILL.md
    │   ├── references/
    │   └── scripts/
    └── vibloner-verificacion/
        └── SKILL.md
```

## Convenciones

- **Número y slug.** `decks/<NNN>-<slug>/`. El número es el prefijo y no se
  repite dentro de la carpeta.
- **Plantilla.** `decks/000-base/` no se publica ni entra al índice. Es el
  origen de `npm run deck:new`; `index.html`, `guion.md` e `INDICE.md` no se
  copian porque se regeneran.
- **Fuente de verdad.** `deck.json`. El HTML y el guion se regeneran.
- **Shell.** `shell.html` contiene el chrome, los tokens, el CSS y el JS. Es el
  único archivo que se edita a mano dentro de un deck, además de `deck.json`,
  `FUENTES.md` y `resources/`.
- **Recursos.** Los logos y SVG de proveedor viven en `resources/` y se
  incrustan en el HTML como data URI. La carpeta es fuente, no runtime.
- **Miniaturas.** `assets/thumbs/<slug>.webp` o `.png`, 1200×675. La miniatura
  es la primera lámina del deck.
- **Rutas relativas.** El índice está en la raíz; la vuelta desde un deck es
  `../../index.html`.
- **Sin red.** El deck no carga fuentes, scripts, iconos ni imágenes remotas.

## Dónde va cada cosa

| Quiero… | Voy a… |
|---|---|
| Cambiar una cifra | `decks/<slug>/deck.json` y `FUENTES.md` |
| Cambiar el copy de una lámina | `decks/<slug>/deck.json` |
| Cambiar el chrome o los tokens | `decks/<slug>/shell.html` |
| Añadir un gráfico reutilizable | skill `scripts/lib/renderers.mjs` + `references/chart-library.md` |
| Reutilizar dominio, DNS, VPS, terminal o panel | `references/esquemas/` + `docs/esquemas.md` |
| Añadir una regla de estilo | `references/design-system.md` + bitácora |
| Definir el flujo de un live | `references/flujo-live.md` + `guion.md` |
| Verificar un comando o concepto | skill `vibloner-verificacion` |
| Añadir un live | `npm run deck:new -- 002-mi-live "Título"` |
| Cambiar la plantilla | `decks/000-base/` |
| Cambiar el índice | `index.html` |
| Publicar | `docs/publicacion.md` |
