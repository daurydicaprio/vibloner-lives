# Guion por lámina — 001 Crear tu propio hosting VPS

Generado desde `deck.json`. No editar a mano: se reescribe en cada build.

- **Duración total:** 15 minutos.
- **Láminas:** 25.
- **Público:** Dueños de proyectos, alumnos y emprendedores. Español dominicano, tuteo.
- **Orden:** Portada → El hosting barato no es tan barato → Ruta → Divide y vencerás → No estoy en contra del compartido → El dominio → El DNS → El hosting → Qué compras → El VPS es diferente → El VPS no solo es más económico → Qué es un VPS → Compartido o VPS → Tres VPS → Más cerca, menos espera → ¿Y el puerto para correos electrónicos? → Facturación → Veredicto → Llave SSH → Firewall → Usuario y SSH → CloudPanel → WordPress mueve un tercio de la web → Hosting VPS es más económico a largo plazo → Cierre

## Tabla

| # | Tecla | data-title | Tipo | Duración | Objetivo |
|---|---|---|---|---|---|
| 01 | `1` | Portada | cover | 30s | Abrir con la promesa sola, en dos líneas grandes y sin texto pequeño. |
| 02 | `2` | El hosting barato no es tan barato | statement | 40s | Instalar la idea central con tres precios anuales: el VPS de 2 GB cuesta menos que los compartidos de gama media. |
| 03 | `3` | Ruta | route | 35s | Mostrar el recorrido completo del live en ocho etapas compactas, con el correo como siguiente paso. |
| 04 | `4` | Divide y vencerás | split | 35s | Separar responsabilidades: el VPS se queda con la web; DNS, correo y herramientas viven aparte. |
| 05 | `5` | No estoy en contra del compartido | tradeoff | 40s | Cerrar con honestidad: cada servicio tiene su público; el VPS vale la pena si estás dispuesto a aprender. |
| 06 | `6` | El dominio | domain | 30s | Separar el nombre de la extensión y dejar claro que el dominio es la dirección, no la web. |
| 07 | `7` | El DNS | dns | 50s | Mostrar una zona DNS real: el A que lleva al VPS, el CNAME del www y los registros del correo. |
| 08 | `8` | El hosting | hosting | 30s | Explicar que el hosting es el lugar donde viven los archivos, la base de datos y el correo. |
| 09 | `9` | Qué compras | requirements | 30s | Separar la máquina del panel: CPU, RAM, disco, red e IP, con una ilustración que explica cada pieza. |
| 10 | `0` | El VPS es diferente | renewals | 50s | Comparar el precio mensual real de compartidos y VPS, de menor a mayor, y mostrar que el VPS no renueva. |
| 11 | `Q` | El VPS no solo es más económico | power | 35s | Mostrar que el precio no lo dice todo: un VPS de $12 rinde más que compartidos intermedios que cuestan igual o más. |
| 12 | `W` | Qué es un VPS | vps | 30s | Entender que un VPS es una máquina propia, con IP y root. |
| 13 | `E` | Compartido o VPS | shared | 35s | Mostrar con dos tarjetas la diferencia entre compartir una cuota y tener la máquina. |
| 14 | `R` | Tres VPS | providers | 40s | Comparar el mismo plan de 2 GB en Vultr, DigitalOcean y Hetzner, con Vultr como recomendación. |
| 15 | `Y` | Más cerca, menos espera | coverage | 25s | Elegir región por cercanía y latencia medida, con las regiones clave sobre el mapa. |
| 16 | `U` | ¿Y el puerto para correos electrónicos? | mailgate | 30s | Explicar qué es el puerto 25, por qué viene cerrado y qué pide el proveedor para abrirlo. |
| 17 | `I` | Facturación | ladder | 35s | Mostrar la escalera de precios de Vultr y el costo real de la flexibilidad. |
| 18 | `O` | Veredicto | verdict | 35s | Cerrar la comparación: el VPS gana en control y costo predecible; el compartido, en simplicidad. |
| 19 | `P` | Llave SSH | ssh | 40s | Entender el par de llaves y por qué la privada no se comparte. |
| 20 | `Z` | Firewall | firewall | 35s | Mostrar las dos capas del firewall y los puertos que se abren antes de exponer el VPS. |
| 21 | `X` | Usuario y SSH | sshuser | 40s | Actualizar el sistema, crear el usuario con sudo, cambiar el puerto SSH y probar desde otra sesión sin cerrar la actual. |
| 22 | `C` | CloudPanel | cloudpanel | 40s | Presentar CloudPanel como la pieza que convierte el VPS en hosting y mostrar la instalación con el subdominio ya resuelto. |
| 23 | `V` | WordPress mueve un tercio de la web | wordpress | 40s | Mostrar el peso real de WordPress y explicar por qué se recomienda como base del sitio, con una composición que respire. |
| 24 | `N` | Hosting VPS es más económico a largo plazo | costs | 40s | Comparar el costo a 60 meses de tres VPS y cuatro compartidos de gama media, con la renovación como base. |
| 25 | `K` | Cierre | closing | 30s | Cerrar con la marca y el lema, sin nota pequeña. |

