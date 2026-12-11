# Guion por lámina — 001 Crear tu propio hosting VPS

Generado desde `deck.json`. No editar a mano: se reescribe en cada build.

- **Duración total:** 15 minutos base + 3:25 de práctica opcional.
- **Láminas:** 31.
- **Público:** Dueños de proyectos, alumnos y emprendedores. Español dominicano, tuteo.
- **Orden:** Portada → Es para ti el hosting VPS → Ruta → Divide y vencerás → El hosting barato no es tan barato → No estoy en contra del compartido → Veredicto → El dominio → El DNS → Cloudflare → El hosting → Alquilas una máquina → El VPS es diferente → El VPS no solo es más económico → Compartido o VPS → Tres VPS, tres facturas → Más cerca, menos espera → ¿Y el puerto para correos electrónicos? → Qué puede fallar → Llave SSH → Firewall → Usuario y SSH → La llave en tu máquina → El usuario y su llave → Los puertos en las dos capas → Cierra el SSH → El panel que convierte el VPS en hosting → WordPress mueve un tercio de la web → WordPress gratis → Hosting VPS es más económico a largo plazo → Cierre

## Tabla

| # | Tecla | data-title | Tipo | Duración | Objetivo |
|---|---|---|---|---|---|
| 01 | `1` | Portada | cover | 30s | Abrir con la promesa sola, en dos líneas grandes y sin texto pequeño. |
| 02 | `2` | Es para ti el hosting VPS | fit | 45s | Filtrar a la audiencia: cuatro señales de que el VPS le sirve y una advertencia clara de que no es para todos. |
| 03 | `3` | Ruta | route | 35s | Mostrar el recorrido completo del live en ocho etapas compactas, con el correo como siguiente paso. |
| 04 | `4` | Divide y vencerás | split | 35s | Separar responsabilidades: el VPS se queda con la web; DNS, correo y herramientas viven aparte. |
| 05 | `5` | El hosting barato no es tan barato | statement | 40s | Instalar la idea central con tres precios anuales: el VPS de 2 GB cuesta menos que los compartidos de gama media. |
| 06 | `6` | No estoy en contra del compartido | tradeoff | 40s | Cerrar con honestidad: cada servicio tiene su público; el VPS vale la pena si estás dispuesto a aprender. |
| 07 | `7` | Veredicto | verdict | 35s | Cerrar la comparación: el VPS gana en control y costo predecible; el compartido, en simplicidad. |
| 08 | `8` | El dominio | domain | 30s | Separar el nombre de la extensión y dejar claro que el dominio es la dirección, no la web. |
| 09 | `9` | El DNS | dns | 50s | Mostrar una zona DNS real: el A que lleva al VPS, el CNAME del www y los registros del correo. |
| 10 | `0` | Cloudflare | cloudflare | 1s | Entender por qué conviene poner el dominio detrás de Cloudflare desde el primer día. |
| 11 | `Q` | El hosting | hosting | 30s | Explicar que el hosting es el lugar donde viven los archivos, la base de datos y el correo. |
| 12 | `W` | Alquilas una máquina | vps | 30s | Entender qué compra exactamente cuando alquila un VPS y qué significan sus números. |
| 13 | `E` | El VPS es diferente | renewals | 50s | Comparar el precio mensual real de compartidos y VPS, de menor a mayor, y mostrar que el VPS no renueva. |
| 14 | `R` | El VPS no solo es más económico | power | 35s | Mostrar que el precio no lo dice todo: un VPS de $12 rinde más que compartidos intermedios que cuestan igual o más. |
| 15 | `Y` | Compartido o VPS | shared | 35s | Mostrar con dos tarjetas la diferencia entre compartir una cuota y tener la máquina. |
| 16 | `U` | Tres VPS, tres facturas | providers | 40s | Comparar el mismo plan de 2 GB en Vultr, DigitalOcean y Hetzner, con Vultr como recomendación. |
| 17 | `I` | Más cerca, menos espera | coverage | 25s | Elegir región por cercanía y latencia medida, con las regiones clave sobre el mapa. |
| 18 | `O` | ¿Y el puerto para correos electrónicos? | mailgate | 30s | Explicar qué es el puerto 25, por qué viene cerrado y qué pide el proveedor para abrirlo. |
| 19 | `P` | Qué puede fallar | troubleshoot | 35s | Dar un plan B para los cinco fallos más comunes del directo, sin reinstalar nada. |
| 20 | `Z` | Llave SSH | ssh | 40s | Entender el par de llaves, cuál se usa para conectar y por qué la privada no se comparte. |
| 21 | `X` | Firewall | firewall | 35s | Mostrar las dos capas del firewall y los puertos que se abren antes de exponer el VPS. |
| 22 | `N` | Usuario y SSH | sshuser | 40s | Actualizar el sistema, crear el usuario con sudo, cambiar el puerto SSH y probar desde otra sesión sin cerrar la actual. |
| 23 | `S` | La llave en tu máquina | terminal | 50s · opcional | Generar el par de llaves, copiar la pública al proveedor y entrar como root con la privada y el puerto explícito. |
| 24 | `D` | El usuario y su llave | terminal | 60s · opcional | Actualizar el sistema, crear el usuario con sudo y dejarle la llave pública antes de endurecer SSH. |
| 25 | `G` | Los puertos en las dos capas | terminal | 50s · opcional | Escribir la configuración, validar sintaxis y configuración efectiva, recargar y probar desde otra terminal sin cerrar la actual. |
| 26 | `H` | Cierra el SSH | terminal | 45s · opcional | Abrir los puertos del panel y la web en UFW, igualar el firewall del proveedor y cerrar el 22 solo cuando el 2026 ya funciona. |
| 27 | `J` | El panel que convierte el VPS en hosting | cloudpanel | 40s | Presentar CloudPanel como la pieza que convierte el VPS en hosting y mostrar la instalación con el subdominio ya resuelto. |
| 28 | `K` | WordPress mueve un tercio de la web | wordpress | 40s | Mostrar el peso real de WordPress con bloques de 1 % y explicar por qué se recomienda como base del sitio. |
| 29 | `L` | WordPress gratis | wpfree | 2s | Distinguir el software libre WordPress.org del servicio WordPress.com y saber cuándo conviene pagar. |
| 30 | `C` | Hosting VPS es más económico a largo plazo | costs | 40s | Comparar el costo a 60 meses de tres VPS y cuatro compartidos de gama media, con la renovación como base. |
| 31 | `V` | Cierre | closing | 30s | Cerrar con la marca y el lema, sin nota pequeña. |

