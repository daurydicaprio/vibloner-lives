# Índice de láminas — 001 Crear tu propio hosting VPS

Generado desde `deck.json` en cada build. No editar a mano.

- **Título:** Crear tu propio hosting VPS en 15 minutos — vibloner
- **Bajada:** Dominio, DNS, llave SSH, VPS, firewall, CloudPanel, WordPress y el costo real frente al hosting compartido.
- **Estado:** ready · versión 12.4.0
- **Láminas:** 31 · 15 minutos base (918 s) + práctica opcional 3:25 (205 s)
- **Orden:** Portada → Es para ti el hosting VPS → Ruta → Divide y vencerás → El hosting barato no es tan barato → No estoy en contra del compartido → Veredicto → El dominio → El DNS → Cloudflare → El hosting → Alquilas una máquina → El VPS es diferente → El VPS no solo es más económico → Compartido o VPS → Tres VPS, tres facturas → Más cerca, menos espera → ¿Y el puerto para correos electrónicos? → Qué puede fallar → Llave SSH → Firewall → Usuario y SSH → La llave en tu máquina → El usuario y su llave → Los puertos en las dos capas → Cierra el SSH → El panel que convierte el VPS en hosting → WordPress mueve un tercio de la web → WordPress gratis → Hosting VPS es más económico a largo plazo → Cierre

## Tabla

| # | Tecla | Tipo | Título | Bajada | Duración |
|---|---|---|---|---|---|
| 01 | `1` | cover | Portada |  | 30s |
| 02 | `2` | fit | Es para ti el hosting VPS | Cuatro señales claras para decidir sin adornos. | 45s |
| 03 | `3` | route | Ruta | Dominio, DNS, llave, firewall, VPS, panel, WordPress y correo. | 35s |
| 04 | `4` | split | Divide y vencerás | El VPS se queda con la web. El DNS, el correo y las herramientas viven … | 35s |
| 05 | `5` | statement | El hosting barato no es tan barato | La promo dura un año; la renovación, cinco. De mayor a menor. | 40s |
| 06 | `6` | tradeoff | No estoy en contra del compartido | Cada servicio tiene su público. La comodidad se paga; aprender también … | 40s |
| 07 | `7` | verdict | Veredicto | Es de control, tiempo y costo real. | 35s |
| 08 | `8` | domain | El dominio | Un nombre y una extensión. Eso es lo que compras. | 30s |
| 09 | `9` | dns | El DNS | Una tabla convierte el nombre en la IP del servidor. El TTL decide cuán… | 50s |
| 10 | `0` | cloudflare | Cloudflare | DNS en minutos, proxy que oculta la IP y WAF que filtra ataques antes d… | 1s |
| 11 | `Q` | hosting | El hosting | El dominio es la dirección; el hosting, la casa. El correo va aparte. | 30s |
| 12 | `W` | vps | Alquilas una máquina | Pagas por CPU, RAM, disco, red e IP. Una máquina solo para ti, siempre … | 30s |
| 13 | `E` | renewals | El VPS es diferente | Sin promo ni contrato: se paga por mes. De menor a mayor. | 50s |
| 14 | `R` | power | El VPS no solo es más económico | Un VPS de $12 rinde más que compartidos que prometen más núcleos. | 35s |
| 15 | `Y` | shared | Compartido o VPS | Compartido: tu web compite por CPU y RAM; si un vecino consume, espera.… | 35s |
| 16 | `U` | providers | Tres VPS, tres facturas | Dos gigas de RAM en Vultr, DigitalOcean y Hetzner. | 40s |
| 17 | `I` | coverage | Más cerca, menos espera | El ping mide el viaje de ida y vuelta. Menos milisegundos, menos espera. | 25s |
| 18 | `O` | mailgate | ¿Y el puerto para correos electrónicos? | Cerrado contra el spam. Se abre con caso de uso, autenticación y volume… | 30s |
| 19 | `P` | troubleshoot | Qué puede fallar | Cinco fallos comunes. Todos se diagnostican en minutos, sin reinstalar. | 35s |
| 20 | `Z` | ssh | Llave SSH | La privada se queda contigo; la pública vive en el servidor. Juntas abr… | 40s |
| 21 | `X` | firewall | Firewall | Dos capas: proveedor y servidor. El 25 se pide aparte. | 35s |
| 22 | `N` | sshuser | Usuario y SSH | Usuario con sudo, SSH en el 2026 y el puerto abierto en las dos capas a… | 40s |
| 23 | `S` | terminal | La llave en tu máquina | Genera el par, copia la pública en la web del proveedor y entra con la … | 50s · opcional |
| 24 | `D` | terminal | El usuario y su llave | Crea el usuario con sudo y déjale tu llave antes de cerrar la contraseñ… | 60s · opcional |
| 25 | `G` | terminal | Los puertos en las dos capas | Abre el 2026 en el proveedor y en UFW antes de recargar SSH. | 50s · opcional |
| 26 | `H` | terminal | Cierra el SSH | Con el 2026 ya abierto: valida, recarga y prueba desde otra terminal. | 45s · opcional |
| 27 | `J` | cloudpanel | El panel que convierte el VPS en hosting | El subdominio del panel resuelve primero; se instala como root y queda … | 40s |
| 28 | `K` | wordpress | WordPress mueve un tercio de la web | Es un CMS open source: gratis, con miles de temas y plugins para casi c… | 40s |
| 29 | `L` | wpfree | WordPress gratis | WordPress es un CMS open source: el software es gratis; WordPress.com e… | 2s |
| 30 | `C` | costs | Hosting VPS es más económico a largo plazo | Cinco años de renovación. SiteGround: $1.799,40; un VPS de 2 GB, desde … | 40s |
| 31 | `V` | closing | Cierre |  | 30s |