## Detalle

### Lámina 01 — Portada

- **Tecla:** `1`
- **Tipo:** cover
- **Duración:** 30s
- **Objetivo:** Abrir con la promesa sola, en dos líneas grandes y sin texto pequeño.
- **Fuente en pantalla:** no aplica.

### Lámina 02 — El hosting barato no es tan barato

- **Tecla:** `2`
- **Tipo:** statement
- **Duración:** 40s
- **Objetivo:** Instalar la idea central con tres precios anuales: el VPS de 2 GB cuesta menos que los compartidos de gama media.
- **Fuente en pantalla:** Renovación anual de SiteGround GrowBig, HostGator Baby, Hostinger Grow y Vultr 2 GB, diciembre de 2026. Hostinger Grow renueva a $16,99 con plazo de 48 meses; el precio regular es $18,99.

### Lámina 03 — Ruta

- **Tecla:** `3`
- **Tipo:** route
- **Duración:** 35s
- **Objetivo:** Mostrar el recorrido completo del live en ocho etapas compactas, con el correo como siguiente paso.
- **Fuente en pantalla:** Ruta de ocho etapas del live. Las etapas 1 a 7 se completan; el correo va aparte.

### Lámina 04 — Divide y vencerás

- **Tecla:** `4`
- **Tipo:** split
- **Duración:** 35s
- **Objetivo:** Separar responsabilidades: el VPS se queda con la web; DNS, correo y herramientas viven aparte.
- **Fuente en pantalla:** Arquitectura de servicios separados. Diciembre de 2026.

### Lámina 05 — No estoy en contra del compartido

- **Tecla:** `5`
- **Tipo:** tradeoff
- **Duración:** 40s
- **Objetivo:** Cerrar con honestidad: cada servicio tiene su público; el VPS vale la pena si estás dispuesto a aprender.
- **Fuente en pantalla:** Comparación editorial de hosting compartido y VPS, diciembre de 2026.

### Lámina 06 — El dominio

- **Tecla:** `6`
- **Tipo:** domain
- **Duración:** 30s
- **Objetivo:** Separar el nombre de la extensión y dejar claro que el dominio es la dirección, no la web.
- **Fuente en pantalla:** Anatomía de una URL y registro de dominios. Ejemplo ilustrativo: tusitioweb.com, diciembre de 2026.

### Lámina 07 — El DNS

- **Tecla:** `7`
- **Tipo:** dns
- **Duración:** 50s
- **Objetivo:** Mostrar una zona DNS real: el A que lleva al VPS, el CNAME del www y los registros del correo.
- **Fuente en pantalla:** Ejemplo de zona DNS en Cloudflare. Dominio e IP de documentación, diciembre de 2026.

### Lámina 08 — El hosting

- **Tecla:** `8`
- **Tipo:** hosting
- **Duración:** 30s
- **Objetivo:** Explicar que el hosting es el lugar donde viven los archivos, la base de datos y el correo.
- **Fuente en pantalla:** CloudPanel y estructura de un sitio WordPress. Ejemplo ilustrativo, diciembre de 2026.

### Lámina 09 — Qué compras

- **Tecla:** `9`
- **Tipo:** requirements
- **Duración:** 30s
- **Objetivo:** Separar la máquina del panel: CPU, RAM, disco, red e IP, con una ilustración que explica cada pieza.
- **Fuente en pantalla:** Precios de Vultr, DigitalOcean y Hetzner, diciembre de 2026.

### Lámina 10 — El VPS es diferente

- **Tecla:** `0`
- **Tipo:** renewals
- **Duración:** 50s
- **Objetivo:** Comparar el precio mensual real de compartidos y VPS, de menor a mayor, y mostrar que el VPS no renueva.
- **Fuente en pantalla:** Renovación de compartidos y precio mensual de VPS, diciembre de 2026. Hetzner no tiene plan de 1 GB; su mínimo es 2 GB. Sin IVA.

### Lámina 11 — El VPS no solo es más económico

- **Tecla:** `Q`
- **Tipo:** power
- **Duración:** 35s
- **Objetivo:** Mostrar que el precio no lo dice todo: un VPS de $12 rinde más que compartidos intermedios que cuestan igual o más.
- **Fuente en pantalla:** Estimación editorial de rendimiento relativo, diciembre de 2026. VPS de $12 = 100 %. No es un benchmark.

### Lámina 12 — Qué es un VPS

- **Tecla:** `W`
- **Tipo:** vps
- **Duración:** 30s
- **Objetivo:** Entender que un VPS es una máquina propia, con IP y root.
- **Fuente en pantalla:** Vultr vhf-1c-2gb, diciembre de 2026. La IP 203.0.113.10 es de documentación.

### Lámina 13 — Compartido o VPS

- **Tecla:** `E`
- **Tipo:** shared
- **Duración:** 35s
- **Objetivo:** Mostrar con dos tarjetas la diferencia entre compartir una cuota y tener la máquina.
- **Fuente en pantalla:** no aplica.

