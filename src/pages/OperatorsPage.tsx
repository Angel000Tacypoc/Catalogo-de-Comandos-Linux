import { Link } from 'react-router';
import { useState } from 'react';
import { operatorExamples, operatorDefinitions, safetyTips } from '@/data/operators';
import OperatorFlow from '@/components/OperatorFlow';
import Terminal from '@/components/Terminal';
import {
  GitBranch,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Zap,
  TerminalIcon,
  Play,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ArrowRightLeft,
} from 'lucide-react';

export default function OperatorsPage() {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set(['and']));
  const [activeSection, setActiveSection] = useState<'flow' | 'examples' | 'safety'>('flow');

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const statusIcons = {
    success: <CheckCircle className="h-4 w-4 text-green-400" />,
    fail: <XCircle className="h-4 w-4 text-red-400" />,
    pending: <ArrowRightLeft className="h-4 w-4 text-muted-foreground" />,
  };

  const operatorColors: Record<string, string> = {
    ';': 'border-blue-400/20 hover:border-blue-400/40 bg-blue-400/5',
    '&&': 'border-green-400/20 hover:border-green-400/40 bg-green-400/5',
    '||': 'border-orange-400/20 hover:border-orange-400/40 bg-orange-400/5',
    '&': 'border-purple-400/20 hover:border-purple-400/40 bg-purple-400/5',
    '&& ||': 'border-pink-400/20 hover:border-pink-400/40 bg-pink-400/5',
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

            <div className="flex items-center gap-1 bg-secondary/30 rounded-xl p-1 border border-border/30">
              <Link to="/" className="text-xs font-medium px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors">
                Comandos
              </Link>
              <Link to="/wildcards" className="text-xs font-medium px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors">
                Wildcards
              </Link>
              <span className="text-xs font-medium px-3 py-2 rounded-lg bg-primary/15 text-primary cursor-default">
                Operadores
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-2 text-xs text-muted-foreground bg-secondary/50 px-3 py-1.5 rounded-lg border border-border/30">
                <GitBranch className="h-3 w-3 text-primary" />
                <span className="font-mono text-primary font-semibold">5</span>
                <span>operadores</span>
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
                  <GitBranch className="h-5 w-5 text-primary" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                    Control de Flujo
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Operadores de <span className="text-primary">Control</span>
                </h2>
                <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
                  Los operadores de control son simbolos especiales que encadenan comandos segun reglas
                  logicas: secuencia, condicionales (AND/OR) y ejecucion en segundo plano. Son la
                  base de la automatizacion en la terminal.
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="flex flex-col items-center gap-1 bg-background/50 rounded-xl px-4 py-3 border border-border/40">
                  <Zap className="h-5 w-5 text-primary" />
                  <span className="text-lg font-bold font-mono">5</span>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Simbolos</span>
                </div>
                <div className="flex flex-col items-center gap-1 bg-background/50 rounded-xl px-4 py-3 border border-border/40">
                  <Play className="h-5 w-5 text-primary" />
                  <span className="text-lg font-bold font-mono">{operatorExamples.length}</span>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Ejemplos</span>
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
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider w-28">
                      Nombre
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Significado
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Comportamiento
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {operatorDefinitions.map((item, index) => (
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
                      <td className="px-4 py-3 text-muted-foreground text-xs">{item.behavior}</td>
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
            onClick={() => setActiveSection('flow')}
            className={`text-xs font-medium px-4 py-2 rounded-xl border transition-all ${
              activeSection === 'flow'
                ? 'bg-primary/15 border-primary/30 text-primary'
                : 'bg-secondary/30 border-border/30 text-muted-foreground hover:text-foreground'
            }`}
          >
            <span className="flex items-center gap-2">
              <Play className="h-3.5 w-3.5" />
              Simulador de Flujo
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
              <GitBranch className="h-3.5 w-3.5" />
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
              Mejores Practicas
            </span>
          </button>
        </div>

        {/* Flow Simulator Section */}
        {activeSection === 'flow' && (
          <section className="mb-8">
            <OperatorFlow />
          </section>
        )}

        {/* Examples Section */}
        {activeSection === 'examples' && (
          <section className="space-y-4 mb-8">
            {operatorExamples.map((example) => {
              const isExpanded = expandedIds.has(example.id);
              return (
                <div
                  key={example.id}
                  className={`rounded-xl border transition-all overflow-hidden ${operatorColors[example.operator] || 'border-border/50 bg-secondary/5'}`}
                >
                  {/* Card Header */}
                  <button
                    onClick={() => toggleExpand(example.id)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5">
                        {example.steps.map((step, si) => (
                          <div key={si} className="flex items-center gap-1.5">
                            {statusIcons[step.status === 'pending' ? 'pending' : step.status]}
                            {si < example.steps.length - 1 && (
                              <code className="text-[10px] font-mono text-muted-foreground bg-secondary/30 px-1 py-0.5 rounded">
                                {example.operator === '&& ||' ? (si === 0 ? '&&' : '||') : example.operator}
                              </code>
                            )}
                          </div>
                        ))}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-foreground">{example.title}</h4>
                        <code className="text-xs font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">
                          {example.operator}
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
                        {example.longDescription}
                      </p>

                      {/* Steps Flow */}
                      <div className="flex items-center gap-2 flex-wrap">
                        {example.steps.map((step, idx) => (
                          <div key={step.id} className="flex items-center gap-2">
                            <div
                              className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border ${
                                step.status === 'success'
                                  ? 'bg-green-400/10 border-green-400/20 text-green-400'
                                  : step.status === 'fail'
                                  ? 'bg-red-400/10 border-red-400/20 text-red-400'
                                  : 'bg-secondary/20 border-border/30 text-muted-foreground'
                              }`}
                            >
                              {statusIcons[step.status === 'pending' ? 'pending' : step.status]}
                              <span className="font-mono text-[10px]">{step.command}</span>
                            </div>
                            {idx < example.steps.length - 1 && (
                              <code className="text-[10px] font-mono text-muted-foreground bg-secondary/20 px-1.5 py-0.5 rounded">
                                {example.operator === '&& ||' ? (idx === 0 ? '&&' : '||') : example.operator}
                              </code>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Terminal */}
                      <Terminal command={example.fullCommand} output={example.terminalOutput} />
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
            {safetyTips.map((tip, index) => (
              <div
                key={tip.title}
                className="rounded-xl border border-border/50 bg-secondary/10 p-5 hover:border-primary/30 transition-all"
                style={{
                  animation: `fadeInUp 0.3s ease-out forwards`,
                  animationDelay: `${index * 0.1}s`,
                  opacity: 0,
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="h-4 w-4 text-primary" />
                  <h4 className="text-sm font-bold text-foreground">{tip.title}</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  {tip.description}
                </p>

                {/* Bad Example */}
                <div className="mb-2">
                  <span className="text-[9px] font-semibold uppercase tracking-wider text-red-400 mb-1 block">
                    Incorrecto
                  </span>
                  <div className="rounded-lg border border-red-400/10 bg-red-400/5 p-2">
                    <code className="text-[10px] font-mono text-red-300">{tip.bad}</code>
                  </div>
                </div>

                {/* Good Example */}
                <div>
                  <span className="text-[9px] font-semibold uppercase tracking-wider text-green-400 mb-1 block">
                    Correcto
                  </span>
                  <div className="rounded-lg border border-green-400/10 bg-green-400/5 p-2">
                    <code className="text-[10px] font-mono text-green-300">{tip.good}</code>
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-border/30 text-center">
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <GitBranch className="h-3.5 w-3.5" />
            <span>Linux Command Catalog — Operadores de Control</span>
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
