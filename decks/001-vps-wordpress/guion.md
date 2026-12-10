# Guion por lámina — 001 Crear tu propio hosting VPS

Generado desde `deck.json`. No editar a mano: se reescribe en cada build.

- **Duración total:** 15 minutos base + 3:25 de práctica opcional.
- **Láminas:** 29.
- **Público:** Dueños de proyectos, alumnos y emprendedores. Español dominicano, tuteo.
- **Orden:** Portada → El hosting barato no es tan barato → Ruta → Divide y vencerás → No estoy en contra del compartido → Veredicto → El dominio → El DNS → El hosting → Alquilas una máquina → El VPS es diferente → El VPS no solo es más económico → Qué es un VPS → Compartido o VPS → Tres VPS, tres facturas → Más cerca, menos espera → ¿Y el puerto para correos electrónicos? → Qué puede fallar → Llave SSH → Firewall → Usuario y SSH → La llave en tu máquina → El usuario y su llave → Cierra el SSH → Los puertos en las dos capas → CloudPanel → WordPress mueve un tercio de la web → Hosting VPS es más económico a largo plazo → Cierre

## Tabla

| # | Tecla | data-title | Tipo | Duración | Objetivo |
|---|---|---|---|---|---|
| 01 | `1` | Portada | cover | 30s | Abrir con la promesa sola, en dos líneas grandes y sin texto pequeño. |
| 02 | `2` | El hosting barato no es tan barato | statement | 40s | Instalar la idea central con tres precios anuales: el VPS de 2 GB cuesta menos que los compartidos de gama media. |
| 03 | `3` | Ruta | route | 35s | Mostrar el recorrido completo del live en ocho etapas compactas, con el correo como siguiente paso. |
| 04 | `4` | Divide y vencerás | split | 35s | Separar responsabilidades: el VPS se queda con la web; DNS, correo y herramientas viven aparte. |
| 05 | `5` | No estoy en contra del compartido | tradeoff | 40s | Cerrar con honestidad: cada servicio tiene su público; el VPS vale la pena si estás dispuesto a aprender. |
| 06 | `6` | Veredicto | verdict | 35s | Cerrar la comparación: el VPS gana en control y costo predecible; el compartido, en simplicidad. |
| 07 | `7` | El dominio | domain | 30s | Separar el nombre de la extensión y dejar claro que el dominio es la dirección, no la web. |
| 08 | `8` | El DNS | dns | 50s | Mostrar una zona DNS real: el A que lleva al VPS, el CNAME del www y los registros del correo. |
| 09 | `9` | El hosting | hosting | 30s | Explicar que el hosting es el lugar donde viven los archivos, la base de datos y el correo. |
| 10 | `0` | Alquilas una máquina | requirements | 30s | Separar la máquina del panel y dejar claro que se alquila por mes: CPU, RAM, disco, red e IP. |
| 11 | `Q` | El VPS es diferente | renewals | 50s | Comparar el precio mensual real de compartidos y VPS, de menor a mayor, y mostrar que el VPS no renueva. |
| 12 | `W` | El VPS no solo es más económico | power | 35s | Mostrar que el precio no lo dice todo: un VPS de $12 rinde más que compartidos intermedios que cuestan igual o más. |
| 13 | `E` | Qué es un VPS | vps | 30s | Entender que un VPS es una máquina propia, con IP y root. |
| 14 | `R` | Compartido o VPS | shared | 35s | Mostrar con dos tarjetas la diferencia entre compartir una cuota y tener la máquina. |
| 15 | `Y` | Tres VPS, tres facturas | providers | 40s | Comparar el mismo plan de 2 GB en Vultr, DigitalOcean y Hetzner, con Vultr como recomendación. |
| 16 | `U` | Más cerca, menos espera | coverage | 25s | Elegir región por cercanía y latencia medida, con las regiones clave sobre el mapa. |
| 17 | `I` | ¿Y el puerto para correos electrónicos? | mailgate | 30s | Explicar qué es el puerto 25, por qué viene cerrado y qué pide el proveedor para abrirlo. |
| 18 | `O` | Qué puede fallar | troubleshoot | 35s | Dar un plan B para los cinco fallos más comunes del directo, sin reinstalar nada. |
| 19 | `P` | Llave SSH | ssh | 40s | Entender el par de llaves, cuál se usa para conectar y por qué la privada no se comparte. |
| 20 | `Z` | Firewall | firewall | 35s | Mostrar las dos capas del firewall y los puertos que se abren antes de exponer el VPS. |
| 21 | `X` | Usuario y SSH | sshuser | 40s | Actualizar el sistema, crear el usuario con sudo, cambiar el puerto SSH y probar desde otra sesión sin cerrar la actual. |
| 22 | `S` | La llave en tu máquina | terminal | 50s · opcional | Generar el par de llaves, copiar la pública al proveedor y entrar como root con la privada y el puerto explícito. |
| 23 | `D` | El usuario y su llave | terminal | 60s · opcional | Actualizar el sistema, crear el usuario con sudo y dejarle la llave pública antes de endurecer SSH. |
| 24 | `G` | Cierra el SSH | terminal | 50s · opcional | Escribir la configuración, validar sintaxis y configuración efectiva, recargar y probar desde otra terminal sin cerrar la actual. |
| 25 | `H` | Los puertos en las dos capas | terminal | 45s · opcional | Abrir los puertos del panel y la web en UFW, igualar el firewall del proveedor y cerrar el 22 solo cuando el 2026 ya funciona. |
| 26 | `C` | CloudPanel | cloudpanel | 40s | Presentar CloudPanel como la pieza que convierte el VPS en hosting y mostrar la instalación con el subdominio ya resuelto. |
| 27 | `V` | WordPress mueve un tercio de la web | wordpress | 40s | Mostrar el peso real de WordPress con bloques de 1 % y explicar por qué se recomienda como base del sitio. |
| 28 | `N` | Hosting VPS es más económico a largo plazo | costs | 40s | Comparar el costo a 60 meses de tres VPS y cuatro compartidos de gama media, con la renovación como base. |
| 29 | `K` | Cierre | closing | 30s | Cerrar con la marca y el lema, sin nota pequeña. |

