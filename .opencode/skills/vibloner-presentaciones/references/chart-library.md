# Biblioteca de gráficos

Estado: **inventario del deck 001 v12.4.0 (31 láminas)**. Cada gráfico se
documenta con la pregunta que responde, su forma de datos y su animación.

Regla común: un gráfico por idea, un solo acento, sin sombras ni 3D, y estado
final completo con `prefers-reduced-motion`.

---

## 1. Inventario actual

| Gráfico | Tipo | Pregunta | Datos | Animación |
|---|---|---|---|---|
| Portada | `cover` | ¿De qué va el live? | `line1`, `line2` | Entrada suave |
| Tesis | `statement` | ¿Cuáles son las tres cifras? | `stats[]` | Entrada escalonada |
| ¿Es para ti? | `fit` | ¿Esta oferta le sirve a esta persona? | `items[]` (4), `note` | Tarjetas escalonadas y pulso del aviso |
| Ruta | `route` | ¿En qué orden se construye? | `steps[]` (8) | Bola que recorre y enciende cada nodo |
| Dominio | `domain` | ¿Qué partes tiene una dirección? | `name`, `ext`, `labels[]` | Entrada escalonada |
| Hosting | `hosting` | ¿Dónde viven los archivos? | `items[]` (correo `detached`) | Entrada escalonada |
| DNS | `dns` | ¿Cómo llega el nombre a la IP? | `zone`, `ttl`, `rows[]` (A, CNAME, MX, TXT) | Entrada escalonada |
| Requisitos | `requirements` | ¿Qué incluye la compra? | `items[]` | Servidor que enciende sus unidades |
| Precio real | `renewals` | ¿Dónde cae cada proveedor? | `groups[]` con `kind`, `plans[]` (costo anual) | Barras que crecen |
| Potencia real | `power` | ¿Qué rinde por el mismo dinero? | `rows[]` con `from`, `to` (% del VPS) | Anillos que se llenan |
| Promo vs realidad (retirado) | `math` | ¿Cómo se forma el salto? | `promo`, `renewal`, `bars[]` | Barras que crecen |
| Servidor | `vps` | ¿Qué es un VPS? | `specs[]` | LED desfasados y cursor de terminal |
| Compartido vs VPS | `shared` | ¿Qué reparte y qué te dan entero? | `shared`, `vps` con `facts[]` (CPU, RAM, IP) | Pulso de sitios |
| Proveedores | `providers` | ¿Quién ofrece qué? | `providers[]` | Entrada escalonada |
| Cobertura | `coverage` | ¿Dónde está y qué tan cerca? | `home`, `points[]`, `arcs[]`, `latam[]`, `note` | Pines y barras sobre el mapa |
| Puerto 25 | `mailgate` | ¿Qué está abierto y qué falta? | `steps[]` | Entrada escalonada |
| Escalera | `ladder` | ¿Cuánto cuesta cada tramo? | `rows[]` | Barras que crecen |
| Llave SSH | `ssh` | ¿Cómo viaja la llave? | `private`, `public`, `points[]` | Llave que viaja |
| Usuario y SSH | `sshuser` | ¿Cómo se endurece el acceso? | `steps[]`, `config.lines[]` | Entrada escalonada |
| Firewall | `firewall` | ¿Qué puerto queda abierto? | `ports[]` | Escaneo del anillo |
| CloudPanel | `cloudpanel` | ¿Cómo se vuelve hosting? | `requirements[]`, `command[]`, `stacks[]`, `panel` | Entrada escalonada |
| Cloudflare | `cloudflare` | ¿Qué cubre sin pagar? | `benefits[]` (6) | Entrada escalonada |
| WordPress | `wordpress` | ¿Cuánto pesa y por qué usarlo? | `usage`, `reasons[]` (5), waffle 10×10 | Waffle que se enciende |
| WordPress gratis | `wpfree` | ¿Software o servicio? | `options[]` (2) | Entrada escalonada |
| TCO | `costs` | ¿Cuánto cuesta a 60 meses? | `rows[]` | Barras que crecen |
| Veredicto | `verdict` | ¿Qué elijo y por qué? | `columns[]`, `decision`, `mail` | Entrada escalonada |
| Intercambio | `tradeoff` | ¿Compartido o VPS, y a qué costo? | `options[]`, `decision` | Entrada escalonada de tarjetas |
| Reparto | `split` | ¿Qué vive en el VPS y qué aparte? | `lanes[]` | Riel que recorre los carriles |
| Cierre | `closing` | ¿Con qué se queda la persona? | `line`, `accent` | Entrada suave |

El catálogo del código y este inventario son el mismo: no quedan tipos de legado
en `renderers.mjs`.

---

## 2. Formas de datos

### Comparación

```json
{ "name": "Vultr", "plan": "2 GB", "monthly": 12, "renewal": 12, "total60": 720 }
```

- Máximo 7 filas o 5 barras.
- El dato protagonista va en `--accent`; el resto en neutro.
- El valor siempre visible; la escala, implícita.
- La fuente va en `.source-line`, al pie de la lámina.
- En `costs`, `promo` es mensual o `null`; el total siempre usa `renewal`.

### Proceso

```json
{ "num": "01", "icon": "users", "label": "Crea tu usuario", "code": "adduser vibloner" }
```

- 3–5 pasos.
- Un paso = un dato concreto, no una frase.
- Sin números fantasma; el número es el dato, no decoración.
- Si el paso es un comando, va en `<code>` y se lee de un vistazo.

