# Handoff — vibloner-lives

Estado de traspaso al 11 de diciembre de 2026. Este documento es para el agente
que tome el control de **vibloner-lives**. El trabajo de **racionalitico-lives**
sigue en su propio repositorio y no se mezcla con este.

## 1. Dónde estamos

- **Deck 001 «Crear tu propio hosting VPS»:** 31 láminas, versión **12.4.0**,
  estado `ready`.
- **Duración:** 918 s base (15:18) + 205 s de práctica opcional (3:25).
- **Portada:** `Crear tu propio hosting VPS` / `en solo 15 minutos`.
- **Lámina 02:** tipo `fit`, cuatro señales (aprender, ahorrar, mejores sitios,
  control) y la nota «No es para todo el mundo». Es el único bucle `fitWarn`.
- **Teclas:** `1–9 0`; `q w e r y u i o p` (11–19); `z x n` (20–22); práctica
  `s d g h` (23–26); cierre `j k l c v` (27–31).
- **Swipe:** comprobado por el autor en iPad. No hay que volver a probarlo.
- **Commit de cierre:** `dd8f17b` en `origin/main`. Repo limpio.

## 2. Qué se hizo en la última sesión

1. Se insertó la lámina 02 `fit` y se renumeró todo el deck.
2. Se creó la biblioteca reutilizable en
   `.opencode/skills/vibloner-presentaciones/references/esquemas/`:
   `README.md`, `conceptos.md`, `terminal.md`, `herramientas.md`,
   `animaciones.md`, `proveedores.json` y `herramientas.json`.
3. Se documentó la biblioteca en `docs/esquemas.md` y se enlazó desde
   `SKILL.md`, `AGENTS.md`, `docs/estructura.md`, `docs/design.md` y `README.md`.
4. Se añadió `slides[].reuse` a `deck.schema.json` y a `deck-spec.md`.
5. Se etiquetaron 20 láminas del 001 con su `reuse` (dominio, DNS, Cloudflare,
   hosting, VPS, proveedores, SSH, firewall, terminal, CloudPanel y precios).
6. Se corrigió `FUENTES.md`: 31 láminas, 12.4.0, práctica 23–26, numeración de
   todas las láminas y URL de CloudPanel.
7. Se revisó la narrativa 05/06/10/11/12 y se cerró en
   `.qa/001/PLAN-v12.md` (archivo local, ignorado por git).
8. Se verificó la tipografía de terminal: `--term-concept` y
   `--term-practice` están definidas en `shell.html` y las usa el bloque
   `term__code`.

## 3. Qué es fuente de verdad

| Pieza | Archivo |
|---|---|
| Láminas, copy, teclas, duración y `reuse` | `decks/001-vps-wordpress/deck.json` |
| Chrome, tokens, CSS y JS | `decks/001-vps-wordpress/shell.html` |
| Cifras y procedencia | `decks/001-vps-wordpress/FUENTES.md` |
| HTML y guion generados | `index.html`, `guion.md`, `INDICE.md` — no editar |
| Precios de proveedores | `references/esquemas/proveedores.json` |
| Paneles y PaaS | `references/esquemas/herramientas.json` |
| Reglas de la biblioteca | `docs/esquemas.md` y `references/esquemas/README.md` |

**Regla:** el HTML generado no se edita a mano. Se cambia `deck.json` o
`shell.html` y se reconstruye.

## 4. Comandos

```bash
npm run deck:build -- 001
npm run deck:check -- 001
npm run deck:build:all
npm run title:audit -- --all --strict
npm run legibility:audit -- --all --strict
npm run deck:new -- 002-slug "Título"
```

Validaciones de la última sesión: build y check limpios en 000 y 001; títulos y
legibilidad en 0.

## 5. Qué queda pendiente

### Duraciones 10 y 29

- La lámina 10 (Cloudflare) dura **1 s** y la 29 (WordPress gratis) dura **2 s**.
  Parecen error de captura, no una decisión editorial.
- No se corrigieron porque el total base de 918 s depende de ellas y
  reequilibrar el live exige decidir el ritmo real con el autor.
- **Siguiente paso:** acordar 30–40 s para cada una y recortar ese tiempo de
  otras láminas para no romper la promesa de 15 minutos. Después, actualizar
  `deck.json`, reconstruir y revisar `guion.md` e `INDICE.md`.

### Herramientas futuras

- `herramientas.json` es solo un registro de `id`, familia y estado.
- **No investigues comandos, requisitos ni puertos por adelantado.** Se hacen al
  crear cada lámina individual. El autor lo pidió expresamente.
- WordOps, aaPanel, FastPanel, HestiaCP, Coolify, Dokploy, Easypanel, n8n y
  Chatwoot están reservados por `id`, sin comando verificado.

### Práctica opcional

- Láminas 23–26, teclas `s d g h`. El chrome muestra «PRÁCTICA · OPCIONAL».
- El live puede saltar a `J` (CloudPanel) sin hacer la práctica.

## 6. Reglas para el siguiente agente

1. **Una idea por lámina.** Titular, una bajada, 1–3 datos y fuente.
2. **Piso de 12 px** a 1366×768. Si no cabe, se acorta o se elimina; no se
   reduce la letra.
3. **Cada cifra es rastreable** en `FUENTES.md` o en el `source` de la lámina.
4. **Si el autor cambia un precio, proveedor o comando:** actualiza primero
   `proveedores.json` o `herramientas.json`, busca el `reuse` afectado con
   `grep -rn "precios.renovacion" decks/`, actualiza `FUENTES.md` y reconstruye.
5. **No investigues paneles por adelantado.** Solo al crear la lámina.
6. **No renombres `data-key`** ni reordenes láminas sin actualizar contador,
   modal y rangos de teclas.
7. **Si cambia la portada,** regenera la miniatura con
   `npm run thumbs:build -- 001 --force` y versiona el WebP.
8. **La apertura es fija:** 01 Portada, 02 filtro de audiencia, 03 Ruta,
   04 Divide y vencerás, 05 statement, 06 tradeoff, 07 veredicto.

## 7. Dónde mirar si hay dudas

- `.qa/001/PLAN-v12.md` — plan detallado de la edición 12.4.0 (local, no
  versionado).
- `.opencode/skills/vibloner-presentaciones/SKILL.md` — sistema visual.
- `.opencode/skills/vibloner-presentaciones/references/esquemas/README.md` —
  familias, IDs y protocolo de la biblioteca.
- `docs/esquemas.md` — guía de proyecto de la biblioteca.
- `decks/001-vps-wordpress/FUENTES.md` — cifras y fuentes.

## 8. Estado de git

- Rama `main`, remoto `origin/main`.
- Último commit: `dd8f17b Añade biblioteca de esquemas y cierra la narrativa del
  001`.
- Sin cambios pendientes al crear este handoff.