## Detalle

### 01 · Portada

- **Tecla:** `1`
- **Tipo:** cover
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Abrir con la promesa sola, en dos líneas grandes y sin texto pequeño.
- **Fuente:** no aplica.
- **Campos:** `line1` · `line2`
  - `line1`: Crear tu propio hosting VPS
  - `line2`: en solo 15 minutos

### 02 · Es para ti el hosting VPS

- **Tecla:** `2`
- **Tipo:** fit
- **Modo:** recorrido base
- **Duración:** 45s
- **Objetivo:** Filtrar a la audiencia: cuatro señales de que el VPS le sirve y una advertencia clara de que no es para todos.
- **Fuente:** Criterios editoriales del live. Las cifras de costo se verifican en FUENTES.md.
- **Campos:** `title` · `sub` · `items` · `note`
  - `items`: 4 × Quieres aprender · Quieres ahorrar · Quieres mejores sitios · Quieres tener el control
  - `note`: No es para todo el mundo: si no quieres administrar nada, el hosting compartido sigue siendo me…

### 03 · Ruta

- **Tecla:** `3`
- **Tipo:** route
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Mostrar el recorrido completo del live en ocho etapas compactas, con el correo como siguiente paso.
- **Fuente:** Ruta de ocho etapas del live. Las etapas 1 a 7 se completan; el correo va aparte.
- **Campos:** `title` · `sub` · `soonLabel` · `steps`
  - `soonLabel`: próximamente
  - `steps`: 8 × Dominio · DNS · Llave SSH · Firewall

### 04 · Divide y vencerás

- **Tecla:** `4`
- **Tipo:** split
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Separar responsabilidades: el VPS se queda con la web; DNS, correo y herramientas viven aparte.
- **Fuente:** Arquitectura de servicios separados. Diciembre de 2026.
- **Campos:** `title` · `sub` · `lanes`
  - `lanes`: 4 × VPS · Aparte · Aparte · Aparte

### 05 · El hosting barato no es tan barato

