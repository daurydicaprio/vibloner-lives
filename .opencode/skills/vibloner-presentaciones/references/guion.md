# Guion por lámina — live 001

El guion es el puente entre la investigación y el HTML. Cada lámina tiene una
fila aquí antes de tener un `<section>` en el deck. Si una fila no está
completa, la lámina no se llena: se deja en su forma mínima y se pide el dato.

Antes de llenar la plantilla, completa el briefing y el mapa de bloques de
`references/flujo-live.md`. Sin flujo aprobado no se escribe el guion.

Estado: **25 láminas cerradas**, versión 10.0.0, 900 s (15 minutos). Fuente de
cada cifra: `decks/001-vps-wordpress/FUENTES.md`. El guion generado por el build
vive en `decks/001-vps-wordpress/guion.md`; este documento añade las notas de
vivo.

---

## 1. Plantilla por lámina

```md
### Lámina NN — [nombre]
- **Tecla:** N
- **data-title:** …
- **Tipo:** cover | statement | route | split | tradeoff | domain | dns |
  hosting | requirements | renewals | power | vps | shared | providers |
  coverage | mailgate | ladder | verdict | ssh | sshuser | firewall |
  cloudpanel | wordpress | costs | closing
- **Idea única:** la frase que la persona debe recordar.
- **Titular:** texto exacto.
- **Bajada:** una línea. Opcional.
- **Datos:** bloque exacto, si aplica.
- **Fuente:** nivel A/B, título, fecha, URL.
- **Nota de vivo:** qué dice el presentador que no está en la lámina.
```

Reglas:

- Una idea por lámina. Si la fila necesita dos ideas, son dos láminas.
- El titular se escribe primero; la bajada solo si aclara.
- Cada cifra se pega de `FUENTES.md`, no se reescribe de memoria.
- La fuente se anota aunque el dato no se muestre en la lámina.
- La nota de vivo no se imprime: es para el presentador.
- La lámina no lleva el guion completo. El detalle vive aquí.

---

## 2. Formato del live

El live dura **15 minutos exactos**. No hay speedrun ni instalación en vivo: los
comandos se muestran y se explican, pero el live no depende de una terminal en
pantalla.

| Bloque | Láminas | Minutos | Qué hace |
|---|---|---|---|
| Apertura y decisión | 01–05 | 3,0 | Portada, tesis, ruta, reparto de servicios y el intercambio honesto. |
| Conceptos | 06–09 | 2,3 | Dominio, zona DNS, hosting y qué compras. |
| El mercado | 10–15 | 3,6 | Precio real, potencia real, qué es un VPS, compartido contra VPS, tres proveedores y cobertura. |
| El correo | 16 | 0,5 | El puerto 25 y por qué se separa del VPS. |
| La ruta técnica | 17–23 | 4,4 | Facturación, veredicto, llave SSH, usuario y hardening, firewall, CloudPanel y WordPress. |
| El precio real | 24–25 | 1,2 | TCO a 60 meses y cierre. |

La recomendación es **editorial**. Vultr no paga por aparecer y los referidos no
se suman al precio. Si alguien pregunta, se dice en voz alta.

---

## 3. Orden del live 001

