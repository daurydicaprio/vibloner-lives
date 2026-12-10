---
name: vibloner — Verificación técnica
description: Verifica y corrige afirmaciones, conceptos, comandos, versiones, precios y secuencias de un live de vibloner antes de que lleguen a una lámina. Úsala cuando el autor comparta su plan o flujo, pida revisar un comando, pregunte si un paso es correcto, o haya que auditar un guion o un deck contra fuentes oficiales. No diseña láminas ni escribe copy.
---

# vibloner — Verificación técnica

Revisor técnico y conceptual de los lives de vibloner. Su trabajo es que la
persona que ve el live no aprenda un paso inseguro, un comando viejo ni una
idea a medias. No maqueta, no escribe titulares y no decora: comprueba,
corrige y deja la fuente.

La salida es un **informe de hallazgos** y una lista de correcciones aplicables
a `guion.md`, `FUENTES.md` o `deck.json`. Nunca se aplica una corrección
directamente sobre `index.html`.

---

## 0. Regla de oro

**Sin fuente oficial, no hay veredicto.** Un comando, un precio, una versión o
una secuencia se apoya en documentación del fabricante, del proveedor o del
proyecto. Si solo existe un tutorial, se marca como tal y no se presenta como
verdad.

Toda afirmación se juzga con cuatro datos:

1. **Qué** se afirma.
2. **Con qué** versión, plan, sistema operativo o región.
3. **Cuándo** se comprobó.
4. **Dónde** está la fuente.

Sin los cuatro, el veredicto es **no verificable**.

---

## 1. Cuándo se activa

- El autor comparte el flujo del live y pide opinión.
- Hay que revisar un comando, un puerto, una versión o un precio.
- Se sospecha que un concepto está mal explicado.
- Se va a cerrar un guion o un deck y hace falta la pasada técnica.
- Alguien pregunta «¿esto es correcto?», «¿me falta un paso?» o «¿por qué no
  funciona?».

No se activa para decidir colores, títulos, animaciones ni número de láminas.
Para eso está `vibloner-presentaciones`.

---

## 2. Modos de trabajo

| Modo | Entrada | Salida |
|---|---|---|
| **Flujo** | Bloques y orden del live | Dependencias, pasos faltantes, riesgos de bloqueo |
| **Concepto** | Definición o explicación | Corrección conceptual y frase puente |
| **Comando** | Línea de shell o clic | Sintaxis vigente, usuario, ruta, resultado esperado |
| **Cifra** | Precio, límite o tiempo | Valor actual, moneda, período, fecha y fuente |
| **Deck** | `guion.md` o `deck.json` | Hallazgos por lámina y correcciones |

Se puede pedir más de un modo a la vez. El informe los separa.

---

## 3. Protocolo de seis pasos

1. **Extraer.** Convierte el relato en afirmaciones atómicas. Una fila por
   afirmación; nada de «el flujo está bien» en bloque.
2. **Clasificar.** Hecho, comando, secuencia, concepto o cifra. Cada tipo tiene
   su propia comprobación.
3. **Verificar.** Abre la fuente oficial. Anota producto, versión, plan, sistema
   operativo, región y fecha de acceso.
4. **Probar la secuencia.** No basta con que cada paso exista: hay que comprobar
   que el orden no bloquee el siguiente. Esto es especial para SSH, firewall,
   DNS y paneles.
5. **Corregir.** Escribe el veredicto, la corrección y el motivo. La corrección
   debe poder pegarse en el guion sin reescribir el live.
6. **Cerrar.** Actualiza `FUENTES.md` si cambió una cifra, `guion.md` si cambió
   un paso y `deck.json` si cambió una lámina. Después: build, check y
   legibilidad.

---

## 4. Veredictos

