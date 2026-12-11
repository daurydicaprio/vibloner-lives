# Terminal y SSH reutilizables

Bloques de comandos que se repiten en los lives. Cada bloque tiene un `id` y un
orden de dependencia. Los placeholders son ejemplos: se cambian el usuario, la
IP, el puerto y el nombre de la llave; no la lógica.

**Regla de seguridad:** nunca se cierra la sesión vieja hasta que la nueva entra
sin contraseña. El orden importa más que la velocidad.

## `ssh.keypair` — Crear el par de llaves

```bash
ssh-keygen -t ed25519 -C "tu@correo" -f ~/.ssh/my-ssh-key
cat ~/.ssh/my-ssh-key.pub
ssh -i ~/.ssh/my-ssh-key -p 22 root@203.0.113.10
```

- La privada (`my-ssh-key`) se queda en la máquina.
- La pública (`my-ssh-key.pub`) se pega en el proveedor.
- La primera conexión pide confirmar la huella; se escribe `yes`.
- **Lámina base:** `ssh` o `terminal` (bloque 1).
- **Animación:** `sshKeyTravel` para la llave; `termBlink` para el cursor.

## `ssh.provider` — Pegar la pública en el proveedor

- Campo del proveedor: «SSH Key» o «SSH Keys».
- Se pega el contenido completo de `.pub`, una sola línea.
- Se crea el VPS con esa llave inyectada.
- **Pantalla:** web del proveedor, no terminal.
- **Lámina base:** `terminal` con tarjeta lateral «Web del proveedor».

## `ssh.user` — Usuario con sudo y llave

```bash
apt update && apt upgrade -y
adduser vibloner
usermod -aG sudo vibloner
install -d -m 700 -o vibloner -g vibloner /home/vibloner/.ssh
install -m 600 -o vibloner -g vibloner ~/.ssh/authorized_keys /home/vibloner/.ssh/authorized_keys
```

- `adduser` pide contraseña: sirve para la consola y para `sudo`.
- La llave se copia **antes** de cerrar la contraseña.
- Alternativa: `ssh-copy-id -i ~/.ssh/my-ssh-key.pub vibloner@203.0.113.10`.
- **Lámina base:** `sshuser` (pasos) o `terminal` (líneas).
- **Checkpoint:** entrar como `vibloner` y que `sudo -v` funcione.

## `ssh.hardening` — Puerto y configuración

Archivo: `/etc/ssh/sshd_config.d/00-hardening.conf`

```text
Port 2026
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
```

```bash
sshd -t
sshd -T
systemctl reload ssh
```

- `sshd -t` valida sintaxis; `sshd -T` muestra la configuración efectiva.
- El prefijo `00-` gana sobre `50-cloud-init.conf`: OpenSSH usa el primer valor.
- El puerto nuevo debe estar abierto en el proveedor **y** en UFW.
- **Lámina base:** `sshuser` (config) o `terminal` (cierre).
- **Regla:** no recargar sin haber probado el puerto nuevo desde otra sesión.

## `ssh.firewall` — Dos capas

```bash
ufw allow 22/tcp
ufw allow 2026/tcp
ufw allow 80,443/tcp
ufw allow 8443/tcp
ufw enable
ufw status verbose
```

- Capa 1: firewall del proveedor (web o panel).
- Capa 2: UFW dentro del servidor.
- Abrir en una no abre en la otra.
- El 22 se deja abierto hasta que el 2026 responda.
- **Lámina base:** `firewall` (puertos) o `terminal` (comandos).
- **Animación:** `scan` en el anillo de puertos.

## `ssh.verify` — Probar sin cerrar

```bash
ssh -i ~/.ssh/my-ssh-key -p 2026 vibloner@203.0.113.10
```

- Se prueba desde otra terminal.
- La sesión vieja sigue abierta por si falla.
- Si falla: revisar puerto, firewall del proveedor, UFW y `sshd -T`.
- **Lámina base:** `terminal` (cierre).

## `terminal.lines` — Ventana de comandos

- Una línea por comando; las anteriores quedan en gris.
- La línea activa se revela con retardo escalonado.
- Los comandos no se parten a 1366×768 ni a 1024×768.
- El bloque tiene scroll horizontal propio si hace falta; el `body` nunca
  desborda.
- **Tipografía:** `--term-concept` y `--term-practice` en el shell.
- **Animación:** revelado escalonado; `termBlink` solo en el cursor.

## Placeholders del 001

| Placeholder | Valor actual | Nota |
|---|---|---|
| Usuario | `vibloner` | Se cambia por el del live. |
| IP | `203.0.113.10` | Documentación; nunca una IP real. |
| Puerto SSH | `2026` | Se cambia si el live usa otro. |
| Llave | `~/.ssh/my-ssh-key` | Se conserva el patrón. |
| Panel | `8443` | CloudPanel; otros paneles usan otro puerto. |

## Qué no se reutiliza sin revisar

- El hash SHA-256 del instalador de CloudPanel: cambia con cada versión.
- El motor de base de datos (`DB_ENGINE=MARIADB_11.4`): cambia con el panel.
- Los puertos del panel: CloudPanel 8443; Coolify 8000; Dokploy 3000;
  Easypanel 3000; aaPanel 8888; HestiaCP 8083; FastPanel 8888.
- Las versiones de sistema operativo soportadas.