| # | Tecla | `data-title` | Tipo | Idea única |
|---|---|---|---|---|
| 01 | `1` | Portada | cover | Crear tu propio hosting VPS en 15 minutos. |
| 02 | `2` | Tesis | statement | La renovación es el precio real. |
| 03 | `3` | Ruta | route | Ocho etapas, en el orden real. |
| 04 | `4` | Divide y vencerás | split | El VPS se queda con la web. |
| 05 | `5` | No estoy en contra del compartido | tradeoff | Cada servicio tiene su público; la comodidad se paga. |
| 06 | `6` | El dominio | domain | El dominio es la dirección, no la web. |
| 07 | `7` | El DNS | dns | Una zona de registros traduce el nombre a la IP. |
| 08 | `8` | El hosting | hosting | El hosting es la casa donde viven los archivos. |
| 09 | `9` | Qué compras | requirements | Compras una máquina, no un panel. |
| 10 | `0` | El VPS es diferente | renewals | El VPS no renueva; el compartido sí. |
| 11 | `q` | El VPS no solo es más económico | power | Por $12, el VPS rinde más que un compartido. |
| 12 | `w` | Qué es un VPS | vps | Una computadora que no duerme. |
| 13 | `e` | Compartido o VPS | shared | La misma web, distinto dueño de los recursos. |
| 14 | `r` | Tres VPS | providers | Tres puertas, la misma casa. |
| 15 | `y` | Más cerca, menos espera | coverage | Si el servidor está cerca, la web responde mejor. |
| 16 | `u` | Correo | mailgate | El puerto 25 viene cerrado. |
| 17 | `i` | Facturación | ladder | Pagas por lo que usas. |
| 18 | `o` | Veredicto | verdict | La decisión no es de marca. |
| 19 | `p` | Llave SSH | ssh | Una llave, no una contraseña. |
| 20 | `z` | Firewall | firewall | Abre solo lo que usas. |
| 21 | `x` | Usuario y SSH | sshuser | Entra como tú y prueba desde otra sesión. |
| 22 | `c` | CloudPanel | cloudpanel | El panel que lo convierte en hosting. |
| 23 | `v` | WordPress | wordpress | WordPress mueve un tercio de la web. |
| 24 | `n` | Costo a cinco años | costs | El precio real a cinco años. |
| 25 | `k` | Cierre | closing | Aprende construyendo. |

### 3.1 Flujo del campo de batalla

El bloque práctico no se ordena por importancia, sino por dependencia. Este es
el orden que se explica en vivo; las láminas 17–23 lo acompañan.

| Orden | Paso | Qué debe estar listo | Lámina de apoyo |
|---|---|---|---|
| 1 | Dominio comprado y DNS con TTL bajo | Registrador y acceso | 06–07 |
| 2 | Llave SSH creada y probada | Par de llaves | 19 |
| 3 | Firewall del proveedor con SSH, 80, 443 y 8443 | Puertos decididos | 21 |
| 4 | VPS creado con la llave inyectada | Cuenta verificada, SO soportado | 09, 12 |
| 5 | Actualizar paquetes y verificar `nano`, `wget`, `curl`, `htop` | Acceso root | 20 |
| 6 | Usuario con `sudo` y llave copiada | Sesión root abierta | 20 |
| 7 | Puerto SSH nuevo, root y contraseña fuera | Puerto abierto en las dos capas | 20 |
| 8 | Probar desde otra terminal sin cerrar la actual | Sesión vieja abierta | 20 |
| 9 | UFW con SSH nuevo, 80, 443 y 8443 | Puertos permitidos antes de `enable` | 21 |
| 10 | Subdominio del panel resolviendo a la IP | Registro A y TTL | 07, 22 |
| 11 | CloudPanel sobre sistema limpio y soportado | SO y requisitos vigentes | 22 |
| 12 | Sitio, TLS y WordPress con el dominio real | DNS propagado | 22–23 |
| 13 | Correo aparte: puerto 25, PTR, SPF, DKIM y DMARC | Proveedor externo | 16 |

Correcciones que el vivo debe decir:

- El DNS no «se conecta» al panel: apunta el nombre a la IP y el panel usa ese
  nombre.
- El firewall del proveedor y UFW son capas distintas; abrir en una no abre en
  la otra.
- El subdominio del panel se crea **antes** de instalar, no después.
- Un VPS sí puede tener correo; el problema es entregarlo con reputación. Se
  recomienda separarlo.

Mapa completo y briefing: `references/flujo-live.md`.

---

## 4. Guion por lámina

### Lámina 01 — Portada

- **Tecla:** `1`
- **Tipo:** cover
- **Titular:** «Crear tu propio hosting VPS» / «en solo 15 minutos».
- **Datos:** ninguno.
- **Nota de vivo:** no empieces con la biografía. Di qué va a quedar funcionando
  al final: un WordPress propio, con panel y correo, y una cuenta de costos que
  puedas defender. Arranca directo.

### Lámina 02 — Tesis

- **Tecla:** `2`
- **Tipo:** statement
- **Titular:** «El hosting barato no es tan barato».
- **Bajada:** «La promo dura un año; la renovación, cinco. De mayor a menor».
- **Datos:** cuatro renovaciones anuales, de mayor a menor: SiteGround GrowBig
  $359,88 ($29,99 × 12), HostGator Baby $226,68 ($18,89 × 12), Hostinger Grow
  $203,88 ($16,99 × 12) y Vultr 2 GB $144 ($12 × 12). Solo el VPS lleva acento
  azul y corona.
