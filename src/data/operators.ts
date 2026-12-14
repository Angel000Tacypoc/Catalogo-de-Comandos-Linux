import type { OperatorExample, OperatorDefinition } from '@/types/operators';

export const operatorDefinitions: OperatorDefinition[] = [
  {
    symbol: ';',
    name: 'Secuencial',
    meaning: 'Ejecuta sin importar el resultado',
    behavior: 'Todos los comandos se ejecutan en orden, uno tras otro. Un fallo no detiene la cadena.',
    example: 'echo A; echo B; echo C',
  },
  {
    symbol: '&&',
    name: 'AND logico',
    meaning: 'Ejecuta solo si el anterior tuvo exito',
    behavior: 'El segundo comando solo corre si el primero retorna codigo 0 (exito). Si falla, la cadena se detiene.',
    example: 'mkdir proyecto && cd proyecto && touch README.md',
  },
  {
    symbol: '||',
    name: 'OR logico',
    meaning: 'Ejecuta solo si el anterior fallo',
    behavior: 'El segundo comando solo corre si el primero retorna codigo distinto de 0 (fallo). Es util para manejo de errores.',
    example: 'ping -c 1 servidor || echo "Servidor caido"',
  },
  {
    symbol: '&',
    name: 'Background',
    meaning: 'Ejecuta en segundo plano',
    behavior: 'El comando se ejecuta en segundo plano, liberando inmediatamente la terminal para nuevos comandos.',
    example: 'firefox &',
  },
  {
    symbol: '&& ||',
    name: 'Combinacion',
    meaning: 'If-then-else en la terminal',
    behavior: 'Combina AND y OR para crear un flujo condicional completo: exito -> comando A, fallo -> comando B.',
    example: 'cp archivo backup/ && echo "OK" || echo "ERROR"',
  },
];