- **Tecla:** `5`
- **Tipo:** statement
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Instalar la idea central con tres precios anuales: el VPS de 2 GB cuesta menos que los compartidos de gama media.
- **Fuente:** Renovación anual de SiteGround GrowBig, HostGator Baby, Hostinger Unlimited y Vultr 2 GB, diciembre de 2026. Hostinger Unlimited renueva a $16,99/mes a 12 meses.
- **Campos:** `title` · `sub` · `stats`
  - `stats`: 4 × SiteGround GrowBig · HostGator Baby · Hostinger Unlimited · Vultr · 2 GB

### 06 · No estoy en contra del compartido

- **Tecla:** `6`
- **Tipo:** tradeoff
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Cerrar con honestidad: cada servicio tiene su público; el VPS vale la pena si estás dispuesto a aprender.
- **Fuente:** Comparación editorial de hosting compartido y VPS, diciembre de 2026.
- **Campos:** `title` · `sub` · `options` · `decision`
  - `options`: 2 × Hosting compartido · Hosting VPS
  - `decision`: Tú decides: por tu tiempo y por lo que quieras aprender.

### 07 · Veredicto

- **Tecla:** `7`
- **Tipo:** verdict
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Cerrar la comparación: el VPS gana en control y costo predecible; el compartido, en simplicidad.
- **Fuente:** Renovaciones y precios mensuales de las láminas anteriores, diciembre de 2026.
- **Campos:** `title` · `sub` · `columns` · `decision` · `mail`
  - `columns`: 2 × VPS · Compartido
  - `decision`: VPS para control. Compartido para simplicidad.
  - `mail`: title: El correo va aparte · text: Un VPS no incluye correo. Montarlo ahí no es recomendable: la reputación de la IP y la entregab…

### 08 · El dominio

- **Tecla:** `8`
- **Tipo:** domain
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Separar el nombre de la extensión y dejar claro que el dominio es la dirección, no la web.
- **Fuente:** Anatomía de una URL y registro de dominios. Ejemplo ilustrativo: tusitioweb.com, diciembre de 2026.
- **Campos:** `title` · `sub` · `name` · `ext` · `labels`
  - `name`: tusitioweb
  - `ext`: .com
  - `labels`: 2 × Nombre · Extensión

### 09 · El DNS

- **Tecla:** `9`
- **Tipo:** dns
- **Modo:** recorrido base
- **Duración:** 50s
- **Objetivo:** Mostrar una zona DNS real: el A que lleva al VPS, el CNAME del www y los registros del correo.
- **Fuente:** Ejemplo de zona DNS en Cloudflare. Dominio e IP de documentación, diciembre de 2026.
- **Campos:** `title` · `sub` · `zone` · `ttl` · `rows` · `flow`
  - `zone`: tusitioweb.com
  - `ttl`: TTL 3600
  - `rows`: 5 × @ · www · @ · @
  - `flow`: from: label: tusitioweb.com · note: el nombre · via: label: DNS · note: lo traduce · to: label: 203.0.113.10 · note: la IP del VPS

### 10 · Cloudflare

- **Tecla:** `0`
- **Tipo:** cloudflare
- **Modo:** recorrido base
- **Duración:** 1s
- **Objetivo:** Entender por qué conviene poner el dominio detrás de Cloudflare desde el primer día.
- **Fuente:** Cloudflare: DNS, proxy, WAF, CDN, SSL y plan gratis. cloudflare.com/plans y developers.cloudflare.com, diciembre de 2026.
- **Campos:** `title` · `sub` · `brand` · `free` · `benefits`
  - `brand`: Cloudflare
  - `free`: Plan gratis
  - `benefits`: 6 × DNS en minutos · WAF incluido · IP oculta · CDN global

### 11 · El hosting

- **Tecla:** `Q`
- **Tipo:** hosting
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Explicar que el hosting es el lugar donde viven los archivos, la base de datos y el correo.
- **Fuente:** CloudPanel y estructura de un sitio WordPress. Ejemplo ilustrativo, diciembre de 2026.
- **Campos:** `title` · `sub` · `home` · `items`
  - `home`: tusitioweb.com
  - `items`: 3 × Archivos · Base de datos · Correo

