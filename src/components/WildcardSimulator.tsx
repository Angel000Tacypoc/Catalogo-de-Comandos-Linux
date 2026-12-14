import { useState, useMemo, useCallback } from 'react';
import { practiceFiles } from '@/data/wildcards';
import { Play, RotateCcw, FileCheck, FileX, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';

function matchWildcard(pattern: string, fileName: string): boolean {
  // Convert glob pattern to regex
  let regexStr = '^';
  let i = 0;
  const chars = pattern.split('');

  while (i < chars.length) {
    const c = chars[i];
    if (c === '*') {
      regexStr += '.*';
    } else if (c === '?') {
      regexStr += '.';
    } else if (c === '[') {
      // Find closing bracket
      const closeIdx = pattern.indexOf(']', i);
      if (closeIdx === -1) {
        regexStr += '\\[';
      } else {
        const content = pattern.slice(i + 1, closeIdx);
        if (content.startsWith('!')) {
          regexStr += `[^${content.slice(1)}]`;
        } else {
          regexStr += `[${content}]`;
        }
        i = closeIdx;
      }
    } else if (c === '{') {
      // Find closing brace
      const closeIdx = pattern.indexOf('}', i);
      if (closeIdx === -1) {
        regexStr += '\\{';
      } else {
        const content = pattern.slice(i + 1, closeIdx);
        const options = content.split(',').map((o) => o.trim());
        regexStr += `(${options.map((o) => o.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`;
        i = closeIdx;
      }
    } else if ('.+^${}()|/\\'.includes(c)) {
      regexStr += '\\' + c;
    } else {
      regexStr += c;
    }
    i++;
  }
  regexStr += '$';

  try {
    const regex = new RegExp(regexStr);
    return regex.test(fileName);
  } catch {
    return false;
  }
}

const suggestedPatterns = [
  '*.txt',
  'file?.txt',
  'file[123].txt',
  'img_??.*',
  '*.{md,log}',
  'file*.md',
  '*.sh',
  'data*',
  'img_0[12].*',
  '*.csv',
  '*data*',
  'file[!1]*',
];

export default function WildcardSimulator() {
  const [pattern, setPattern] = useState('*.txt');

  const matchedFiles = useMemo(() => {
    if (!pattern.trim()) return [];
    return practiceFiles.filter((file) => matchWildcard(pattern, file));
  }, [pattern]);

  const unmatchedFiles = useMemo(() => {
    if (!pattern.trim()) return practiceFiles;
    return practiceFiles.filter((file) => !matchWildcard(pattern, file));
  }, [pattern]);

  const handleSuggestion = useCallback((p: string) => {
    setPattern(p);
  }, []);

  return (
    <div className="rounded-2xl border border-primary/20 bg-black/50 overflow-hidden terminal-glow">
      {/* Header */}
      <div className="px-5 py-4 border-b border-primary/10 bg-[#0d1117]">
        <div className="flex items-center gap-3 mb-1">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
            <Sparkles className="h-4 w-4 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-foreground">Simulador Interactivo</h3>
            <p className="text-[11px] text-muted-foreground">
              Escribe un patrón de wildcard y observa qué archivos coinciden en tiempo real
            </p>
          </div>
        </div>
      </div>

      {/* Pattern Input */}
      <div className="px-5 py-4 border-b border-primary/10">
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm text-primary shrink-0">$ ls</span>
          <Input
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="Escribe un patrón, ej: *.txt"
            className="font-mono text-sm bg-black/50 border-primary/20 text-green-400 placeholder:text-muted-foreground/40 focus-visible:ring-primary/30 h-10"
          />
          <button
            onClick={() => setPattern('')}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border/40 text-muted-foreground hover:text-primary hover:border-primary/30 transition-all"
            title="Limpiar"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Suggested Patterns */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {suggestedPatterns.map((p) => (
            <button
              key={p}
              onClick={() => handleSuggestion(p)}
              className={`text-[10px] font-mono px-2.5 py-1 rounded-md border transition-all ${
                pattern === p
                  ? 'bg-primary/20 border-primary/40 text-primary'
                  : 'bg-secondary/40 border-border/30 text-muted-foreground hover:text-foreground hover:border-border/50'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Files Display */}
      <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-primary/10">
        {/* Matching Files */}
        <div className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <FileCheck className="h-3.5 w-3.5 text-green-400" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-green-400">
              Coinciden ({matchedFiles.length})
            </span>
          </div>
          <div className="space-y-1 max-h-[280px] overflow-y-auto scrollbar-thin pr-1">
            {matchedFiles.length > 0 ? (
              matchedFiles.map((file) => (
                <div
                  key={file}
                  className="flex items-center gap-2 text-xs font-mono text-green-400 bg-green-400/5 border border-green-400/20 rounded-lg px-3 py-2"
                >
                  <Play className="h-3 w-3 shrink-0" />
                  {file}
                </div>
              ))
            ) : (
              <div className="text-xs text-muted-foreground text-center py-6 italic">
                Ningún archivo coincide con este patrón
              </div>
            )}
          </div>
        </div>

        {/* Non-matching Files */}
        <div className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <FileX className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              No coinciden ({unmatchedFiles.length})
            </span>
          </div>
          <div className="space-y-1 max-h-[280px] overflow-y-auto scrollbar-thin pr-1">
            {unmatchedFiles.map((file) => (
              <div
                key={file}
                className="flex items-center gap-2 text-xs font-mono text-muted-foreground/50 bg-secondary/10 border border-border/20 rounded-lg px-3 py-2"
              >
                <FileX className="h-3 w-3 shrink-0" />
                {file}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
