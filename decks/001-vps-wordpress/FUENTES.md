# Fuentes del live 001 — Crear tu propio hosting VPS

Ficha de datos del deck. Cada cifra que aparece en pantalla tiene aquí su
origen, su fecha de consulta y la cuenta que la respalda. Fecha de corte de
precios: **9 de diciembre de 2026**; revisión editorial: **11 de diciembre de
2026**.

El live base dura 15 minutos y muestra el recorrido completo: dominio, DNS,
llave SSH, VPS, firewall, CloudPanel, WordPress y correo. La segunda mitad compara
el costo real del VPS con el del hosting compartido. La práctica de las láminas
23–26 es opcional y suma 3:25. Los precios cambian: antes de repetir el live,
vuelve a abrir las URLs y actualiza esta ficha y las láminas que dependan del
dato.

Orden vigente: **31 láminas** (versión 12.4.0): 15 minutos base + práctica
opcional. La numeración de esta ficha es la del deck actual.

---

## 1. Cómo se leen los precios

- Todos los precios están **sin IVA ni impuestos** y en la moneda del proveedor.
- La conversión usada es **€1 ≈ $1,08**, la misma en todas las láminas.
- En los compartidos se muestra la **renovación**; la promo aparece solo como
  referencia tenue, porque dura uno o dos años y no es el precio permanente.
- En los VPS se muestra el **precio mensual regular**: no hay promo ni
  renovación, se factura por hora o por mes y no exige contrato.
- Las cifras se redondean en pantalla, pero nunca se cambia el orden de las
  barras ni se oculta el precio de renovación.
- Los planes cambian según plazo, promoción y país. El deck muestra el valor
  visible el 8 y 9 de diciembre de 2026.

---

## 2. Hosting compartido: promo y renovación

### HostGator — planes clásicos, 36 meses

| Plan | Renovación |
|---|---|
| Hatchling | **$12,79/mes** |
| Baby | **$18,89/mes** |
| Business | **$25,29/mes** |
| Pro | **$33,89/mes** |

El plan Hatchling se anuncia con promo de **$2,99/mes** para el primer año.
Fuente: <https://www.hostgator.com/shared-hosting>.

### Hostinger — renovación a 12 meses

| Plan | Renovación (12 meses) |
|---|---|
| Premium | **$10,99/mes** |
| Unlimited | **$16,99/mes** |
| Pro | **$25,99/mes** |

La promo se paga por adelantado a 48 meses. El plan Unlimited se anuncia a
**$2,79/mes**; la renovación se calcula a 12 meses. El deck usa **Unlimited**,
el plan intermedio, y lo marca como renovación a 12 meses en la fuente.
Fuente: <https://www.hostinger.com/web-hosting>.

### SiteGround — 12 meses

| Plan | Promo | Renovación |
|---|---|---|
| StartUp | **$2,99/mes** | **$17,99/mes** |
| GrowBig | **$4,99/mes** | **$29,99/mes** |
| GoGeek | **$7,99/mes** | **$44,99/mes** |

Fuente: <https://www.siteground.com/web-hosting.htm>.

### Bluehost — 12 meses

Precios de la página de Bluehost aportados el 9 de diciembre de 2026:

| Plan | Promo | Renovación |
|---|---|---|
| Starter | **$4,99/mes** | **$13,79/mes** |
| Business | **$7,99/mes** | **$18,29/mes** |
| eCommerce | **$15,99/mes** | **$27,49/mes** |

El deck usa **Business** para el TCO y para la lista de precios. Fuente:
<https://www.bluehost.com/hosting/shared>.

### DreamHost — según plazo

| Plan | Renovación |
|---|---|
| Inicial | **$7,99–$10,99/mes** |
| Crecimiento | **$8,99–$12,99/mes** |

Se muestra el extremo bajo del rango. Fuente:
<https://www.dreamhost.com/hosting/shared/>.

### GoDaddy — al renovar

| Plan | Renovación |
|---|---|
| Básico | **~$16,99/mes** |
| Negocio y tienda | escala según plan; sin cifra única verificada |