### 12 · Alquilas una máquina

- **Tecla:** `W`
- **Tipo:** vps
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Entender qué compra exactamente cuando alquila un VPS y qué significan sus números.
- **Fuente:** Vultr vhf-1c-2gb: 1 vCPU, 2 GB, 64 GB NVMe y 2 TB de transferencia, diciembre de 2026. La IP 203.0.113.10 es de documentación.
- **Campos:** `title` · `sub` · `ip` · `specs`
  - `ip`: 203.0.113.10
  - `specs`: 4 × Procesador · Memoria · Disco · Red

### 13 · El VPS es diferente

- **Tecla:** `E`
- **Tipo:** renewals
- **Modo:** recorrido base
- **Duración:** 50s
- **Objetivo:** Comparar el precio mensual real de compartidos y VPS, de menor a mayor, y mostrar que el VPS no renueva.
- **Fuente:** Renovación de compartidos y precio mensual de VPS, diciembre de 2026. Hetzner no tiene plan de 1 GB; su mínimo es 2 GB. Sin IVA.
- **Campos:** `title` · `sub` · `groups`
  - `groups`: 11 × Vultr · DigitalOcean · DreamHost · Vultr

### 14 · El VPS no solo es más económico

- **Tecla:** `R`
- **Tipo:** power
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Mostrar que el precio no lo dice todo: un VPS de $12 rinde más que compartidos intermedios que cuestan igual o más.
- **Fuente:** Estimación editorial de rendimiento relativo, diciembre de 2026. VPS de $12 = 100 %. No es un benchmark.
- **Campos:** `title` · `sub` · `note` · `rows`
  - `note`: En un solo hilo, el VPS es hasta 3 veces más rápido.
  - `rows`: 5 × Vultr · DigitalOcean · SiteGround · Hostinger

### 15 · Compartido o VPS

- **Tecla:** `Y`
- **Tipo:** shared
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Mostrar con dos tarjetas la diferencia entre compartir una cuota y tener la máquina.
- **Fuente:** no aplica.
- **Campos:** `title` · `sub` · `shared` · `vps`
  - `shared`: name: Compartido · facts: 3 × CPU · RAM · IP
  - `vps`: name: VPS · facts: 3 × CPU · RAM · IP

### 16 · Tres VPS, tres facturas

- **Tecla:** `U`
- **Tipo:** providers
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Comparar el mismo plan de 2 GB en Vultr, DigitalOcean y Hetzner, con Vultr como recomendación.
- **Fuente:** Precios sin IVA, diciembre de 2026. Hetzner en euros (€1 ≈ $1,08). Planes de 2 GB en EE. UU.
- **Campos:** `title` · `sub` · `providers`
  - `providers`: 3 × Vultr · DigitalOcean · Hetzner

### 17 · Más cerca, menos espera

- **Tecla:** `I`
- **Tipo:** coverage
- **Modo:** recorrido base
- **Duración:** 25s
- **Objetivo:** Elegir región por cercanía y latencia medida, con las regiones clave sobre el mapa.
- **Fuente:** Regiones de Vultr, DigitalOcean y Hetzner, diciembre de 2026. La región más cercana no siempre es la más rápida.
- **Campos:** `title` · `sub` · `home` · `lead` · `projection` · `points` · `arcs` · `latam` · `note`
  - `home`: name: República Dominicana · lon: -69.93 · lat: 18.47
  - `lead`: El punto de partida. La latencia se mide, no se promete.
  - `projection`: xScale: 2.74223 · xOffset: 451.757 · yScale: -3.16025 · yOffset: 338.81
  - `points`: 15 × República Dominicana · Miami · Ciudad de México · São Paulo
  - `arcs`: 2 × Miami · Ciudad de México
  - `latam`: 3 × Vultr · DigitalOcean · Hetzner
  - `note`: Vultr tiene tres regiones en América Latina; DigitalOcean y Hetzner, ninguna. Haz ping al nodo …

### 18 · ¿Y el puerto para correos electrónicos?

