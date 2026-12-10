# Índice, tarjeta y publicación

El índice (`index.html`) es la portada del proyecto: hero, tarjetas de lives y
pie. Cada live tiene una tarjeta; solo los publicados son enlaces.

## 1. Estructura de una tarjeta

### Live publicado

```html
<a class="deck-card deck-card--feature deck-card--link" id="live-01"
   href="decks/001-vps-wordpress/index.html"
   aria-label="Abrir el live 01: …">
  <div class="deck-thumb">
    <img src="assets/thumbs/001-vps-wordpress.png"
         alt="Miniatura del live 01: Crear tu propio hosting VPS en solo 15 minutos"
         width="1200" height="675" fetchpriority="high" />
    <div class="deck-tags">
      <span class="deck-num">01</span>
      <span class="deck-status deck-status--available"><i aria-hidden="true"></i>Disponible</span>
    </div>
  </div>
  <div class="deck-body">
    <h3 class="deck-title">…</h3>
    <p class="deck-desc">…</p>
    <div class="deck-meta">
      <span>VPS</span>
      <span>WordPress</span>
      <span>CloudPanel</span>
      <span>Correo</span>
      <span>Costos</span>
    </div>
    <span class="deck-cta">
      Abrir el live
      <svg …>…</svg>
    </span>
  </div>
</a>
```

### Live próximo

Igual, pero:

- El contenedor es `<article class="deck-card">`, **no** un enlace.
- El estado es `deck-status--soon` con el texto `Próximamente`.
- El cierre es `<span class="deck-cta deck-cta--muted">Se anuncia pronto</span>`.
- No lleva `id` de ancla ni `href`.

Regla: una tarjeta próxima **no es un enlace**. No se inventa una URL para algo
que todavía no existe.

## 2. Piezas de la tarjeta

| Pieza | Contenido | Regla |
|---|---|---|
| `deck-num` | `01`, `02`, … | Dos dígitos, sin ceros decorativos extra |
| `deck-status` | Disponible / Próximamente | Solo dos estados |
| `deck-title` | Título del live | El mismo del deck y del JSON-LD |
| `deck-desc` | Una o dos frases | Herramientas + promesa |
| `deck-meta` | 2–4 chips | Herramientas o temas, sin repetir el título |
| `deck-cta` | “Abrir el live” | Solo en publicados |
| `deck-thumb` | 1200×675 | PNG generado desde un SVG editable |

## 3. Miniatura

- Tamaño: **1200×675** (16:9).
- Fuente editable: SVG en `assets/thumbs/<slug>.svg`; PNG de publicación en
  `assets/thumbs/<slug>.png`.
- El PNG se genera con `rsvg-convert -w 1200 -h 675 entrada.svg -o salida.png`.
  No se captura una pantalla ni se edita a mano.
- Composición **crop-safe**: la tarjeta destacada recorta la imagen a una franja
  ancha (~3:1). Lo esencial (título) vive en el centro; el wordmark va arriba y
  la ruta al pie, para que el recorte no corte nada importante.
- Debe llevar: la promesa del live y el wordmark. Puede llevar la ruta como
  firma. No lleva chips ni el pie «01 — …»: la tarjeta ya da número, estado y
  título.
- No debe llevar: capturas borrosas, texto menor a 12 px, colores fuera de la
  paleta ni un proveedor que el deck no destaque.
- `alt`: “Miniatura del live NN: …”.
- En móvil se ve la pieza completa; en la tarjeta ancha, solo el título
  centrado. Hay que revisar ambos recortes antes de publicar.

## 4. JSON-LD del índice

El índice usa `ItemList`. Cada live publicado lleva `url`; los próximos solo
`name`.

```json
{
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Lives de vibloner",
  "url": "https://daurydicaprio.github.io/vibloner-lives/",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Crear tu propio hosting VPS",
      "description": "Dominio, DNS, llave SSH, VPS, firewall, CloudPanel, WordPress y correo en 15 minutos, con el costo real frente al hosting compartido.",
      "image": "https://daurydicaprio.github.io/vibloner-lives/assets/thumbs/001-vps-wordpress.png",
      "url": "https://daurydicaprio.github.io/vibloner-lives/decks/001-vps-wordpress/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Diseño UX/UI con Figma"
    }
  ]
}
```

Reglas:

- `position` empieza en 1 y no se salta.
- El `name` coincide con el título de la tarjeta.
- La `url` coincide con el `href` de la tarjeta y con el canonical del deck.
- Al publicar un live nuevo, se le añade `url` y se actualiza el orden.

## 5. JSON-LD del deck

Cada deck usa `PresentationDigitalDocument`:

```json
{
  "@context": "https://schema.org",
  "@type": "PresentationDigitalDocument",
  "name": "Crear tu propio hosting VPS en 15 minutos",
  "description": "Dominio, DNS, llave SSH, VPS, firewall, CloudPanel, WordPress y el costo real frente al hosting compartido.",
  "inLanguage": "es-DO",
  "timeRequired": "PT15M",
  "image": "https://…/assets/thumbs/001-vps-wordpress.png",
  "author": { "@type": "Organization", "name": "vibloner" },
  "about": ["VPS", "Hosting compartido", "DNS", "CloudPanel", "WordPress", "SSH", "Correo"]
}
```

- `timeRequired` solo se pone si el tiempo está confirmado.
- No se usa `HowTo` si el deck no enseña pasos de instalación.
- Si cambia una ruta, se actualiza aquí y en los metadatos.

## 6. Metadatos que viajan juntos

Al cambiar el copy o una URL, revisar en **índice y deck**:

- `<title>` y `<meta name="description">`.
- `link rel="canonical"`.
- `og:title`, `og:description`, `og:url`, `og:image`.
- `twitter:title`, `twitter:description`, `twitter:image`.
- JSON-LD.

## 7. Publicación

- Rutas relativas: sirve en GitHub Pages sin build en el servidor.
- URL provisional: `https://daurydicaprio.github.io/vibloner-lives/`.
- Si cambia el usuario, el repo o el dominio, se actualizan todas las URLs
  canónicas, `og:url` y JSON-LD.
- GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / root**.
- No se añade `package.json`, workflow de build ni dependencias.

## 8. Checklist de un live nuevo

- [ ] `decks/<NNN>-<slug>/index.html` creado desde el deck 001.
- [ ] Título, descripción, canonical, Open Graph y JSON-LD actualizados.
- [ ] Portada, ruta, láminas y cierre con el contenido del live.
- [ ] Miniatura 1200×675 en `assets/thumbs/` (SVG fuente + PNG con
      `rsvg-convert`), revisada en la tarjeta ancha y a 390 px.
- [ ] Tarjeta en `index.html` con número, estado, título, descripción, chips y
      enlace.
- [ ] `ItemList` del índice actualizado.
- [ ] Enlace del índice al deck y vuelta `../../index.html`.
- [ ] QA en 1366×768, 1920×1080 y 390×844, claro y oscuro.
