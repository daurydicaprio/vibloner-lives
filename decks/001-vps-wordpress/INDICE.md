# Índice de láminas — 001 Crear tu propio hosting VPS

Generado desde `deck.json` en cada build. No editar a mano.

- **Título:** Crear tu propio hosting VPS en 15 minutos — vibloner
- **Bajada:** Dominio, DNS, llave SSH, VPS, firewall, CloudPanel, WordPress y el costo real frente al hosting compartido.
- **Estado:** ready · versión 11.1.0
- **Láminas:** 29 · 15 minutos base (900 s) + práctica opcional 3:25 (205 s)
- **Orden:** Portada → El hosting barato no es tan barato → Ruta → Divide y vencerás → No estoy en contra del compartido → Veredicto → El dominio → El DNS → El hosting → Alquilas una máquina → El VPS es diferente → El VPS no solo es más económico → Qué es un VPS → Compartido o VPS → Tres VPS, tres facturas → Más cerca, menos espera → ¿Y el puerto para correos electrónicos? → Qué puede fallar → Llave SSH → Firewall → Usuario y SSH → La llave en tu máquina → El usuario y su llave → Cierra el SSH → Los puertos en las dos capas → CloudPanel → WordPress mueve un tercio de la web → Hosting VPS es más económico a largo plazo → Cierre

## Tabla

| # | Tecla | Tipo | Título | Bajada | Duración |
|---|---|---|---|---|---|
| 01 | `1` | cover | Portada |  | 30s |
| 02 | `2` | statement | El hosting barato no es tan barato | La promo dura un año; la renovación, cinco. De mayor a menor. | 40s |
| 03 | `3` | route | Ruta | Dominio, DNS, llave, firewall, VPS, panel, WordPress y correo. | 35s |
| 04 | `4` | split | Divide y vencerás | El VPS se queda con la web. El DNS, el correo y las herramientas viven … | 35s |
| 05 | `5` | tradeoff | No estoy en contra del compartido | Cada servicio tiene su público. La comodidad se paga; aprender también … | 40s |
| 06 | `6` | verdict | Veredicto | Es de control, tiempo y costo real. | 35s |
| 07 | `7` | domain | El dominio | Un nombre y una extensión. Eso es lo que compras. | 30s |
| 08 | `8` | dns | El DNS | Una tabla convierte el nombre en la IP del servidor. El TTL decide cuán… | 50s |
| 09 | `9` | hosting | El hosting | El dominio es la dirección; el hosting, la casa. El correo va aparte. | 30s |
| 10 | `0` | requirements | Alquilas una máquina | No compras hardware: pagas por mes CPU, RAM, disco, red y una IP. | 30s |
| 11 | `Q` | renewals | El VPS es diferente | Sin promo ni contrato: se paga por mes. De menor a mayor. | 50s |
| 12 | `W` | power | El VPS no solo es más económico | Un VPS de $12 rinde más que compartidos que prometen más núcleos. | 35s |
| 13 | `E` | vps | Qué es un VPS | Una máquina solo para ti, con IP propia y acceso root. | 30s |
| 14 | `R` | shared | Compartido o VPS | En compartido, tu web compite por CPU y RAM. En un VPS, esos recursos s… | 35s |
| 15 | `Y` | providers | Tres VPS, tres facturas | Dos gigas de RAM en Vultr, DigitalOcean y Hetzner. | 40s |
| 16 | `U` | coverage | Más cerca, menos espera | El ping mide el viaje de ida y vuelta. Menos milisegundos, menos espera. | 25s |
| 17 | `I` | mailgate | ¿Y el puerto para correos electrónicos? | Cerrado contra el spam. Se abre con caso de uso, autenticación y volume… | 30s |
| 18 | `O` | troubleshoot | Qué puede fallar | Cinco fallos comunes. Todos se diagnostican en minutos, sin reinstalar. | 35s |
| 19 | `P` | ssh | Llave SSH | La privada se queda contigo; la pública vive en el servidor. Juntas abr… | 40s |
| 20 | `Z` | firewall | Firewall | Dos capas: proveedor y servidor. El 25 se pide aparte. | 35s |
| 21 | `X` | sshuser | Usuario y SSH | Usuario con sudo, puerto nuevo y prueba desde otra sesión. | 40s |
| 22 | `S` | terminal | La llave en tu máquina | Genera el par, copia la pública en la web del proveedor y entra con la … | 50s · opcional |
| 23 | `D` | terminal | El usuario y su llave | Crea el usuario con sudo y déjale tu llave antes de cerrar la contraseñ… | 60s · opcional |
| 24 | `G` | terminal | Cierra el SSH | Escribe la configuración, valida, recarga y prueba desde otra terminal. | 50s · opcional |
| 25 | `H` | terminal | Los puertos en las dos capas | Abre los mismos puertos en UFW y en el firewall del proveedor. | 45s · opcional |
| 26 | `C` | cloudpanel | CloudPanel | El subdominio del panel resuelve primero. CloudPanel se instala como ro… | 40s |
| 27 | `V` | wordpress | WordPress mueve un tercio de la web | 38,2 % de los sitios web lo usa: hay temas, plugins y ayuda para casi t… | 40s |
| 28 | `N` | costs | Hosting VPS es más económico a largo plazo | Cinco años de renovación. SiteGround: $1.799,40; un VPS de 2 GB, desde … | 40s |
| 29 | `K` | closing | Cierre |  | 30s |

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