- **Tecla:** `O`
- **Tipo:** mailgate
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Explicar qué es el puerto 25, por qué viene cerrado y qué pide el proveedor para abrirlo.
- **Fuente:** Documentación de Vultr sobre SMTP y puerto 25, diciembre de 2026. Requisitos habituales: caso de uso, SPF/DKIM/DMARC y volumen.
- **Campos:** `title` · `sub` · `port` · `state` · `steps` · `okTitle` · `okText`
  - `port`: 25
  - `state`: Bloqueado por defecto
  - `steps`: 3 × Ticket · Autentica · Volumen
  - `okTitle`: Si te lo aprueban
  - `okText`: Se abre para tu caso, no para enviar sin límite.

### 19 · Qué puede fallar

- **Tecla:** `P`
- **Tipo:** troubleshoot
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Dar un plan B para los cinco fallos más comunes del directo, sin reinstalar nada.
- **Fuente:** OpenSSH, CloudPanel, UFW y documentación de correo, diciembre de 2026. Diagnóstico por capas: DNS, firewall, SSL, acceso y correo.
- **Campos:** `title` · `sub` · `items` · `note`
  - `items`: 5 × El DNS no propaga · El 8443 no abre · El SSL no emite · Te quedaste fuera por SSH
  - `note`: Si algo falla, diagnostica la capa. No reinstales.

### 20 · Llave SSH

- **Tecla:** `Z`
- **Tipo:** ssh
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Entender el par de llaves, cuál se usa para conectar y por qué la privada no se comparte.
- **Fuente:** OpenSSH. Ejemplo ficticio de llave pública y conexión con -i y -p a la IP 203.0.113.10. El prompt muestra el hostname my-vps-hosting. Diciembre de 2026.
- **Campos:** `title` · `sub` · `command` · `show` · `example` · `connect` · `private` · `public` · `points` · `copyLabel`
  - `command`: ssh-keygen -t ed25519 -C "tu@correo" -f ~/.ssh/my-ssh-key
  - `show`: cat ~/.ssh/my-ssh-key.pub
  - `example`: ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIK3nQ7fR2xV9pLm4… tu@correo
  - `connect`: ssh -i ~/.ssh/my-ssh-key -p 22 root@203.0.113.10
  - `private`: label: Privada · text: Se queda en tu máquina
  - `public`: label: Pública · text: Vive en el VPS
  - `points`: 4 × Genera el par · Copia la pública · Conecta con la privada · Nunca la compartas
  - `copyLabel`: Copia esto

### 21 · Firewall

- **Tecla:** `X`
- **Tipo:** firewall
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Mostrar las dos capas del firewall y los puertos que se abren antes de exponer el VPS.
- **Fuente:** Puertos 22 (SSH), 80, 443 y 8443; el 25 se pide aparte. El firewall del proveedor y UFW son capas distintas. Diciembre de 2026.
- **Campos:** `title` · `sub` · `ports`
  - `ports`: 5 × SSH · HTTP · HTTPS · CloudPanel

### 22 · Usuario y SSH

- **Tecla:** `N`
- **Tipo:** sshuser
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Actualizar el sistema, crear el usuario con sudo, cambiar el puerto SSH y probar desde otra sesión sin cerrar la actual.
- **Fuente:** OpenSSH y guía de endurecimiento de Ubuntu. Puerto 2026 y llave con la IP 203.0.113.10. El prompt toma el hostname my-vps-hosting. Diciembre de 2026.
- **Campos:** `title` · `sub` · `steps` · `config` · `test`
  - `steps`: 6 × Actualiza el sistema · Instala lo básico · Crea tu usuario · Dale sudo
  - `config`: file: /etc/ssh/sshd_config.d/00-hardening.conf · lines: 5 × Port 2026 · PermitRootLogin no · PasswordAuthentication no · KbdInteractiveAuthentication no · validate: sshd -t
  - `test`: ssh -i ~/.ssh/my-ssh-key -p 2026 vibloner@203.0.113.10