Fuente: <https://www.godaddy.com/hosting/web-hosting>.

### Lo que no se afirma

- No se suman impuestos, dominio, correo ni certificados de pago.
- Las promos de Hostinger, SiteGround y Bluehost aplican a clientes nuevos y a
  plazos específicos.
- No se inventa una cifra única cuando la página publica un rango.

---

## 3. Renovación frente a precio mensual (láminas 02 y 10)

La **lámina 05** abre con cuatro precios anuales de renovación, de mayor a
menor:

| Marca | Plan | Mensual | Anual |
|---|---|---|---|
| SiteGround | GrowBig | $29,99 | **$359,88** |
| HostGator | Baby | $18,89 | **$226,68** |
| Hostinger | Unlimited | $16,99 | **$203,88** |
| Vultr | 2 GB | $12,00 | **$144,00** |

Solo el VPS lleva acento y corona.

La **lámina 13** mezcla compartidos y VPS en una sola escala, **de menor a
mayor** por precio mensual. Los compartidos usan la renovación; los VPS, el
precio regular sin promo. El chip «VPS» distingue a los segundos.

| Puesto | Proveedor | Plan | Precio/mes | 12 meses |
|---|---|---|---|---|
| 1 | Vultr | 1 GB | $6,00 | $72,00 |
| 2 | DigitalOcean | 1 GB | $6,00 | $72,00 |
| 3 | DreamHost | Crecimiento | $8,99 | $107,88 |
| 4 | Vultr | 2 GB | $12,00 | $144,00 |
| 5 | DigitalOcean | 2 GB | $12,00 | $144,00 |
| 6 | Hostinger | Unlimited | $16,99 | $203,88 |
| 7 | GoDaddy | Básico | ~$16,99 | $203,88 |
| 8 | Bluehost | Business | $18,29 | $219,48 |
| 9 | HostGator | Baby | $18,89 | $226,68 |
| 10 | Hetzner | 2 GB | ~$19,50 | $234,00 |
| 11 | SiteGround | GrowBig | $29,99 | $359,88 |

Notas de la lámina:

- **Vultr** y **DigitalOcean** pagan por hora o por mes, sin contrato ni
  renovación: el precio no sube después de un año.
- **Hetzner no tiene plan de 1 GB**: su mínimo publicado es de 2 GB (CPX11). Se
  indica en la fila y en el pie.
- El orden es por precio mensual; el costo a 12 meses conserva el mismo orden.
- La fecha de corte y la ausencia de IVA van en el pie.

La conclusión no es que el VPS sea siempre más barato: en el año 1, con promo,
el compartido puede ganar. La conclusión es que el **VPS no renueva** y que, a
precio real, el compartido de gama media cuesta más que un VPS de 2 GB.

---

## 3.1 Rendimiento real (lámina 14)

La lámina compara **potencia real**, no precio. La referencia es un VPS de $12
al mes —Vultr High Frequency o DigitalOcean Premium, 1 vCPU y 2 GB NVMe— al
**100 %**. Los compartidos se comparan contra esa base.

| Proveedor / plan | Potencia real | Diferencia | Por qué |
|---|---|---|---|
| Vultr High Frequency | **100 %** | Base | Núcleo completo, reloj >3 GHz y NVMe sin intermediarios. |
| DigitalOcean Premium | **85–95 %** | −5 % a −15 % | Misma filosofía dedicada, con relojes base algo menores. |
| SiteGround GrowBig / GoGeek | **45–60 %** | −40 % a −55 % | Límite de 768 MB por proceso PHP y cuota de CPU; al pasarse, frena o devuelve 503. |
| Hostinger Business | **35–50 %** | −50 % a −65 % | Los «2 o 4 CPU» del plan están capados por LVE/CloudLinux y comparten E/S. |
| HostGator Baby / Business | **20–30 %** | −70 % a −80 % | Sobreventa alta, hardware más viejo y límites de procesos simultáneos. |

