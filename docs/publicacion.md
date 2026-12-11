# Publicación

El sitio es estático y usa rutas relativas. No necesita build en el servidor:
se publica el árbol tal cual.

## Destino

GitHub Pages, rama `main`, carpeta raíz. La URL canónica provisional es:

```text
https://daurydicaprio.github.io/vibloner-lives/
```

Si cambia el usuario, el repositorio o el dominio, se actualizan:

- `link rel="canonical"` y `og:url` del índice y de cada deck;
- las URLs del JSON-LD;
- `og:image` y su ruta;
- el enlace de GitHub del pie.

## Antes de publicar

1. `npm run deck:check -- <deck>` sin errores.
2. `npm run legibility:audit -- <deck> --include-svg` en 0.
3. `npm run deck:build -- <deck>` aplicado.
4. Miniatura de la portada actualizada en `assets/thumbs/`.
5. `index.html` con la tarjeta correcta: número, estado, título, descripción,
   chips y enlace.
6. JSON-LD del índice (`ItemList`) y del deck (`HowTo`) coherentes con el copy.
7. Revisión a 1366×768, 1024×768, 1920×1080 y 1366×1024, dark y light; índice a 390×844.
8. Sin `{{SLIDES}}`, sin rutas absolutas y sin recursos remotos.

## Qué no se publica

- `.qa/` (capturas y harness de auditoría).
- `public/` (salida local de sitio, si existe).
- `node_modules/`.
- `data/raw/` (originales pesados).
- Archivos temporales, logs y respaldos.

## Caché

GitHub Pages cachea con `Cache-Control` corto, pero los navegadores y las redes
sociales pueden retener imágenes y HTML. Si cambia una miniatura o una imagen
Open Graph:

1. Cambia el nombre del archivo o añade un parámetro de versión en la URL.
2. Actualiza `og:image` y `twitter:image`.
3. Vuelve a compartir la URL.

## Releases

Cada emisión publicada se registra con:

- número y slug del deck;
- fecha de emisión;
- versión (`meta.version`);
- resumen de cambios;
- enlace a `HISTORIAL.md` del deck.

El comando `npm run deck:issue` todavía no existe en este repositorio; el
estado, la versión y el registro se actualizan a mano en `deck.json`.
