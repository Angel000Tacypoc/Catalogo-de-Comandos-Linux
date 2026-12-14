import { useState, useMemo } from 'react';
import { linuxCommands } from '@/data/commands';
import type { LinuxCommand } from '@/types/commands';
import Header from '@/components/Header';
import CommandGrid from '@/components/CommandGrid';
import CommandDrawer from '@/components/CommandDrawer';
import { Terminal, BookOpen, Zap } from 'lucide-react';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCommand, setSelectedCommand] = useState<LinuxCommand | null>(null);

  const filteredCommands = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return linuxCommands;

    return linuxCommands.filter(
      (cmd) =>
        cmd.name.toLowerCase().includes(term) ||
        cmd.category.toLowerCase().includes(term) ||
        cmd.shortDescription.toLowerCase().includes(term) ||
        cmd.flags.some((f) => f.flag.includes(term))
    );
  }, [searchTerm]);

  const handleSelectCommand = (command: LinuxCommand) => {
    setSelectedCommand(command);
  };

  const handleCloseDrawer = () => {
    setSelectedCommand(null);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        resultCount={filteredCommands.length}
      />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <section className="mb-10">
          <div className="relative overflow-hidden rounded-2xl border border-primary/10 bg-secondary/20 p-6 sm:p-8">
            {/* Background Pattern */}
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
                  <Terminal className="h-5 w-5 text-primary" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                    Referencia Rápida
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Catálogo de Comandos <span className="text-primary">Linux</span>
                </h2>
                <p className="text-sm text-muted-foreground max-w-lg leading-relaxed">
                  Explora comandos esenciales con explicaciones detalladas, flags comunes y
                  simulaciones de terminal interactivas.
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="flex flex-col items-center gap-1 bg-background/50 rounded-xl px-4 py-3 border border-border/40">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <span className="text-lg font-bold font-mono">{linuxCommands.length}</span>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Comandos
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1 bg-background/50 rounded-xl px-4 py-3 border border-border/40">
                  <Zap className="h-5 w-5 text-primary" />
                  <span className="text-lg font-bold font-mono">5</span>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Categorías
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Command Grid */}
        <CommandGrid
          commands={filteredCommands}
          onSelectCommand={handleSelectCommand}
          searchTerm={searchTerm}
        />

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-border/30 text-center">
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Terminal className="h-3.5 w-3.5" />
            <span>
              Linux Command Catalog — Referencia visual interactiva para desarrolladores
            </span>
          </div>
        </footer>
      </main>

      {/* Command Detail Drawer */}
      <CommandDrawer command={selectedCommand} onClose={handleCloseDrawer} />
    </div>
  );
}
