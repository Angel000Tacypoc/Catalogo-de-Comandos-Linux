import type { LinuxCommand } from '@/types/commands';

export const linuxCommands: LinuxCommand[] = [
  {
    id: 'ls',
    name: 'ls',
    shortDescription: 'Lista el contenido de un directorio',
    category: 'Archivos/Directorios',
    detailedDescription: `El comando ls (list) es uno de los comandos fundamentales en Linux. Muestra información sobre archivos y directorios, incluyendo permisos, propietario, tamaño y fecha de modificación. Sin argumentos, lista el contenido del directorio actual. Puede combinarse con múltiples opciones para personalizar la salida y mostrar archivos ocultos, tamaños legibles, ordenar resultados, etc.`,
    flags: [
      { flag: '-l', description: 'Formato de listado largo: permisos, enlaces, propietario, grupo, tamaño, fecha y nombre' },
      { flag: '-a', description: 'Muestra todos los archivos incluidos los ocultos (que comienzan con punto)' },
      { flag: '-h', description: 'Muestra tamaños en formato legible (KB, MB, GB) combinado con -l' },
      { flag: '-R', description: 'Lista subdirectorios recursivamente' },
      { flag: '-t', description: 'Ordena por fecha de modificación (más reciente primero)' },
      { flag: '-S', description: 'Ordena por tamaño de archivo (mayor primero)' },
    ],
    terminalExample: {
      command: 'ls -lah ~/documentos',
      output: `total 128K
drwxr-xr-x  5 usuario usuario 4.0K jun 15 10:30 .
drwxr-xr-x 18 usuario usuario 4.0K jun 14 09:15 ..
-rw-r--r--  1 usuario usuario 2.3K jun 12 16:45 notas.txt
-rw-r--r--  1 usuario usuario  12K jun 13 11:20 reporte.pdf
drwxr-xr-x  2 usuario usuario 4.0K jun 15 08:00 proyectos
drwxr-xr-x  3 usuario usuario 4.0K jun 10 14:30 backups
-rwxr-xr-x  1 usuario usuario 4.5K jun 14 20:15 script.sh`,
    },
  },
  {
    id: 'mkdir',
    name: 'mkdir',
    shortDescription: 'Crea directorios nuevos',
    category: 'Archivos/Directorios',
    detailedDescription: `El comando mkdir (make directory) crea uno o más directorios en la ubicación especificada. Si no se proporciona una ruta, el directorio se crea en el directorio de trabajo actual. Es fundamental para organizar la estructura de archivos en el sistema. Con la opción -p puede crear directorios padre intermedios que no existan.`,
    flags: [
      { flag: '-p', description: 'Crea directorios padre si no existen (mkdir -p /a/b/c)' },
      { flag: '-v', description: 'Modo verbose: muestra un mensaje por cada directorio creado' },
      { flag: '-m', description: 'Establece permisos específicos al crear el directorio (octal)' },
    ],
    terminalExample: {
      command: 'mkdir -pv proyectos/web/app',
      output: `mkdir: se ha creado el directorio 'proyectos'
mkdir: se ha creado el directorio 'proyectos/web'
mkdir: se ha creado el directorio 'proyectos/web/app'`,
    },
  },
  {
    id: 'rm',
    name: 'rm',
    shortDescription: 'Elimina archivos o directorios',
    category: 'Archivos/Directorios',
    detailedDescription: `El comando rm (remove) elimina archivos y directorios del sistema. Es un comando potencialmente peligroso ya que las eliminaciones son permanentes (no van a la papelera). Para directorios se requiere la opción -r (recursivo). Se recomienda usar -i para confirmaciones interactivas, especialmente con wildcards.`,
    flags: [
      { flag: '-r', description: 'Elimina directorios y su contenido de forma recursiva' },
      { flag: '-f', description: 'Fuerza la eliminación sin confirmaciones (ignora errores si no existe)' },
      { flag: '-i', description: 'Pide confirmación antes de eliminar cada archivo' },
      { flag: '-v', description: 'Muestra los archivos que se van eliminando' },
      { flag: '-d', description: 'Elimina directorios vacíos' },
    ],
    terminalExample: {
      command: 'rm -ri temporales/',
      output: `rm: ¿descender al directorio 'temporales/'? s
rm: ¿eliminar el archivo regular 'temporales/log.txt'? s
rm: ¿eliminar el archivo regular 'temporales/cache.tmp'? s
rm: ¿eliminar el directorio 'temporales/'? s`,
    },
  },
  {
    id: 'chmod',
    name: 'chmod',
    shortDescription: 'Cambia permisos de archivos y directorios',
    category: 'Permisos/Sistema',
    detailedDescription: `El comando chmod (change mode) modifica los permisos de acceso de archivos y directorios en sistemas Unix/Linux. Los permisos controlan quién puede leer (r), escribir (w) o ejecutar (x) un archivo. Se pueden especificar en notación octal (ej: 755) o simbólica (ej: u+x). Es esencial para la seguridad del sistema y el control de acceso.`,
    flags: [
      { flag: '-R', description: 'Aplica cambios recursivamente a directorios y su contenido' },
      { flag: '-v', description: 'Modo verbose: muestra los permisos modificados' },
      { flag: '-c', description: 'Solo reporta cambios cuando se realizan (similar a verbose pero solo cambios)' },
    ],
    terminalExample: {
      command: 'chmod -R 755 scripts/ && ls -la scripts/',
      output: `total 24
drwxr-xr-x  2 usuario usuario 4096 jun 16 09:00 .
drwxr-xr-x  5 usuario usuario 4096 jun 16 08:30 ..
-rwxr-xr-x  1 usuario usuario  856 jun 15 14:20 backup.sh
-rwxr-xr-x  1 usuario usuario 2.3K jun 16 08:45 deploy.sh
-rwxr-xr-x  1 usuario usuario  512 jun 14 11:10 monitor.sh`,
    },
  },
  {
    id: 'grep',
    name: 'grep',
    shortDescription: 'Busca patrones de texto en archivos',
    category: 'Procesamiento de texto',
    detailedDescription: `El comando grep (global regular expression print) busca líneas que coincidan con un patrón en archivos o entrada estándar. Es una de las herramientas más poderosas para el procesamiento de texto en Linux, soportando expresiones regulares. Se usa extensivamente en scripting, análisis de logs y filtrado de datos.`,
    flags: [
      { flag: '-i', description: 'Ignora mayúsculas/minúsculas en la búsqueda (insensible a caso)' },
      { flag: '-r', description: 'Búsqueda recursiva en directorios' },
      { flag: '-n', description: 'Muestra el número de línea junto a cada coincidencia' },
      { flag: '-v', description: 'Invierte la búsqueda: muestra líneas que NO coinciden' },
      { flag: '-c', description: 'Cuenta el número de coincidencias por archivo' },
      { flag: '--color', description: 'Resalta las coincidencias con color en la terminal' },
    ],
    terminalExample: {
      command: 'grep -rn "error" /var/log/syslog',
      output: `1245:Jun 16 08:32:15 servidor kernel: [error] timeout en dispositivo sda1
1389:Jun 16 09:15:22 servidor nginx: [error] 404 not found: /api/v2/users
1456:Jun 16 09:45:10 servidor app: [error] conexión a base de datos fallida
1523:Jun 16 10:12:33 servidor cron: [error] tarea de backup interrumpida`,
    },
  },
  {
    id: 'cat',
    name: 'cat',
    shortDescription: 'Muestra y concatena contenido de archivos',
    category: 'Procesamiento de texto',
    detailedDescription: `El comando cat (concatenate) tiene múltiples funciones: muestra el contenido de archivos, concatena varios archivos en uno solo, y crea archivos nuevos. Es útil para visualizar archivos pequeños, combinar archivos o redirigir contenido. Para archivos grandes se recomienda usar less o more en su lugar.`,
    flags: [
      { flag: '-n', description: 'Numera todas las líneas de salida' },
      { flag: '-b', description: 'Numera solo las líneas no vacías' },
      { flag: '-s', description: 'Suprime líneas vacías repetidas (reduce múltiples en una)' },
      { flag: '-E', description: 'Muestra $ al final de cada línea (útil para ver espacios)' },
      { flag: '-T', description: 'Muestra tabulaciones como ^I' },
    ],
    terminalExample: {
      command: 'cat -n /etc/hostname',
      output: `     1	servidor-principal
     2	
     3	# Configurado el 15 de junio`,
    },
  },
  {
    id: 'ps',
    name: 'ps',
    shortDescription: 'Muestra procesos en ejecución',
    category: 'Procesos',
    detailedDescription: `El comando ps (process status) muestra información sobre los procesos activos en el sistema. Sin opciones, muestra los procesos asociados a la terminal actual. Es fundamental para monitorear el sistema, diagnosticar problemas de rendimiento y gestionar procesos. Se combina frecuentemente con grep para filtrar resultados.`,
    flags: [
      { flag: '-e', description: 'Muestra todos los procesos del sistema' },
      { flag: '-f', description: 'Formato completo con UID, PPID, C, STIME, etc.' },
      { flag: '-u', description: 'Muestra procesos de un usuario específico (ps -u usuario)' },
      { flag: '-aux', description: 'Combinación común: todos los procesos de todos los usuarios en formato BSD' },
      { flag: '--sort', description: 'Ordena la salida por columna (ej: --sort=-%mem)' },
    ],
    terminalExample: {
      command: 'ps aux --sort=-%mem | head -6',
      output: `USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
root      1847  3.2 12.4 2.3G  245M ?        Ssl  08:15   2:34 mysqld
usuario   2156  5.1  8.7 1.8G  172M ?        Sl   08:22   4:12 node app.js
usuario   1987  0.8  4.2  890M   83M ?        Sl   08:18   0:45 code --extensions-dir
root      1456  0.2  3.1  512M   61M ?        Ss   08:10   0:12 nginx: master`,
    },
  },
  {
    id: 'curl',
    name: 'curl',
    shortDescription: 'Transfiere datos desde/hacia servidores',
    category: 'Red',
    detailedDescription: `El comando curl (client URL) es una herramienta poderosa para transferir datos con URLs. Soporta múltiples protocolos (HTTP, HTTPS, FTP, SFTP, etc.) y es ampliamente usada para pruebas de APIs, descargas de archivos y automatización de tareas web. Permite enviar headers personalizados, datos POST, autenticación y mucho más.`,
    flags: [
      { flag: '-X', description: 'Especifica el método HTTP (GET, POST, PUT, DELETE, etc.)' },
      { flag: '-H', description: 'Añade headers personalizados a la petición' },
      { flag: '-d', description: 'Envía datos en el cuerpo de la petición (POST/PUT)' },
      { flag: '-o', description: 'Guarda la respuesta en un archivo (curl -o archivo.zip URL)' },
      { flag: '-I', description: 'Solo muestra los headers de respuesta (HEAD request)' },
      { flag: '-s', description: 'Modo silencioso: ocurre progreso y mensajes de error' },
    ],
    terminalExample: {
      command: "curl -s https://api.github.com/users/octocat | grep -E '\"login\"|\"public_repos\"'",
      output: `  "login": "octocat",\n  "public_repos": 8,`,
    },
  },
];

export const categories = [...new Set(linuxCommands.map((cmd) => cmd.category))];
