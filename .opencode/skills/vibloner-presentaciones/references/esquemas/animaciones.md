# Animaciones y pantallas reutilizables

Las animaciones del 001 no son decoración: explican un cambio de estado. Esta
hoja separa lo que se puede reutilizar tal cual de lo que se adapta.

## Ventana de terminal

Anatomía del bloque `.term`:

```html
<div class="term">
  <div class="term__bar">
    <span class="term__dot"></span>
    <span class="term__dot"></span>
    <span class="term__dot"></span>
    <span class="term__title">root@my-vps-hosting:~</span>
  </div>
  <div class="term__body">
    <div class="term__line"><span class="term__prompt">$</span> comando</div>
  </div>
</div>
```

- La barra y los tres puntos son fijos; el título cambia.
- Una línea por comando; las anteriores quedan en gris.
- El bloque conserva scroll horizontal propio; el `body` nunca desborda.
- La tipografía se controla con `--term-concept` y `--term-practice`.

## Animaciones

| Nombre | Qué explica | Dónde | Reutilización |
|---|---|---|---|
| `sshKeyTravel` | La llave privada se queda; la pública viaja. | `ssh` | Tal cual, cambiando el destino. |
| `termBlink` / `cursorBlink` | Hay una terminal esperando. | `terminal`, `vps` | Tal cual. |
| Revelado escalonado | El orden de los comandos. | `terminal` | Tal cual, cambiando el número de líneas. |
| `scan` | El firewall revisa puertos. | `firewall` | Tal cual. |
| `wpIn` | El waffle se enciende bloque a bloque. | `wordpress` | Tal cual. |
| `fitWarn` | La nota de exclusión late. | `fit` | Tal cual. |
| `barGrow` | Una barra crece hasta su valor. | `renewals`, `costs`, `ladder` | Tal cual. |
| `countUp` | Una cifra sube hasta el valor. | `statement`, `math` | Tal cual. |

## Reglas

- Máximo un bucle por lámina.
- `A` pausa; `prefers-reduced-motion` deja el estado final.
- La animación no sustituye una cifra ni una etiqueta.
- Si una lámina nueva repite la ventana de terminal, se reutiliza el CSS del
  shell; no se pega un segundo bloque de estilos.
- Si cambia el número de líneas, se ajusta el retardo, no la duración base.
- El estado final debe ser legible sin animación.

## Pantallas que se repiten

| Pantalla | Dónde vive | Reutilización |
|---|---|---|
| Web del proveedor | `terminal` con tarjeta lateral | Cambia el logo y el campo, no la idea. |
| Panel del hosting | `cloudpanel` | Cambia marca, URL y puerto. |
| Terminal root | `terminal` | Cambia comandos y título. |
| Terminal de usuario | `terminal` | Cambia usuario y prompt. |
| Mapa de cobertura | `coverage` | Cambia puntos y regiones. |

## Qué no se reutiliza

- El hash del instalador de CloudPanel.
- Una captura con datos reales de un servidor.
- Un comando de una versión vieja sin revisar la documentación.
- Una animación de otra lámina que compita con el gráfico principal.