### 23 · La llave en tu máquina

- **Tecla:** `S`
- **Tipo:** terminal
- **Modo:** práctica opcional
- **Duración:** 50s
- **Objetivo:** Generar el par de llaves, copiar la pública al proveedor y entrar como root con la privada y el puerto explícito.
- **Fuente:** OpenSSH. ssh-keygen, cat, primera conexión a 203.0.113.10 con fingerprint y prompt del host my-vps-hosting. Diciembre de 2026.
- **Campos:** `title` · `sub` · `lines` · `notes` · `web` · `checkpoint`
  - `lines`: 7 × ssh-keygen -t ed25519 -C "tu@correo" -f ~… · cat ~/.ssh/my-ssh-key.pub · ssh -i ~/.ssh/my-ssh-key -p 22 root@203.0… · out · The authenticity of host '203.0.113…
  - `notes`: 2 × Dos archivos · La pública viaja
  - `web`: icon: globe · title: Web del proveedor · text: Pega la pública y crea el VPS.
  - `checkpoint`: La pública está pegada y el VPS responde.

### 24 · El usuario y su llave

- **Tecla:** `D`
- **Tipo:** terminal
- **Modo:** práctica opcional
- **Duración:** 60s
- **Objetivo:** Actualizar el sistema, crear el usuario con sudo y dejarle la llave pública antes de endurecer SSH.
- **Fuente:** Ubuntu Server. adduser, usermod e install; copia de authorized_keys con permisos 700 y 600. Diciembre de 2026.
- **Campos:** `title` · `sub` · `lines` · `notes` · `checkpoint` · `aside`
  - `lines`: 5 × apt update && apt upgrade -y · adduser vibloner · usermod -aG sudo vibloner · install -d -m 700 -o vibloner -g vibloner…
  - `notes`: 2 × Consola y sudo · Copia antes de cerrar
  - `checkpoint`: Entras como `vibloner` y `sudo -v` funciona.
  - `aside`: icon: route · title: Otra ruta · text: `ssh-copy-id -i ~/.ssh/vibloner.pub` antes de cerrar.

### 25 · Los puertos en las dos capas

- **Tecla:** `G`
- **Tipo:** terminal
- **Modo:** práctica opcional
- **Duración:** 50s
- **Objetivo:** Escribir la configuración, validar sintaxis y configuración efectiva, recargar y probar desde otra terminal sin cerrar la actual.
- **Fuente:** Ubuntu Server. UFW: status verbose, allow y enable. El firewall del proveedor debe abrir los mismos puertos. Diciembre de 2026.
- **Campos:** `title` · `sub` · `lines` · `notes` · `checkpoint` · `aside`
  - `lines`: 6 × ufw allow 22/tcp · ufw allow 2026/tcp · ufw allow 80,443/tcp · ufw allow 8443/tcp
  - `notes`: 2 × Dos capas · El panel no es público
  - `checkpoint`: 2026, 80, 443 y 8443 abiertos en las dos capas.
  - `aside`: icon: triangle-exclamation-point · title: Todavía no cierres el 22 · text: El 22 sigue abierto hasta que el 2026 responda.

### 26 · Cierra el SSH

- **Tecla:** `H`
- **Tipo:** terminal
- **Modo:** práctica opcional
- **Duración:** 45s
- **Objetivo:** Abrir los puertos del panel y la web en UFW, igualar el firewall del proveedor y cerrar el 22 solo cuando el 2026 ya funciona.
- **Fuente:** Ubuntu Server. SSH: sshd -t, relé y conexión a 203.0.113.10 con el puerto nuevo. El prompt toma el hostname my-vps-hosting. Diciembre de 2026.
- **Campos:** `title` · `sub` · `lines` · `notes` · `checkpoint` · `aside`
  - `lines`: 4 × sshd -t · systemctl reload ssh · ssh -i ~/.ssh/my-ssh-key -p 2026 vibloner… · shell · vibloner@my-vps-hosting:~$
  - `notes`: 2 × Valida dos veces · Por qué 00-
  - `checkpoint`: La segunda terminal entra sin contraseña; la primera sigue abierta.
  - `aside`: icon: route · title: Si falla · text: No cierres la primera sesión hasta confirmar el 2026.