### 02 · El hosting barato no es tan barato

- **Tecla:** `2`
- **Tipo:** statement
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Instalar la idea central con tres precios anuales: el VPS de 2 GB cuesta menos que los compartidos de gama media.
- **Fuente:** Renovación anual de SiteGround GrowBig, HostGator Baby, Hostinger Unlimited y Vultr 2 GB, diciembre de 2026. Hostinger Unlimited renueva a $16,99/mes a 12 meses.
- **Campos:** `title` · `sub` · `stats`
  - `stats`: 4 × SiteGround GrowBig · HostGator Baby · Hostinger Unlimited · Vultr · 2 GB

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

### 05 · No estoy en contra del compartido

- **Tecla:** `5`
- **Tipo:** tradeoff
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Cerrar con honestidad: cada servicio tiene su público; el VPS vale la pena si estás dispuesto a aprender.
- **Fuente:** Comparación editorial de hosting compartido y VPS, diciembre de 2026.
- **Campos:** `title` · `sub` · `options` · `decision`
  - `options`: 2 × Hosting compartido · Hosting VPS
  - `decision`: Tú decides: por tu tiempo y por lo que quieras aprender.

### 06 · Veredicto

- **Tecla:** `6`
- **Tipo:** verdict
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Cerrar la comparación: el VPS gana en control y costo predecible; el compartido, en simplicidad.
- **Fuente:** Renovaciones y precios mensuales de las láminas anteriores, diciembre de 2026.
- **Campos:** `title` · `sub` · `columns` · `decision` · `mail`
  - `columns`: 2 × VPS · Compartido
  - `decision`: VPS para control. Compartido para simplicidad.
  - `mail`: title: El correo va aparte · text: Un VPS no incluye correo. Montarlo ahí no es recomendable: la reputación de la IP y la entregab…

### 07 · El dominio

- **Tecla:** `7`
- **Tipo:** domain
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Separar el nombre de la extensión y dejar claro que el dominio es la dirección, no la web.
- **Fuente:** Anatomía de una URL y registro de dominios. Ejemplo ilustrativo: tusitioweb.com, diciembre de 2026.
- **Campos:** `title` · `sub` · `name` · `ext` · `labels`
  - `name`: tusitioweb
  - `ext`: .com
  - `labels`: 2 × Nombre · Extensión

### 08 · El DNS

- **Tecla:** `8`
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

### 09 · El hosting

- **Tecla:** `9`
- **Tipo:** hosting
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Explicar que el hosting es el lugar donde viven los archivos, la base de datos y el correo.
- **Fuente:** CloudPanel y estructura de un sitio WordPress. Ejemplo ilustrativo, diciembre de 2026.
- **Campos:** `title` · `sub` · `home` · `items`
  - `home`: tusitioweb.com
  - `items`: 3 × Archivos · Base de datos · Correo

### 10 · Alquilas una máquina

- **Tecla:** `0`
- **Tipo:** requirements
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Separar la máquina del panel y dejar claro que se alquila por mes: CPU, RAM, disco, red e IP.
- **Fuente:** Precios de Vultr, DigitalOcean y Hetzner, diciembre de 2026.
- **Campos:** `title` · `sub` · `items` · `note`
  - `items`: 5 × CPU · RAM · Disco · Red
  - `note`: Se paga por mes. No hay hardware que comprar.

### 11 · El VPS es diferente