- **Fuente:** renovación anual de SiteGround, HostGator, Hostinger y Vultr 2 GB,
  diciembre de 2026.
- **Nota de vivo:** no digas que el VPS siempre es más barato. El argumento es
  que la renovación es el precio real y que el VPS te da control por un costo
  predecible.

### Lámina 03 — Ruta

- **Tecla:** `3`
- **Tipo:** route
- **Titular:** «La ruta completa».
- **Bajada:** «Dominio, DNS, llave, firewall, VPS, panel, WordPress y correo».
- **Datos:** ocho etapas, en orden; la última aparece como «próximamente».
- **Nota de vivo:** esta lámina es el mapa. Recórrela con los puntos que crecen
  y di en qué minuto más o menos vas a estar en cada bloque. El correo queda
  fuera de esta ruta: se explica en la lámina 16. Si el público se pierde,
  vuelve aquí.

### Lámina 04 — Divide y vencerás

- **Tecla:** `4`
- **Tipo:** split
- **Titular:** «Divide y vencerás».
- **Bajada:** «El VPS se queda con la web. El DNS, el correo y las herramientas
  viven aparte».
- **Datos:** cuatro carriles: VPS (WordPress, archivos y base de datos), DNS
  (Cloudflare o el registrador), correo (proveedor especializado) y
  herramientas (Uptime Kuma, Listmonk, n8n, Chatwoot).
- **Fuente:** arquitectura de servicios separados, diciembre de 2026.
- **Nota de vivo:** esta es la idea que evita el VPS sobrecargado. Si el correo
  o el monitoreo tumban la web, el problema es de arquitectura, no de máquina.
  Va al principio a propósito: se entiende antes de comprar.

### Lámina 05 — No estoy en contra del compartido

- **Tecla:** `5`
- **Tipo:** tradeoff
- **Titular:** «No estoy en contra del compartido».
- **Bajada:** «Cada servicio tiene su público. La comodidad se paga; aprender
  también rinde».
- **Datos:** dos tarjetas enfrentadas. **Hosting compartido:** «Cómodo pero
  caro», entras hoy y no administras nada; esa comodidad se paga en la
  renovación. **Hosting VPS:** «Más trabajo, más control», tomas tiempo
  aprendiendo, pero te quedas con el control y con un costo más bajo. Cierre:
  «Tú decides: por tu tiempo y por lo que quieras aprender», con «Tú decides»
  en acento.
- **Fuente:** comparación editorial de hosting compartido y VPS, diciembre de
  2026. Sin cifras nuevas: remite a las láminas 10 y 24.
- **Nota de vivo:** dilo sin defensa. El compartido es válido para quien no
  quiere administrar nada. El VPS conviene si hay tiempo para aprender; el
  ahorro se ve en la renovación, no en la promo. No hay cita de cierre: la
  frase final ya es la tesis.

### Lámina 06 — El dominio

- **Tecla:** `6`
- **Tipo:** domain
- **Titular:** «El dominio es tu dirección».
- **Bajada:** «Un nombre y una extensión. Eso es lo que compras».
- **Datos:** `tusitioweb` + `.com`; cada parte en su caja con etiqueta
  «NOMBRE» / «EXTENSIÓN».
- **Fuente:** anatomía de una URL y registro de dominios, diciembre de 2026.
- **Nota de vivo:** el dominio no guarda archivos ni correos. Se alquila por
  año y se apunta a donde tú decidas. La casa llega en la próxima lámina.

### Lámina 07 — El DNS

- **Tecla:** `7`
- **Tipo:** dns
- **Titular:** «El DNS traduce el nombre».
- **Bajada:** «Una tabla convierte el nombre en la IP del servidor. El TTL decide cuánto tarda».
- **Datos:** arriba, el flujo `tusitioweb.com` → `DNS` → `203.0.113.10` (el
  nombre, lo traduce, la IP del VPS). Debajo, la zona `tusitioweb.com` con TTL
  3600 y cinco filas: **A** `@` → `203.0.113.10` (Tu VPS), **CNAME** `www` →
  `tusitioweb.com` (Mismo sitio), **MX** `@` → `mail.tusitioweb.com · 10`
  (Correo), **TXT** `@` → `v=spf1 mx ~all` (SPF) y **TXT** `_dmarc` →
  `v=DMARC1; p=quarantine` (DMARC). Filas web en cian; filas de correo en oro
  outlined. En la tabla, el `@` se lee como el dominio raíz.
