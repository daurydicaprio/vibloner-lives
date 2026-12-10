# Flujo del live

Una presentación no empieza en la primera lámina: empieza en la conversación
que define qué se va a transmitir y cómo se va a recorrer. Esta referencia es
el contrato de arranque de la skill. Sin briefing no se escribe copy; sin mapa
de flujo aprobado no se toca `deck.json`.

---

## 1. Briefing breve (5 preguntas)

Se pregunta una vez, en un solo bloque, y se espera la respuesta. No se
interroga por gusto: cada pregunta tapa un hueco que después se convierte en
una lámina de relleno.

1. **Promesa.** ¿Qué debe saber o poder hacer la persona al terminar? Una
   frase, con un resultado observable.
2. **Público.** ¿Quién es y qué sabe ya? Si es novato, cada término se explica
   antes de usarlo.
3. **Recorrido.** ¿Cómo se divide el live? Bloques, orden y minutos
   aproximados. Qué se cuenta y qué se demuestra.
4. **Prerrequisitos.** ¿Qué debe estar listo antes de empezar? Dominio,
   cuenta, pago verificado, DNS, llave SSH, sistema operativo, versión.
5. **Riesgos.** ¿Qué puede fallar, tardar o quedar fuera del vivo? Pagos,
   propagación, instalación, puertos, correo.

Si el autor ya contó el flujo, no se repiten las cinco: se resume lo entendido,
se marcan los huecos y se pregunta solo lo que falta. El briefing completo no
debe ocupar más de una pantalla.

### Plantilla para preguntar

> Cuéntame en 5–8 líneas: (1) qué quieres que la persona sepa o haga al final;
> (2) cómo será el live, bloque por bloque, y qué se demuestra en vivo; (3) qué
> debe estar listo antes de empezar; (4) qué puede fallar o tardar; (5) quién es
> el público y qué fuentes tienes. Con eso te propongo el mapa de láminas y los
> cambios antes de escribir el copy.

### Lo que no se pregunta

- Colores, tipografías o animaciones: los decide el sistema visual.
- Cuántas láminas: sale del mapa de flujo.
- Qué herramienta usar: sale de la investigación, no del gusto.

---

## 2. Mapa de flujo

Antes de escribir una lámina se entrega una tabla como esta y se pide
aprobación. Los números son un ejemplo de formato; el mapa real del 001 está en
la sección 5.

| Bloque | Pregunta del público | Láminas | Min | En vivo | Prerrequisito | Riesgo |
|---|---|---|---|---|---|---|
| Apertura | ¿De qué va esto? | 01–02 | 1,2 | No | — | Ninguno |
| Ruta y reparto | ¿Qué se queda en el VPS? | 03–05 | 1,8 | No | — | Ninguno |
| Conceptos | ¿Qué estoy comprando? | 06–09 | 2,4 | No | — | Ninguno |
| Mercado | ¿Cuánto cuesta de verdad? | 10–16 | 4,1 | No | Precios fechados | Precio volátil |
| Correo y fallos | ¿Qué me puede trancar? | 17–18 | 1,1 | No | — | Puerto 25 |
| Práctica base | ¿Cómo se hace? | 19–21 | 3,3 | Opcional | Dominio, DNS, llave, cuenta | Lockout, DNS, panel |
| Práctica guiada | ¿En qué orden, con qué comandos? | 22–25 | 3,4 | Opcional | Sesión root abierta | Lockout, 2026 cerrado |
| Panel y sitio | ¿Cómo queda la web? | 26–27 | 1,3 | No | DNS propagado | DNS, SSL |
| Cierre | ¿Qué me llevo? | 28–29 | 1,2 | No | Cifras cerradas | Ninguno |

Reglas del mapa:

- **Un bloque = una pregunta del público.** Si un bloque responde dos
  preguntas, se parte.
- **La práctica va en orden de dependencia, no de importancia.** Primero lo
  que desbloquea lo siguiente.
- **Lo que ya está listo no se hace en vivo.** Se dice «ya está listo» y se
  muestra el resultado. El vivo solo hace lo que enseña algo.
- **Cada paso en vivo tiene un plan B.** Si falla, se sigue con la lámina y se
  explica qué se haría. El live no muere por un `apt`.
- **Un paso que deja más de 90 s de espera muere.** Se prepara antes, se
  acelera o se corta.
- **La duración se suma.** La suma de bloques debe dar el minuto exacto del
  live base. La práctica opcional se suma aparte y se marca como tal; no se
  esconde dentro del minuto prometido.

---

## 3. El campo de batalla

El bloque práctico es el que más se rompe. Se ordena por dependencias reales:

1. **Identidad y acceso.** Dominio comprado, DNS con TTL bajo, llave SSH
   creada y probada.
2. **Borde.** Grupo de firewall del proveedor con solo los puertos necesarios:
   SSH, 80, 443 y el del panel. El puerto de correo se pide aparte.
3. **Máquina.** VPS creado con la llave SSH inyectada. Se anota IP, usuario y
   sistema operativo.
