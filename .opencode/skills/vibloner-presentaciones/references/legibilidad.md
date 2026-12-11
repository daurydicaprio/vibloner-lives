# Legibilidad

El piso es **12 px efectivos a 1366×768**. No es una sugerencia: un texto de
10 px no se lee proyectado ni en un portátil. Si no cabe, se acorta el copy o se
cambia la figura; no se reduce la letra.

La regla aplica a todo texto funcional:

- titulares y bajadas;
- etiquetas de gráficos, ejes, leyendas y números;
- tablas, listas, terminal, pasos y checks;
- nombres de proveedor, puertos, precios y estados.

Las **únicas excepciones** son la fuente al pie (`.source-line`) y el chrome de
navegación (`.topbar`, `.bottombar`, `.dots`, `.hint-inline`, `.modal`, `.kbd`).
Son piezas de interfaz, no contenido de la lámina. Aun así, no se usan para
meter copy que debería estar en el cuerpo.

---

## 1. Tamaños por rol

Con la escala actual, a 1366×768 el texto renderizado mide:

| Rol | Regla | 1366×768 | 1920×1080 | Mínimo |
|---|---|---|---|---|
| Titular (`.title`) | `clamp(2.05rem, 4.35vw, 3.9rem)` | 59.4 px | 62.4 px | 32.8 px |
| Bajada (`.sub`) | `clamp(1.02rem, 1.5vw, 1.34rem)` | 20.5 px | 21.4 px | 16.3 px |
| Portada | `clamp(2.9rem, 5.55vw, 6.7rem)` | 75.8 px | 106.6 px | 46.4 px |
| Cifra de tesis | `clamp(2.1rem, 4.2vw, 3.8rem)` | 57.4 px | 60.8 px | 33.6 px |
| Terminal | `clamp(1.32rem, 1.9vw, 1.6rem)` | 25.9 px | 25.6 px | 21.1 px |
| Terminal de práctica | `clamp(0.98rem, 1.25vw, 1.12rem)` | 17.1 px | 17.9 px | 15.7 px |
| Etiquetas y tablas | 0.86–1.08 rem | 13.8–17.3 px | 13.8–17.3 px | 12 px |
| Fuente al pie | `0.72rem` | 11.5 px | 11.5 px | excepción |
| Chrome | 0.68–0.72 rem | 10.9–11.5 px | 10.9–11.5 px | excepción |

Los SVG se miden por su tamaño efectivo: `font-size` del viewBox multiplicado
por la escala del `getScreenCTM()`. Un `18px` dentro de un `viewBox="0 0 1140
370"` que se pinta a 1140 px mide 18 px; un `11px` mide 11 px y no pasa.

La **terminal de práctica** usa una escala menor que la terminal de concepto:
los comandos reales son largos y cada fila debe seguir completa y copiable. A
1366×768 mide 17,1 px, casi el doble del piso de 12 px; la fila completa manda
sobre el tamaño de la letra. Si un comando no cabe a esa escala, se parte en dos
líneas físicas con continuación, no se baja más el `font-size`.

---

## 2. Cómo corregir

En orden de preferencia:

1. **Acortar.** Quitar palabras hasta que quepa.
2. **Partir.** Convertir una lámina en dos.
3. **Cambiar la figura.** Una tabla de 7 filas puede ser una barra de 3 datos
   más una nota.
4. **Subir el nivel de abstracción.** Menos detalle en pantalla; el detalle va
   al guion.
5. **Eliminar.** Si el dato no cambia la decisión, no va.

Lo que no se hace: bajar el `font-size`, usar `transform: scale()`, apretar el
interlineado por debajo de 1.35 o reducir el padding del stage.

### 2.1 Microtexto

El piso de 12 px es el límite absoluto, no el objetivo. El texto de lectura se
queda en 14–16 px o más; las etiquetas de dato, en 12–14 px. El **microtexto
decorativo no existe**:

- remates, aclaraciones, “desliza”, “usa las flechas”, “fin”;
- avisos que no cambian la decisión;
- una línea que repite el titular o la fuente;
- cualquier texto que solo existe para rellenar un hueco.