- **Fuente:** ejemplo de zona DNS en Cloudflare, diciembre de 2026. El dominio y
  la IP son de documentación.
- **Nota de vivo:** el cambio no es instantáneo: depende del TTL. Si acabas de
  apuntar el dominio, no concluyas que algo está roto en los primeros minutos.
  La tabla es el ejemplo completo de un sitio con web y correo, no un diagrama
  decorativo. No hay leyenda debajo: el TTL está en la cabecera y la bajada ya
  explica la propagación.

### Lámina 08 — El hosting

- **Tecla:** `8`
- **Tipo:** hosting
- **Titular:** «El hosting es la casa».
- **Bajada:** «El dominio es la dirección; el hosting, la casa. El correo va aparte».
- **Datos:** archivos y base de datos dentro de `tusitioweb.com`; el correo va
  fuera de la caja, en rojo, con «No incluido en un VPS».
- **Fuente:** CloudPanel y estructura de un sitio WordPress, ejemplo
  ilustrativo, diciembre de 2026.
- **Nota de vivo:** compartido o VPS cambia el dueño de la casa, no la
  dirección. Esa distinción evita media hora de confusión.

### Lámina 09 — Qué compras

- **Tecla:** `9`
- **Tipo:** requirements
- **Titular:** «Compras una máquina».
- **Bajada:** «CPU, RAM, disco, red y una IP. La misma base en Vultr,
  DigitalOcean y Hetzner».
- **Datos:** cinco piezas; el servidor se enciende unidad por unidad con la
  animación. Misma base en los tres proveedores.
- **Fuente:** precios de Vultr, DigitalOcean y Hetzner, diciembre de 2026.
- **Nota de vivo:** insiste en la diferencia: el compartido te vende un panel;
  el VPS te vende una máquina vacía. El panel lo instalas tú en la lámina 22.

### Lámina 10 — El VPS es diferente

- **Tecla:** `0`
- **Tipo:** renewals
- **Titular:** «El VPS es diferente».
- **Bajada:** «Sin promo ni contrato: se paga por mes. De menor a mayor».
- **Datos:** once filas ordenadas por precio mensual ascendente: Vultr 1 GB
  $6,00; DigitalOcean 1 GB $6,00; DreamHost Crecimiento $8,99; Vultr 2 GB
  $12,00; DigitalOcean 2 GB $12,00; Hostinger Grow $16,99; GoDaddy Básico
  ~$16,99; Bluehost Business $18,29; HostGator Baby $18,89; Hetzner 2 GB ·
  mínimo ~$19,50; SiteGround GrowBig $29,99. Los VPS llevan chip «VPS»; la
  barra muestra el costo a 12 meses.
- **Fuente:** renovación de compartidos y precio mensual de VPS, diciembre de
  2026. Hetzner no tiene plan de 1 GB; su mínimo es 2 GB. Sin IVA.
- **Nota de vivo:** el VPS no sube después del primer año: se paga por hora o
  por mes, sin contrato. Los compartidos muestran la renovación. Hetzner entra
  con su mínimo de 2 GB porque no vende 1 GB. El orden es por precio mensual; el
  anual conserva el mismo orden.

### Lámina 11 — El VPS no solo es más económico

- **Tecla:** `q`
- **Tipo:** power
- **Titular:** «El VPS no solo es más económico».
- **Bajada:** «Un VPS de $12 rinde más que compartidos que prometen más núcleos».
- **Datos:** cinco anillos, de mayor a menor potencia real, con el VPS de $12
  como 100 %: Vultr High Frequency **100 %**; DigitalOcean Premium **85–95 %**;
  SiteGround GrowBig / GoGeek **45–60 %**; Hostinger Business **35–50 %**;
  HostGator Baby / Business **20–30 %**. Cierre: «En un solo hilo, el VPS es
  hasta 3 veces más rápido».