## Detalle

### Lámina 01 — Portada

- **Tecla:** `1`
- **Tipo:** cover
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Abrir con la promesa sola, en dos líneas grandes y sin texto pequeño.
- **Fuente en pantalla:** no aplica.

### Lámina 02 — El hosting barato no es tan barato

- **Tecla:** `2`
- **Tipo:** statement
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Instalar la idea central con tres precios anuales: el VPS de 2 GB cuesta menos que los compartidos de gama media.
- **Fuente en pantalla:** Renovación anual de SiteGround GrowBig, HostGator Baby, Hostinger Unlimited y Vultr 2 GB, diciembre de 2026. Hostinger Unlimited renueva a $16,99/mes a 12 meses.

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

### Lámina 05 — No estoy en contra del compartido

- **Tecla:** `5`
- **Tipo:** tradeoff
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Cerrar con honestidad: cada servicio tiene su público; el VPS vale la pena si estás dispuesto a aprender.
- **Fuente en pantalla:** Comparación editorial de hosting compartido y VPS, diciembre de 2026.

### Lámina 06 — Veredicto

- **Tecla:** `6`
- **Tipo:** verdict
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Cerrar la comparación: el VPS gana en control y costo predecible; el compartido, en simplicidad.
- **Fuente en pantalla:** Renovaciones y precios mensuales de las láminas anteriores, diciembre de 2026.

### Lámina 07 — El dominio

- **Tecla:** `7`
- **Tipo:** domain
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Separar el nombre de la extensión y dejar claro que el dominio es la dirección, no la web.
- **Fuente en pantalla:** Anatomía de una URL y registro de dominios. Ejemplo ilustrativo: tusitioweb.com, diciembre de 2026.

### Lámina 08 — El DNS

- **Tecla:** `8`
- **Tipo:** dns
- **Modo:** recorrido base
- **Duración:** 50s
- **Objetivo:** Mostrar una zona DNS real: el A que lleva al VPS, el CNAME del www y los registros del correo.
- **Fuente en pantalla:** Ejemplo de zona DNS en Cloudflare. Dominio e IP de documentación, diciembre de 2026.

### Lámina 09 — El hosting

- **Tecla:** `9`
- **Tipo:** hosting
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Explicar que el hosting es el lugar donde viven los archivos, la base de datos y el correo.
- **Fuente en pantalla:** CloudPanel y estructura de un sitio WordPress. Ejemplo ilustrativo, diciembre de 2026.

