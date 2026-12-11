# Conceptos reutilizables

Cada bloque responde una pregunta y tiene un `id` para reutilizarlo. El copy es
una base: se adapta al tema y al público, no se copia con jerga.

## `dominio.anatomia` — El dominio

- **Pregunta:** ¿qué compro cuando compro un dominio?
- **Idea:** un nombre y una extensión; el dominio es la dirección, no la web.
- **Tipo:** `domain`.
- **Datos:** `name`, `ext`, `labels[]`.
- **Qué cambia:** el ejemplo (`tusitioweb.com`), no la estructura.
- **Regla:** no explicar DNS en esta lámina.

## `dns.zona` — El DNS

- **Pregunta:** ¿cómo llega el nombre a la IP?
- **Idea:** una tabla traduce el nombre a la IP; el TTL decide cuánto tarda.
- **Tipo:** `dns`.
- **Datos:** `zone`, `ttl`, `rows[]` con A, CNAME, MX y TXT.
- **Qué cambia:** la IP, el proveedor de correo y los valores de SPF/DMARC.
- **Regla:** el DNS no «se conecta» al panel; apunta el nombre a la IP.

## `dns.ttl` — El TTL

- **Pregunta:** ¿por qué el cambio no se ve al instante?
- **Idea:** el TTL es la memoria del resolvedor; bajarlo antes de migrar.
- **Formato:** nota dentro de `dns.zona` o lámina corta de concepto.
- **Regla:** no prometer propagación instantánea.

## `cloudflare.ventajas` — Cloudflare

- **Pregunta:** ¿qué cubre Cloudflare sin pagar?
- **Idea:** DNS en minutos, proxy que oculta la IP, WAF, CDN, SSL y reglas.
- **Tipo:** `cloudflare`.
- **Datos:** `benefits[]` con seis iconos y títulos.
- **Qué cambia:** el plan y las ventajas si el plan gratis cambia.
- **Regla:** no vender Cloudflare como obligatorio; es una capa.

## `cloudflare.proxy` — Proxy y IP real

- **Pregunta:** ¿qué pasa cuando el dominio pasa por Cloudflare?
- **Idea:** el DNS responde con la IP de Cloudflare y el origen queda detrás.
- **Formato:** diagrama dentro de `cloudflare.ventajas` o lámina corta.
- **Regla:** si se explica el proxy, decir que el correo no se proxya.

## `hosting.casa` — El hosting

- **Pregunta:** ¿dónde viven los archivos?
- **Idea:** el dominio es la dirección; el hosting, la casa. El correo va aparte.
- **Tipo:** `hosting`.
- **Datos:** `items[]` con archivos, base de datos y correo (`detached`).
- **Qué cambia:** si el correo está incluido o separado.

## `hosting.compartido-vs-vps` — Compartido o VPS

- **Pregunta:** ¿qué reparte el compartido y qué me dan entero en un VPS?
- **Idea:** compartido compite por CPU, RAM e IP; VPS tiene recursos y IP propia.
- **Tipo:** `shared`.
- **Datos:** `shared.facts[]` y `vps.facts[]` con CPU, RAM e IP.
- **Regla:** no usar esta lámina en un live donde el público ya decidió VPS.

## `vps.maquina` — Qué es un VPS

- **Pregunta:** ¿qué alquilo exactamente?
- **Idea:** CPU, RAM, disco, red e IP por mes; una máquina solo para ti.
- **Tipo:** `vps` o `requirements`.
- **Datos:** `specs[]` con vCPU, RAM, disco, tráfico e IP.
- **Qué cambia:** el plan y el proveedor.

## `vps.recursos` — Potencia real

- **Pregunta:** ¿el precio dice todo?
- **Idea:** un VPS de 2 GB rinde más que un compartido que promete más núcleos.
- **Tipo:** `power`.
- **Datos:** `rows[]` con porcentaje del VPS de referencia.
- **Regla:** la comparación es de rendimiento, no de marketing.

## `precios.renovacion` — Precio real

- **Pregunta:** ¿cuánto cuesta después de la promo?
- **Idea:** la promo dura un año; la renovación, cinco.
- **Tipo:** `renewals` o `statement`.
- **Datos:** `groups[]` con precio mensual y costo anual.
- **Regla:** usar la renovación, no la promo, salvo que se etiquete la promo.

## `precios.tco60` — Costo a cinco años

- **Pregunta:** ¿cuánto cuesta a 60 meses?
- **Idea:** la renovación mensual × 60; la promo se dibuja aparte.
- **Tipo:** `costs`.
- **Datos:** `rows[]` con `monthly`, `promo`, `renewal` y `total60`.
- **Regla:** no sumar la promo al total.

## `proveedores.tres-vps` — Tres proveedores

- **Pregunta:** ¿quién ofrece qué al mismo tamaño?
- **Idea:** tres puertas, la misma casa; comparar 2 GB y precio regular.
- **Tipo:** `providers`.
- **Datos:** `providers[]` con logo, tag, precio, specs y siguiente plan.
- **Estado:** Vultr, DigitalOcean y Hetzner. A futuro se agregan más en
  `proveedores.json`; la lámina no se rehace, se alimenta del catálogo.

## `proveedores.cobertura` — Cobertura

- **Pregunta:** ¿dónde está el servidor y qué tan cerca?
- **Idea:** el ping mide el viaje; elegir región por latencia medida.
- **Tipo:** `coverage`.
- **Datos:** `home`, `points[]`, `arcs[]`, `latam[]`, `note`.
- **Qué cambia:** las regiones del proveedor y los puntos del mapa.

## Variantes de recorrido

### `vps-completo`

Dominio → DNS → Cloudflare → hosting → VPS → compartido → proveedores →
llave SSH → firewall → usuario → panel → WordPress → precios. Es el 001.

### `vps-herramienta`

Proveedor → VPS → llave SSH → firewall → instalación de la herramienta →
primer despliegue. No hay comparación con compartido: la herramienta solo corre
en VPS. Aplica a Coolify, Dokploy, Easypanel, n8n y Chatwoot.

### `vps-minimo`

Proveedor → VPS → llave → firewall → panel. Para un live de 5–8 minutos.

### `concepto`

Una sola pieza: dominio, DNS, Cloudflare, hosting o VPS contra compartido. Sirve
para un clip o para abrir un live sin instalar nada.