## Detalle

### Lámina 01 — Portada

- **Tecla:** `1`
- **Tipo:** cover
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Abrir con la promesa sola, en dos líneas grandes y sin texto pequeño.
- **Fuente en pantalla:** no aplica.

### Lámina 02 — Es para ti el hosting VPS

- **Tecla:** `2`
- **Tipo:** fit
- **Modo:** recorrido base
- **Duración:** 45s
- **Objetivo:** Filtrar a la audiencia: cuatro señales de que el VPS le sirve y una advertencia clara de que no es para todos.
- **Fuente en pantalla:** Criterios editoriales del live. Las cifras de costo se verifican en FUENTES.md.

### Lámina 03 — Ruta

- **Tecla:** `3`
- **Tipo:** route
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Mostrar el recorrido completo del live en ocho etapas compactas, con el correo como siguiente paso.
- **Fuente en pantalla:** Ruta de ocho etapas del live. Las etapas 1 a 7 se completan; el correo va aparte.

### Lámina 04 — Divide y vencerás

- **Tecla:** `4`
- **Tipo:** split
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Separar responsabilidades: el VPS se queda con la web; DNS, correo y herramientas viven aparte.
- **Fuente en pantalla:** Arquitectura de servicios separados. Diciembre de 2026.

### Lámina 05 — El hosting barato no es tan barato

- **Tecla:** `5`
- **Tipo:** statement
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Instalar la idea central con tres precios anuales: el VPS de 2 GB cuesta menos que los compartidos de gama media.
- **Fuente en pantalla:** Renovación anual de SiteGround GrowBig, HostGator Baby, Hostinger Unlimited y Vultr 2 GB, diciembre de 2026. Hostinger Unlimited renueva a $16,99/mes a 12 meses.

### Lámina 06 — No estoy en contra del compartido

- **Tecla:** `6`
- **Tipo:** tradeoff
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Cerrar con honestidad: cada servicio tiene su público; el VPS vale la pena si estás dispuesto a aprender.
- **Fuente en pantalla:** Comparación editorial de hosting compartido y VPS, diciembre de 2026.

### Lámina 07 — Veredicto

- **Tecla:** `7`
- **Tipo:** verdict
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Cerrar la comparación: el VPS gana en control y costo predecible; el compartido, en simplicidad.
- **Fuente en pantalla:** Renovaciones y precios mensuales de las láminas anteriores, diciembre de 2026.

### Lámina 08 — El dominio

- **Tecla:** `8`
- **Tipo:** domain
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Separar el nombre de la extensión y dejar claro que el dominio es la dirección, no la web.
- **Fuente en pantalla:** Anatomía de una URL y registro de dominios. Ejemplo ilustrativo: tusitioweb.com, diciembre de 2026.

### Lámina 09 — El DNS