export const operatorExamples: OperatorExample[] = [
  {
    id: 'semicolon',
    title: 'Secuencial — Punto y coma ;',
    operator: ';',
    operatorName: 'Secuencial',
    description: 'Ejecuta comandos uno tras otro sin importar si fallan o tienen exito. Cada comando se evalua de forma independiente.',
    longDescription: `El operador ; es el mas simple. Separa comandos para que se ejecuten en secuencia. Ideal cuando cada tarea es independiente y no necesitas que una dependa de otra. Es el equivalente a escribir cada comando en una linea diferente del script.`,
    steps: [
      { id: 1, command: 'echo "Paso 1"', description: 'Imprime texto', status: 'success' },
      { id: 2, command: 'ls /carpeta_inexistente', description: 'Fallo: carpeta no existe', status: 'fail' },
      { id: 3, command: 'echo "Paso 3"', description: 'Se ejecuta igualmente', status: 'success' },
    ],
    fullCommand: 'echo "Paso 1"; ls /carpeta_inexistente; echo "Paso 3"',
    terminalOutput: `Paso 1
ls: cannot access '/carpeta_inexistente': No such file or directory
Paso 3`,
  },
  {
    id: 'and',
    title: 'AND logico — Doble ampersand &&',
    operator: '&&',
    operatorName: 'AND logico',
    description: 'El siguiente comando SOLO se ejecuta si el anterior tuvo exito (retorno 0). La cadena se detiene al primer fallo.',
    longDescription: `El operador && es fundamental para pipelines donde cada paso depende del anterior. Es el patron mas seguro para operaciones criticas como crear directorios, instalar dependencias o desplegar aplicaciones. Si un paso falla, no se ejecuta nada posterior, evitando danos.`,
    steps: [
      { id: 1, command: 'mkdir proyecto', description: 'Crea directorio con exito', status: 'success' },
      { id: 2, command: 'cd proyecto', description: 'Entra al directorio', status: 'success' },
      { id: 3, command: 'touch README.md', description: 'Crea archivo README', status: 'success' },
    ],
    fullCommand: 'mkdir proyecto && cd proyecto && touch README.md',
    terminalOutput: `usuario@linux:~/workspace$ mkdir proyecto && cd proyecto && touch README.md
usuario@linux:~/workspace/proyecto$ ls -la
-rw-r--r-- 1 user user 0 jun 20 14:30 README.md`,
  },
  {
    id: 'and-fail',
    title: '&& con fallo — Cadena interrumpida',
    operator: '&&',
    operatorName: 'AND logico (fallo)',
    description: 'Cuando un comando falla con &&, toda la cadena posterior se cancela. Esto protege contra operaciones en estados invalidos.',
    longDescription: `Este ejemplo muestra por que && es critico para seguridad. Si mkdir falla (por ejemplo, por falta de permisos), cd y touch NO se ejecutan. Sin &&, entrarias a un directorio que no existe y crearias archivos en el lugar equivocado.`,
    steps: [
      { id: 1, command: 'mkdir /root/proyecto', description: 'Fallo: sin permisos', status: 'fail' },
      { id: 2, command: 'cd /root/proyecto', description: 'NO se ejecuta (protegido)', status: 'pending' },
      { id: 3, command: 'touch README.md', description: 'NO se ejecuta (protegido)', status: 'pending' },
    ],
    fullCommand: 'mkdir /root/proyecto && cd /root/proyecto && touch README.md',
    terminalOutput: `usuario@linux:~$ mkdir /root/proyecto && cd /root/proyecto && touch README.md
mkdir: cannot create directory '/root/proyecto': Permission denied

# Los comandos cd y touch NUNCA se ejecutaron.`,
  },
  {
    id: 'or',
    title: 'OR logico — Doble pipe ||',
    operator: '||',
    operatorName: 'OR logico',
    description: 'El siguiente comando SOLO se ejecuta si el anterior FALLO. Es el operador de "respaldo" o manejo de errores.',
    longDescription: `El operador || es tu red de seguridad. Cuando un comando falla, puedes ejecutar un plan B: crear un archivo por defecto, mostrar un mensaje de error, o intentar un enfoque alternativo. Es fundamental en scripts robustos que necesitan recuperarse de errores.`,
    steps: [
      { id: 1, command: 'cat /etc/config.ini', description: 'Fallo: archivo no existe', status: 'fail' },
      { id: 2, command: 'cp /etc/default.conf /etc/config.ini', description: 'Copia archivo por defecto', status: 'success' },
    ],
    fullCommand: 'cat /etc/config.ini || cp /etc/default.conf /etc/config.ini',
    terminalOutput: `usuario@linux:~$ cat /etc/config.ini || cp /etc/default.conf /etc/config.ini
cat: /etc/config.ini: No such file or directory

# Como cat fallo, se ejecuto la copia del archivo por defecto.
# Ahora config.ini existe.`,
  },
  {
    id: 'or-success',
    title: '|| con exito — Plan B no necesario',
    operator: '||',
    operatorName: 'OR logico (exito)',
    description: 'Cuando el primer comando tiene exito con ||, el segundo nunca se ejecuta. Solo actua como fallback.',
    longDescription: `Este ejemplo demuestra que || es pasivo cuando todo va bien. Si el archivo existe, no hay necesidad de crearlo. El segundo comando es un seguro que solo se activa cuando algo sale mal.`,
    steps: [
      { id: 1, command: 'cat /etc/hosts', description: 'Exito: archivo existe y se lee', status: 'success' },
      { id: 2, command: 'echo "Archivo no encontrado"', description: 'NO se ejecuta (no fue necesario)', status: 'pending' },
    ],
    fullCommand: 'cat /etc/hosts || echo "Archivo no encontrado"',
    terminalOutput: `usuario@linux:~$ cat /etc/hosts || echo "Archivo no encontrado"
127.0.0.1   localhost
127.0.1.1   linux-desktop

# El segundo comando no se ejecuto porque cat tuvo exito.`,
  },
  {
    id: 'background',
    title: 'Background — Ampersand &',
    operator: '&',
    operatorName: 'Background',
    description: 'Ejecuta el comando en segundo plano, liberando la terminal inmediatamente para nuevos comandos.',
    longDescription: `El operador & es esencial para tareas largas que no requieren interaccion: compilar proyectos, iniciar servidores, copiar archivos grandes. La terminal muestra un PID (process ID) que puedes usar para controlar el proceso posteriormente con kill o jobs.`,
    steps: [
      { id: 1, command: 'firefox &', description: 'Navegador en segundo plano', status: 'success' },
      { id: 2, command: 'echo "Firefox lanzado"', description: 'Se ejecuta inmediatamente', status: 'success' },
    ],
    fullCommand: 'firefox & echo "Firefox lanzado en background"',
    terminalOutput: `usuario@linux:~$ firefox & echo "Firefox lanzado"
[1] 4521
Firefox lanzado

# [1] = numero de trabajo
# 4521 = PID del proceso
# Puedes usar: kill 4521  para detenerlo`,
  },
  {
    id: 'combo',
    title: 'Combinacion — && + || (if-then-else)',
    operator: '&& ||',
    operatorName: 'If-then-else',
    description: 'La combinacion && y || crea un flujo condicional completo: accion si tiene exito, otra si falla.',
    longDescription: `Esta es la combinacion mas poderosa. Te permite ejecutar un comando de exito y otro de fallo en una sola linea. Es el equivalente a un if-then-else en programacion. Ideal para scripts de despliegue, backups y cualquier operacion que necesite feedback claro.`,
    steps: [
      { id: 1, command: 'cp archivo.txt backup/', description: 'Intenta copiar archivo', status: 'success' },
      { id: 2, command: 'echo "Backup exitoso"', description: 'Se ejecuta: comando de exito', status: 'success' },
      { id: 3, command: 'echo "Backup fallido"', description: 'NO se ejecuta (|| protegido)', status: 'pending' },
    ],
    fullCommand: 'cp archivo.txt backup/ && echo "Backup exitoso" || echo "Backup fallido"',
    terminalOutput: `usuario@linux:~$ cp archivo.txt backup/ && echo "Backup exitoso" || echo "Backup fallido"
Backup exitoso

# El || echo "fallido" NO se ejecuto porque && tuvo exito.
# Si cp hubiera fallado, se habria mostrado "Backup fallido".`,
  },
  {
    id: 'combo-fail',
    title: 'Combinacion con fallo — && + ||',
    operator: '&& ||',
    operatorName: 'If-then-else (fallo)',
    description: 'Cuando el primer comando falla, && se detiene y || activa el comando de recuperacion.',
    longDescription: `Este ejemplo muestra la combinacion en accion cuando algo sale mal. El comando de copia falla, && no permite que el echo de exito corra, y || activa el plan B. Es el patron que usan los sistemas profesionales para manejar errores con elegancia.`,
    steps: [
      { id: 1, command: 'cp archivo.txt /sin_permisos/', description: 'Fallo: sin permisos de escritura', status: 'fail' },
      { id: 2, command: 'echo "Backup exitoso"', description: 'NO se ejecuta (&& bloqueado)', status: 'pending' },
      { id: 3, command: 'echo "Backup fallido - revisar permisos"', description: 'Se ejecuta: plan B activado', status: 'success' },
    ],
    fullCommand: 'cp archivo.txt /sin_permisos/ && echo "OK" || echo "ERROR: revisar permisos"',
    terminalOutput: `usuario@linux:~$ cp archivo.txt /sin_permisos/ && echo "OK" || echo "ERROR: revisar permisos"
cp: cannot create regular file '/sin_permisos/': Permission denied
ERROR: revisar permisos

# && bloqueo el echo "OK", || activo el mensaje de error.`,
  },
  {
    id: 'pipeline',
    title: 'Pipeline complejo — Script de backup',
    operator: '&& || ;',
    operatorName: 'Pipeline completo',
    description: 'Combinacion avanzada para automatizar tareas reales: backup condicional con logging y notificacion.',
    longDescription: `Este es un ejemplo real de automatizacion. Un script de backup que: crea el directorio si no existe, ejecuta el backup, registra el exito o el fallo en un log, y envia una notificacion. Todos los operadores trabajan juntos para crear un flujo robusto y profesional.`,
    steps: [
      { id: 1, command: 'mkdir -p /backup/$(date +%Y%m%d)', description: 'Crea directorio de backup', status: 'success' },
      { id: 2, command: 'tar czf /backup/$(date +%Y%m%d)/home.tar.gz ~/Documents', description: 'Comprime documentos', status: 'success' },
      { id: 3, command: 'echo "$(date): Backup exitoso" >> /var/log/backup.log', description: 'Registra exito en log', status: 'success' },
      { id: 4, command: 'notify-send "Backup completado"', description: 'Notificacion de exito', status: 'success' },
    ],
    fullCommand: 'mkdir -p /backup/$(date +%Y%m%d) && tar czf /backup/$(date +%Y%m%d)/home.tar.gz ~/Documents && echo "$(date): Backup exitoso" >> /var/log/backup.log && notify-send "Backup OK" || echo "$(date): Backup fallido" >> /var/log/backup.log',
    terminalOutput: `usuario@linux:~$ mkdir -p /backup/20250622 && tar czf /backup/20250622/home.tar.gz ~/Documents && echo "$(date): Backup exitoso" >> /var/log/backup.log && notify-send "Backup OK" || echo "$(date): Backup fallido" >> /var/log/backup.log

# Todos los comandos && se ejecutaron exitosamente.
# El || nunca se activo.
# El backup esta en /backup/20250622/home.tar.gz`,
  },
];