Si una línea no aporta, se elimina. No se encoge para que quepa y no se usa
como textura. Un hueco vacío se resuelve con aire, no con letra pequeña.

---

## 3. Aire y overflow

- Margen superior: `clamp(64px, 8.4vh, 96px)` (`--stage-pad-top`).
- Margen inferior: `clamp(92px, 11vh, 112px)` (`--stage-pad-bottom`). No es
  simétrico: ahí viven la fuente (`.source-line`, a 46 px del borde) y los dots.
- Margen horizontal: `clamp(40px, 6vw, 108px)`.
- El stage no supera `1560px` de ancho.
- La cabecera queda anclada arriba y el cuerpo empieza debajo; el contenido no
  invade el topbar ni los dots. La fuente vive en `.source-line`, fuera del
  stage.
- Nada de scroll vertical dentro de una lámina.
- El código y las tablas anchas pueden tener scroll horizontal dentro de su
  bloque, nunca en el `body`.
- A 1366×768 y 1920×1080 no debe haber recortes ni solapamientos. En iPad
  horizontal se valida además 1366×1024 y, para las láminas de práctica,
  1024×768.
- Los gráficos altos (mapa, cuadrante) se limitan por altura de viewport, no solo
  por ancho: `width: min(100%, calc((100vh - 440px) * ratio))`. Si no, a
  1366×768 empujan el titular contra el topbar o la fuente contra la figura.
- La fuente se escribe una sola vez en `source`; no se duplica como nota dentro
  de la lámina.

### 3.1 Ritmo mínimo

El aire se mide entre grupos, no entre líneas sueltas. Mínimos a 1366×768:

| Relación | Mínimo | Token |
|---|---|---|
| Titular → bajada | 12 px | `--space-1` |
| Bajada → cuerpo | 22 px | `--stage-gap` |
| Grupo → grupo | 20 px | `--space-3` |
| Tarjeta → tarjeta | 20 px | `--space-3` |
| Fila de lista → fila | 10 px | `--space-2` |
| Borde superior → cabecera | 64 px | `--stage-pad-top` |
| Último contenido → fuente | 92 px | `--stage-pad-bottom` |

Reglas:

- El `gap` del contenedor manda; no se suman márgenes sueltos.
- Si dos grupos se ven pegados, se sube el `gap` del padre antes de tocar los
  hijos.
- Si al subir el aire aparece overflow, se acorta copy o se parte la lámina.
  No se recupera el espacio bajando la letra.
- Una lámina con más de tres grupos de contenido se divide.
- El aire no se decora con líneas: la separación se ve, no se dibuja.

---

## 4. Auditoría

```bash
npm run legibility:audit -- 001
npm run legibility:audit -- 001 --include-svg
npm run legibility:audit -- --all --strict
```

- Mide a 1366×768 con Chromium headless y `prefers-reduced-motion`.
- Recorre cada lámina y reporta el texto por debajo del umbral.
- `--include-svg` mide etiquetas dentro de SVG.
- `--strict` falla con cualquier hallazgo y es la puerta de calidad.
- El reporte crudo queda en `.qa/legibility/` (ignorado).

Criterio de cierre: **0 hallazgos** con `--include-svg` y `--strict`.

---

## 5. Checklist manual

- [ ] 1366×768 y 1920×1080, dark y light.
- [ ] iPad horizontal (1366×1024) y 1024×768 en las láminas de práctica.
- [ ] Ningún texto funcional < 12 px.
- [ ] Ningún texto se sale de su tarjeta, columna o SVG.
- [ ] El titular no choca con el topbar ni con la fuente al pie.
- [ ] La fuente al pie se lee sin esfuerzo y no tapa datos.
- [ ] Las etiquetas de Miami, Atlanta y Santo Domingo no se solapan.
- [ ] En móvil, el índice no tiene scroll horizontal; el deck mantiene el piso.
- [ ] Con `prefers-reduced-motion`, todo aparece completo y legible.
