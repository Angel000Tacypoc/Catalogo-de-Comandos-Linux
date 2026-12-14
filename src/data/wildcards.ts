import type { WildcardExample } from '@/types/wildcards';

// Lista de archivos de ejemplo para el entorno de práctica
export const practiceFiles = [
  'file1.txt',
  'file2.txt',
  'file3.txt',
  'fileA.txt',
  'fileB.md',
  'fileC.md',
  'data.log',
  'data_backup.log',
  'report.csv',
  'sales.csv',
  'script.sh',
  'backup.sh',
  'main.py',
  'utils.py',
  'README.md',
  'NOTES.txt',
  'img_01.jpg',
  'img_02.jpg',
  'img_03.png',
  'archive.tar.gz',
  'config.json',
  'package-lock.json',
];

export const wildcardExamples: WildcardExample[] = [
  {
    id: 'asterisk',
    title: 'Asterisco *',
    wildcard: '*',
    description:
      'El asterisco es el wildcard más potente. Representa CERO o MÁS caracteres de cualquier tipo. Es el comodín que más vas a usar en el día a día.',
    pattern: '*.txt',
    matchingFiles: ['file1.txt', 'file2.txt', 'file3.txt', 'fileA.txt', 'NOTES.txt'],
    nonMatchingFiles: ['fileB.md', 'data.log', 'script.sh', 'main.py'],
    terminalCommand: 'ls -la *.txt',
    terminalOutput: `-rw-r--r-- 1 user user  220 jun 15 10:30 file1.txt
-rw-r--r-- 1 user user  415 jun 15 10:30 file2.txt
-rw-r--r-- 1 user user  128 jun 15 10:30 file3.txt
-rw-r--r-- 1 user user  892 jun 15 10:30 fileA.txt
-rw-r--r-- 1 user user   64 jun 15 10:30 NOTES.txt`,
    dangerLevel: 'safe',
  },
  {
    id: 'asterisk-prefix',
    title: 'Asterisco al inicio',
    wildcard: '*',
    description:
      'Cuando el asterisco va al inicio del patrón, busca todo lo que TERMINE con una extensión o sufijo específico.',
    pattern: '*.log',
    matchingFiles: ['data.log', 'data_backup.log'],
    nonMatchingFiles: ['file1.txt', 'script.sh', 'report.csv'],
    terminalCommand: 'ls -la *.log',
    terminalOutput: `-rw-r--r-- 1 user user  12K jun 15 11:00 data.log
-rw-r--r-- 1 user user  45K jun 15 11:05 data_backup.log`,
    dangerLevel: 'safe',
  },
  {
    id: 'asterisk-suffix',
    title: 'Asterisco al final',
    wildcard: '*',
    description:
      'Cuando el asterisco va al final, busca todo lo que EMPIECE con un prefijo específico. file* encuentra cualquier archivo que comience con "file".',
    pattern: 'file*',
    matchingFiles: ['file1.txt', 'file2.txt', 'file3.txt', 'fileA.txt', 'fileB.md', 'fileC.md'],
    nonMatchingFiles: ['data.log', 'script.sh', 'README.md'],
    terminalCommand: 'ls -la file*',
    terminalOutput: `-rw-r--r-- 1 user user  220 jun 15 10:30 file1.txt
-rw-r--r-- 1 user user  415 jun 15 10:30 file2.txt
-rw-r--r-- 1 user user  128 jun 15 10:30 file3.txt
-rw-r--r-- 1 user user  892 jun 15 10:30 fileA.txt
-rw-r--r-- 1 user user  1.2K jun 15 10:30 fileB.md
-rw-r--r-- 1 user user  340 jun 15 10:30 fileC.md`,
    dangerLevel: 'safe',
  },
  {
    id: 'asterisk-both',
    title: 'Asterisco en ambos lados',
    wildcard: '*',
    description:
      'Puedes usar asteriscos a ambos lados de un patrón para buscar archivos que CONTENGAN cierto texto en cualquier parte del nombre.',
    pattern: '*data*',
    matchingFiles: ['data.log', 'data_backup.log', 'report.csv'],
    nonMatchingFiles: ['file1.txt', 'script.sh', 'main.py'],
    terminalCommand: 'ls -la *data*',
    terminalOutput: `-rw-r--r-- 1 user user  12K jun 15 11:00 data.log
-rw-r--r-- 1 user user  45K jun 15 11:05 data_backup.log`,
    dangerLevel: 'safe',
  },
  {
    id: 'question',
    title: 'Signo de interrogación ?',
    wildcard: '?',
    description:
      'El signo ? representa EXACTAMENTE UN carácter. Es ideal cuando los nombres son casi iguales y solo varía una letra o número.',
    pattern: 'file?.txt',
    matchingFiles: ['file1.txt', 'file2.txt', 'file3.txt', 'fileA.txt'],
    nonMatchingFiles: ['fileB.md', 'fileC.md', 'data.log'],
    terminalCommand: 'ls -la file?.txt',
    terminalOutput: `-rw-r--r-- 1 user user  220 jun 15 10:30 file1.txt
-rw-r--r-- 1 user user  415 jun 15 10:30 file2.txt
-rw-r--r-- 1 user user  128 jun 15 10:30 file3.txt
-rw-r--r-- 1 user user  892 jun 15 10:30 fileA.txt`,
    dangerLevel: 'safe',
  },
  {
    id: 'question-double',
    title: 'Múltiples signos ?',
    wildcard: '??',
    description:
      'Puedes encadenar varios ? para indicar exactamente N caracteres. ?? significa exactamente dos caracteres.',
    pattern: 'img_??.*',
    matchingFiles: ['img_01.jpg', 'img_02.jpg', 'img_03.png'],
    nonMatchingFiles: ['file1.txt', 'data.log', 'README.md'],
    terminalCommand: 'ls -la img_??.*',
    terminalOutput: `-rw-r--r-- 1 user user  245K jun 15 09:15 img_01.jpg
-rw-r--r-- 1 user user  198K jun 15 09:15 img_02.jpg
-rw-r--r-- 1 user user  312K jun 15 09:20 img_03.png`,
    dangerLevel: 'safe',
  },
  {
    id: 'brackets-chars',
    title: 'Corchetes [ ] - Caracteres específicos',
    wildcard: '[abc]',
    description:
      'Los corchetes permites especificar un conjunto de caracteres posibles en UNA posición. [123] coincide con 1, 2 o 3. Distingue mayúsculas de minúsculas.',
    pattern: 'file[123].txt',
    matchingFiles: ['file1.txt', 'file2.txt', 'file3.txt'],
    nonMatchingFiles: ['fileA.txt', 'fileB.md', 'data.log'],
    terminalCommand: 'ls -la file[123].txt',
    terminalOutput: `-rw-r--r-- 1 user user  220 jun 15 10:30 file1.txt
-rw-r--r-- 1 user user  415 jun 15 10:30 file2.txt
-rw-r--r-- 1 user user  128 jun 15 10:30 file3.txt`,
    dangerLevel: 'safe',
  },
  {
    id: 'brackets-range',
    title: 'Corchetes [ ] - Rangos',
    wildcard: '[a-z]',
    description:
      'Dentro de corchetes puedes definir rangos como [a-z] para letras minúsculas, [A-Z] para mayúsculas, o [0-9] para dígitos.',
    pattern: 'file[A-C].md',
    matchingFiles: ['fileB.md', 'fileC.md'],
    nonMatchingFiles: ['file1.txt', 'fileA.txt', 'README.md'],
    terminalCommand: 'ls -la file[A-C].md',
    terminalOutput: `-rw-r--r-- 1 user user  1.2K jun 15 10:30 fileB.md
-rw-r--r-- 1 user user  340 jun 15 10:30 fileC.md`,
    dangerLevel: 'safe',
  },
  {
    id: 'brackets-negation',
    title: 'Corchetes [ ] - Negación',
    wildcard: '[!abc]',
    description:
      'Con el signo ! al inicio de los corchetes, NEGAS el conjunto. [!.txt] excluye la extensión .txt. Es útil para "todo excepto...".',
    pattern: '*[!t].txt',
    matchingFiles: [],
    nonMatchingFiles: ['file1.txt', 'file2.txt', 'fileA.txt'],
    terminalCommand: 'ls -la file[!12].txt',
    terminalOutput: `-rw-r--r-- 1 user user  128 jun 15 10:30 file3.txt
-rw-r--r-- 1 user user  892 jun 15 10:30 fileA.txt`,
    dangerLevel: 'safe',
  },
  {
    id: 'braces-extensions',
    title: 'Llaves { } - Múltiples extensiones',
    wildcard: '{a,b}',
    description:
      'Las llaves permiten listar opciones COMPLETAS separadas por comas. A diferencia de los corchetes que operan a nivel de carácter, las llaves operan a nivel de cadena.',
    pattern: '*.{md,log}',
    matchingFiles: ['fileB.md', 'fileC.md', 'README.md', 'data.log', 'data_backup.log'],
    nonMatchingFiles: ['file1.txt', 'script.sh', 'main.py'],
    terminalCommand: 'ls -la *.{md,log}',
    terminalOutput: `-rw-r--r-- 1 user user  1.2K jun 15 10:30 fileB.md
-rw-r--r-- 1 user user  340 jun 15 10:30 fileC.md
-rw-r--r-- 1 user user  1.8K jun 15 10:30 README.md
-rw-r--r-- 1 user user  12K jun 15 11:00 data.log
-rw-r--r-- 1 user user  45K jun 15 11:05 data_backup.log`,
    dangerLevel: 'safe',
  },
  {
    id: 'braces-prefixes',
    title: 'Llaves { } - Prefijos alternativos',
    wildcard: '{a,b}',
    description:
      'También puedes usar llaves para alternar prefijos. {data,report}.* encuentra archivos que empiecen con data o report.',
    pattern: '{data,report}.*',
    matchingFiles: ['data.log', 'data_backup.log', 'report.csv'],
    nonMatchingFiles: ['file1.txt', 'script.sh', 'sales.csv'],
    terminalCommand: 'ls -la {data,report}.*',
    terminalOutput: `-rw-r--r-- 1 user user  12K jun 15 11:00 data.log
-rw-r--r-- 1 user user  45K jun 15 11:05 data_backup.log
-rw-r--r-- 1 user user  3.4K jun 15 12:00 report.csv`,
    dangerLevel: 'safe',
  },
  {
    id: 'rm-caution',
    title: 'rm con wildcards - Precaución',
    wildcard: '*',
    description:
      'USALO CON EXTREMO CUIDADO. Antes de ejecutar rm con un wildcard, SIEMPRE verifica primero con ls qué archivos va a afectar. Un rm *.txt en la carpeta equivocada puede ser catastrófico.',
    pattern: 'rm *.txt',
    matchingFiles: ['file1.txt', 'file2.txt', 'file3.txt', 'fileA.txt', 'NOTES.txt'],
    nonMatchingFiles: ['fileB.md', 'data.log', 'script.sh'],
    terminalCommand: '# Paso 1: Verificar con ls\nls *.txt\n\n# Paso 2: Si todo está bien, recién entonces:\nrm *.txt',
    terminalOutput: `usuario@linux:~/test$ ls *.txt
file1.txt  file2.txt  file3.txt  fileA.txt  NOTES.txt

usuario@linux:~/test$ rm *.txt

# Archivos eliminados. No hay papelera de reciclaje.`,
    dangerLevel: 'danger',
  },
  {
    id: 'mv-cp',
    title: 'cp y mv con wildcards',
    wildcard: '*',
    description:
      'Mover o copiar archivos en masa es una de las utilidades más productivas de los wildcards. Puedes respaldar o reorganizar decenas de archivos en un solo comando.',
    pattern: 'cp *.sh backup/',
    matchingFiles: ['script.sh', 'backup.sh'],
    nonMatchingFiles: ['file1.txt', 'main.py', 'README.md'],
    terminalCommand: 'mkdir -p backup && cp *.sh backup/ && ls -la backup/',
    terminalOutput: `drwxr-xr-x 2 user user 4.0K jun 15 13:00 .
drwxr-xr-x 5 user user 4.0K jun 15 12:55 ..
-rwxr-xr-x 1 user user  512 jun 15 13:00 backup.sh
-rwxr-xr-x 1 user user 1.2K jun 15 13:00 script.sh`,
    dangerLevel: 'caution',
  },
];