- **Fuente:** estimación editorial de rendimiento relativo, diciembre de 2026.
  VPS de $12 = 100 %. **No es un benchmark propio**; los rangos salen de la
  arquitectura y los límites publicados.
- **Nota de vivo:** no vendas milisegundos ni benchmarks inventados. Explica de
  dónde sale la diferencia: el VPS te da el núcleo y el NVMe; el compartido
  reparte CPU, limita la memoria por proceso y sobrevende. La ficha del
  compartido puede decir «4 CPU», pero no dice a qué porcentaje corre cada una.
  Reconoce la única ventaja real del compartido: un pico estático ya cacheado.

### Lámina 12 — Qué es un VPS

- **Tecla:** `w`
- **Tipo:** vps
- **Titular:** «Una computadora que no duerme».
- **Bajada:** «Una máquina solo para ti, con IP propia y acceso root».
- **Datos:** 1 vCPU, 2 GB, 64 GB NVMe, 2 TB, IP `203.0.113.10`.
- **Fuente:** Vultr `vhf-1c-2gb`, diciembre de 2026. La IP es de documentación.
- **Nota de vivo:** la terminal del lado derecho muestra `uptime` y un cursor
  que parpadea: la máquina sigue encendida. Aclara que 2 GB es el mínimo cómodo
  de CloudPanel; con 1 GB el panel se queda sin aire.

### Lámina 13 — Compartido o VPS

- **Tecla:** `e`
- **Tipo:** shared
- **Titular:** «Compartido o VPS».
- **Bajada:** «La misma web, distinto dueño de los recursos».
- **Datos:** muchos sitios, una cuota / tu máquina, tus recursos.
- **Nota de vivo:** una sola idea: en el compartido, otro sitio te puede frenar;
  en el VPS, tú decides qué corre. No caricaturices el compartido: para muchas
  webs sigue siendo la decisión correcta.

### Lámina 14 — Tres VPS

- **Tecla:** `r`
- **Tipo:** providers
- **Titular:** «Tres puertas, la misma casa».
- **Bajada:** «Dos gigas de RAM, tres facturas».
- **Datos:** Vultr $12; DigitalOcean $12; Hetzner €17,99 (~$19,50).
- **Fuente:** precios sin IVA, diciembre de 2026; €1 ≈ $1,08; planes de 2 GB en
  EE. UU.
- **Nota de vivo:** Vultr es la recomendación editorial por cobertura, IPs y
  facturación. DigitalOcean empata en precio; se recomienda por panel y
  documentación. Hetzner da más vCPU y cuesta más en dólares.

### Lámina 15 — Más cerca, menos espera

- **Tecla:** `y`
- **Tipo:** coverage
- **Titular:** «Más cerca, menos espera».
- **Bajada:** «Vultr tiene región en América Latina; DigitalOcean y Hetzner, no».
- **Datos:** mapa con tres proveedores: Vultr en cian (Miami, Atlanta, Ciudad de
  México, São Paulo, Santiago, Madrid y más), DigitalOcean en anillo azul (Nueva
  York, Atlanta, Toronto, San Francisco, Ámsterdam) y Hetzner en rojo (Ashburn y
  Hillsboro). Sin rótulos ni logos dentro del mapa: la leyenda vive en las barras
  de la columna derecha, «Regiones en América Latina»: Vultr 3, DigitalOcean 0,
  Hetzner 0. Arcos desde Santo Domingo hacia Miami, Atlanta y Ciudad de México.
- **Fuente:** regiones de Vultr, DigitalOcean y Hetzner, diciembre de 2026.
- **Nota de vivo:** el mapa marca Santo Domingo como origen. Miami, Atlanta y
  Ciudad de México son las referencias para el Caribe; Santiago y São Paulo
  cubren el sur. DigitalOcean y Hetzner no tienen región en América Latina. La
  red del usuario manda: pide medir ping y probar el nodo antes de comprar. No
  prometas milisegundos.

### Lámina 16 — ¿Y el puerto para correos electrónicos?

- **Tecla:** `u`
- **Tipo:** mailgate
- **Titular:** «¿Y el puerto para correos electrónicos?».
- **Bajada:** «Cerrado contra el spam. Se abre con caso de uso, autenticación y volumen».
- **Datos:** puerto 25 bloqueado; ticket (qué envías, desde qué dominio y para
  qué); SPF/DKIM/DMARC antes de pedir la apertura; volumen mensual y destino.
