import { Link } from 'react-router';
import { Search, Terminal, Sparkles, GitBranch } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  resultCount: number;
}

export default function Header({ searchTerm, onSearchChange, resultCount }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
              <Terminal className="h-5 w-5 text-primary" />
              <div className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-primary animate-pulse" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold tracking-tight text-foreground">
                Linux<span className="text-primary">Cmd</span>
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                Referencia Visual
              </p>
            </div>
          </div>

          {/* Nav + Search */}
          <div className="flex items-center gap-3 flex-1 justify-center">
            <div className="flex items-center gap-1 bg-secondary/30 rounded-xl p-1 border border-border/30 shrink-0">
              <span className="text-xs font-medium px-3 py-2 rounded-lg bg-primary/15 text-primary cursor-default">
                Comandos
              </span>
              <Link
                to="/wildcards"
                className="text-xs font-medium px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-3 w-3" />
                  Wildcards
                </span>
              </Link>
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

            <div className="flex-1 max-w-md">
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" />
                <Input
                  type="text"
                  placeholder="Buscar comando o categoría..."
                  value={searchTerm}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="h-10 pl-10 pr-4 bg-secondary/50 border-border/50 rounded-xl text-sm placeholder:text-muted-foreground/60 focus-visible:ring-primary/30 focus-visible:border-primary/40 transition-all"
                />
                {searchTerm && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <span className="text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                      {resultCount}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2 text-xs text-muted-foreground bg-secondary/50 px-3 py-1.5 rounded-lg border border-border/30">
              <span className="font-mono text-primary font-semibold">8</span>
              <span>comandos</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
