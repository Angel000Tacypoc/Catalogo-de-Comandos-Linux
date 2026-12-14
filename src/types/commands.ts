export interface CommandFlag {
  flag: string;
  description: string;
}

export interface TerminalExample {
  command: string;
  output: string;
}

export interface LinuxCommand {
  id: string;
  name: string;
  shortDescription: string;
  category: string;
  detailedDescription: string;
  flags: CommandFlag[];
  terminalExample: TerminalExample;
}

export type Category = 'Archivos/Directorios' | 'Permisos/Sistema' | 'Procesamiento de texto' | 'Red' | 'Procesos';
