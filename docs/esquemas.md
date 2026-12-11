# Esquemas reutilizables de los lives

Guía de proyecto para la pista de VPS, dominio, DNS, Cloudflare, terminal,
SSH, firewall, paneles y aplicaciones. La biblioteca operativa vive en la skill:

```text
.opencode/skills/vibloner-presentaciones/references/esquemas/
├── README.md            # índice, familias, IDs y protocolo
├── conceptos.md         # dominio, DNS, Cloudflare, hosting y VPS
├── terminal.md          # bloques de SSH, usuario, hardening y UFW
├── herramientas.md     # cuándo usar cada panel, PaaS o aplicación
├── animaciones.md      # ventana de terminal y animaciones reutilizables
├── proveedores.json    # VPS y compartidos con planes y precios
└── herramientas.json   # catálogo legible por agentes
```

Los lives futuros van a repetir este esquema aunque cambie el tema. Hoy el 001
enseña CloudPanel; mañana puede enseñar WordOps, aaPanel, FastPanel, Coolify,
Dokploy, Easypanel, HestiaCP, n8n o Chatwoot. La explicación, los comandos, la
ventana de terminal y varias animaciones se reutilizan; solo cambia la pieza
que el live quiere enseñar.

---

## 1. Familias de live

| Familia | Cuándo se usa | Piezas base |
|---|---|---|
| `vps-completo` | El público puede elegir entre compartido y VPS. | Dominio, DNS, Cloudflare, hosting, VPS, compartido, proveedores, SSH, firewall, panel, sitio y precios. |
| `vps-herramienta` | La herramienta solo corre en VPS (Coolify, Dokploy, Easypanel, n8n, Chatwoot). | Proveedor, VPS, SSH, firewall, instalación de la herramienta y primer despliegue. Sin comparación con compartido. |
| `vps-minimo` | Live corto de una sola herramienta. | Proveedor, VPS, llave, firewall y panel. |
| `concepto` | Explicar una pieza sin instalar nada. | Dominio, DNS, Cloudflare, hosting o VPS contra compartido. |

Regla práctica: si la herramienta no se instala en hosting compartido, no se
incluye la lámina de comparación. Forzarla confunde y alarga el live.

---

## 2. IDs de reutilización

Cada pieza tiene un `id`. Se usa en `deck.json` dentro de `slides[].reuse` y en
la documentación. El `id` no es una lámina completa: es una pieza con una
pregunta, un tipo y unos datos base.

| Prefijo | Ejemplos |
|---|---|
| `dominio.` | `dominio.anatomia` |
| `dns.` | `dns.zona`, `dns.ttl` |
| `cloudflare.` | `cloudflare.ventajas`, `cloudflare.proxy` |
| `hosting.` | `hosting.casa`, `hosting.compartido-vs-vps` |
| `vps.` | `vps.maquina`, `vps.recursos` |
| `precios.` | `precios.renovacion`, `precios.tco60` |
| `proveedores.` | `proveedores.tres-vps`, `proveedores.cobertura` |
| `ssh.` | `ssh.llave`, `ssh.usuario`, `ssh.firewall`, `ssh.cierre` |
| `terminal.` | `terminal.ventana`, `terminal.lineas` |
| `herramientas.` | `herramientas.cloudpanel`, `herramientas.coolify` |

### Qué significa `reuse`

`reuse` es una etiqueta de procedencia, no un `include` automático. El deck
sigue siendo autocontenido y su `copy` vive en `deck.json`. Lo que se comparte
es la fuente: el esquema, el comando, los datos y la animación.

```json
{
  "key": "j",
  "title": "El panel que convierte el VPS en hosting",
  "type": "cloudpanel",
  "reuse": "herramientas.cloudpanel",
  "duration": 40,
  "objective": "Presentar el panel como la pieza que convierte el VPS en hosting.",
  "copy": {}
}
```

Si cambia el esquema central, se actualizan todos los decks que llevan ese
`reuse`. Si un deck necesita una variante, se crea un `id` nuevo
(`herramientas.cloudpanel-correo`, por ejemplo) y se documenta; no se rompe el
original.

---

## 3. Proveedores y precios

`proveedores.json` es la fuente central de planes y precios.

- **VPS:** Vultr, DigitalOcean y Hetzner, con planes de 1, 2, 4 y 8 GB cuando
  existen.
- **Compartidos:** HostGator, Hostinger, SiteGround, Bluehost, DreamHost y
  GoDaddy, con promo y renovación cuando la página las publica.
- **Corte:** `priceCutoff: "2026-12-09"`. Antes de reutilizar un precio se abre
  la URL y se actualiza la fecha.
- **Moneda:** dólares; Hetzner en euros con `usdPerEur: 1.08`.
- **Regla:** en compartidos se muestra la renovación; en VPS, el precio regular.

Las láminas del 001 que consumen este archivo son:

| Lámina | Tipo | Qué toma |
|---|---|---|
| 05 | `statement` | Cuatro renovaciones anuales, de mayor a menor. |
| 13 | `renewals` | Compartidos y VPS, de menor a mayor por precio mensual. |
| 16 | `providers` | Tres VPS a 2 GB en Estados Unidos. |
| 30 | `costs` | TCO a 60 meses con la renovación como base. |

Añadir un proveedor nuevo no obliga a rehacer la lámina: se agrega al JSON, se
elige el plan y se actualiza el `copy` del deck que lo muestre.

---

## 4. Herramientas

`herramientas.json` es un registro, no un manual de instalación:

| Herramienta | Familia | Estado |
|---|---|---|
| CloudPanel | `panel-lemp` | En uso en el 001 |
| WordOps | `panel-lemp` | Mencionado; pendiente al crear la lámina |
| aaPanel | `panel-lemp` | Mencionado; pendiente al crear la lámina |
| FastPanel | `panel-lemp` | Mencionado; pendiente al crear la lámina |
| HestiaCP | `panel-lemp` | Mencionado; pendiente al crear la lámina |
| Coolify | `paas` | Mencionado; pendiente al crear la lámina |
| Dokploy | `paas` | Mencionado; pendiente al crear la lámina |
| Easypanel | `paas` | Mencionado; pendiente al crear la lámina |
| n8n | `app` | Mencionado; pendiente al crear la lámina |
| Chatwoot | `app` | Mencionado; pendiente al crear la lámina |

Cada entrada reserva el `id`, la familia y el estado. Los requisitos, el comando,
el puerto y las capturas se investigan y verifican al crear la lámina. Para
emitir una herramienta nueva se copia la lámina base (`cloudpanel` o `terminal`)
y se cambia el comando, el puerto y la marca; no se reescribe la explicación
desde cero.

---

## 5. Terminal, SSH y animaciones

`terminal.md` y `animaciones.md` guardan lo que se repite:

- Crear el par de llaves y copiar la pública al proveedor.
- Crear el usuario con sudo y dejarle la llave.
- Endurecer SSH (`00-hardening.conf`, `sshd -t`, `sshd -T`).
- Abrir UFW en dos capas y probar el puerto nuevo sin cerrar la sesión vieja.
- La ventana de terminal, el cursor, el revelado escalonado y el bloque de
  líneas.

La tipografía se controla con `--term-concept` y `--term-practice` en el shell.
La animación se reutiliza cambiando el número de líneas y el retardo, no la
duración base.

---

## 6. Protocolo de actualización

Cuando el autor diga que cambió un precio, un proveedor, un comando o una
herramienta:

1. **Abrir la fuente oficial** y anotar URL y fecha de consulta.
2. **Actualizar la fuente central:** `proveedores.json`, `herramientas.json`,
   `conceptos.md`, `terminal.md` o `herramientas.md`.
3. **Buscar el `reuse` afectado** en todos los decks:
   `grep -rn "herramientas.coolify" decks/`.
4. **Actualizar `FUENTES.md`** del deck en curso y el `source` de la lámina.
5. **Reconstruir** las láminas afectadas y validar contador, teclas y modal.
6. **Registrar** la decisión en `references/bitacora.md`.
7. Si cambió una cifra, actualizar **todas** sus apariciones; nunca dejar una
   lámina con el precio viejo.

No se corrige solo el HTML generado: se corrige la fuente y se reconstruye.

---

## 7. Antes de emitir

- [ ] La familia elegida coincide con lo que el live quiere enseñar.
- [ ] Cada cifra tiene fecha de corte y URL en `FUENTES.md`.
- [ ] El comando se copió de la documentación oficial y `verified` es `true`.
- [ ] El puerto del panel se abre solo a la IP del administrador.
- [ ] La lámina no promete una instalación en vivo que no se ha probado.
- [ ] La ventana de terminal no desborda a 1366×768 ni a 1024×768.
- [ ] El deck sigue sin red: comandos y capturas van dentro del HTML.
- [ ] Si cambió la portada, se regeneró la miniatura.

---

## 8. Estado y pendientes

- **CloudPanel:** en uso en el 001.
- **WordOps, aaPanel, FastPanel, HestiaCP, Coolify, Dokploy, Easypanel, n8n y
  Chatwoot:** mencionados y reservados por `id`. El comando, los requisitos, el
  puerto y las capturas se investigan al crear cada lámina; no se copian de una
  lista previa.
- **Precios:** corte del 9 de diciembre de 2026. No se copian a una lámina sin
  revisar la fecha.
- **Duraciones del 001:** la 10 (Cloudflare) y la 29 (WordPress gratis) tienen
  duraciones de 1 s y 2 s que parecen error de captura. Se revisan al cerrar la
  narrativa, sin romper el total de 15 minutos.