**Método.** Es una **estimación editorial**, no un benchmark propio. Se apoya en
la arquitectura publicada y en los límites conocidos: núcleo completo y NVMe
sin intermediarios en el VPS; LVE/CloudLinux, memoria por proceso y sobreventa
en los compartidos. Por eso la columna va en rangos y la fuente en pantalla dice
«no es un benchmark». En tareas de un solo hilo —WordPress, WooCommerce, PHP o
MySQL— la diferencia equivale a **65–200 % más rápido** para el VPS, según el
plan compartido que se tome.

La única ventaja del compartido: un pico de tráfico **100 % estático y ya
cacheado** lo absorbe su CDN sin configuración. En cuanto entra un usuario
logueado o se ejecuta PHP/MySQL sin caché, el compartido se ahoga y el VPS sigue
fluido.

---

## 4. VPS: mismo tamaño, tres facturas

La comparación de la lámina 16 es a **2 GB de RAM y en Estados Unidos**. Los
precios están sin IVA y se facturan en la moneda del proveedor.

### Vultr — Shared CPU, High Frequency NVMe

| Plan | vCPU | RAM | Disco | Tráfico | Precio |
|---|---|---|---|---|---|
| `vhf-1c-1gb` | 1 | 1 GB | 32 GB NVMe | 1 TB | **$6,00/mes** |
| `vhf-1c-2gb` | 1 | 2 GB | 64 GB NVMe | 2 TB | **$12,00/mes** |
| `vhf-2c-4gb` | 2 | 4 GB | 128 GB NVMe | 3 TB | **$24,00/mes** |
| `vhf-3c-8gb` | 3 | 8 GB | 256 GB NVMe | 4 TB | **$48,00/mes** |

- Región: US (Atlanta). La página de ubicaciones lista Miami y más de 30
  regiones; Miami y Atlanta son las más cercanas a República Dominicana.
- Pago por hora o por mes, sin contrato. Backups y snapshots se cobran aparte.
- Fuente: <https://www.vultr.com/pricing/> y
  <https://www.vultr.com/features/datacenter-locations/>.

### DigitalOcean — Basic Droplets, Shared CPU

| Plan | vCPU | RAM | Disco | Tráfico | Regular |
|---|---|---|---|---|---|
| 1 GB | 1 | 1 GB | 25–35 GB SSD/NVMe | 1 TB | **$6,00/mes** |
| 2 GB | 1 | 2 GB | 50–70 GB SSD/NVMe | 2 TB | **$12,00/mes** |
| 4 GB | 2 | 4 GB | 80–120 GB SSD/NVMe | 4 TB | **$24,00/mes** |
| 8 GB | 4 | 8 GB | 160–240 GB SSD/NVMe | 5 TB | **$48,00/mes** |

- Región: US (Atlanta), Nueva York y San Francisco. No tiene Miami.
- Fuente: <https://www.digitalocean.com/pricing/droplets>.

### Hetzner — Regular Performance AMD, US East (Ashburn, VA)

Los planes **Cost-Optimized (CX/CAX) no están disponibles para nuevos
despliegues** en diciembre de 2026. Los precios incluyen **€0,50/mes por IPv4**:

| Plan | vCPU | RAM | Disco | Tráfico | Precio | Equivalente |
|---|---|---|---|---|---|---|
| CPX11 | 2 | 2 GB | 40 GB SSD | 1 TB | **€17,99/mes** | ~$19,50 |
| CPX21 | 3 | 4 GB | 80 GB SSD | 2 TB | **€32,49/mes** | ~$35,10 |
| CPX31 | 4 | 8 GB | 160 GB SSD | 3 TB | **€62,49/mes** | ~$67,50 |

- No hay plan de 1 GB: CPX11 es el mínimo.
- Fuente: <https://www.hetzner.com/cloud/>.

### Qué se usa en cada lámina

- **Lámina 01 (Portada):** sin cifras.
- **Lámina 02 (Es para ti el hosting VPS):** filtro de audiencia; sin cifras.
- **Lámina 03 (Ruta):** ocho etapas del recorrido; sin precios.
- **Lámina 04 (Divide y vencerás):** reparto de servicios; sin cifras.
- **Lámina 05 (El hosting barato no es tan barato):** cuatro renovaciones
  anuales de la sección 3.
