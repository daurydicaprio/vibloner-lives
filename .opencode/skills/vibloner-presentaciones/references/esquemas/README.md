# Esquemas reutilizables — pista VPS

Biblioteca de piezas que se repiten en los lives de vibloner sobre VPS,
hosting, dominio, DNS, Cloudflare, terminal, SSH, firewall y paneles. No es un
deck: es la fuente que se copia, se adapta y se vuelve a usar.

**Regla madre:** un esquema se reutiliza por su `id`; no se copia HTML a mano ni
se reescribe una explicación que ya está resuelta. Si un dato cambia, se cambia
aquí y se actualizan los decks que lo usan.

## Qué vive aquí

| Archivo | Contenido |
|---|---|
| `conceptos.md` | Dominio, DNS, Cloudflare, hosting, VPS contra compartido y cuándo solo hay VPS. |
| `terminal.md` | Bloques de comandos reutilizables: llave, usuario, SSH, UFW y verificación. |
| `herramientas.md` | Paneles y PaaS: CloudPanel, WordOps, aaPanel, FastPanel, Coolify, Dokploy, Easypanel, HestiaCP, n8n y Chatwoot. |
| `animaciones.md` | Ventana de terminal, líneas, cursores y animaciones reutilizables. |
| `proveedores.json` | Proveedores de VPS y hosting compartido con planes y precios. |
| `herramientas.json` | Catálogo legible por agentes: requisitos, puertos, instalación y estado de verificación. |

La guía de proyecto, con el mapa completo y el protocolo de actualización, está
en `docs/esquemas.md`.

## Familias de live

| Familia | Cuándo | Piezas base |
|---|---|---|
| `vps-completo` | El público puede elegir entre compartido y VPS. | Dominio, DNS, Cloudflare, hosting, VPS, compartido, proveedores, SSH, firewall, panel, sitio y precios. |
| `vps-herramienta` | La herramienta solo corre en VPS (Coolify, Dokploy, Easypanel, n8n, Chatwoot). | Proveedor, VPS, SSH, firewall, instalación de la herramienta y primer despliegue. Sin comparación con compartido. |
| `vps-minimo` | Live corto de una sola herramienta. | Proveedor, VPS, llave, firewall y panel. |
| `concepto` | Explicar una pieza sin instalar nada. | Dominio, DNS, Cloudflare, hosting o VPS contra compartido. |

## IDs

Los IDs se usan en `deck.json` dentro de `slides[].reuse` y en la documentación.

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

## Protocolo de actualización

1. El autor dice qué cambió: precio, proveedor, comando, panel o herramienta.
2. El agente abre la fuente oficial y anota URL y fecha de consulta.
3. Actualiza `proveedores.json` o `herramientas.json`; si cambia una explicación
   o un comando, actualiza `conceptos.md`, `terminal.md` o `herramientas.md`.
4. Actualiza `FUENTES.md` del deck que esté en curso y reconstruye las láminas
   afectadas.
5. Si cambió una cifra, se actualizan todas sus apariciones. Nunca se deja una
   lámina con el precio viejo.
6. Se registra la decisión en `references/bitacora.md`.

## Estado

- **CloudPanel:** en uso en el 001.
- **WordOps, aaPanel, FastPanel, HestiaCP, Coolify, Dokploy, Easypanel, n8n y
  Chatwoot:** mencionados y reservados por `id`; comando, requisitos, puerto y
  capturas se investigan al crear cada lámina. No se copian de aquí a un deck.
- **Precios:** corte del 9 de diciembre de 2026, tomado del 001. No se copian a
  una lámina sin revisar la fecha.
