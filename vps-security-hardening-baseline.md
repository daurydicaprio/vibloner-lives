VPS SECURITY HARDENING BASELINE
Esquema fijo de seguridad y despliegue para un VPS nuevo
Version 1.0
Fecha: diciembre de 2026


PROPOSITO

Este documento fija el orden mínimo para asegurar un servidor Linux nuevo
antes de instalar cualquier panel o sitio. Se guarda como
vps-security-hardening-baseline.md y se mejora con el tiempo. Cada cambio
debe conservar la regla principal: no cerrar la sesión vieja hasta validar
la nueva.


ALCANCE

Servidor Linux nuevo con acceso root.
Ubuntu o Debian.
SSH se mueve al puerto 2026.
Se desactiva el acceso root por SSH.
Se desactiva la autenticación por contraseña.
Se usa solo llave pública.
El firewall se abre antes de cambiar el puerto.
La sesión nueva se valida desde otra terminal antes de cerrar la anterior.


REGLAS DE USO

No cierres la sesión root original hasta validar el puerto 2026.
Ten a mano la consola del proveedor por si algo falla.
Cambia IP_DEL_SERVIDOR por la IP real del VPS.
Cambia daury por tu usuario si usas otro nombre.
CloudPanel necesita los puertos 80, 443 y 8443 después de instalarse. No los
abras antes de tiempo.
Si el proveedor bloquea el puerto 25, este baseline no lo desbloquea. Eso se
pide aparte, con ticket y justificación.


PASO 1
GENERACION DE LLAVE SSH EN EL EQUIPO LOCAL

Ejecutar:

    ssh-keygen -t ed25519 -C "daury@vps" -f ~/.ssh/do_droplet_key

Mostrar la clave pública:

    cat ~/.ssh/do_droplet_key.pub

Verificación:

    Confirmar que existen ~/.ssh/do_droplet_key y ~/.ssh/do_droplet_key.pub.
    La llave privada se queda en el equipo local.
    La llave pública se pega en el servidor.


PASO 2
PRIMER ACCESO, ACTUALIZACION Y USUARIO SUDO

Conectarse como root:

    ssh root@IP_DEL_SERVIDOR

Actualizar el sistema:

    apt update && apt -y upgrade

Crear el usuario y darle sudo:

    adduser daury && usermod -aG sudo daury

Nota:

    Si la actualización cambia el kernel, reiniciar con reboot y volver a
    conectar como root.

Verificación:

    id daury debe mostrar el grupo sudo.


PASO 3
LLAVE PUBLICA Y PERMISOS ESTRICTOS

Crear la carpeta y abrir el archivo:

    mkdir -p /home/daury/.ssh && nano /home/daury/.ssh/authorized_keys

Pegar la clave pública, guardar y salir.

Aplicar propietario y permisos:

    chown -R daury:daury /home/daury/.ssh && chmod 700 /home/daury/.ssh && chmod 600 /home/daury/.ssh/authorized_keys

Verificación:

    ls -ld /home/daury/.ssh /home/daury/.ssh/authorized_keys

    Debe mostrar permisos 700 y 600 con propietario daury:daury.


PASO 4
FIREWALL UFW CON EL PUERTO 2026 ANTES DE CAMBIAR SSH

Abrir el puerto nuevo, mantener el viejo y activar el firewall:

    ufw allow 2026/tcp && ufw allow 22/tcp && ufw --force enable

Verificación:

    ufw status

    Debe mostrar 2026/tcp y 22/tcp permitidos.


PASO 5
ENDURECIMIENTO DE SSH

Crear el archivo /etc/ssh/sshd_config.d/00-hardening.conf con estas líneas:

    Port 2026
    PermitRootLogin no
    PasswordAuthentication no
    KbdInteractiveAuthentication no
    PubkeyAuthentication yes

Nota:

    00- va antes de 50-cloud-init.conf en el orden de lectura. OpenSSH se queda
    con el primer valor, así que un archivo 99- podría perder contra la imagen
    del proveedor. Confirma la configuración efectiva con sshd -T.
    KbdInteractiveAuthentication no cierra el teclado interactivo que UsePAM
    puede dejar abierto aunque la contraseña esté desactivada.

Validar la configuración y activar el servicio:

    sshd -t && systemctl disable --now ssh.socket && systemctl enable --now ssh.service && systemctl restart ssh.service

Verificación:

    ss -tulpn | grep 2026

    Debe confirmar que sshd escucha en el puerto 2026.

Nota:

    Si el sistema no usa ssh.socket, el comando de disable puede fallar.
    Continúa con ssh.service y revisa su estado.


PASO 6
VALIDACION FINAL POR EL PUERTO 2026 Y CIERRE DEL PUERTO 22

En otra terminal local, sin cerrar la sesión root anterior:

    ssh -i ~/.ssh/do_droplet_key -p 2026 daury@IP_DEL_SERVIDOR

Dentro de la sesión de daury:

    sudo -v && sudo ufw delete allow 22/tcp

Verificación:

    sudo ufw status

    Debe mostrar únicamente el puerto 2026/tcp abierto, más los puertos de
    aplicación que se habiliten después, como 80, 443 o 8443 en CloudPanel.

    Cerrar la sesión root anterior solo cuando la sesión por el puerto 2026
    funcione.


ROLLBACK RAPIDO

Si no puedes entrar por el puerto 2026, usa la consola del proveedor.
Vuelve a abrir el 22 con ufw allow 22/tcp.
Cambia Port 2026 por Port 22 en /etc/ssh/sshd_config.d/00-hardening.conf.
Ejecuta sshd -t y systemctl restart ssh.service.
No borres la llave privada hasta confirmar el acceso.


CHECKLIST FINAL

La llave privada existe solo en el equipo local.
El usuario daury tiene sudo.
authorized_keys tiene permisos 600 y su carpeta 700.
UFW permite 2026/tcp.
SSH escucha en 2026.
El acceso root por SSH está desactivado.
La autenticación por contraseña está desactivada.
El puerto 22 se cerró después de validar el 2026.
CloudPanel se instala después, con 80, 443 y 8443.


FIN DEL DOCUMENTO
