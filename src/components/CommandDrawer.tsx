import type { LinuxCommand } from '@/types/commands';
import Terminal from './Terminal';
import { X, TerminalIcon, Flag, FileText, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

interface CommandDrawerProps {
  command: LinuxCommand | null;
  onClose: () => void;
}

export default function CommandDrawer({ command, onClose }: CommandDrawerProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (command) {
      setIsAnimating(true);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsVisible(true);
        });
      });
    } else {
      setIsVisible(false);
    }
  }, [command]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      setIsAnimating(false);
      onClose();
    }, 300);
  };

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (command) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [command]);

  if (!isAnimating && !command) return null;

  const activeCommand = command;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={handleClose}
      />

      {/* Drawer */}
      <div
        className={`absolute right-0 top-0 h-full w-full max-w-2xl bg-card border-l border-border shadow-2xl overflow-hidden transition-transform duration-300 ease-out ${
          isVisible ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {activeCommand && (
          <div className="h-full flex flex-col">
            {/* Drawer Header */}
            <div className="shrink-0 border-b border-border/50 bg-secondary/30 px-6 py-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                    <TerminalIcon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold font-mono text-foreground tracking-tight">
                      {activeCommand.name}
                    </h2>
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                      <Sparkles className="h-3 w-3 text-primary" />
                      {activeCommand.category}
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleClose}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/50 bg-secondary/50 text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Drawer Content - Scrollable */}
            <div className="flex-1 overflow-y-auto scrollbar-thin">
              <div className="px-6 py-6 space-y-8">
                {/* Description */}
                <section>
                  <div className="flex items-center gap-2 mb-3">
                    <FileText className="h-4 w-4 text-primary" />
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                      Descripción
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed bg-secondary/30 rounded-xl p-4 border border-border/40">
                    {activeCommand.detailedDescription}
                  </p>
                </section>

                {/* Flags Table */}
                <section>
                  <div className="flex items-center gap-2 mb-3">
                    <Flag className="h-4 w-4 text-primary" />
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                      Opciones / Flags
                    </h3>
                  </div>
                  <div className="rounded-xl border border-border/50 overflow-hidden">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-secondary/50 border-b border-border/50">
                          <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider w-24">
                            Flag
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Descripción
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/30">
                        {activeCommand.flags.map((flag, index) => (
                          <tr
                            key={flag.flag}
                            className="hover:bg-secondary/30 transition-colors"
                            style={{
                              animation: `fadeInUp 0.3s ease-out forwards`,
                              animationDelay: `${index * 0.05}s`,
                              opacity: 0,
                            }}
                          >
                            <td className="px-4 py-3">
                              <code className="font-mono text-xs bg-primary/10 text-primary px-2 py-1 rounded-md border border-primary/20">
                                {flag.flag}
                              </code>
                            </td>
                            <td className="px-4 py-3 text-muted-foreground leading-relaxed">
                              {flag.description}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Terminal Simulation */}
                <section>
                  <div className="flex items-center gap-2 mb-3">
                    <TerminalIcon className="h-4 w-4 text-primary" />
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                      Ejemplo en Terminal
                    </h3>
                  </div>
                  <Terminal
                    command={activeCommand.terminalExample.command}
                    output={activeCommand.terminalExample.output}
                  />
                </section>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: hsl(var(--primary) / 0.2);
          border-radius: 3px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: hsl(var(--primary) / 0.4);
        }
      `}</style>
    </div>
  );
}