### Ruta

```json
{ "label": "Llave SSH", "icon": "key-round" }
```

- Exactamente ocho paradas, en orden fijo.
- Un icono por parada; la etiqueta no lleva descripción.
- Cada punto crece en orden; no hay trazo ni marcador que tape los iconos.
- Con `prefers-reduced-motion` los ocho puntos quedan encendidos.

### Acceso

```json
{ "port": "8443", "label": "CloudPanel", "state": "solo tu IP", "tone": "limit" }
```

- `tone`: `open`, `limit` o `closed`.
- `--danger` solo para lo cerrado; el resto usa neutro y cian.
- El estado se escribe en palabras, no solo con color.
- No se listan puertos que no existan en el flujo.

### Cobertura

```json
{
  "home": { "name": "Santo Domingo", "lon": -69.93, "lat": 18.47 },
  "projection": { "xScale": 2.74223, "xOffset": 451.757, "yScale": -3.16025, "yOffset": 338.81 },
  "points": [
    { "name": "Miami", "lon": -80.19, "lat": 25.76, "tone": "vultr" },
    { "name": "Ashburn", "lon": -77.49, "lat": 39.04, "tone": "hetzner" }
  ],
  "arcs": ["Miami", "Atlanta", "Ciudad de México"],
  "latam": [
    { "name": "Vultr", "tone": "vultr", "regions": 3, "note": "México · São Paulo · Santiago" },
    { "name": "DigitalOcean", "tone": "do", "regions": 0, "note": "Sin región en América Latina" }
  ],
  "note": "La latencia se mide, no se promete."
}
```

- Mapa mundi con Santo Domingo como origen y pines de Vultr, DigitalOcean y
  Hetzner. Sin rótulos de ciudades ni logos dentro del mapa.
- Las posiciones se calculan con una proyección afín calibrada sobre los bbox
  reales del SVG de 950 × 620 (`projection`); no se colocan a ojo.
- Vultr en cian, DigitalOcean en anillo azul, Hetzner en cuadrado rojo. La
  columna derecha lleva las barras «Regiones en América Latina» con el nombre
  escrito, no una leyenda de logos.
- El punto, el anillo y el cuadrado comparten forma con la barra del mismo tono.
- No se promete latencia; el texto pide medir ping antes de comprar.
- Todos los textos del panel derecho se mantienen en 12 px o más.

### Intercambio

```json
{
  "chart": {
    "xLabel": "Esfuerzo de aprendizaje →",
    "yLabel": "Costo a largo plazo ↑",
    "shared": { "name": "Compartido", "tag": "Listo para usar", "x": 22, "y": 22 },
    "vps": { "name": "VPS", "tag": "Tú lo administras", "x": 74, "y": 74 }
  },
  "points": [{ "tone": "accent", "title": "VPS", "text": "Aprendes una vez..." }],
  "quote": "No estoy en contra del compartido..."
}
```

- Cuadrante de esfuerzo (x) y costo (y); las burbujas van en porcentaje del
  área, no en píxeles.
- El compartido arriba a la izquierda; el VPS abajo a la derecha; «Tú decides»
  en el centro.
- La diagonal es discontinua y de un solo acento: explica el intercambio, no
  decora.
- La cita cierra la lámina y lleva la carita al final; no se parte en un pie de
  página.

### Decisión

```json
{ "name": "VPS", "tag": "control", "tone": "accent", "points": ["..."], "decision": "VPS para control." }
```

- Dos columnas como máximo.
- Una columna lleva el acento; la decisión va al pie de la lámina.
- Los puntos son consecuencias, no eslóganes.

---

## 3. Animaciones

| Animación | Dónde | Qué explica | Reduced motion |
|---|---|---|---|
| Bola que recorre | `route` | Orden real de las ocho etapas y llegada a cada nodo | Ocho nodos encendidos, bola oculta |
| Count-up de montos | `renewals`, `costs` | Precio mensual y costo anual | Cifra final |
| Llave que viaja | `ssh` | La pública va al servidor; la privada se queda | Llave en el destino |
| LED y cursor | `vps` | Máquina encendida 24/7 | LED fijos y cursor visible |
| Pulso de sitios | `shared` | Contención del compartido | Sitios tenues, VPS estable |
| Pines del mapa | `coverage` | Ciudad cercana al usuario | Pines fijos |
| Tarjetas enfrentadas | `tradeoff` | El intercambio entre comodidad y costo | Tarjetas fijas, decisión visible |
| Escaneo del firewall | `firewall` | El escudo revisa el perímetro | Anillo fijo |
| Barras que crecen | `ladder`, `costs`, `renewals` | Magnitud del gasto | Barras en valor final |
| Anillo que se llena | `power` | Potencia relativa al VPS de referencia | Anillo en valor final |
| Waffle que se enciende | `wordpress` | Peso de WordPress en la web | Waffle completo, sin animación |
| Riel que recorre | `split` | Reparto de responsabilidades | Riel fijo, sin punto |
| Pulso del aviso | `fit` | La nota de exclusión | Latido de opacidad y 1 px |
| Entrada escalonada | `statement`, `renewals`, `providers`, etc. | Orden de lectura | Todo visible |

Una animación por lámina como máximo. `A` pausa; `prefers-reduced-motion` deja
el estado final. Para capturas de QA se usa `--force-prefers-reduced-motion`.