- **Lámina 06 (No estoy en contra del compartido):** comparación editorial de
  esfuerzo y costo; remite a la 13 y a la 30.
- **Lámina 07 (Veredicto):** balance editorial; remite a la 30 para el costo y a
  la 18 para el correo.
- **Lámina 08 (El dominio):** concepto y precio genérico de dominio; sin marca.
- **Lámina 09 (El DNS):** zona de ejemplo `tusitioweb.com` con A, CNAME, MX y
  dos TXT; la IP `203.0.113.10` es de documentación.
- **Lámina 10 (Cloudflare):** DNS, proxy, WAF, CDN, SSL y plan gratis; sin
  cifras.
- **Lámina 11 (El hosting):** qué incluye un hosting y qué se separa; sin cifras.
- **Lámina 12 (Alquilas una máquina):** Vultr `vhf-1c-2gb` (1 vCPU, 2 GB,
  64 GB NVMe, 2 TB) y la IP de documentación `203.0.113.10`.
- **Lámina 13 (El VPS es diferente):** tabla de la sección 3.
- **Lámina 14 (El VPS no solo es más económico):** rendimiento relativo de la
  sección 3.1; rangos estimados, sin benchmark propio.
- **Lámina 15 (Compartido o VPS):** comparación conceptual; sin cifras.
- **Lámina 16 (Tres VPS, tres facturas):** Vultr, DigitalOcean y Hetzner con
  2 GB en EE. UU.
- **Lámina 17 (Más cerca, menos espera):** regiones y latencia; sin precio.
- **Lámina 18 (¿Y el puerto para correos electrónicos?):** requisitos de
  apertura; sin cifras.
- **Lámina 19 (Qué puede fallar):** diagnóstico editorial; sin cifras nuevas.
- **Lámina 20 (Llave SSH):** par de llaves; sin cifras.
- **Lámina 21 (Firewall):** puertos **22**, 80, 443 y 8443; el 25 se explica
  aparte.
- **Lámina 22 (Usuario y SSH):** el SSH pasa al **puerto 2026** tras el
  endurecimiento.
- **Lámina 23 (La llave en tu máquina):** práctica opcional; comandos sin
  cifras.
- **Lámina 24 (El usuario y su llave):** práctica opcional; comandos sin cifras.
- **Lámina 25 (Los puertos en las dos capas):** práctica opcional; puertos 2026,
  80, 443 y 8443.
- **Lámina 26 (Cierra el SSH):** práctica opcional; validación y recarga.
- **Lámina 27 (CloudPanel):** requisitos mínimos, stack con MariaDB 11.4 y
  comando de instalación; sin precio.
- **Lámina 28 (WordPress):** 38,2 % de todos los sitios web, de W3Techs.
- **Lámina 29 (WordPress gratis):** modelo de WordPress.org frente a
  WordPress.com; sin cifras de precio cerrado.
- **Lámina 30 (Hosting VPS es más económico a largo plazo):** TCO de la
  sección 5.
- **Lámina 31 (Cierre):** sin cifras.

---

## 5. TCO a 60 meses (lámina 30)

El TCO usa la **renovación mensual × 60**. La promo se dibuja aparte como barra
tenue del primer año; nunca se usa para calcular el total.

| Servicio | Plan | Promo | Renovación | 60 meses |
|---|---|---|---|---|
| Vultr | 2 GB | — | $12,00 | **$720,00** |
| DigitalOcean | 2 GB | — | $12,00 | **$720,00** |
| Hetzner | 2 GB | — | ~$19,50 | **$1.170,00** |
| Bluehost | Business | $7,99 | $18,29 | **$1.097,40** |
| HostGator | Baby | — | $18,89 | **$1.133,40** |
| Hostinger | Unlimited | $2,79 | $16,99 | **$1.019,40** |
| SiteGround | GrowBig | $4,99 | $29,99 | **$1.799,40** |