- **Tecla:** `Q`
- **Tipo:** renewals
- **Modo:** recorrido base
- **Duración:** 50s
- **Objetivo:** Comparar el precio mensual real de compartidos y VPS, de menor a mayor, y mostrar que el VPS no renueva.
- **Fuente:** Renovación de compartidos y precio mensual de VPS, diciembre de 2026. Hetzner no tiene plan de 1 GB; su mínimo es 2 GB. Sin IVA.
- **Campos:** `title` · `sub` · `groups`
  - `groups`: 11 × Vultr · DigitalOcean · DreamHost · Vultr

### 12 · El VPS no solo es más económico

- **Tecla:** `W`
- **Tipo:** power
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Mostrar que el precio no lo dice todo: un VPS de $12 rinde más que compartidos intermedios que cuestan igual o más.
- **Fuente:** Estimación editorial de rendimiento relativo, diciembre de 2026. VPS de $12 = 100 %. No es un benchmark.
- **Campos:** `title` · `sub` · `note` · `rows`
  - `note`: En un solo hilo, el VPS es hasta 3 veces más rápido.
  - `rows`: 5 × Vultr · DigitalOcean · SiteGround · Hostinger

### 13 · Qué es un VPS

- **Tecla:** `E`
- **Tipo:** vps
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Entender que un VPS es una máquina propia, con IP y root.
- **Fuente:** Vultr vhf-1c-2gb, diciembre de 2026. La IP 203.0.113.10 es de documentación.
- **Campos:** `title` · `sub` · `ip` · `specs`
  - `ip`: 203.0.113.10
  - `specs`: 4 × Procesador · Memoria · Disco · Red

### 14 · Compartido o VPS

- **Tecla:** `R`
- **Tipo:** shared
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Mostrar con dos tarjetas la diferencia entre compartir una cuota y tener la máquina.
- **Fuente:** no aplica.
- **Campos:** `title` · `sub` · `shared` · `vps`
  - `shared`: name: Compartido · line: Muchos sitios, una cuota. · points: 2 × Tu web compite por CPU y RAM · Si otro sitio consume, tu web espera
  - `vps`: name: VPS · line: Tu máquina, tus recursos. · points: 2 × CPU y RAM reservadas para ti · Tú decides qué corre

### 15 · Tres VPS, tres facturas

- **Tecla:** `Y`
- **Tipo:** providers
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Comparar el mismo plan de 2 GB en Vultr, DigitalOcean y Hetzner, con Vultr como recomendación.
- **Fuente:** Precios sin IVA, diciembre de 2026. Hetzner en euros (€1 ≈ $1,08). Planes de 2 GB en EE. UU.
- **Campos:** `title` · `sub` · `providers`
  - `providers`: 3 × Vultr · DigitalOcean · Hetzner

### 16 · Más cerca, menos espera

- **Tecla:** `U`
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

### 17 · ¿Y el puerto para correos electrónicos?

- **Tecla:** `I`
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

### 18 · Qué puede fallar

- **Tecla:** `O`
- **Tipo:** troubleshoot
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Dar un plan B para los cinco fallos más comunes del directo, sin reinstalar nada.
- **Fuente:** OpenSSH, CloudPanel, UFW y documentación de correo, diciembre de 2026. Diagnóstico por capas: DNS, firewall, SSL, acceso y correo.
- **Campos:** `title` · `sub` · `items` · `note`
  - `items`: 5 × El DNS no propaga · El 8443 no abre · El SSL no emite · Te quedaste fuera por SSH
  - `note`: Si algo falla, diagnostica la capa. No reinstales.

### 19 · Llave SSH

- **Tecla:** `P`
- **Tipo:** ssh
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Entender el par de llaves, cuál se usa para conectar y por qué la privada no se comparte.
- **Fuente:** OpenSSH. Comandos de ejemplo para generar el par ed25519, copiar la pública y conectarse con la privada.
- **Campos:** `title` · `sub` · `command` · `copyCommand` · `connect` · `private` · `public` · `points`
  - `command`: ssh-keygen -t ed25519 -C "tu@correo" -f ~/.ssh/my-ssh-key
  - `copyCommand`: ssh-copy-id -i ~/.ssh/my-ssh-key.pub root@203.0.113.10
  - `connect`: ssh -i ~/.ssh/my-ssh-key -p 22 root@203.0.113.10
  - `private`: label: Privada · text: Se queda en tu máquina
  - `public`: label: Pública · text: Vive en el VPS
  - `points`: 4 × Genera el par · Copia la pública · Conecta con la privada · Nunca la compartas

### 20 · Firewall

