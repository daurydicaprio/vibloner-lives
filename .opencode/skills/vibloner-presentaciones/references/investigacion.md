# Investigación y verificación

Skill de investigación para los lives de vibloner. Su salida es un **guion
verificable**: qué se enseña, con qué herramienta, en qué versión, con qué
comando y de qué fuente sale. No diseña láminas ni inventa copy.

Esta referencia define la **jerarquía de fuentes y el método de investigación**.
La pasada de veredicto —correcto, parcial, incorrecto, no verificable— y la
corrección de conceptos, comandos y secuencias la hace la skill hermana
`vibloner-verificacion`.

## 0. Regla de oro

**Sin fuente, no hay dato ni comando.** Si un paso, un precio, una versión o un
flag no se puede rastrear a una página oficial identificable, no se publica. No
se completa con memoria, con IA ni con “debería funcionar”.

Toda pieza debe responder:

1. ¿Qué herramienta y versión?
2. ¿Qué plan, región o sistema operativo?
3. ¿Qué requisito previo?
4. ¿Cuál es el comando o la acción exacta?
5. ¿Qué debe verse después?
6. ¿Cuánto tarda y qué la puede romper?

## 0.1 Contexto del live 001

Contenido confirmado por el autor y cerrado en el deck:

- **Vultr**, **DigitalOcean** y **Hetzner** (VPS comparables a 2 GB y 4 GB).
- **Hosting compartido** (HostGator, Hostinger, SiteGround, Bluehost, DreamHost
  y GoDaddy) para contrastar la renovación.
- **CloudPanel**, **WordPress**, **OpenSSH** y el firewall: el recorrido técnico
  del live.
- **15 minutos base + práctica opcional**: recorrido técnico, comparación de costos, el intercambio entre compartido y VPS, y reparto de servicios.
- La recomendación de Vultr es editorial; los referidos no se suman al precio.

El detalle de cada cifra y su fuente están en
`decks/001-vps-wordpress/FUENTES.md` y en `references/guion.md`. No quedan
láminas en forma mínima ni pasos sin confirmar.

Cuando una página oficial bloquea la lectura automatizada, no se inventa el
dato: se cruzan dos fuentes secundarias con fecha, se marca la limitación en
`FUENTES.md` y se evita presentarlo como cita nivel A. Es lo que pasó con
Vultr.

## 1. Jerarquía de fuentes

| Nivel | Tipo | Ejemplos | Uso |
|---|---|---|---|
| **A** | Documentación oficial | docs.hetzner.com, cloudpanel.io/docs, developer.wordpress.org, help.figma.com, changelogs y release notes | Cita principal |
| **B** | Canal oficial del proveedor | blog del proveedor, status page, guía oficial de inicio, vídeo oficial | Contraste o contexto |
| **C** | Comunidad técnica reputada | WordPress Developer Resources, foros oficiales, Stack Overflow con versión y fecha | Solo para resolver una duda; se vuelve a A |
| **D** | Prensa técnica / tutoriales | blogs, YouTube, Medium, dev.to | Contexto; no para comandos si existe A |
| **E** | Agregadores, IA, posts sin fecha | respuestas de IA, listados de precios de terceros, “top 10 VPS” | Nunca como cita; solo para orientar la búsqueda |

Regla: un comando o un precio se apoya en **A**. Si solo existe D, se marca como
“tutorial” y se busca la página oficial que lo respalde.

## 2. Qué verificar en un live técnico

### 2.1 Herramienta y versión

- Nombre exacto del producto y edición (CloudPanel CE, Hetzner Cloud, WordPress
  core, Figma profesional, etc.).
- Versión vigente y fecha de la última release.
- Si el live usa una versión concreta, se dice; si no, se usa la estable del
  día y se anota la fecha.
- No mezclar capturas de una versión con comandos de otra.

### 2.2 Requisitos

- Cuenta y verificación.
- Método de pago y moneda.
- Plan mínimo (RAM, disco, CPU, tráfico).
- Región y zona.
- Sistema operativo soportado por CloudPanel (Debian/Ubuntu, versión exacta).
- Dominio, DNS y propagación.
- Puertos abiertos (22, 80, 443, 8443, etc.).
- Acceso root o usuario con sudo.
- Arquitectura (x86_64/ARM).

### 2.3 Comando o acción

- Copiado de la documentación, con el shell correcto (`bash`, `sh`).
- Usuario correcto (`root`, `sudo`, usuario del panel).
- Rutas absolutas o relativas tal como las publica el proveedor.
- Variables entre comillas y sin secretos reales.
- Si el comando cambia entre versiones, se indica la versión.
- No se inventan flags, subcomandos ni nombres de archivo.

### 2.4 Resultado esperado

- Qué URL, pantalla, mensaje o archivo debe aparecer.
- Cómo se comprueba sin adivinar ( `curl -I`, `systemctl status`, panel, login).
- Qué hacer si falla (logs, puerto, DNS, firewall).

### 2.5 Tiempo y trampas

- ¿Los 10 minutos incluyen crear la cuenta, verificar el pago, esperar el DNS y
  propagar? Normalmente no. La promesa es el **camino feliz** con requisitos
  listos.
- La propagación DNS puede tardar más que el resto del live.
- La instalación de CloudPanel puede tardar varios minutos según el plan.
- Un plan demasiado pequeño puede fallar al instalar WordPress o el panel.
- El firewall del proveedor y el del sistema pueden bloquear puertos distintos.
- Un dominio sin DNS apuntando al VPS rompe el paso de WordPress.