export const safetyTips = [
  {
    title: 'Usa && para operaciones criticas',
    description: 'Cuando un comando depende de otro, siempre usa &&. Nunca combines comandos que dependen entre si con ;.',
    bad: 'mkdir proyecto; cd proyecto; rm *',
    good: 'mkdir proyecto && cd proyecto && rm *',
  },
  {
    title: 'Protege con || tus comandos destructivos',
    description: 'Antes de rm -rf o cualquier operacion destructiva, verifica que estas en el lugar correcto.',
    bad: 'cd /tmp/folder && rm -rf *',
    good: 'cd /tmp/folder && pwd || echo "ERROR: no se pudo cambiar de directorio"',
  },
  {
    title: 'No uses ; para comandos dependientes',
    description: 'El ; ejecuta todo sin importar el resultado. Es peligroso cuando un paso necesita que el anterior haya funcionado.',
    bad: 'make install ; systemctl restart servicio',
    good: 'make install && systemctl restart servicio',
  },
  {
    title: '&& tiene prioridad sobre ||',
    description: 'En una cadena cmd1 && cmd2 || cmd3, cmd3 se ejecuta si cmd1 o cmd2 fallan. El && se evalua primero.',
    bad: 'cmd1 && cmd2 || cmd3   # cmd3 corre si cmd2 falla',
    good: '(cmd1 && cmd2) || cmd3   # cmd3 solo si cmd1 falla',
  },
];