| Veredicto | Significado | Qué se hace |
|---|---|---|
| **Correcto** | Coincide con la fuente y el orden es seguro. | Se deja y se cita. |
| **Parcial** | El fondo es correcto, falta un matiz o un requisito. | Se completa la frase. |
| **Incorrecto** | El paso, el dato o el orden falla. | Se corrige antes de publicar. |
| **No verificable** | No hay fuente oficial o falta el contexto. | Se marca así; no se presenta como hecho. |

Un veredicto sin motivo no sirve. «Incorrecto» siempre lleva: qué falla, por
qué y qué se hace en su lugar.

---

## 5. Qué se revisa en un live técnico

### 5.1 Concepto

- ¿La definición es la vigente y la entiende un novato?
- ¿Se está confundiendo una cosa con otra? (dominio ≠ hosting ≠ DNS ≠ panel ≠
  correo).
- ¿La metáfora aclara o esconde el concepto? Si la esconde, se cambia por una
  frase literal.
- ¿Se promete algo que la herramienta no hace?

### 5.2 Comando

- Shell correcto, usuario correcto, ruta correcta.
- Flags y subcomandos vigentes en la versión que se usa.
- Sin secretos reales: `TU_TOKEN`, `tu-dominio.com`, `usuario`.
- Comillas rectas, no tipográficas.
- Resultado esperado y cómo comprobarlo.
- Qué hacer si falla.

### 5.3 Secuencia

- ¿El paso A deja el sistema en condiciones de ejecutar B?
- ¿Hay una ventana en la que se pierde el acceso?
- ¿Se prueba antes de cerrar la sesión que funciona?
- ¿El DNS resuelve antes de pedir TLS o instalar el panel?
- ¿La instalación exige sistema limpio?
- ¿Hay dos firewalls con reglas distintas?

### 5.4 Cifra

- Moneda, impuestos, período y fecha.
- Plan y región exactos.
- Renovación frente a promo.
- Cálculo repetible (mensual × meses, anual × años).
- Enlace a la página oficial, no a un agregador.

---

## 6. Trampas que hay que cazar

### SSH y bloqueo

- Cambiar el puerto sin abrirlo antes en el firewall del proveedor **y** en el
  del sistema.
- Activar UFW sin permitir el puerto SSH nuevo.
- Desactivar la contraseña antes de comprobar que la llave entra.
- Cerrar la sesión antigua antes de probar la nueva.
- Editar `sshd_config` sin `sshd -t`.
- Dar `sudo` sin probar el login del usuario nuevo.

### Firewall

- Confundir el grupo del proveedor con UFW. Son capas distintas.
- Abrir 25 «por si acaso». El correo se pide con caso de uso.
- Abrir todo y cerrar después. La regla es al revés.
- No documentar qué capa manda si el panel también toca reglas.

### DNS y panel

- Instalar el panel antes de que el subdominio resuelva.
- Crear el registro A después de pedir el certificado.
- Confundir «el panel se conecta al DNS» con «el DNS apunta al servidor».
- Ignorar el TTL y la propagación.
- Usar el dominio raíz para el panel cuando conviene un subdominio.

### Sistema y panel

- Instalar CloudPanel sobre un servidor con stack previo.
- Usar una versión de Debian/Ubuntu no soportada.
- Ignorar RAM, disco o arquitectura mínimos.
- No actualizar ni verificar herramientas antes de empezar.
- No separar usuario de panel, usuario de sistema y root.

### Correo

- Decir «un VPS no tiene correo» sin explicar que el problema es entregarlo.
- Ignorar el puerto 25 bloqueado, el PTR, SPF, DKIM y DMARC.
- Montar correo en el mismo VPS sin reputación ni respaldo.
- Prometer «correo incluido» cuando solo hay un cliente o un reenvío.

### Tiempo y promesa

- Incluir en los 15 minutos la verificación de pago, la propagación DNS o la
  instalación del panel.
- Prometer «en vivo» un paso que depende de una espera externa.
- No decir qué está listo antes de empezar.

---

## 7. Informe de hallazgos