- **Tecla:** `9`
- **Tipo:** dns
- **Modo:** recorrido base
- **Duración:** 50s
- **Objetivo:** Mostrar una zona DNS real: el A que lleva al VPS, el CNAME del www y los registros del correo.
- **Fuente en pantalla:** Ejemplo de zona DNS en Cloudflare. Dominio e IP de documentación, diciembre de 2026.

### Lámina 10 — Cloudflare

- **Tecla:** `0`
- **Tipo:** cloudflare
- **Modo:** recorrido base
- **Duración:** 1s
- **Objetivo:** Entender por qué conviene poner el dominio detrás de Cloudflare desde el primer día.
- **Fuente en pantalla:** Cloudflare: DNS, proxy, WAF, CDN, SSL y plan gratis. cloudflare.com/plans y developers.cloudflare.com, diciembre de 2026.

### Lámina 11 — El hosting

- **Tecla:** `Q`
- **Tipo:** hosting
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Explicar que el hosting es el lugar donde viven los archivos, la base de datos y el correo.
- **Fuente en pantalla:** CloudPanel y estructura de un sitio WordPress. Ejemplo ilustrativo, diciembre de 2026.

### Lámina 12 — Alquilas una máquina

- **Tecla:** `W`
- **Tipo:** vps
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Entender qué compra exactamente cuando alquila un VPS y qué significan sus números.
- **Fuente en pantalla:** Vultr vhf-1c-2gb: 1 vCPU, 2 GB, 64 GB NVMe y 2 TB de transferencia, diciembre de 2026. La IP 203.0.113.10 es de documentación.

### Lámina 13 — El VPS es diferente

- **Tecla:** `E`
- **Tipo:** renewals
- **Modo:** recorrido base
- **Duración:** 50s
- **Objetivo:** Comparar el precio mensual real de compartidos y VPS, de menor a mayor, y mostrar que el VPS no renueva.
- **Fuente en pantalla:** Renovación de compartidos y precio mensual de VPS, diciembre de 2026. Hetzner no tiene plan de 1 GB; su mínimo es 2 GB. Sin IVA.

### Lámina 14 — El VPS no solo es más económico

- **Tecla:** `R`
- **Tipo:** power
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Mostrar que el precio no lo dice todo: un VPS de $12 rinde más que compartidos intermedios que cuestan igual o más.
- **Fuente en pantalla:** Estimación editorial de rendimiento relativo, diciembre de 2026. VPS de $12 = 100 %. No es un benchmark.

### Lámina 15 — Compartido o VPS

- **Tecla:** `Y`
- **Tipo:** shared
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Mostrar con dos tarjetas la diferencia entre compartir una cuota y tener la máquina.
- **Fuente en pantalla:** no aplica.

### Lámina 16 — Tres VPS, tres facturas

- **Tecla:** `U`
- **Tipo:** providers
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Comparar el mismo plan de 2 GB en Vultr, DigitalOcean y Hetzner, con Vultr como recomendación.
- **Fuente en pantalla:** Precios sin IVA, diciembre de 2026. Hetzner en euros (€1 ≈ $1,08). Planes de 2 GB en EE. UU.

### Lámina 17 — Más cerca, menos espera

- **Tecla:** `I`
- **Tipo:** coverage
- **Modo:** recorrido base
- **Duración:** 25s
- **Objetivo:** Elegir región por cercanía y latencia medida, con las regiones clave sobre el mapa.
- **Fuente en pantalla:** Regiones de Vultr, DigitalOcean y Hetzner, diciembre de 2026. La región más cercana no siempre es la más rápida.

### Lámina 18 — ¿Y el puerto para correos electrónicos?

- **Tecla:** `O`
- **Tipo:** mailgate
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Explicar qué es el puerto 25, por qué viene cerrado y qué pide el proveedor para abrirlo.
- **Fuente en pantalla:** Documentación de Vultr sobre SMTP y puerto 25, diciembre de 2026. Requisitos habituales: caso de uso, SPF/DKIM/DMARC y volumen.

### Lámina 19 — Qué puede fallar

- **Tecla:** `P`
- **Tipo:** troubleshoot
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Dar un plan B para los cinco fallos más comunes del directo, sin reinstalar nada.
- **Fuente en pantalla:** OpenSSH, CloudPanel, UFW y documentación de correo, diciembre de 2026. Diagnóstico por capas: DNS, firewall, SSL, acceso y correo.

### Lámina 20 — Llave SSH

- **Tecla:** `Z`
- **Tipo:** ssh
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Entender el par de llaves, cuál se usa para conectar y por qué la privada no se comparte.
- **Fuente en pantalla:** OpenSSH. Ejemplo ficticio de llave pública y conexión con -i y -p a la IP 203.0.113.10. El prompt muestra el hostname my-vps-hosting. Diciembre de 2026.

### Lámina 21 — Firewall