- **Tecla:** `Z`
- **Tipo:** firewall
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Mostrar las dos capas del firewall y los puertos que se abren antes de exponer el VPS.
- **Fuente:** Puertos 22 (SSH), 80, 443 y 8443; el 25 se pide aparte. El firewall del proveedor y UFW son capas distintas. Diciembre de 2026.
- **Campos:** `title` · `sub` · `ports`
  - `ports`: 5 × SSH · HTTP · HTTPS · CloudPanel

### 21 · Usuario y SSH

- **Tecla:** `X`
- **Tipo:** sshuser
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Actualizar el sistema, crear el usuario con sudo, cambiar el puerto SSH y probar desde otra sesión sin cerrar la actual.
- **Fuente:** OpenSSH y guía de endurecimiento de Ubuntu. Puerto 2026; contraseña y teclado interactivo fuera; `sshd -t` antes de reiniciar. Diciembre de 2026.
- **Campos:** `title` · `sub` · `steps` · `config` · `test`
  - `steps`: 5 × Actualiza el sistema · Instala lo básico · Crea tu usuario · Dale sudo
  - `config`: file: /etc/ssh/sshd_config.d/00-hardening.conf · defaultPort: 22 · port: 2026 · lines: 5 × Port 2026 · PermitRootLogin no · PasswordAuthentication no · KbdInteractiveAuthentication no
  - `test`: ssh -i ~/.ssh/my-ssh-key -p 2026 vibloner@203.0.113.10

### 22 · La llave en tu máquina

- **Tecla:** `S`
- **Tipo:** terminal
- **Modo:** práctica opcional
- **Duración:** 50s
- **Objetivo:** Generar el par de llaves, copiar la pública al proveedor y entrar como root con la privada y el puerto explícito.
- **Fuente:** OpenSSH. ssh-keygen, cat y conexión con -i y -p. IP de ejemplo 203.0.113.10, del rango reservado para documentación. Diciembre de 2026.
- **Campos:** `title` · `sub` · `lines` · `notes` · `web` · `checkpoint` · `aside`
  - `lines`: 3 × ssh-keygen -t ed25519 -C "tu@correo" -f ~… · cat ~/.ssh/my-ssh-key.pub · ssh -i ~/.ssh/my-ssh-key -p 22 root@203.0…
  - `notes`: 2 × Dos archivos · La pública viaja
  - `web`: icon: globe · title: Web del proveedor · text: Pega la pública, elige Ubuntu 24.04 y crea el VPS.
  - `checkpoint`: La pública está pegada y el VPS responde por el puerto 22.
  - `aside`: icon: key-round · title: Llave por defecto · text: Sin `-f`, la llave se llama `id_ed25519` y el comando queda `ssh root@203.0.113.10`, sin `-i` n…

### 23 · El usuario y su llave

- **Tecla:** `D`
- **Tipo:** terminal
- **Modo:** práctica opcional
- **Duración:** 60s
- **Objetivo:** Actualizar el sistema, crear el usuario con sudo y dejarle la llave pública antes de endurecer SSH.
- **Fuente:** Ubuntu Server. adduser, usermod e install; copia de authorized_keys con permisos 700 y 600. Diciembre de 2026.
- **Campos:** `title` · `sub` · `lines` · `notes` · `checkpoint` · `aside`
  - `lines`: 5 × apt update && apt upgrade -y · adduser vibloner · usermod -aG sudo vibloner · install -d -m 700 -o vibloner -g vibloner…
  - `notes`: 2 × La contraseña tiene dos usos · Copia antes de cerrar
  - `checkpoint`: Entras como `vibloner` con la llave y `sudo -v` funciona.
  - `aside`: icon: route · title: Otra ruta válida · text: Genera `~/.ssh/vibloner`, copia con `ssh-copy-id -i ~/.ssh/vibloner.pub vibloner@203.0.113.10` …

### 24 · Cierra el SSH

- **Tecla:** `G`
- **Tipo:** terminal
- **Modo:** práctica opcional
- **Duración:** 50s
- **Objetivo:** Escribir la configuración, validar sintaxis y configuración efectiva, recargar y probar desde otra terminal sin cerrar la actual.
- **Fuente:** OpenSSH. sshd_config.d con 00- para ganar el primer valor; sshd -t valida la sintaxis y sshd -T muestra la configuración efectiva. Diciembre de 2026.
- **Campos:** `title` · `sub` · `lines` · `notes` · `checkpoint` · `aside`
  - `lines`: 9 × nano /etc/ssh/sshd_config.d/00-hardening.… · Port 2026 · file · PermitRootLogin no · file · PasswordAuthentication no · file
  - `notes`: 2 × Valida dos veces · Por qué 00-
  - `checkpoint`: La segunda terminal entra con `-p 2026` y sin contraseña; la primera sigue abierta.
  - `aside`: icon: triangle-exclamation-point · title: Antes de recargar · text: El puerto 2026 ya debe estar abierto en el firewall del proveedor. Si algo falla, no cierres la…