```
Vultr            12,00 × 60 =   720,00
DigitalOcean     12,00 × 60 =   720,00
Hetzner          19,50 × 60 = 1.170,00
Bluehost         18,29 × 60 = 1.097,40
HostGator        18,89 × 60 = 1.133,40
Hostinger        16,99 × 60 = 1.019,40
SiteGround       29,99 × 60 = 1.799,40
```

Año 1 con promo, para las barras de costo anual de la lámina 30:

```
Bluehost    7,99 × 12 =  95,88   renovación 18,29 × 12 = 219,48
Hostinger   2,79 × 12 =  33,48   renovación 16,99 × 12 = 203,88
SiteGround  4,99 × 12 =  59,88   renovación 29,99 × 12 = 359,88
```

Nota: Hostinger Unlimited renueva a **$16,99** por 12 meses; su promo de
**$2,79** se paga por adelantado a 48 meses. HostGator Baby no tiene promo equivalente verificada en
la misma fecha; por eso su barra de promo no se dibuja. Las barras se escalan al
mayor total ($1.799,40). Los planes compartidos son de gama media para que la
comparación no dependa del plan más barato de cada marca.

---

## 6. La ruta técnica

### Dominio y DNS (láminas 06–07)

- El dominio se registra en un registrador y se apunta al VPS con un registro
  **A** (IPv4) o **AAAA** (IPv6) hacia la IP pública.
- El **CNAME** cubre el alias `www`; el correo usa **MX** y se autentica con
  **TXT** (SPF y DMARC).
- La lámina 09 muestra una zona completa de ejemplo. El `@` es el dominio raíz.
- El cambio de DNS no es instantáneo: depende del TTL y de la propagación.
- El deck no vende un registrador ni promete un tiempo exacto de propagación.
- Referencia: <https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/>.

### Llave SSH (láminas 19 y 22)

- Se genera un par **ed25519** con
  `ssh-keygen -t ed25519 -C "tu@correo" -f ~/.ssh/my-ssh-key`.
- La llave **privada** (`my-ssh-key`) se queda en la máquina del usuario; la
  **pública** (`my-ssh-key.pub`) viaja al servidor o a la web del proveedor.
- La conexión usa la privada:
  `ssh -i ~/.ssh/my-ssh-key -p 22 root@203.0.113.10`. La IP es del rango
  reservado para documentación (TEST-NET-3).
- **IP frente a hostname.** Los comandos de conexión usan siempre la IP
  `203.0.113.10`. El nombre `my-vps-hosting` aparece solo en el prompt después
  de entrar, porque el shell toma el hostname que el proveedor asignó al
  servidor. No es un dominio ni una dirección para conectarse.
- Referencia: `man ssh-keygen` y la documentación de OpenSSH.

### Usuario con sudo y SSH endurecido (láminas 21, 23 y 24)

Pasos del live:

1. `apt update && apt upgrade -y` actualiza el sistema.
2. `adduser vibloner` crea el usuario con contraseña.
3. `usermod -aG sudo vibloner` le da sudo.
4. `install -d -m 700 -o vibloner -g vibloner /home/vibloner/.ssh` crea la
   carpeta con permisos correctos.
5. `install -m 600 -o vibloner -g vibloner ~/.ssh/authorized_keys
   /home/vibloner/.ssh/authorized_keys` copia la llave de root al usuario.
   Ruta alternativa: `ssh-copy-id -i ~/.ssh/my-ssh-key.pub
   vibloner@203.0.113.10`, siempre antes de cerrar la contraseña.
6. En `/etc/ssh/sshd_config.d/00-hardening.conf`:

```
Port 2026
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
```

- Se usa **`00-`**: OpenSSH se queda con el primer valor que encuentra y un
  `50-cloud-init.conf` puede dejar la autenticación por contraseña activa.
- `KbdInteractiveAuthentication no` cierra la vía de teclado interactivo que
  `UsePAM yes` puede dejar abierta aunque la contraseña esté desactivada.