- **Fuente:** documentación de Vultr sobre SMTP y puerto 25, diciembre de 2026.
- **Nota de vivo:** separa reputación de permiso. Una IP limpia no equivale a
  autorización para enviar. Algunos proveedores ni siquiera lo abren al pedirlo:
  pregunta antes de contratar. Si el correo es crítico, recomienda un servicio
  especializado en lugar de depender del VPS.

### Lámina 17 — Facturación

- **Tecla:** `i`
- **Tipo:** ladder
- **Titular:** «Pagas por lo que usas».
- **Bajada:** «Sin contrato largo. Escalas cuando lo necesitas».
- **Datos:** $6 / $12 / $24 / $48 al mes.
- **Fuente:** Vultr Shared CPU High Frequency, diciembre de 2026, sin IVA.
- **Nota de vivo:** el punto dulce es $12. La flexibilidad tiene precio, pero no
  te amarra a 48 meses pagados por adelantado. Backups y snapshots se cobran
  aparte.

### Lámina 18 — Veredicto

- **Tecla:** `o`
- **Tipo:** verdict
- **Titular:** «La decisión no es de marca».
- **Bajada:** «Es de control, tiempo y costo real».
- **Datos:** VPS: recursos solo para ti, costo predecible, root y control total,
  sin correo incluido (marcado como desventaja). Compartido: entrada barata,
  todo gestionado, recursos compartidos, renovación más alta. Franja: el correo
  va aparte; montarlo en el VPS no es recomendable.
- **Fuente:** renovaciones y precios mensuales de las láminas anteriores,
  diciembre de 2026.
- **Nota de vivo:** esta es la bisagra del live: ya viste el mercado y los
  proveedores; ahora decides. VPS para control; compartido para simplicidad. Si
  no quieres administrar parches, backups y correo, el compartido sigue siendo
  válido. Después de esta lámina empieza la construcción.

### Lámina 19 — Llave SSH

- **Tecla:** `p`
- **Tipo:** ssh
- **Titular:** «Una llave, no una contraseña».
- **Bajada:** «La privada se queda contigo. La pública viaja al servidor».
- **Datos:** `ssh-keygen -t ed25519 -C "tu@correo"`.
- **Fuente:** OpenSSH.
- **Nota de vivo:** muestra el comando, no lo ejecutes en vivo. Explica que la
  privada nunca se copia al servidor ni se comparte por chat.

### Lámina 20 — Firewall

- **Tecla:** `z`
- **Tipo:** firewall
- **Titular:** «Abre solo lo que usas».
- **Bajada:** «Dos capas: proveedor y servidor. El 25 se pide aparte».
- **Datos:** 2026 (SSH) solo tu IP; 80 abierto; 443 abierto; 8443 (CloudPanel)
  solo tu IP; 25 cerrado hasta aprobación.
- **Fuente:** puertos 2026, 80, 443 y 8443; el 25 se pide aparte. El firewall del
  proveedor y UFW son capas distintas. Diciembre de 2026.
- **Nota de vivo:** esta lámina es el mapa de puertos, no una instrucción de «haz
  esto ahora». El grupo del proveedor se crea antes del VPS; UFW se activa
  después de probar el SSH nuevo. Abrir en una capa no abre en la otra. El 25 se
  explica en la lámina 16, no aquí.

### Lámina 21 — Usuario y SSH

- **Tecla:** `x`
- **Tipo:** sshuser
- **Titular:** «Entra como tú y prueba el acceso».
- **Bajada:** «Usuario con sudo, puerto nuevo y prueba desde otra sesión».
- **Datos:** `apt update && apt upgrade -y`; `adduser vibloner`;
  `usermod -aG sudo vibloner`; `ssh-copy-id vibloner@MY-IP-SERVER`; `Port 2026`,
  `PermitRootLogin no`, `PasswordAuthentication no`, `PubkeyAuthentication yes`;
  `sshd -t` antes de reiniciar; prueba `ssh -p 2026 vibloner@MY-IP-SERVER`.
