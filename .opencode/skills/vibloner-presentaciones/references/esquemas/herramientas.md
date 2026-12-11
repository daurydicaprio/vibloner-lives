# Herramientas para convertir un VPS en hosting

Catálogo de paneles y PaaS que se pueden mostrar en un live. Aquí solo se
reserva el `id`, la familia y el estado. **El comando, los requisitos, el puerto
y las capturas se investigan y verifican al crear la lámina individual.**

**Regla:** no se copia un comando de este archivo a un deck. Primero se abre la
documentación oficial, se prueba el comando y se anota la fecha; después se
escribe la lámina.

## Familias

### Paneles LEMP

Instalan Nginx/Apache, PHP, base de datos, correo y sitios en el mismo servidor.
Son la continuación natural de CloudPanel.

| Herramienta | `id` | Estado |
|---|---|---|
| CloudPanel | `herramientas.cloudpanel` | En uso en el 001 |
| WordOps | `herramientas.wordops` | Mencionado; pendiente al crear la lámina |
| aaPanel | `herramientas.aapanel` | Mencionado; pendiente al crear la lámina |
| FastPanel | `herramientas.fastpanel` | Mencionado; pendiente al crear la lámina |
| HestiaCP | `herramientas.hestiacp` | Mencionado; pendiente al crear la lámina |

### PaaS sobre Docker

No son paneles de hosting clásico: orquestan contenedores y despliegues. Solo
aplican a VPS; no tiene sentido compararlos con un compartido.

| Herramienta | `id` | Estado |
|---|---|---|
| Coolify | `herramientas.coolify` | Mencionado; pendiente al crear la lámina |
| Dokploy | `herramientas.dokploy` | Mencionado; pendiente al crear la lámina |
| Easypanel | `herramientas.easypanel` | Mencionado; pendiente al crear la lámina |

### Aplicaciones con plantilla

Se instalan encima de un PaaS o con Docker Compose. Son el ejemplo perfecto de
`vps-herramienta`: no hay dominio compartido, solo VPS + herramienta.

| Aplicación | `id` | Estado |
|---|---|---|
| n8n | `herramientas.n8n` | Mencionado; pendiente al crear la lámina |
| Chatwoot | `herramientas.chatwoot` | Mencionado; pendiente al crear la lámina |

## Cómo se convierte en lámina

### `herramientas.cloudpanel`

- **Lámina:** `cloudpanel`.
- **Qué muestra:** requisitos, comando, panel, sitios y SSL.
- **Qué cambia:** versión, motor de base de datos y hash del instalador.

### `herramientas.coolify` / `herramientas.dokploy` / `herramientas.easypanel`

- **Lámina:** `terminal` + `cloudpanel` adaptada, o una lámina nueva de panel.
- **Qué muestra:** comando de instalación, puerto del panel, primer proyecto.
- **Qué cambia:** el comando y el puerto; el esquema de ventana y la animación
  se reutilizan.

### `herramientas.n8n` / `herramientas.chatwoot`

- **Lámina:** `terminal` para el contenedor y una captura/panel para el primer
  flujo o la bandeja.
- **Qué muestra:** que la herramienta corre en el VPS y qué puerto abre.
- **Qué cambia:** variables de entorno y volumen persistente.

## Qué se verifica al crear la lámina

Antes de escribir el `copy`, se completa esta ficha con datos reales:

```text
Herramienta:
Documentación oficial (URL):
Fecha de consulta:
Sistema operativo soportado:
Requisitos mínimos:
Comando oficial:
Puerto del panel:
Notas de instalación:
¿Se probó? (sí/no, dónde):
```

Con esa ficha se actualiza `herramientas.json` y se escribe la lámina. Si el
comando o el puerto no están verificados, la lámina no se emite.

## Reglas de emisión

- No se instala en producción durante el live: se muestra el comando y el
  resultado ya probado.
- No se pega una salida real con IP, correo o hash de otra persona.
- Si la herramienta pide una cuenta o licencia, se dice antes.
- Si el comando cambia, se actualiza la ficha y la lámina; no se corrige solo en
  el HTML.
- Si la herramienta no corre en compartido, la lámina de comparación se omite.