### 25 · Los puertos en las dos capas

- **Tecla:** `H`
- **Tipo:** terminal
- **Modo:** práctica opcional
- **Duración:** 45s
- **Objetivo:** Abrir los puertos del panel y la web en UFW, igualar el firewall del proveedor y cerrar el 22 solo cuando el 2026 ya funciona.
- **Fuente:** Ubuntu Server. UFW: status verbose, allow y enable. El firewall del proveedor debe abrir los mismos puertos. Diciembre de 2026.
- **Campos:** `title` · `sub` · `lines` · `notes` · `checkpoint` · `aside`
  - `lines`: 6 × ufw status verbose · ufw allow 2026/tcp · ufw allow 80,443/tcp · ufw allow 8443/tcp
  - `notes`: 2 × Dos capas · El panel no es público
  - `checkpoint`: 2026, 80, 443 y 8443 abiertos en UFW y en el proveedor.
  - `aside`: icon: door-open · title: Cierra el 22 al final · text: Cuando 2026 ya funcione: `ufw delete allow 22/tcp`, y quítalo también del firewall del proveedo…

### 26 · CloudPanel

- **Tecla:** `C`
- **Tipo:** cloudpanel
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Presentar CloudPanel como la pieza que convierte el VPS en hosting y mostrar la instalación con el subdominio ya resuelto.
- **Fuente:** CloudPanel v2: requisitos e instalación con MariaDB 11.4. Subdominio del panel con registro A antes de instalar. Ubuntu 22.04/24.04/26.04 y Debian 12/13. Diciembre de 2026.
- **Campos:** `title` · `sub` · `requirements` · `os` · `osNote` · `command` · `panel` · `ports` · `site` · `access`
  - `requirements`: 3 × mínimo · de RAM · de disco
  - `os`: Ubuntu 24.04
  - `osNote`: También 22.04 · 26.04 · Debian 12/13
  - `command`: 4 × curl -sS https://installer.cloudpanel.io/… · -o install.sh · # Copia el SHA-256 de la documentación · sudo DB_ENGINE=MARIADB_11.4 bash install.…
  - `panel`: url: https://panel.tusitioweb.com:8443 · brand: CloudPanel · stats: 3 × Sitio · Base de datos · Certificado · site: tusitioweb.com · siteState: SSL activo
  - `ports`: 80 · 443 · 8443
  - `site`: tusitioweb.com
  - `access`: CloudPanel pide root: su instalador crea servicios, usuarios y bases de datos. Otros paneles ac…

### 27 · WordPress mueve un tercio de la web

- **Tecla:** `V`
- **Tipo:** wordpress
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Mostrar el peso real de WordPress con bloques de 1 % y explicar por qué se recomienda como base del sitio.
- **Fuente:** W3Techs, uso de WordPress, 9 de diciembre de 2026: 38,2 % de todos los sitios web.
- **Campos:** `title` · `sub` · `site` · `usage` · `usageLabel` · `reasons`
  - `site`: tusitioweb.com
  - `usage`: 38.2
  - `usageLabel`: de todos los sitios web
  - `reasons`: 3 × El gestor más usado: hay temas, plugins y… · CloudPanel crea el sitio, la base de dato… · La comunidad responde: es fácil encontrar…

### 28 · Hosting VPS es más económico a largo plazo

- **Tecla:** `N`
- **Tipo:** costs
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Comparar el costo a 60 meses de tres VPS y cuatro compartidos de gama media, con la renovación como base.
- **Fuente:** Renovaciones y precios de diciembre de 2026; 60 meses = renovación × 60. Sin IVA. Hostinger Unlimited renueva a $16,99/mes por 12 meses.
- **Campos:** `title` · `sub` · `rows`
  - `rows`: 7 × Vultr · DigitalOcean · Hetzner · Bluehost

### 29 · Cierre

- **Tecla:** `K`
- **Tipo:** closing
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Cerrar con la marca y el lema, sin nota pequeña.
- **Fuente:** no aplica.
- **Campos:** `line` · `accent`
  - `line`: Aprende
  - `accent`: construyendo