Estas trampas no se inventan en la lámina: se investigan y se anotan en el
guion. El autor decide si las dice en vivo o las deja como nota.

## 3. Flujo de investigación (7 pasos)

1. **Definir la afirmación.** “Con un VPS de Hetzner, CloudPanel y WordPress,
   una persona publica un sitio en 10 minutos.” Escribe los requisitos.
2. **Abrir la fuente oficial.** Documentación, pricing, release notes.
3. **Verificar metadatos.** Producto, versión, fecha, plan, región, sistema
   operativo.
4. **Extraer la acción exacta.** Comando, clic o ruta. Cópialo tal cual.
5. **Contrastar.** Repite el cálculo o busca una segunda página oficial. Si no
   se puede reproducir, baja la confianza.
6. **Clasificar confianza.** Alta / Media / Baja, con la razón.
7. **Escribir la ficha y el guion.** Después, la lámina.

## 4. Ficha de fuente

```md
### [Tema] — [dato o comando]
- **Afirmación:** …
- **Herramienta / versión:** …
- **Plan / región / SO:** …
- **Requisito previo:** …
- **Acción exacta:** comando o clic, en bloque de código.
- **Resultado esperado:** …
- **Tiempo estimado:** …
- **Fuente:** [Nivel A/B] Organismo, *Título*, fecha, sección.
- **URL:** …
- **Acceso:** 2026-12-07.
- **Contraste:** segunda fuente o prueba reproducible.
- **Confianza:** Alta / Media / Baja — razón.
- **Nota:** trampas, límites, cambios de versión.
```

## 5. Fuentes oficiales por herramienta

| Herramienta | Qué buscar | Dónde |
|---|---|---|
| Hetzner Cloud | Planes, regiones, imágenes, precios, firewall, DNS | `docs.hetzner.com`, `hetzner.com/cloud` |
| CloudPanel | Requisitos, instalación, soporte de SO, puertos, panel | `cloudpanel.io/docs`, `cloudpanel.io/community` |
| WordPress | Instalación, requisitos, permisos, salts, actualizaciones | `developer.wordpress.org`, `wordpress.org/support` |
| Figma | Planes, límites, prototipos, componentes, exportación | `help.figma.com`, `figma.com/pricing` |
| Linux / Debian / Ubuntu | Comandos, servicios, firewall, usuarios | `debian.org/doc`, `ubuntu.com/server/docs` |
| DNS | Registros A/AAAA/CNAME, TTL, propagación | Documentación del registrador o del proveedor de DNS |
| Git / GitHub | Repos, Pages, Actions, permisos | `docs.github.com` |

Si el live es de otra herramienta, se aplica la misma jerarquía: documentación
oficial primero.

## 6. Reglas que evitan el 90 % de los errores

- **Versión:** no mezcles capturas de una versión con comandos de otra.
- **Plan:** un plan de 1 GB de RAM no es el mismo escenario que uno de 4 GB.
- **Región:** la latencia y el precio cambian; di la región si importa.
- **SO:** CloudPanel tiene versiones soportadas; no todas las Ubuntu/Debian
  sirven.
- **DNS:** un dominio no apunta al VPS por arte de magia. Verifica el registro
  A y el TTL.
- **Puertos:** el firewall del proveedor y `ufw`/`iptables` son capas distintas.
- **Root:** no asumas que el usuario del panel es root. Separa `sudo` de `root`.
- **Secretos:** nunca pongas contraseñas, tokens ni claves reales en el deck.
  Usa `TU_TOKEN`, `tu-dominio.com`, `usuario`.
- **Precios:** incluye moneda, impuestos y fecha. Un precio de 2024 no es el de
  2026.
- **Tiempo:** distingue “minutos de instalación” de “minutos de espera de DNS”.
- **Capturas:** no transcribas una cifra o un comando de una imagen sin abrir la
  página o el vídeo oficial.
- **Copiar y pegar:** revisa que el comando no traiga caracteres tipográficos
  (comillas curvas, guiones largos) que rompan el shell.
- **Reproducibilidad:** si no lo puedes repetir en una máquina limpia, no es un
  paso verificado.

## 7. Conflictos y frescura

- Si dos páginas oficiales difieren, no elijas en silencio: anota ambas, explica
  la diferencia (versión, plan, región, fecha) y di cuál usa el deck.
- Antes de citar, comprueba si hay una versión más nueva del mismo documento.
- Anota siempre la fecha de acceso.
- Si una página cambia mucho, guarda una copia local del texto o del PDF en
  `/tmp/opencode/fuentes/` para la sesión.
- Si el dato no se puede resolver, usa un rango o una nota; no lo inventes.

## 8. Integración con el deck

- El guion (`references/guion.md` o el `README.md` del deck) dice en qué lámina
  vive cada paso.
- Una lámina no lleva un comando que no esté en la ficha.
- Si un paso cambia, se actualizan la ficha, el guion y la lámina.
- El deck no es un manual: si el detalle es largo, va en un bloque con scroll o
  se explica en vivo.

## 9. Checklist

- [ ] La afirmación define herramienta, versión, plan, región y SO.
- [ ] La fuente es A; si es B/C, está justificado.
- [ ] El comando se copió de una página identificable.
- [ ] El resultado esperado está escrito.
- [ ] El tiempo y las trampas están anotados.
- [ ] No hay secretos reales.
- [ ] La confianza está clasificada.
- [ ] La ficha está en el guion o en el README del deck.
- [ ] Si el dato cambió, se actualizaron todas las láminas.