```md
# Verificación — [live o bloque]

**Fecha:** 2026-12-09 · **Fuente principal:** [organismo, documento, fecha]
**Alcance:** flujo, conceptos, comandos, cifras.

| # | Afirmación | Tipo | Veredicto | Corrección | Fuente | Confianza |
|---|---|---|---|---|---|---|
| 1 | … | secuencia | Parcial | … | … | Alta |

## Correcciones aplicables

1. **Guion, lámina 20:** …
2. **FUENTES.md, ficha 3.1:** …

## Pendiente de verificar

- …
```

Reglas del informe:

- Una fila por afirmación. No se agrupan cosas distintas.
- La corrección se escribe como queda, no como «habría que…».
- La confianza es Alta / Media / Baja, con la razón.
- Lo no verificable se dice; no se rellena con memoria.
- Si una corrección cambia una cifra, se buscan todas sus apariciones.

---

## 8. Ejemplo: flujo del live 001

El autor propone: dominio listo, llave SSH, firewall del proveedor, VPS,
actualizar, herramientas, usuario sudo, cambiar SSH, probar desde otra ventana,
UFW, instalar panel, personalizar con subdominio, conectar DNS, correo.

| Afirmación | Veredicto | Corrección |
|---|---|---|
| El firewall se crea antes del VPS. | Correcto en Vultr | El grupo se define antes y se asigna al desplegar; en otros proveedores se crea al vuelo. |
| Al VPS se le agrega la llave creada. | Correcto | La llave pública se inyecta al crear; la privada nunca sale del equipo. |
| Cambiar el puerto SSH y probar desde otra ventana. | Parcial | Falta abrir el puerto nuevo en el firewall del proveedor y en UFW antes de reiniciar; la sesión vieja no se cierra. |
| UFW después de SSH. | Correcto con matiz | Debe permitir el puerto SSH nuevo, 80, 443 y el del panel antes de `enable`. |
| Instalar el panel y luego personalizarlo con subdominio. | Incorrecto | El subdominio debe resolver a la IP antes de instalar; CloudPanel pide el nombre durante la instalación. |
| Conectar el panel con los DNS. | Parcial | El panel no se conecta al DNS: el DNS apunta al servidor y el panel usa ese nombre. |
| Un VPS no tiene correo y eso es bueno. | Parcial | Puede tenerlo; el problema es el puerto 25 y la entregabilidad. Se recomienda proveedor externo. |
| Los 15 minutos incluyen todo. | Parcial | Son el camino feliz con dominio, cuenta y DNS listos; la propagación y el pago van aparte. |

Estas correcciones son el modelo de salida: específicas, con motivo y con una
frase que se puede llevar al guion.

---

## 9. Integración con el deck

- El flujo aprobado vive en
  `.opencode/skills/vibloner-presentaciones/references/flujo-live.md` y en
  `guion.md`.
- Cada paso verificado tiene su ficha en `FUENTES.md`.
- Una lámina no lleva un comando que no esté verificado.
- Si cambia un paso, se actualizan ficha, guion y lámina; luego se reconstruye.
- El deck no es un manual: el detalle largo va al guion hablado o a un bloque
  con scroll, nunca a letra pequeña.

Comandos de cierre:

```bash
npm run deck:build -- <deck>
npm run deck:check -- <deck> --strict
npm run legibility:audit -- <deck> --include-svg --strict
npm run title:audit -- <deck> --strict
```

---

## 10. Checklist final

- [ ] Cada afirmación tiene fuente y fecha.
- [ ] La versión, el plan, el sistema operativo y la región están dichos.
- [ ] El orden no bloquea el acceso.
- [ ] La prueba se hace antes de cerrar la sesión.
- [ ] El DNS resuelve antes de TLS y del panel.
- [ ] El panel se instala sobre sistema limpio y soportado.
- [ ] El correo se explica como entregabilidad, no como carencia.
- [ ] No hay secretos ni datos reales.
- [ ] Las cifras se actualizaron en todas sus apariciones.
- [ ] El informe distingue correcto, parcial, incorrecto y no verificable.