- Se valida con `sshd -t` (sintaxis) y `sshd -T | grep -Ei
  '^(port|permitrootlogin|passwordauthentication|kbdinteractiveauthentication|pubkeyauthentication)'`
  (configuración efectiva); después, `systemctl reload ssh`.
- La prueba se hace desde una segunda terminal, sin cerrar la primera:
  `ssh -i ~/.ssh/my-ssh-key -p 2026 vibloner@203.0.113.10`.
- Referencia: <https://documentation.ubuntu.com/server/how-to/security/openssh-server/>
  y `man sshd_config`.

### Firewall (láminas 20 y 25)

| Puerto | Servicio | Acceso |
|---|---|---|
| 2026 | SSH | solo la IP del administrador |
| 80 | HTTP | abierto |
| 443 | HTTPS | abierto |
| 8443 | CloudPanel | solo la IP del administrador |
| 25 | Correo saliente | cerrado hasta aprobación |

- UFW se revisa con `ufw status verbose` y se abre con `ufw allow 2026/tcp`,
  `ufw allow 80,443/tcp`, `ufw allow 8443/tcp` y `ufw enable`.
- El firewall del proveedor debe abrir los mismos puertos; abrir en una capa no
  abre en la otra.
- CloudPanel documenta los puertos 80, 443 y 8443.
- Algunos proveedores bloquean el puerto 25 incluso al pedirlo; la lámina lo
  advierte y remite a preguntar antes de contratar.
- Referencia: `man ufw` y <https://www.cloudpanel.io/docs/v2/requirements/>.

### CloudPanel (lámina 27)

- Requisitos mínimos: **1 core, 2 GB de RAM y 10 GB de disco**.
- Sistemas soportados: **Ubuntu 24.04** como base; también 22.04, 26.04 y
  Debian 12 / 13.
- Se instala sobre un sistema operativo limpio, **como root**. El instalador
  crea servicios, usuarios y bases de datos. El badge «Usar usuario ROOT» de la
  lámina recuerda esa condición; el comando no lleva `sudo`.
- El panel queda en `https://panel.tusitioweb.com:8443`, con el subdominio
  resolviendo por un registro A antes de instalar.
- El comando verifica el instalador con SHA-256 y elige MariaDB 11.4:
  `DB_ENGINE=MARIADB_11.4 bash install.sh`.
- Instalación documentada:
  <https://www.cloudpanel.io/docs/v2/getting-started/>.
- Requisitos: <https://www.cloudpanel.io/docs/v2/requirements/>.
- **Logo.** El isotipo de CloudPanel se incorporó como SVG local
  (`resources/cloudpanel-logo.svg`) a partir del paquete de iconos de
  <https://selfh.st/icons/> (CC BY 4.0). Se usa solo para identificar la marca
  dentro del mock del panel.

### WordPress (láminas 27 y 28)

- **38,2 % de todos los sitios web** usa WordPress. Datos de W3Techs consultados
  el **9 de diciembre de 2026**:
  <https://w3techs.com/technologies/details/cm-wordpress>.
- La cifra vive en el panel de la lámina 28, junto al waffle de 10×10: 38
  bloques encendidos de 100. La cifra y la fuente lo explican; no lleva leyenda
  ni nota.
- **WordPress.org** es el software libre bajo GPL: se descarga, se instala en el
  VPS y no cuesta. **WordPress.com** es el servicio alojado: tiene plan gratis
  con subdominio y límites, y planes pagos con dominio propio, sin publicidad y
  con soporte.
- CloudPanel crea el sitio, la base de datos y el certificado; el stack del live
  es **PHP 8.3 · MySQL 8.4**.
- El SSL se emite con Let's Encrypt desde el panel.
- Referencias: <https://wordpress.org/about/license/> y
  <https://wordpress.com/pricing/>.

### Servicios separados (lámina 04)

- El VPS se queda con la web: WordPress, archivos y base de datos.
- El DNS vive en Cloudflare o en el registrador; el correo, en un proveedor
  especializado; el monitoreo, los boletines, la automatización y el soporte,
  en herramientas aparte.
