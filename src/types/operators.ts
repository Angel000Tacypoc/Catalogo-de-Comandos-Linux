export interface CommandStep {
  id: number;
  command: string;
  description: string;
  status: 'success' | 'fail' | 'pending';
}

export interface OperatorExample {
  id: string;
  title: string;
  operator: string;
  operatorName: string;
  description: string;
  longDescription: string;
  steps: CommandStep[];
  fullCommand: string;
  terminalOutput: string;
}

export interface OperatorDefinition {
  symbol: string;
  name: string;
  meaning: string;
  behavior: string;
  example: string;
}
