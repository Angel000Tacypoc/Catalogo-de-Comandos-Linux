import { Link } from 'react-router';
import { useState } from 'react';
import { wildcardExamples, quickReference, safetyRules, practiceFiles } from '@/data/wildcards';
import WildcardSimulator from '@/components/WildcardSimulator';
import Terminal from '@/components/Terminal';
import {
  Sparkles,
  ShieldAlert,
  Shield,
  AlertTriangle,
  Skull,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Zap,
  FileCode,
  TerminalIcon,
  GitBranch,
} from 'lucide-react';

export default function WildcardsPage() {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set(['asterisk']));
  const [activeSection, setActiveSection] = useState<'examples' | 'simulator' | 'safety'>('simulator');

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const dangerIcons = {
    safe: <Shield className="h-4 w-4 text-green-400" />,
    caution: <AlertTriangle className="h-4 w-4 text-amber-400" />,
    danger: <Skull className="h-4 w-4 text-red-400" />,
  };

  const dangerLabels = {
    safe: 'Seguro',
    caution: 'Precaución',
    danger: 'Peligro',
  };

  const dangerBorderColors = {
    safe: 'border-green-400/20 hover:border-green-400/40',
    caution: 'border-amber-400/20 hover:border-amber-400/40',
    danger: 'border-red-400/20 hover:border-red-400/40',
  };

  const dangerBgColors = {
    safe: 'bg-green-400/5',
    caution: 'bg-amber-400/5',
    danger: 'bg-red-400/5',
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-3 shrink-0">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                <TerminalIcon className="h-5 w-5 text-primary" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold tracking-tight text-foreground">
                  Linux<span className="text-primary">Cmd</span>
                </h1>
              </div>
            </Link>

            {/* Section Nav */}
            <div className="flex items-center gap-1 bg-secondary/30 rounded-xl p-1 border border-border/30">
              <Link
                to="/"
                className="text-xs font-medium px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
              >
                Comandos
              </Link>
              <span className="text-xs font-medium px-3 py-2 rounded-lg bg-primary/15 text-primary cursor-default">
                Wildcards
              </span>
              <Link
                to="/operators"
                className="text-xs font-medium px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="flex items-center gap-1.5">
                  <GitBranch className="h-3 w-3" />
                  Operadores
                </span>
              </Link>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-2 text-xs text-muted-foreground bg-secondary/50 px-3 py-1.5 rounded-lg border border-border/30">
                <Sparkles className="h-3 w-3 text-primary" />
                <span className="font-mono text-primary font-semibold">{practiceFiles.length}</span>
                <span>archivos de prueba</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero */}
        <section className="mb-10">
          <div className="relative overflow-hidden rounded-2xl border border-primary/10 bg-gradient-to-br from-secondary/20 via-secondary/10 to-transparent p-6 sm:p-8">
            <div className="absolute inset-0 opacity-[0.03]">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)`,
                  backgroundSize: '24px 24px',
                }}
              />
            </div>

            <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                    File Globbing
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Wildcards en <span className="text-primary">Linux</span>
                </h2>
                <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
                  Los wildcards (o comodines) son caracteres especiales que actúan como patrones para
                  seleccionar grupos de archivos. En lugar de escribir cada nombre, describes la
                  forma que buscas y la terminal encuentra las coincidencias.
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="flex flex-col items-center gap-1 bg-background/50 rounded-xl px-4 py-3 border border-border/40">
                  <Zap className="h-5 w-5 text-primary" />
                  <span className="text-lg font-bold font-mono">5</span>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Simbolos
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1 bg-background/50 rounded-xl px-4 py-3 border border-border/40">
                  <FileCode className="h-5 w-5 text-primary" />
                  <span className="text-lg font-bold font-mono">{wildcardExamples.length}</span>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Ejemplos
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Reference Table */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-bold uppercase tracking-wider">Referencia Rapida</h3>
          </div>
          <div className="rounded-xl border border-border/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-secondary/50 border-b border-border/50">
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider w-20">
                      Simbolo
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider w-32">
                      Nombre
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Significado
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider w-32">
                      Ejemplo
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Resultado
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {quickReference.map((item, index) => (
                    <tr
                      key={item.symbol}
                      className="hover:bg-secondary/20 transition-colors"
                      style={{
                        animation: `fadeInUp 0.3s ease-out forwards`,
                        animationDelay: `${index * 0.06}s`,
                        opacity: 0,
                      }}
                    >
                      <td className="px-4 py-3">
                        <code className="font-mono text-sm font-bold text-primary bg-primary/10 px-2 py-1 rounded-md">
                          {item.symbol}
                        </code>
                      </td>
                      <td className="px-4 py-3 text-foreground font-medium">{item.name}</td>
                      <td className="px-4 py-3 text-muted-foreground">{item.meaning}</td>
                      <td className="px-4 py-3">
                        <code className="font-mono text-xs bg-secondary px-2 py-1 rounded text-muted-foreground">
                          {item.example}
                        </code>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground text-xs">{item.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Section Tabs */}
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => setActiveSection('simulator')}
            className={`text-xs font-medium px-4 py-2 rounded-xl border transition-all ${
              activeSection === 'simulator'
                ? 'bg-primary/15 border-primary/30 text-primary'
                : 'bg-secondary/30 border-border/30 text-muted-foreground hover:text-foreground'
            }`}
          >
            <span className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5" />
              Simulador Interactivo
            </span>
          </button>
          <button
            onClick={() => setActiveSection('examples')}
            className={`text-xs font-medium px-4 py-2 rounded-xl border transition-all ${
              activeSection === 'examples'
                ? 'bg-primary/15 border-primary/30 text-primary'
                : 'bg-secondary/30 border-border/30 text-muted-foreground hover:text-foreground'
            }`}
          >
            <span className="flex items-center gap-2">
              <FileCode className="h-3.5 w-3.5" />
              Ejemplos Detallados
            </span>
          </button>
          <button
            onClick={() => setActiveSection('safety')}
            className={`text-xs font-medium px-4 py-2 rounded-xl border transition-all ${
              activeSection === 'safety'
                ? 'bg-primary/15 border-primary/30 text-primary'
                : 'bg-secondary/30 border-border/30 text-muted-foreground hover:text-foreground'
            }`}
          >
            <span className="flex items-center gap-2">
              <ShieldAlert className="h-3.5 w-3.5" />
              Reglas de Seguridad
            </span>
          </button>
        </div>

        {/* Simulator Section */}
        {activeSection === 'simulator' && (
          <section className="mb-8">
            <WildcardSimulator />
          </section>
        )}

        {/* Examples Section */}
        {activeSection === 'examples' && (
          <section className="space-y-4 mb-8">
            {wildcardExamples.map((example) => {
              const isExpanded = expandedIds.has(example.id);
              return (
                <div
                  key={example.id}
                  className={`rounded-xl border transition-all overflow-hidden ${dangerBorderColors[example.dangerLevel]} ${dangerBgColors[example.dangerLevel]}`}
                >
                  {/* Card Header */}
                  <button
                    onClick={() => toggleExpand(example.id)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5 text-xs">
                        {dangerIcons[example.dangerLevel]}
                        <span
                          className={`font-semibold ${
                            example.dangerLevel === 'safe'
                              ? 'text-green-400'
                              : example.dangerLevel === 'caution'
                              ? 'text-amber-400'
                              : 'text-red-400'
                          }`}
                        >
                          {dangerLabels[example.dangerLevel]}
                        </span>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-foreground">{example.title}</h4>
                        <code className="text-xs font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">
                          {example.pattern}
                        </code>
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4 text-muted-foreground shrink-0" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
                    )}
                  </button>

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div className="px-5 pb-5 space-y-5 border-t border-border/20">
                      <p className="text-sm text-muted-foreground leading-relaxed pt-4">
                        {example.description}
                      </p>

                      {/* Matching / Non-matching Files */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-green-400 mb-2 block">
                            Coinciden
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {example.matchingFiles.map((f) => (
                              <code
                                key={f}
                                className="text-[10px] font-mono bg-green-400/10 text-green-400 border border-green-400/20 px-2 py-1 rounded-md"
                              >
                                {f}
                              </code>
                            ))}
                            {example.matchingFiles.length === 0 && (
                              <span className="text-xs text-muted-foreground italic">
                                Ninguno (patron de exclusion)
                              </span>
                            )}
                          </div>
                        </div>
                        <div>
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">
                            No coinciden
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {example.nonMatchingFiles.map((f) => (
                              <code
                                key={f}
                                className="text-[10px] font-mono bg-secondary/30 text-muted-foreground border border-border/20 px-2 py-1 rounded-md"
                              >
                                {f}
                              </code>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Terminal */}
                      <Terminal
                        command={example.terminalCommand}
                        output={example.terminalOutput}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        )}

        {/* Safety Section */}
        {activeSection === 'safety' && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            {safetyRules.map((rule, index) => (
              <div
                key={rule.title}
                className="rounded-xl border border-border/50 bg-secondary/10 p-5 hover:border-primary/30 transition-all"
                style={{
                  animation: `fadeInUp 0.3s ease-out forwards`,
                  animationDelay: `${index * 0.1}s`,
                  opacity: 0,
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <ShieldAlert className="h-4 w-4 text-primary" />
                  <h4 className="text-sm font-bold text-foreground">{rule.title}</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  {rule.description}
                </p>
                <div className="rounded-lg border border-primary/10 bg-black/40 p-3">
                  <pre className="text-[11px] font-mono text-green-400 leading-relaxed whitespace-pre-wrap">
                    {rule.command}
                  </pre>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-border/30 text-center">
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Linux Command Catalog — Wildcards &amp; File Globbing</span>
          </div>
        </footer>
      </main>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .scrollbar-thin::-webkit-scrollbar { width: 4px; }
        .scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: hsl(var(--primary) / 0.2); border-radius: 2px; }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover { background: hsl(var(--primary) / 0.4); }
      `}</style>
    </div>
  );
}