### Lámina 10 — Alquilas una máquina

- **Tecla:** `0`
- **Tipo:** requirements
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Separar la máquina del panel y dejar claro que se alquila por mes: CPU, RAM, disco, red e IP.
- **Fuente en pantalla:** Precios de Vultr, DigitalOcean y Hetzner, diciembre de 2026.

### Lámina 11 — El VPS es diferente

- **Tecla:** `Q`
- **Tipo:** renewals
- **Modo:** recorrido base
- **Duración:** 50s
- **Objetivo:** Comparar el precio mensual real de compartidos y VPS, de menor a mayor, y mostrar que el VPS no renueva.
- **Fuente en pantalla:** Renovación de compartidos y precio mensual de VPS, diciembre de 2026. Hetzner no tiene plan de 1 GB; su mínimo es 2 GB. Sin IVA.

### Lámina 12 — El VPS no solo es más económico

- **Tecla:** `W`
- **Tipo:** power
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Mostrar que el precio no lo dice todo: un VPS de $12 rinde más que compartidos intermedios que cuestan igual o más.
- **Fuente en pantalla:** Estimación editorial de rendimiento relativo, diciembre de 2026. VPS de $12 = 100 %. No es un benchmark.

### Lámina 13 — Qué es un VPS

- **Tecla:** `E`
- **Tipo:** vps
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Entender que un VPS es una máquina propia, con IP y root.
- **Fuente en pantalla:** Vultr vhf-1c-2gb, diciembre de 2026. La IP 203.0.113.10 es de documentación.

### Lámina 14 — Compartido o VPS

- **Tecla:** `R`
- **Tipo:** shared
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Mostrar con dos tarjetas la diferencia entre compartir una cuota y tener la máquina.
- **Fuente en pantalla:** no aplica.

### Lámina 15 — Tres VPS, tres facturas

- **Tecla:** `Y`
- **Tipo:** providers
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Comparar el mismo plan de 2 GB en Vultr, DigitalOcean y Hetzner, con Vultr como recomendación.
- **Fuente en pantalla:** Precios sin IVA, diciembre de 2026. Hetzner en euros (€1 ≈ $1,08). Planes de 2 GB en EE. UU.

### Lámina 16 — Más cerca, menos espera

- **Tecla:** `U`
- **Tipo:** coverage
- **Modo:** recorrido base
- **Duración:** 25s
- **Objetivo:** Elegir región por cercanía y latencia medida, con las regiones clave sobre el mapa.
- **Fuente en pantalla:** Regiones de Vultr, DigitalOcean y Hetzner, diciembre de 2026. La región más cercana no siempre es la más rápida.

### Lámina 17 — ¿Y el puerto para correos electrónicos?

- **Tecla:** `I`
- **Tipo:** mailgate
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Explicar qué es el puerto 25, por qué viene cerrado y qué pide el proveedor para abrirlo.
- **Fuente en pantalla:** Documentación de Vultr sobre SMTP y puerto 25, diciembre de 2026. Requisitos habituales: caso de uso, SPF/DKIM/DMARC y volumen.

### Lámina 18 — Qué puede fallar

- **Tecla:** `O`
- **Tipo:** troubleshoot
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Dar un plan B para los cinco fallos más comunes del directo, sin reinstalar nada.
- **Fuente en pantalla:** OpenSSH, CloudPanel, UFW y documentación de correo, diciembre de 2026. Diagnóstico por capas: DNS, firewall, SSL, acceso y correo.

### Lámina 19 — Llave SSH

- **Tecla:** `P`
- **Tipo:** ssh
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Entender el par de llaves, cuál se usa para conectar y por qué la privada no se comparte.
- **Fuente en pantalla:** OpenSSH. Comandos de ejemplo para generar el par ed25519, copiar la pública y conectarse con la privada.

### Lámina 20 — Firewall

- **Tecla:** `Z`
- **Tipo:** firewall
- **Modo:** recorrido base
- **Duración:** 35s
- **Objetivo:** Mostrar las dos capas del firewall y los puertos que se abren antes de exponer el VPS.
- **Fuente en pantalla:** Puertos 22 (SSH), 80, 443 y 8443; el 25 se pide aparte. El firewall del proveedor y UFW son capas distintas. Diciembre de 2026.