### Lámina 14 — Tres VPS

- **Tecla:** `R`
- **Tipo:** providers
- **Duración:** 40s
- **Objetivo:** Comparar el mismo plan de 2 GB en Vultr, DigitalOcean y Hetzner, con Vultr como recomendación.
- **Fuente en pantalla:** Precios sin IVA, diciembre de 2026. Hetzner en euros (€1 ≈ $1,08). Planes de 2 GB en EE. UU.

### Lámina 15 — Más cerca, menos espera

- **Tecla:** `Y`
- **Tipo:** coverage
- **Duración:** 25s
- **Objetivo:** Elegir región por cercanía y latencia medida, con las regiones clave sobre el mapa.
- **Fuente en pantalla:** Regiones de Vultr, DigitalOcean y Hetzner, diciembre de 2026. La región más cercana no siempre es la más rápida.

### Lámina 16 — ¿Y el puerto para correos electrónicos?

- **Tecla:** `U`
- **Tipo:** mailgate
- **Duración:** 30s
- **Objetivo:** Explicar qué es el puerto 25, por qué viene cerrado y qué pide el proveedor para abrirlo.
- **Fuente en pantalla:** Documentación de Vultr sobre SMTP y puerto 25, diciembre de 2026. Requisitos habituales: caso de uso, SPF/DKIM/DMARC y volumen.

### Lámina 17 — Facturación

- **Tecla:** `I`
- **Tipo:** ladder
- **Duración:** 35s
- **Objetivo:** Mostrar la escalera de precios de Vultr y el costo real de la flexibilidad.
- **Fuente en pantalla:** Precios de Vultr, diciembre de 2026, sin IVA. Planes Shared CPU High Frequency.

### Lámina 18 — Veredicto

- **Tecla:** `O`
- **Tipo:** verdict
- **Duración:** 35s
- **Objetivo:** Cerrar la comparación: el VPS gana en control y costo predecible; el compartido, en simplicidad.
- **Fuente en pantalla:** Renovaciones y precios mensuales de las láminas anteriores, diciembre de 2026.

### Lámina 19 — Llave SSH

- **Tecla:** `P`
- **Tipo:** ssh
- **Duración:** 40s
- **Objetivo:** Entender el par de llaves y por qué la privada no se comparte.
- **Fuente en pantalla:** OpenSSH. Comando de ejemplo para generar un par de llaves ed25519.

### Lámina 20 — Firewall

- **Tecla:** `Z`
- **Tipo:** firewall
- **Duración:** 35s
- **Objetivo:** Mostrar las dos capas del firewall y los puertos que se abren antes de exponer el VPS.
- **Fuente en pantalla:** Puertos 2026 (SSH), 80, 443 y 8443; el 25 se pide aparte. El firewall del proveedor y UFW son capas distintas. Diciembre de 2026.

### Lámina 21 — Usuario y SSH

- **Tecla:** `X`
- **Tipo:** sshuser
- **Duración:** 40s
- **Objetivo:** Actualizar el sistema, crear el usuario con sudo, cambiar el puerto SSH y probar desde otra sesión sin cerrar la actual.
- **Fuente en pantalla:** OpenSSH y guía de endurecimiento de Ubuntu. Puerto 2026; `sshd -t` antes de reiniciar. Diciembre de 2026.

### Lámina 22 — CloudPanel

- **Tecla:** `C`
- **Tipo:** cloudpanel
- **Duración:** 40s
- **Objetivo:** Presentar CloudPanel como la pieza que convierte el VPS en hosting y mostrar la instalación con el subdominio ya resuelto.
- **Fuente en pantalla:** CloudPanel v2: requisitos e instalación. Subdominio del panel con registro A antes de instalar. Ubuntu 22.04/24.04 y Debian 12/13. Diciembre de 2026.

### Lámina 23 — WordPress mueve un tercio de la web

- **Tecla:** `V`
- **Tipo:** wordpress
- **Duración:** 40s
- **Objetivo:** Mostrar el peso real de WordPress y explicar por qué se recomienda como base del sitio, con una composición que respire.
- **Fuente en pantalla:** W3Techs, uso de WordPress, 9 de diciembre de 2026: 38,2 % de todos los sitios web y 57,4 % de los sitios con gestor conocido.

### Lámina 24 — Hosting VPS es más económico a largo plazo

- **Tecla:** `N`
- **Tipo:** costs
- **Duración:** 40s
- **Objetivo:** Comparar el costo a 60 meses de tres VPS y cuatro compartidos de gama media, con la renovación como base.
- **Fuente en pantalla:** Renovaciones y precios de diciembre de 2026; 60 meses = renovación × 60. Sin IVA. Hostinger Grow: $16,99 a 48 meses (regular $18,99).

### Lámina 25 — Cierre

- **Tecla:** `K`
- **Tipo:** closing
- **Duración:** 30s
- **Objetivo:** Cerrar con la marca y el lema, sin nota pequeña.
- **Fuente en pantalla:** no aplica.