- **Tecla:** `X`
- **Tipo:** firewall
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Mostrar las dos capas del firewall y los puertos que se abren antes de exponer el VPS.
- **Fuente en pantalla:** Puertos 22 (SSH), 80, 443 y 8443; el 25 se pide aparte. El firewall del proveedor y UFW son capas distintas. Diciembre de 2026.

### Lámina 22 — Usuario y SSH

- **Tecla:** `N`
- **Tipo:** sshuser
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Actualizar el sistema, crear el usuario con sudo, cambiar el puerto SSH y probar desde otra sesión sin cerrar la actual.
- **Fuente en pantalla:** OpenSSH y guía de endurecimiento de Ubuntu. Puerto 2026 y llave con la IP 203.0.113.10. El prompt toma el hostname my-vps-hosting. Diciembre de 2026.

### Lámina 23 — La llave en tu máquina

- **Tecla:** `S`
- **Tipo:** terminal
- **Modo:** práctica opcional
- **Duración:** 50s
- **Objetivo:** Generar el par de llaves, copiar la pública al proveedor y entrar como root con la privada y el puerto explícito.
- **Fuente en pantalla:** OpenSSH. ssh-keygen, cat, primera conexión a 203.0.113.10 con fingerprint y prompt del host my-vps-hosting. Diciembre de 2026.

### Lámina 24 — El usuario y su llave

- **Tecla:** `D`
- **Tipo:** terminal
- **Modo:** práctica opcional
- **Duración:** 60s
- **Objetivo:** Actualizar el sistema, crear el usuario con sudo y dejarle la llave pública antes de endurecer SSH.
- **Fuente en pantalla:** Ubuntu Server. adduser, usermod e install; copia de authorized_keys con permisos 700 y 600. Diciembre de 2026.

### Lámina 25 — Los puertos en las dos capas

- **Tecla:** `G`
- **Tipo:** terminal
- **Modo:** práctica opcional
- **Duración:** 50s
- **Objetivo:** Escribir la configuración, validar sintaxis y configuración efectiva, recargar y probar desde otra terminal sin cerrar la actual.
- **Fuente en pantalla:** Ubuntu Server. UFW: status verbose, allow y enable. El firewall del proveedor debe abrir los mismos puertos. Diciembre de 2026.

### Lámina 26 — Cierra el SSH

- **Tecla:** `H`
- **Tipo:** terminal
- **Modo:** práctica opcional
- **Duración:** 45s
- **Objetivo:** Abrir los puertos del panel y la web en UFW, igualar el firewall del proveedor y cerrar el 22 solo cuando el 2026 ya funciona.
- **Fuente en pantalla:** Ubuntu Server. SSH: sshd -t, relé y conexión a 203.0.113.10 con el puerto nuevo. El prompt toma el hostname my-vps-hosting. Diciembre de 2026.

### Lámina 27 — El panel que convierte el VPS en hosting

- **Tecla:** `J`
- **Tipo:** cloudpanel
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Presentar CloudPanel como la pieza que convierte el VPS en hosting y mostrar la instalación con el subdominio ya resuelto.
- **Fuente en pantalla:** CloudPanel v2: requisitos, verificación SHA-256 e instalación con MariaDB 11.4. Subdominio con registro A. Ubuntu 22.04/24.04/26.04 y Debian 12/13. Diciembre de 2026.

### Lámina 28 — WordPress mueve un tercio de la web

- **Tecla:** `K`
- **Tipo:** wordpress
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Mostrar el peso real de WordPress con bloques de 1 % y explicar por qué se recomienda como base del sitio.
- **Fuente en pantalla:** W3Techs, uso de WordPress, diciembre de 2026: 38,2 % de todos los sitios web.

### Lámina 29 — WordPress gratis

- **Tecla:** `L`
- **Tipo:** wpfree
- **Modo:** recorrido base
- **Duración:** 2s
- **Objetivo:** Distinguir el software libre WordPress.org del servicio WordPress.com y saber cuándo conviene pagar.
- **Fuente en pantalla:** WordPress.org: software libre bajo GPL. WordPress.com: plan gratis y planes pagos con dominio propio y soporte. wordpress.org y wordpress.com/pricing, diciembre de 2026.

### Lámina 30 — Hosting VPS es más económico a largo plazo

- **Tecla:** `C`
- **Tipo:** costs
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Comparar el costo a 60 meses de tres VPS y cuatro compartidos de gama media, con la renovación como base.
- **Fuente en pantalla:** Renovaciones y precios de diciembre de 2026; 60 meses = renovación × 60. Sin IVA. Hostinger Unlimited renueva a $16,99/mes por 12 meses.

### Lámina 31 — Cierre

- **Tecla:** `V`
- **Tipo:** closing
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Cerrar con la marca y el lema, sin nota pequeña.
- **Fuente en pantalla:** no aplica.
