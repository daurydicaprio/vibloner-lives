# Guion por lámina — live 001

El guion es el puente entre la investigación y el HTML. Cada lámina tiene una
fila aquí antes de tener un `<section>` en el deck. Si una fila no está
completa, la lámina no se llena: se deja en su forma mínima y se pide el dato.

Antes de llenar la plantilla, completa el briefing y el mapa de bloques de
`references/flujo-live.md`. Sin flujo aprobado no se escribe el guion.

Estado: **31 láminas cerradas**, versión 12.4.0, 918 s base (15 minutos) +
205 s de práctica opcional (3:25). Fuente de
cada cifra: `decks/001-vps-wordpress/FUENTES.md`. El guion generado por el build
vive en `decks/001-vps-wordpress/guion.md`; el índice de láminas, en
`decks/001-vps-wordpress/INDICE.md`. Este documento añade las notas de vivo.

---

## 1. Plantilla por lámina

```md
### Lámina NN — [nombre]
- **Tecla:** N
- **data-title:** …
- **Tipo:** cover | fit | statement | route | split | tradeoff | verdict |
  domain | dns | hosting | requirements | renewals | power | vps | shared |
  providers | coverage | mailgate | troubleshoot | ssh | sshuser | firewall |
  cloudpanel | cloudflare | wordpress | wpfree | costs | closing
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
| Apertura y decisión | 01–07 | 3,7 | Portada, filtro, ruta, reparto, precio real, intercambio y veredicto. |
| Conceptos | 08–11 | 2,4 | Dominio, zona DNS, Cloudflare y hosting. |
| La máquina | 12–17 | 4,7 | Qué alquilas, precio real, potencia, qué es un VPS, compartido, proveedores y cobertura. |
| El correo y los fallos | 18–19 | 1,1 | El puerto 25 y qué hacer cuando algo no responde. |
| La ruta técnica | 20–22 y 27–29 | 3,3 | Llave SSH, firewall, usuario, CloudPanel, WordPress y WordPress gratis. |
| Práctica opcional | 23–26 | 3,4 | Cuatro terminales: llave local, usuario con sudo, hardening y puertos. Se salta en el live de 15 minutos. |
| El precio real | 30–31 | 1,2 | TCO a 60 meses y cierre. |

La práctica de las láminas 23–26 es **opcional** y no cuenta en los 15 minutos
base. Si hay tiempo, se hace después de la 22 y antes de CloudPanel; si no, se
salta con `C` y el deck sigue lineal.

La recomendación es **editorial**. Vultr no paga por aparecer y los referidos no
se suman al precio. Si alguien pregunta, se dice en voz alta.

---

## 3. Orden del live 001

Tabla vigente según `deck.json`. El índice generado, con duración, objetivo y
fuente por lámina, vive en `decks/001-vps-wordpress/INDICE.md`.

| # | Tecla | `data-title` | Tipo | Idea única |
|---|---|---|---|---|
| 01 | `1` | Portada | cover | Abrir con la promesa sola, en dos líneas grandes y sin texto pequeño.. |
| 02 | `2` | Es para ti el hosting VPS | fit | Filtrar a la audiencia: cuatro señales de que el VPS le sirve y una advertencia clara de que no es para todos.. |
| 03 | `3` | Ruta | route | Mostrar el recorrido completo del live en ocho etapas compactas, con el correo como siguiente paso.. |
| 04 | `4` | Divide y vencerás | split | Separar responsabilidades: el VPS se queda con la web; DNS, correo y herramientas viven aparte.. |
| 05 | `5` | El hosting barato no es tan barato | statement | Instalar la idea central con tres precios anuales: el VPS de 2 GB cuesta menos que los compartidos de gama…. |
| 06 | `6` | No estoy en contra del compartido | tradeoff | Cerrar con honestidad: cada servicio tiene su público; el VPS vale la pena si estás dispuesto a aprender.. |
| 07 | `7` | Veredicto | verdict | Cerrar la comparación: el VPS gana en control y costo predecible; el compartido, en simplicidad.. |
| 08 | `8` | El dominio | domain | Separar el nombre de la extensión y dejar claro que el dominio es la dirección, no la web.. |
| 09 | `9` | El DNS | dns | Mostrar una zona DNS real: el A que lleva al VPS, el CNAME del www y los registros del correo.. |
| 10 | `0` | Cloudflare | cloudflare | Entender por qué conviene poner el dominio detrás de Cloudflare desde el primer día.. |
| 11 | `q` | El hosting | hosting | Explicar que el hosting es el lugar donde viven los archivos, la base de datos y el correo.. |
| 12 | `w` | Alquilas una máquina | vps | Entender qué compra exactamente cuando alquila un VPS y qué significan sus números.. |
| 13 | `e` | El VPS es diferente | renewals | Comparar el precio mensual real de compartidos y VPS, de menor a mayor, y mostrar que el VPS no renueva.. |
| 14 | `r` | El VPS no solo es más económico | power | Mostrar que el precio no lo dice todo: un VPS de $12 rinde más que compartidos intermedios que cuestan igua…. |
| 15 | `y` | Compartido o VPS | shared | Mostrar con dos tarjetas la diferencia entre compartir una cuota y tener la máquina.. |
| 16 | `u` | Tres VPS, tres facturas | providers | Comparar el mismo plan de 2 GB en Vultr, DigitalOcean y Hetzner, con Vultr como recomendación.. |
| 17 | `i` | Más cerca, menos espera | coverage | Elegir región por cercanía y latencia medida, con las regiones clave sobre el mapa.. |
| 18 | `o` | ¿Y el puerto para correos electrónicos? | mailgate | Explicar qué es el puerto 25, por qué viene cerrado y qué pide el proveedor para abrirlo.. |
| 19 | `p` | Qué puede fallar | troubleshoot | Dar un plan B para los cinco fallos más comunes del directo, sin reinstalar nada.. |
| 20 | `z` | Llave SSH | ssh | Entender el par de llaves, cuál se usa para conectar y por qué la privada no se comparte.. |
| 21 | `x` | Firewall | firewall | Mostrar las dos capas del firewall y los puertos que se abren antes de exponer el VPS.. |
| 22 | `n` | Usuario y SSH | sshuser | Actualizar el sistema, crear el usuario con sudo, cambiar el puerto SSH y probar desde otra sesión sin cerr…. |
| 23 | `s` | La llave en tu máquina | terminal | Generar el par de llaves, copiar la pública al proveedor y entrar como root con la privada y el puerto expl…. |
| 24 | `d` | El usuario y su llave | terminal | Actualizar el sistema, crear el usuario con sudo y dejarle la llave pública antes de endurecer SSH.. |
| 25 | `g` | Los puertos en las dos capas | terminal | Escribir la configuración, validar sintaxis y configuración efectiva, recargar y probar desde otra terminal…. |
| 26 | `h` | Cierra el SSH | terminal | Abrir los puertos del panel y la web en UFW, igualar el firewall del proveedor y cerrar el 22 solo cuando e…. |
| 27 | `j` | El panel que convierte el VPS en hosting | cloudpanel | Presentar CloudPanel como la pieza que convierte el VPS en hosting y mostrar la instalación con el subdomin…. |
| 28 | `k` | WordPress mueve un tercio de la web | wordpress | Mostrar el peso real de WordPress con bloques de 1 % y explicar por qué se recomienda como base del sitio.. |
| 29 | `l` | WordPress gratis | wpfree | Distinguir el software libre WordPress.org del servicio WordPress.com y saber cuándo conviene pagar.. |
| 30 | `c` | Hosting VPS es más económico a largo plazo | costs | Comparar el costo a 60 meses de tres VPS y cuatro compartidos de gama media, con la renovación como base.. |
| 31 | `v` | Cierre | closing | Cerrar con la marca y el lema, sin nota pequeña.. |

### 3.1 Flujo del campo de batalla

El bloque práctico no se ordena por importancia, sino por dependencia. Este es
el orden que se explica en vivo; las láminas 20–22 lo acompañan y las 23–26 lo
convierten en comandos.

| Orden | Paso | Qué debe estar listo | Lámina de apoyo |
|---|---|---|---|
| 1 | Dominio comprado y DNS con TTL bajo | Registrador y acceso | 08–09 |
| 2 | Llave SSH creada y probada | Par de llaves | 20, 23 |
| 3 | Firewall del proveedor con SSH 22, 80, 443 y 8443 | Puertos decididos | 21, 26 |
| 4 | VPS creado con la llave inyectada | Cuenta verificada, SO soportado | 12, 15 |
| 5 | Actualizar paquetes e instalar `nano`, `curl`, `wget`, `htop` | Acceso root | 22, 24 |
| 6 | Usuario con `sudo` y llave copiada | Sesión root abierta | 22, 24 |
| 7 | Puerto SSH nuevo, root y contraseña fuera | Puerto abierto en las dos capas | 21–22, 25 |
| 8 | Probar desde otra terminal sin cerrar la actual | Sesión vieja abierta | 22, 25 |
| 9 | UFW con SSH nuevo, 80, 443 y 8443 | Puertos permitidos antes de `enable` | 21, 26 |
| 10 | Subdominio del panel resolviendo a la IP | Registro A y TTL | 09, 27 |
| 11 | CloudPanel sobre sistema limpio y soportado | SO y requisitos vigentes | 27 |
| 12 | Sitio, TLS y WordPress con el dominio real | DNS propagado | 27–28 |
| 13 | Correo aparte: puerto 25, PTR, SPF, DKIM y DMARC | Proveedor externo | 18 |

Correcciones que el vivo debe decir:

- El DNS no «se conecta» al panel: apunta el nombre a la IP y el panel usa ese
  nombre.
- El firewall del proveedor y UFW son capas distintas; abrir en una no abre en
  la otra.
- El subdominio del panel se crea **antes** de instalar, no después.
- Un VPS sí puede tener correo; el problema es entregarlo con reputación. Se
  recomienda separarlo.
- Si algo falla, primero se identifica la capa. Reinstalar es el último recurso.

Mapa completo y briefing: `references/flujo-live.md`.

---

## 4. Detalle por lámina

> **Vigencia.** Las fichas de esta sección son notas editoriales de la versión
> 11; el guion canónico, actualizado en cada build, está en
> `decks/001-vps-wordpress/guion.md`.

### Lámina 01 — Portada

- **Tecla:** `1`
- **Tipo:** cover
- **Titular:** «Crear tu propio hosting VPS» / «en solo 15 minutos».
- **Datos:** ninguno.
- **Nota de vivo:** no empieces con la biografía. Di qué va a quedar funcionando
  al final: un WordPress propio, con panel y correo, y una cuenta de costos que
  puedas defender. Arranca directo.

### Lámina 02 — El hosting barato no es tan barato

- **Tecla:** `2`
- **Tipo:** statement
- **Titular:** «El hosting barato no es tan barato».
- **Bajada:** «La promo dura un año; la renovación, cinco. De mayor a menor».
- **Datos:** SiteGround GrowBig $359,88 ($29,99 × 12), HostGator Baby $226,68
  ($18,89 × 12), Hostinger Unlimited $203,88 ($16,99 × 12) y Vultr 2 GB $144
  ($12 × 12). Solo el VPS lleva acento azul y corona.
- **Fuente:** renovación anual, diciembre de 2026.
- **Nota de vivo:** el argumento no es que el VPS siempre sea más barato, sino
  que la renovación es el precio real y que el VPS da control por un costo
  predecible.

### Lámina 03 — La ruta completa

- **Tecla:** `3`
- **Tipo:** route
- **Titular:** «La ruta completa».
- **Bajada:** «Dominio, DNS, llave, firewall, VPS, panel, WordPress y correo».
- **Datos:** ocho etapas en orden; la última aparece como «próximamente».
- **Nota de vivo:** recórrela con los puntos que crecen y di en qué minuto vas a
  estar en cada bloque. El correo queda fuera de la ruta principal.

### Lámina 04 — Divide y vencerás

- **Tecla:** `4`
- **Tipo:** split
- **Titular:** «Divide y vencerás».
- **Bajada:** «El VPS se queda con la web. El DNS, el correo y las herramientas
  viven aparte».
- **Datos:** cuatro carriles: VPS, DNS, correo y herramientas (Uptime Kuma,
  Listmonk, n8n, Chatwoot).
- **Nota de vivo:** si el correo o el monitoreo tumban la web, el problema es de
  arquitectura, no de máquina. Va antes de comprar a propósito.

### Lámina 05 — No estoy en contra del compartido

- **Tecla:** `5`
- **Tipo:** tradeoff
- **Titular:** «No estoy en contra del compartido».
- **Bajada:** «Cada servicio tiene su público. La comodidad se paga; aprender
  también rinde».
- **Datos:** dos tarjetas enfrentadas: compartido (cómodo pero caro) y VPS (más
  trabajo, más control). Cierre: «Tú decides».
- **Nota de vivo:** dilo sin defensa. El compartido es válido para quien no
  quiere administrar nada. El ahorro se ve en la renovación, no en la promo.

### Lámina 06 — Veredicto

- **Tecla:** `6`
- **Tipo:** verdict
- **Titular:** «Veredicto».
- **Bajada:** «Es de control, tiempo y costo real».
- **Datos:** dos columnas: cuándo conviene el compartido y cuándo el VPS. El
  veredicto cierra con «Tú decides».
- **Nota de vivo:** llega aquí después de la comparación, no antes. La decisión
  no es de marca: es de cuánto control quieres y cuánto tiempo tienes.

### Lámina 07 — El dominio

- **Tecla:** `7`
- **Tipo:** domain
- **Titular:** «El dominio es tu dirección».
- **Bajada:** «Un nombre y una extensión. Eso es lo que compras».
- **Datos:** `tusitioweb` + `.com`; cada parte en su caja con etiqueta.
- **Nota de vivo:** el dominio no guarda archivos ni correos. Se alquila por año
  y se apunta a donde tú decidas.

### Lámina 08 — El DNS

- **Tecla:** `8`
- **Tipo:** dns
- **Titular:** «El DNS traduce el nombre».
- **Bajada:** «Una tabla convierte el nombre en la IP del servidor. El TTL decide
  cuánto tarda».
- **Datos:** flujo `tusitioweb.com` → `DNS` → `203.0.113.10`; zona con TTL 3600
  y filas A, CNAME, MX, TXT (SPF) y TXT `_dmarc`.
- **Nota de vivo:** el TTL bajo se pone antes de mover el dominio. Si no
  propaga, se espera; no se reinstala.

### Lámina 09 — El hosting

- **Tecla:** `9`
- **Tipo:** hosting
- **Titular:** «El hosting es la casa».
- **Bajada:** «El dominio es la dirección; el hosting, la casa. El correo va
  aparte».
- **Datos:** tres piezas: dominio, hosting y correo, con su proveedor típico.
- **Nota de vivo:** el correo no vive en el mismo sitio que la web por
  reputación, no por capacidad.

### Lámina 10 — Alquilas una máquina

- **Tecla:** `0`
- **Tipo:** requirements
- **Titular:** «Alquilas una máquina».
- **Bajada:** «No compras hardware: pagas por mes CPU, RAM, disco, red y una IP».
- **Datos:** cinco tarjetas: CPU (núcleos), RAM (memoria), disco (NVMe o SSD),
  red (tráfico incluido) e IP (dirección propia). Nota: se paga por mes.
- **Nota de vivo:** la misma base en Vultr, DigitalOcean y Hetzner. El panel no
  viene incluido; se instala después.

### Lámina 11 — El VPS es diferente

- **Tecla:** `q`
- **Tipo:** renewals
- **Titular:** «El VPS es diferente».
- **Bajada:** «Sin promo ni contrato: se paga por mes. De menor a mayor».
- **Datos:** once planes de $6 a $29,99/mes, con Vultr y DigitalOcean en 2 GB a
  $12 y Hostinger Unlimited a $16,99.
- **Nota de vivo:** los VPS no tienen renovación sorpresa; los compartidos sí.
  Por eso la escala mezcla ambos: el precio mensual es la única comparación
  honesta.

### Lámina 12 — El VPS no solo es más económico

- **Tecla:** `w`
- **Tipo:** power
- **Titular:** «El VPS no solo es más económico».
- **Bajada:** «Un VPS de $12 rinde más que compartidos que prometen más núcleos».
- **Datos:** cinco anillos de rendimiento real, con el plan y su banda.
- **Fuente:** comparación editorial, diciembre de 2026.
- **Nota de vivo:** los «2 o 4 CPU» del compartido están capados y comparten
  E/S. El número de núcleos no es el rendimiento.

### Lámina 13 — Qué es un VPS

- **Tecla:** `e`
- **Tipo:** vps
- **Titular:** «Una computadora que no duerme».
- **Bajada:** «Una máquina solo para ti, con IP propia y acceso root».
- **Datos:** IP `203.0.113.10`, 1 vCPU, 2 GB, 64 GB NVMe, 2 TB; terminal
  `uptime` con 27 días.
- **Nota de vivo:** IP de documentación. La máquina no duerme y no comparte
  recursos con otros sitios.

### Lámina 14 — Compartido o VPS

- **Tecla:** `r`
- **Tipo:** shared
- **Titular:** «Compartido o VPS».
- **Bajada:** «En compartido, tu web compite por CPU y RAM. En un VPS, esos
  recursos son tuyos».
- **Datos:** dos ilustraciones con leyenda: en compartido, muchos sitios y una
  cuota; en VPS, un sitio grande y recursos libres.
- **Nota de vivo:** la diferencia no es el número de sitios, sino quién decide
  cuánto consume cada uno.

### Lámina 15 — Tres VPS, tres facturas

- **Tecla:** `y`
- **Tipo:** providers
- **Titular:** «Tres VPS, tres facturas».
- **Bajada:** «Dos gigas de RAM en Vultr, DigitalOcean y Hetzner».
- **Datos:** Vultr $12 (1 vCPU · 2 GB · 64 GB NVMe, recomendado), DigitalOcean
  $12 (1 vCPU · 2 GB · 50 GB SSD) y Hetzner €17,99 / ~$19,50 (2 vCPU · 2 GB · 40
  GB SSD).
- **Nota de vivo:** la recomendación es editorial. El siguiente salto de cada
  proveedor está en la tarjeta.

### Lámina 16 — Más cerca, menos espera

- **Tecla:** `u`
- **Tipo:** coverage
- **Titular:** «Más cerca, menos espera».
- **Bajada:** «El ping mide el viaje de ida y vuelta. Menos milisegundos, menos
  espera».
- **Datos:** mapa con un solo pin local (República Dominicana) y las regiones de
  cada proveedor; Vultr: 3 en América Latina (México, São Paulo, Santiago);
  DigitalOcean y Hetzner: 0.
- **Nota de vivo:** haz ping al nodo antes de comprar. La región más cercana no
  siempre es la más rápida.

### Lámina 17 — ¿Y el puerto para correos electrónicos?

- **Tecla:** `i`
- **Tipo:** mailgate
- **Titular:** «¿Y el puerto para correos electrónicos?».
- **Bajada:** «Cerrado contra el spam. Se abre con caso de uso, autenticación y
  volumen».
- **Datos:** puerto 25, bloqueado por defecto. Cuatro tarjetas: ticket,
  autenticación (SPF, DKIM, DMARC), volumen y «Si te lo aprueban».
- **Nota de vivo:** la aprobación es para tu caso, no para enviar sin límite.
  La reputación de la IP se cuida aparte.

### Lámina 18 — Qué puede fallar

- **Tecla:** `o`
- **Tipo:** troubleshoot
- **Titular:** «Qué puede fallar».
- **Bajada:** «Cinco fallos comunes. Todos se diagnostican en minutos, sin
  reinstalar».
- **Datos:** tabla síntoma → qué haces: DNS sin propagar, 8443 cerrado, SSL que
  no emite, SSH bloqueado y correo que no sale.
- **Nota de vivo:** diagnostica la capa. Si el DNS no resuelve, el SSL no puede
  validar; si el puerto no está en las dos capas, no abre.

### Lámina 19 — Llave SSH

- **Tecla:** `p`
- **Tipo:** ssh
- **Titular:** «Una llave, no una contraseña».
- **Bajada:** «La privada se queda contigo; la pública vive en el servidor.
  Juntas abren la puerta».
- **Datos:** `ssh-keygen -t ed25519 -C "tu@correo" -f ~/.ssh/my-ssh-key`;
  `ssh-copy-id -i ~/.ssh/my-ssh-key.pub root@203.0.113.10`; conexión
  `ssh -i ~/.ssh/my-ssh-key -p 22 root@203.0.113.10`; privada en tu máquina
  (cian), pública en el VPS (rojo).
- **Nota de vivo:** la privada no se copia ni se comparte. La pública es la que
  se pega en el servidor: `ssh-copy-id` usa la `.pub`. En el comando de conexión,
  `-i` apunta a la llave **privada**, la que no lleva extensión. La llavecita que
  cruza la línea punteada es la pública viajando; la privada se queda quieta en
  tu máquina. El puerto sigue en 22 hasta endurecerlo en la lámina 21.

### Lámina 20 — Firewall

- **Tecla:** `z`
- **Tipo:** firewall
- **Titular:** «Abre solo lo que usas».
- **Bajada:** «Dos capas: proveedor y servidor. El 25 se pide aparte».
- **Datos:** 22 (SQL, solo tu IP), 80 y 443 abiertos, 8443 (CloudPanel, solo tu
  IP) y 25 cerrado.
- **Nota de vivo:** el firewall del proveedor y UFW son capas distintas. Abrir
  en una no abre en la otra.

### Lámina 21 — Usuario y SSH

- **Tecla:** `x`
- **Tipo:** sshuser
- **Titular:** «Entra como tú y prueba el acceso».
- **Bajada:** «Usuario con sudo, puerto nuevo y prueba desde otra sesión».
- **Datos:** cinco pasos: actualizar, instalar `nano`, `curl`, `wget` y `htop`,
  crear usuario, dar sudo y copiar la llave con
  `ssh-copy-id -i ~/.ssh/my-ssh-key.pub`. Config: `Port 2026`,
  `PermitRootLogin no`, `PasswordAuthentication no`,
  `KbdInteractiveAuthentication no`, `PubkeyAuthentication yes`.
  Prueba: `ssh -i ~/.ssh/my-ssh-key -p 2026`.
- **Nota de vivo:** no cierres la sesión actual hasta probar la nueva. El puerto
  nuevo debe estar abierto en las dos capas.

### Lámina 22 — La llave en tu máquina

- **Tecla:** `s`
- **Tipo:** terminal · práctica opcional
- **Titular:** «La llave en tu máquina».
- **Bajada:** «Genera el par, copia la pública en la web del proveedor y entra
  con la privada».
- **Datos:** `ssh-keygen -t ed25519 -C "tu@correo" -f ~/.ssh/my-ssh-key`;
  `cat ~/.ssh/my-ssh-key.pub`; conexión
  `ssh -i ~/.ssh/my-ssh-key -p 22 root@203.0.113.10`.
- **Nota de vivo:** la pública se pega en la web del proveedor; la conexión usa
  la privada, sin extensión. Si usas la llave por defecto, el comando queda
  `ssh root@203.0.113.10`, sin `-i` ni `-p`. La IP de ejemplo es del rango
  reservado para documentación.

### Lámina 23 — El usuario y su llave

- **Tecla:** `d`
- **Tipo:** terminal · práctica opcional
- **Titular:** «El usuario y su llave».
- **Bajada:** «Crea el usuario con sudo y déjale tu llave antes de cerrar la
  contraseña».
- **Datos:** `apt update && apt upgrade -y`; `adduser vibloner`;
  `usermod -aG sudo vibloner`; `install -d -m 700 -o vibloner -g vibloner
  /home/vibloner/.ssh`; `install -m 600 -o vibloner -g vibloner
  ~/.ssh/authorized_keys /home/vibloner/.ssh/authorized_keys`.
- **Nota de vivo:** la contraseña de `adduser` sirve para la consola web del
  proveedor y para `sudo`; el SSH usará la llave. La ruta principal es que root
  copie `authorized_keys` al usuario. La ruta B —generar una llave propia para
  `vibloner` y copiarla con `ssh-copy-id`— es válida, pero debe hacerse **antes**
  de cerrar la contraseña. El orden importa: si cierras la puerta sin llave para
  el usuario, la segunda terminal no entra.

### Lámina 24 — Cierra el SSH

- **Tecla:** `g`
- **Tipo:** terminal · práctica opcional
- **Titular:** «Cierra el SSH».
- **Bajada:** «Escribe la configuración, valida, recarga y prueba desde otra
  terminal».
- **Datos:** `nano /etc/ssh/sshd_config.d/00-hardening.conf`; `Port 2026`;
  `PermitRootLogin no`; `PasswordAuthentication no`;
  `KbdInteractiveAuthentication no`; `PubkeyAuthentication yes`; `sshd -t &&
  sshd -T | grep -Ei
  '^(port|permitrootlogin|passwordauthentication|kbdinteractiveauthentication|pubkeyauthentication)'`;
  `systemctl reload ssh`; prueba
  `ssh -i ~/.ssh/my-ssh-key -p 2026 vibloner@203.0.113.10`.
- **Nota de vivo:** usa `00-`, no `99-`. OpenSSH se queda con el primer valor que
  encuentra y un `50-cloud-init.conf` puede dejar la contraseña activa.
  `KbdInteractiveAuthentication no` cierra el teclado interactivo que `UsePAM
  yes` puede dejar abierto. `sshd -t` valida sintaxis; `sshd -T` muestra la
  configuración efectiva. El 2026 debe estar abierto en el firewall del
  proveedor antes de recargar. No cierres la primera terminal hasta que la
  segunda entre y `sudo -v` funcione.

### Lámina 25 — Los puertos en las dos capas

- **Tecla:** `h`
- **Tipo:** terminal · práctica opcional
- **Titular:** «Los puertos en las dos capas».
- **Bajada:** «Abre los mismos puertos en UFW y en el firewall del proveedor».
- **Datos:** `ufw status verbose`; `ufw allow 2026/tcp`;
  `ufw allow 80,443/tcp`; `ufw allow 8443/tcp`; `ufw enable`;
  `ufw status verbose`.
- **Nota de vivo:** el firewall del proveedor y UFW son capas distintas. Abrir en
  una no abre en la otra. Restringe el 8443 a tu IP cuando puedas. El 22 se cierra
  solo después de que el 2026 funcione: `ufw delete allow 22/tcp` y quítalo del
  proveedor. Si un panel gestiona UFW, vuelve a comprobar después de instalarlo.

### Lámina 26 — CloudPanel

- **Tecla:** `c`
- **Tipo:** cloudpanel
- **Titular:** «El panel que lo convierte en hosting».
- **Bajada:** «El subdominio del panel resuelve primero. CloudPanel se instala
  como root».
- **Datos:** 1 core mínimo, 2 GB de RAM, 10 GB de disco; Ubuntu 24.04 (también
  22.04, 26.04 y Debian 12/13); `DB_ENGINE=MARIADB_11.4`.
- **Nota de vivo:** el subdominio del panel se crea antes de instalar. Si el DNS
  no resuelve, el panel no emite el certificado. CloudPanel documenta acceso
  root porque su instalador crea servicios, usuarios y bases de datos; otros
  paneles aceptan `sudo`. La regla es la documentación del panel.

### Lámina 27 — WordPress mueve un tercio de la web

- **Tecla:** `v`
- **Tipo:** wordpress
- **Titular:** «WordPress mueve un tercio de la web».
- **Bajada:** «38,2 % de los sitios web lo usa: hay temas, plugins y ayuda para
  casi todo».
- **Datos:** waffle de 100 bloques, 38 encendidos. Tres razones: gestor más
  usado, CloudPanel crea sitio, base y SSL en un clic, y comunidad.
- **Fuente:** W3Techs, 9 de diciembre de 2026.
- **Nota de vivo:** el 38,2 % es de todos los sitios web, no solo de los que
  usan un gestor.

### Lámina 28 — Hosting VPS es más económico a largo plazo

- **Tecla:** `n`
- **Tipo:** costs
- **Titular:** «Hosting VPS es más económico a largo plazo».
- **Bajada:** «Cinco años de renovación. SiteGround: $1.799,40; un VPS de 2 GB,
  desde $720».
- **Datos:** Vultr y DigitalOcean $720; Hetzner $1.170; Bluehost $1.097,40;
  HostGator $1.133,40; Hostinger Unlimited $1.019,40; SiteGround $1.799,40.
- **Fuente:** renovaciones de diciembre de 2026; 60 meses = renovación × 60.
- **Nota de vivo:** la promo se dibuja aparte; nunca se usa para el total. El
  total es renovación × 60, sin IVA.

### Lámina 29 — Cierre

- **Tecla:** `k`
- **Tipo:** closing
- **Titular:** «Aprende construyendo».
- **Datos:** ninguno.
- **Nota de vivo:** cierra con la promesa: lo que acabas de ver se puede repetir
  en tu máquina. Si no hiciste la práctica, di que las láminas 23–26 quedan en el
  deck para repetirla. Deja claro dónde está el deck y qué sigue.