### Lámina 21 — Usuario y SSH

- **Tecla:** `X`
- **Tipo:** sshuser
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Actualizar el sistema, crear el usuario con sudo, cambiar el puerto SSH y probar desde otra sesión sin cerrar la actual.
- **Fuente en pantalla:** OpenSSH y guía de endurecimiento de Ubuntu. Puerto 2026; contraseña y teclado interactivo fuera; `sshd -t` antes de reiniciar. Diciembre de 2026.

### Lámina 22 — La llave en tu máquina

- **Tecla:** `S`
- **Tipo:** terminal
- **Modo:** práctica opcional
- **Duración:** 50s
- **Objetivo:** Generar el par de llaves, copiar la pública al proveedor y entrar como root con la privada y el puerto explícito.
- **Fuente en pantalla:** OpenSSH. ssh-keygen, cat y conexión con -i y -p. IP de ejemplo 203.0.113.10, del rango reservado para documentación. Diciembre de 2026.

### Lámina 23 — El usuario y su llave

- **Tecla:** `D`
- **Tipo:** terminal
- **Modo:** práctica opcional
- **Duración:** 60s
- **Objetivo:** Actualizar el sistema, crear el usuario con sudo y dejarle la llave pública antes de endurecer SSH.
- **Fuente en pantalla:** Ubuntu Server. adduser, usermod e install; copia de authorized_keys con permisos 700 y 600. Diciembre de 2026.

### Lámina 24 — Cierra el SSH

- **Tecla:** `G`
- **Tipo:** terminal
- **Modo:** práctica opcional
- **Duración:** 50s
- **Objetivo:** Escribir la configuración, validar sintaxis y configuración efectiva, recargar y probar desde otra terminal sin cerrar la actual.
- **Fuente en pantalla:** OpenSSH. sshd_config.d con 00- para ganar el primer valor; sshd -t valida la sintaxis y sshd -T muestra la configuración efectiva. Diciembre de 2026.

### Lámina 25 — Los puertos en las dos capas

- **Tecla:** `H`
- **Tipo:** terminal
- **Modo:** práctica opcional
- **Duración:** 45s
- **Objetivo:** Abrir los puertos del panel y la web en UFW, igualar el firewall del proveedor y cerrar el 22 solo cuando el 2026 ya funciona.
- **Fuente en pantalla:** Ubuntu Server. UFW: status verbose, allow y enable. El firewall del proveedor debe abrir los mismos puertos. Diciembre de 2026.

### Lámina 26 — CloudPanel

- **Tecla:** `C`
- **Tipo:** cloudpanel
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Presentar CloudPanel como la pieza que convierte el VPS en hosting y mostrar la instalación con el subdominio ya resuelto.
- **Fuente en pantalla:** CloudPanel v2: requisitos e instalación con MariaDB 11.4. Subdominio del panel con registro A antes de instalar. Ubuntu 22.04/24.04/26.04 y Debian 12/13. Diciembre de 2026.

### Lámina 27 — WordPress mueve un tercio de la web

- **Tecla:** `V`
- **Tipo:** wordpress
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Mostrar el peso real de WordPress con bloques de 1 % y explicar por qué se recomienda como base del sitio.
- **Fuente en pantalla:** W3Techs, uso de WordPress, 9 de diciembre de 2026: 38,2 % de todos los sitios web.

### Lámina 28 — Hosting VPS es más económico a largo plazo

- **Tecla:** `N`
- **Tipo:** costs
- **Modo:** recorrido base
- **Duración:** 40s
- **Objetivo:** Comparar el costo a 60 meses de tres VPS y cuatro compartidos de gama media, con la renovación como base.
- **Fuente en pantalla:** Renovaciones y precios de diciembre de 2026; 60 meses = renovación × 60. Sin IVA. Hostinger Unlimited renueva a $16,99/mes por 12 meses.

### Lámina 29 — Cierre

- **Tecla:** `K`
- **Tipo:** closing
- **Modo:** recorrido base
- **Duración:** 30s
- **Objetivo:** Cerrar con la marca y el lema, sin nota pequeña.
- **Fuente en pantalla:** no aplica.
