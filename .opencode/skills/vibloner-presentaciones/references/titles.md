# Voz y títulos llanos

## Principio

Un titular es la idea que el público debe poder repetir al día siguiente. Si
necesita explicación, no es titular. Si suena a titular de prensa o a hilo de
redes, sobra.

vibloner habla en **tuteo**, directo, sin condescendencia y sin hype. El público
es un completo novato: se explica el término antes de usarlo.

## El patrón

Todo titular cabe en una de estas cuatro fórmulas. Si no cabe, no está listo.

| Patrón | Qué hace | Ejemplo |
|---|---|---|
| **Qué es + para qué** | Define sin rodeos. | «El DNS traduce el nombre» |
| **Qué pasa + consecuencia** | Instala una idea con un hecho. | «El hosting barato no es tan barato» |
| **Cifra + significado** | Pone el número a hablar. | «Un tercio de la web usa WordPress» |
| **Decisión + efecto** | Convierte la idea en acción. | «Abre solo lo que usas» |

Variantes válidas: `[sujeto] + [verbo] + [consecuencia]` y `[dos datos en
contraste]`. Lo importante es que el sujeto sea concreto y el verbo diga algo.

### El test del novato

Lée el titular en voz alta, sin la bajada, a alguien que no sabe del tema.
Después pregúntale qué entendió.

- Si lo repite con sus palabras, pasa.
- Si pregunta «¿y eso qué es?», falla: falta el sujeto o sobra la metáfora.
- Si necesita la bajada para tener sentido, el titular no es titular.

### El test de la línea

A 1366×768, el titular y la bajada deben ocupar **una sola línea** siempre que
el contenido lo permita. Si no caben:

1. se acorta el texto;
2. se elimina una palabra que no cambia la idea;
3. se parte la lámina en dos.

No se parte el titular en dos líneas por comodidad y no se reduce la letra. En
láminas de una sola idea o tesis, titular y bajada se centran.

## Reglas duras

1. **Una idea por titular.** Ideal ≤ 60 caracteres; máximo duro 75.
2. **Sin dos puntos.** Nada de “Esto: lo otro”.
3. **Sin doble pregunta.** Una sola interrogante por lámina, y solo si la
   respuesta está en los datos.
4. **Sujeto concreto + verbo + consecuencia.**
   “El DNS traduce.”, “El correo va aparte.”, “El firewall cierra.”
5. **Sin jerga ni siglas sin glosar.** VPS, DNS, SSH y TCO se explican en la
   bajada o en la lámina anterior.
6. **Sin adjetivos vacíos.** “Increíble”, “brutal”, “el mejor”, “verdadero” no
   son datos. Si no se puede verificar, no va.
7. **Sin clickbait.** Prohibido “el verdadero”, “la trampa”, “lo que nadie te
   dice”, “esto es lo que pasa”.
8. **Sin mayúsculas de énfasis.** Sentence case. Las siglas se quedan en
   mayúscula. La portada puede usar display; el resto, no.
9. **La bajada no repite el titular.** Aporta unidad, corte o advertencia.
10. **El `title` interno también se escribe llano.** Es el tooltip del dot y
    aparece en `guion.md`.
11. **Sin punto final.** El titular no cierra con punto. Los puntos internos
    que separan dos oraciones se conservan si son necesarios; el último, no.
12. **Sin metáfora sin explicación.** “El hosting es la casa” solo vale si la
    bajada dice qué significa. Si la metáfora hace trabajar de más al lector,
    se cambia por la frase literal.
13. **La bajada también es una línea.** Ideal ≤ 90 caracteres; máximo duro 110.
    Si no cabe, se acorta.

> Nota de migración: el deck 001 conserva algunos titulares metafóricos
> (“Divide y vencerás”, “Una computadora que no duerme”). Se corrigen cuando se
> toque esa lámina; toda lámina nueva nace con el patrón.

## Fórmulas útiles

- `[Sujeto] + [verbo] + [consecuencia]`
  - “El DNS traduce.”
  - “El dominio se alquila.”
  - “El correo va aparte.”
- `[Cifra] + [qué significa]`
  - “Dos gigas, tres precios.”
  - “38 % de la web.”
- `[Decisión] + [efecto]`
  - “El firewall cierra lo que no usas.”
  - “CloudPanel instala solo.”

## Antes y después

| Antes | Después |
|---|---|
| “CloudPanel, el mejor panel para sitios web con WordPress.” | “CloudPanel instala WordPress en un comando” |
| “¿Es importante el dinero para ti?” | “El precio real a cinco años” |
| “WordPress no es un blog.” | “WordPress mueve un tercio de la web” |
| “¿Qué es un VPS y por qué lo necesitas?” | “Un VPS es una computadora rentada” |
| “Divide y vencerás.” | “El VPS se queda con la web” |
| “Una computadora que no duerme.” | “Un VPS es una computadora rentada” |
| “Tres puertas, la misma casa.” | “Tres proveedores, el mismo plan” |
| “El hosting es la casa.” | “El hosting guarda tus archivos” |

## Checklist manual

- [ ] ¿Se puede leer en voz alta sin trabarse?
- [ ] ¿Un novato entiende la idea sin la bajada?
- [ ] ¿La bajada añade algo que el titular no dice?
- [ ] ¿Hay dos ideas escondidas en una frase?
- [ ] ¿Alguna palabra es adorno?
- [ ] ¿El titular cabe en una línea a 1366×768?
- [ ] ¿La bajada cabe en una línea a 1366×768?
- [ ] ¿El titular sigue uno de los cuatro patrones?
- [ ] ¿La metáfora, si existe, se explica sola?

## Auditoría

```bash
npm run title:audit -- 001
npm run title:audit -- 001 --strict
```

Revisa:

- longitud del titular (ideal 60, máximo 75) y de la bajada (ideal 90, máximo
  110);
- dos puntos, doble pregunta, punto final;
- mayúsculas completas de énfasis;
- clickbait y adjetivos vacíos;
- títulos repetidos;
- bajada que repite el titular;
- portada y cierre con texto.

`--strict` falla con cualquier hallazgo. El QA manual cubre lo que el script no
puede: metáforas, naturalidad y una sola idea.