- **Fuente:** OpenSSH y guía de endurecimiento de Ubuntu. Puerto 2026;
  `sshd -t` antes de reiniciar. Diciembre de 2026.
- **Nota de vivo:** primero actualiza y verifica `nano`, `wget`, `curl` y `htop`.
  El orden manda: abre el puerto 2026 en el firewall del proveedor y en UFW,
  comprueba la sintaxis con `sshd -t`, reinicia y entra desde **otra** terminal.
  No cierres la sesión actual hasta que la nueva funcione.

### Lámina 22 — CloudPanel

- **Tecla:** `c`
- **Tipo:** cloudpanel
- **Titular:** «El panel que lo convierte en hosting».
- **Bajada:** «El subdominio del panel resuelve primero. CloudPanel se instala
  como root».
- **Datos:** 1 core, 2 GB de RAM, 10 GB de disco; Ubuntu 22.04/24.04 y Debian
  12/13; panel en `https://panel.tusitioweb.com:8443`; puertos 80 · 443 · 8443.
- **Fuente:** CloudPanel v2, requisitos e instalación. Subdominio del panel con
  registro A antes de instalar. Diciembre de 2026.
- **Nota de vivo:** el DNS no «se conecta» al panel: el registro A apunta el
  subdominio a la IP y el panel usa ese nombre. El panel se instala sobre un
  sistema limpio y como root. Verifica el SHA-256 del instalador antes de
  ejecutarlo.

### Lámina 23 — WordPress mueve un tercio de la web

- **Tecla:** `v`
- **Tipo:** wordpress
- **Titular:** «WordPress mueve un tercio de la web».
- **Bajada:** «38,2 % de los sitios web lo usa: hay temas, plugins y ayuda para casi todo».
- **Datos:** anillo 38,2 % de todos los sitios; barra 57,4 % de los sitios con
  gestor conocido; tres razones; PHP 8.3 · MySQL 8.4.
- **Fuente:** W3Techs, uso de WordPress, 9 de diciembre de 2026.
- **Nota de vivo:** el dato no es una promesa de calidad: es una red de ayuda.
  Si el proyecto necesita algo muy específico, WordPress tiene más gente que ya
  resolvió ese problema.

### Lámina 24 — Costo a cinco años

- **Tecla:** `n`
- **Tipo:** costs
- **Titular:** «Hosting VPS es más económico a largo plazo».
- **Bajada:** «Cinco años de renovación. SiteGround: $1.799,40; un VPS de 2 GB, desde $720».
- **Datos:** Vultr $720; DigitalOcean $720; Hetzner $1.170; Bluehost $1.097,40;
  HostGator $1.133,40; Hostinger $1.019,40; SiteGround $1.799,40.
- **Fuente:** renovaciones de diciembre de 2026 y precios de Vultr, DigitalOcean
  y Hetzner. Hostinger Grow usa la renovación de 48 meses ($16,99); su precio
  regular es $18,99. 60 meses = renovación × 60. Sin IVA.
- **Nota de vivo:** la barra tenue es la promo del primer año; no calcula el
  total. Explica que el VPS no incluye correo, respaldos ni soporte; eso también
  cuesta o te cuesta tiempo. La comparación usa planes de gama media, no el más
  barato de cada marca.

### Lámina 25 — Cierre

- **Tecla:** `k`
- **Tipo:** closing
- **Datos:** wordmark de vibloner y «Aprende construyendo.».
- **Nota de vivo:** no añadas una nota pequeña ni un CTA. Deja que el lema
  cierre. Si hay preguntas, vuelve a la ruta de la lámina 03.

---

## 5. Fuentes y transparencia

- Cada cifra de las láminas 02, 10, 11, 14, 17, 23 y 24 está en
  `decks/001-vps-wordpress/FUENTES.md`, con URL, fecha y cuenta.
- La comparación de VPS es a 2 GB y en EE. UU.; la de compartidos usa el precio
  de renovación y planes de gama media.
- La lámina 11 es una **estimación editorial**, no un benchmark: los rangos
  salen de la arquitectura y los límites publicados y se dice en pantalla.
- La promo se muestra como referencia, nunca como base del TCO.
- Vultr es recomendación editorial; no hay afiliación que cambie el orden.
- Si un dato no se pudo verificar, no se inventa: se dice en voz alta.