### 27 · El panel que convierte el VPS en hosting

- **Tecla:** `J`
- **Tipo:** cloudpanel
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Presentar CloudPanel como la pieza que convierte el VPS en hosting y mostrar la instalación con el subdominio ya resuelto.
- **Fuente:** CloudPanel v2: requisitos, verificación SHA-256 e instalación con MariaDB 11.4. Subdominio con registro A. Ubuntu 22.04/24.04/26.04 y Debian 12/13. Diciembre de 2026.
- **Campos:** `title` · `sub` · `requirements` · `os` · `osNote` · `command` · `stackTitle` · `stacks` · `includesTitle` · `includes` · `panel` · `ports` · `site` · `rootBadge`
  - `requirements`: 3 × mínimo · de RAM · de disco
  - `os`: Ubuntu 24.04
  - `osNote`: También 22.04 · 26.04 · Debian 12/13
  - `command`: 4 × curl -sS https://installer.cloudpanel.io/… · sha256sum install.sh · # Compara el hash con la documentación · DB_ENGINE=MARIADB_11.4 bash install.sh
  - `stackTitle`: Compatible con
  - `stacks`: 6 × WordPress · Laravel · Node.js · PHP
  - `includesTitle`: Incluye
  - `includes`: 4 × Panel web · SSL automático · Backups · Varios sitios
  - `panel`: url: https://panel.tusitioweb.com:8443 · brand: CloudPanel · stats: 3 × Sitio · Base de datos · Certificado · site: tusitioweb.com · siteState: SSL activo
  - `ports`: 80 · 443 · 8443
  - `site`: tusitioweb.com
  - `rootBadge`: Usar usuario ROOT

### 28 · WordPress mueve un tercio de la web

- **Tecla:** `K`
- **Tipo:** wordpress
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Mostrar el peso real de WordPress con bloques de 1 % y explicar por qué se recomienda como base del sitio.
- **Fuente:** W3Techs, uso de WordPress, diciembre de 2026: 38,2 % de todos los sitios web.
- **Campos:** `title` · `sub` · `brand` · `chip` · `usage` · `reasons`
  - `brand`: WordPress
  - `chip`: Open source
  - `usage`: 38.2
  - `reasons`: 5 × Temas y plugins · CloudPanel lo instala · Contenido · Actualizaciones

### 29 · WordPress gratis

- **Tecla:** `L`
- **Tipo:** wpfree
- **Modo:** recorrido base
- **Duración:** 2s
- **Objetivo:** Distinguir el software libre WordPress.org del servicio WordPress.com y saber cuándo conviene pagar.
- **Fuente:** WordPress.org: software libre bajo GPL. WordPress.com: plan gratis y planes pagos con dominio propio y soporte. wordpress.org y wordpress.com/pricing, diciembre de 2026.
- **Campos:** `title` · `sub` · `options`
  - `options`: 2 × WordPress.org · WordPress.com

### 30 · Hosting VPS es más económico a largo plazo

- **Tecla:** `C`
- **Tipo:** costs
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Comparar el costo a 60 meses de tres VPS y cuatro compartidos de gama media, con la renovación como base.
- **Fuente:** Renovaciones y precios de diciembre de 2026; 60 meses = renovación × 60. Sin IVA. Hostinger Unlimited renueva a $16,99/mes por 12 meses.
- **Campos:** `title` · `sub` · `rows`
  - `rows`: 7 × Vultr · DigitalOcean · Hetzner · Bluehost

### 31 · Cierre

- **Tecla:** `V`
- **Tipo:** closing
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Cerrar con la marca y el lema, sin nota pequeña.
- **Fuente:** no aplica.
- **Campos:** `line` · `accent`
  - `line`: Aprende
  - `accent`: construyendo