4. **Base del sistema.** Actualizar paquetes, verificar herramientas
   (`nano`, `wget`, `curl`, `htop`), crear usuario con `sudo`.
5. **Acceso endurecido.** Cambiar el puerto SSH, desactivar root y contraseña.
   Antes de reiniciar: abrir el puerto nuevo en el firewall del proveedor y en
   el del sistema. Probar desde **otra** sesión sin cerrar la actual.
6. **Firewall interno.** UFW con el puerto SSH nuevo, 80, 443 y el del panel.
   Se activa solo después de permitir el acceso.
7. **Panel.** Instalar sobre sistema limpio y soportado, con el subdominio del
   panel ya resolviendo a la IP. El DNS va **antes** del panel, no después. La
   base de datos es **MariaDB 11.4** (`DB_ENGINE=MARIADB_11.4`), no MySQL.
8. **Sitio.** Crear el sitio, emitir TLS, instalar WordPress y comprobar con el
   dominio real.
9. **Correo.** El VPS no trae correo listo. Se explica por qué el puerto 25
   viene cerrado y por qué conviene un proveedor externo.

Cada paso se convierte en una lámina solo si tiene una idea propia. Si dos
pasos comparten la misma idea («el orden importa»), se agrupan.

### Correcciones que el flujo debe incorporar

- **El DNS no se conecta al panel.** El DNS apunta el nombre a la IP; el panel
  usa ese nombre. El subdominio del panel se crea antes de instalar.
- **El firewall del proveedor y UFW son capas distintas.** Abrir en una no
  abre en la otra.
- **Cambiar el puerto SSH no es un paso cosmético.** Si el puerto nuevo no está
  abierto en las dos capas, la segunda sesión no entra.
- **Un VPS sí puede tener correo; el problema es entregarlo.** Puerto 25
  bloqueado, PTR, SPF, DKIM, DMARC y reputación. Se dice así, no «no tiene».
- **CloudPanel no se instala sobre cualquier servidor.** Pide sistema limpio y
  versión soportada; se verifica en su documentación vigente.

---

## 4. Del flujo a las láminas

1. Escribe el mapa aprobado en `references/guion.md` (o en el `README.md` del
   deck).
2. Asigna a cada bloque sus láminas y su minutaje.
3. Para cada lámina, define: idea única, titular, bajada, dato y fuente.
4. Pasa cada paso técnico por `vibloner-verificacion` antes de escribir copy.
5. Si un paso no cabe, se parte la lámina o se mueve al guion hablado. No se
   aprieta el texto ni se baja la letra.
6. Revisa que el orden de las teclas siga el orden del live.
7. Aprobado el copy, se edita `deck.json`, se construye y se valida.

---

## 5. Ejemplo: live 001

Flujo declarado por el autor, corregido y ordenado:

| # | Bloque | Qué se hace | Láminas |
|---|---|---|---|
| 1 | Apertura | Promesa y tesis: el precio real. | 01–02 |
| 2 | Ruta y reparto | Ocho etapas, qué se queda en el VPS y qué no. | 03–05 |
| 3 | Conceptos | Dominio, DNS, hosting y qué compras. | 06–09 |
| 4 | Mercado | Renovación, potencia, VPS, compartido, proveedores y cobertura. | 10–16 |
| 5 | Correo y fallos | El puerto 25 y qué hacer cuando algo no responde. | 17–18 |
| 6 | Práctica: acceso y borde | Llave SSH, firewall del proveedor, VPS (concepto en 13). | 19–20 |
| 7 | Práctica: sistema | Actualizar, herramientas, usuario sudo, SSH y UFW. | 21 |
| 8 | Práctica guiada (opcional) | Terminales: llave local, usuario con llave, hardening y puertos. | 22–25 |
| 9 | Práctica: panel y sitio | Subdominio, CloudPanel, DNS explicado, WordPress. | 26–27 |
| 10 | Cierre | TCO a cinco años y lema. | 28–29 |

**Desfase que hay que decir en vivo.** Las láminas 19–21 explican el «por qué»
con animaciones; las 22–25 son la práctica opcional con el orden exacto. Si no
se hace la práctica, el firewall del proveedor se crea antes del VPS y UFW se
activa después de probar el SSH nuevo. La lámina 20 es el mapa de puertos, no
una instrucción de «haz esto ahora»; la secuencia completa vive en la 25.

Huecos que el mapa actual deja a la vista:

- La **prueba desde otra sesión** es la idea central del endurecimiento SSH y
  vive en la 21 y en la 24.
- El **subdominio del panel** aparece antes de la instalación en la 26, no
  después.
- La **conexión panel–DNS** se explica como «el DNS apunta; el panel usa el
  nombre», no como una integración mágica.
- La **base de datos** es MariaDB 11.4, la misma que documenta el resto del
  curso; no se cambia de motor a la ligera.
- El **puerto 25** se pide aparte; el firewall de la 20 muestra 22 por defecto,
  no el puerto endurecido 2026.

No se añaden láminas por añadir. Si el minutaje no alcanza, se recorta el
mercado o se agrupan pasos; el bloque práctico no se comprime.