export const quickReference = [
  { symbol: '*', name: 'Asterisco', meaning: 'Cero o más caracteres', example: '*.txt', result: 'Todos los .txt' },
  { symbol: '?', name: 'Interrogación', meaning: 'Exactamente un carácter', example: 'file?.txt', result: 'file1.txt, fileA.txt' },
  { symbol: '[ ]', name: 'Corchetes', meaning: 'Un carácter del grupo', example: 'file[12].txt', result: 'file1.txt, file2.txt' },
  { symbol: '[! ]', name: 'Negación', meaning: 'Un carácter fuera del grupo', example: 'file[!1].txt', result: 'file2.txt, fileA.txt' },
  { symbol: '{ }', name: 'Llaves', meaning: 'Expansión de cadenas', example: '*.{txt,md}', result: 'Todos los .txt y .md' },
];

export const safetyRules = [
  {
    title: 'Verifica antes de actuar',
    description: 'Ejecuta siempre ls con tu patrón antes de usar rm, cp o mv. Si ls muestra archivos que no querías tocar, ajusta el patrón.',
    command: 'ls *.txt    # Verificar primero\nrm *.txt     # Actuar después',
  },
  {
    title: 'Confirma tu ubicación',
    description: 'Un wildcard ejecutado en el directorio equivocado puede tener consecuencias desastrosas. Usa pwd para confirmar dónde estás.',
    command: 'pwd          # ¿Dónde estoy?\nls *.log     # ¿Qué afectaría?',
  },
  {
    title: 'Sé específico, no genérico',
    description: 'Cuanto más específico sea tu patrón, menor el riesgo. file*.txt es más seguro que *.txt en una carpeta desconocida.',
    command: 'ls file*.txt   # Más seguro\nls *.txt       # Más riesgoso',
  },
  {
    title: 'rm -i para modo interactivo',
    description: 'El flag -i fuerza a rm a pedir confirmación antes de eliminar cada archivo. Es una red de seguridad útil cuando usas wildcards.',
    command: 'rm -i *.txt\n# rm: remove regular file \'file1.txt\'? y',
  },
];
