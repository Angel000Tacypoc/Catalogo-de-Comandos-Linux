export interface WildcardExample {
  id: string;
  title: string;
  wildcard: string;
  description: string;
  pattern: string;
  matchingFiles: string[];
  nonMatchingFiles: string[];
  terminalCommand: string;
  terminalOutput: string;
  dangerLevel: 'safe' | 'caution' | 'danger';
}

export interface WildcardPracticeItem {
  fileName: string;
  matches: boolean;
}