- La razón es de arquitectura: si el correo o el monitoreo tumban el servidor,
  la web se cae con ellos. No hay una cifra que verificar en esta lámina.

### Correo saliente y puerto 25 (lámina 18)

- **Vultr** bloquea el puerto 25 por defecto en instancias nuevas. Se solicita
  con un ticket y una justificación del caso de uso.
- La solicitud debe explicar qué correo se envía y desde qué dominio; conviene
  llegar con **SPF, DKIM y DMARC** configurados y un volumen estimado.
- Una IP con buena reputación no equivale a permiso para enviar.
- Si el correo es crítico, el deck recomienda separarlo en un servicio
  especializado en lugar de depender del VPS.
- Fuente: <https://docs.vultr.com/support/products/compute/why-is-smtp-blocked>.

---

## 7. Regiones y latencia (lámina 17)

- **Vultr:** México (Ciudad de México), Brasil (São Paulo), Chile (Santiago) y
  España (Madrid), además de Miami y Atlanta cerca del Caribe; más de 30
  regiones en Norteamérica, Europa, Asia y Oceanía.
- **DigitalOcean:** Atlanta, Nueva York, San Francisco, Toronto, Ámsterdam y
  otras regiones; no tiene presencia en América Latina.
- **Hetzner:** Ashburn (Virginia) y Hillsboro (Oregón) en EE. UU.; Europa; no
  tiene presencia en Latinoamérica.

El mapa parte del SVG de 950 × 620 y se recorta a una ventana de 950 × 520 para
quitar la Antártida. La proyección afín se calibró sobre los bbox reales
(`x = 2,74223·lon + 451,757`; `y = −3,16025·lat + 338,810`). Los pines de Vultr
van en cian; los de DigitalOcean, en anillo azul; los de Hetzner, en rojo.
Santo Domingo, Miami y Ciudad de México llevan rótulo; la leyenda de colores
vive debajo del mapa.

La columna derecha resume la presencia en América Latina con tres barras:
**Vultr 3** (Ciudad de México, São Paulo y Santiago; Madrid queda como salto a
Europa), **DigitalOcean 0** y **Hetzner 0**. No se promete latencia para
República Dominicana. La región más cercana no siempre es la más rápida: manda
la red del usuario. La lámina pide medir ping y probar el nodo antes de comprar.

---

## 8. Recomendación editorial y transparencia

- **Vultr** es la recomendación editorial por cobertura, IPs y facturación
  flexible. No hay un contrato de afiliación que cambie el orden.
- **DigitalOcean** empata en precio con Vultr a 2 GB. Se recomienda para
  empezar por su panel y su documentación, no por precio.
- **Hetzner** no es el más barato en 2026. Da más vCPU por tramo de RAM, pero
  cuesta más en dólares y no tiene región en Latinoamérica.
- **El compartido** sigue siendo válido si no quieres administrar nada. El deck
  lo dice en la lámina 06.
- Ningún proveedor paga por aparecer. Las cifras se verificaron antes de armar
  la narrativa y la recomendación se explica en pantalla.

---

## 9. Cómo se verificó

1. Se abrieron las páginas oficiales de precios, ubicaciones, requisitos y
   documentación con un navegador real y se anotó el valor visible, no el de un
   agregador.
2. Cuando una página bloqueó la lectura automatizada (Vultr), se cruzaron la
   página de producto y dos fuentes secundarias con fecha, y se marcó la
   limitación aquí.
3. Las cuentas de TCO y de costo anual se hicieron a mano y se dejaron escritas
   arriba.
4. Las cifras se redondearon en pantalla, pero nunca se cambió el orden de las
   barras ni se ocultó el precio de renovación.
5. La fecha de corte está en esta ficha y en el pie de las láminas que muestran
   precios.
6. El contraste de los colores se midió con la fórmula WCAG. Las tintas de marca
   se ajustaron por tema para pasar AA en texto pequeño: las variantes claras
   viven en `--brand-*-ink` y las originales se reservan para logos y bordes.
