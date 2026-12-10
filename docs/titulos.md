# Títulos

La regla completa vive en
`.opencode/skills/vibloner-presentaciones/references/titles.md`. Este archivo es
el resumen operativo.

## Regla

- Una idea por titular; ideal ≤ 60 caracteres, máximo 75.
- Sin dos puntos, sin doble pregunta, sin clickbait.
- Sujeto concreto + verbo + consecuencia.
- Sin adjetivos vacíos: “el mejor”, “increíble”, “brutal” no son datos.
- Sin punto final.
- Sin mayúsculas de énfasis; solo siglas.
- Sin metáfora que necesite la bajada para entenderse.
- La bajada no repite el titular; ideal ≤ 90 caracteres, máximo 110.
- Titular y bajada buscan una sola línea a 1366×768. Si no caben, se acorta el
  texto; no se parte ni se reduce la letra.

## El patrón

Todo titular cabe en una de estas cuatro fórmulas:

1. **Qué es + para qué** — «El DNS traduce el nombre».
2. **Qué pasa + consecuencia** — «El hosting barato no es tan barato».
3. **Cifra + significado** — «Un tercio de la web usa WordPress».
4. **Decisión + efecto** — «Abre solo lo que usas».

Si el titular no cabe, se reescribe. No se maquilla con la bajada.

## Voz vibloner

- Tuteo, directo, sin condescendencia.
- Público completo novato: el término se explica antes de usarlo.
- Se recomienda por costo y uso real, no por afiliación.
- Cuando hay una opinión, se dice que es una opinión y se sostiene con datos.

## Revisión

```bash
npm run title:audit -- 001
npm run title:audit -- 001 --strict
```

El script revisa longitud, dos puntos, doble pregunta, punto final, mayúsculas
completas, clickbait, adjetivos vacíos, títulos repetidos, bajadas que repiten
el titular y bajadas largas. `--strict` falla con cualquier hallazgo.

El QA manual cubre lo que el script no puede: metáforas, naturalidad, una sola
idea y que titular y bajada quepan en una línea.
