import type { LinuxCommand } from '@/types/commands';
import { categories } from '@/data/commands';
import CommandCard from './CommandCard';
import { useState } from 'react';
import { Filter, X } from 'lucide-react';

interface CommandGridProps {
  commands: LinuxCommand[];
  onSelectCommand: (command: LinuxCommand) => void;
  searchTerm: string;
}

export default function CommandGrid({ commands, onSelectCommand, searchTerm }: CommandGridProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredByCategory = activeCategory
    ? commands.filter((c) => c.category === activeCategory)
    : commands;

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-2 text-muted-foreground mr-2">
          <Filter className="h-3.5 w-3.5" />
          <span className="text-xs font-medium uppercase tracking-wider">Filtrar:</span>
        </div>
        <button
          onClick={() => setActiveCategory(null)}
          className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-all ${
            !activeCategory
              ? 'bg-primary/15 border-primary/30 text-primary'
              : 'bg-secondary/50 border-border/40 text-muted-foreground hover:text-foreground hover:border-border/60'
          }`}
        >
          Todos
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat === activeCategory ? null : cat)}
            className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-all ${
              activeCategory === cat
                ? 'bg-primary/15 border-primary/30 text-primary'
                : 'bg-secondary/50 border-border/40 text-muted-foreground hover:text-foreground hover:border-border/60'
            }`}
          >
            {cat}
          </button>
        ))}
        {activeCategory && (
          <button
            onClick={() => setActiveCategory(null)}
            className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-primary transition-colors ml-2"
          >
            <X className="h-3 w-3" />
            Limpiar
          </button>
        )}
      </div>

      {/* Results Count */}
      {searchTerm && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>
            Mostrando <span className="text-primary font-semibold font-mono">{filteredByCategory.length}</span> resultado{filteredByCategory.length !== 1 ? 's' : ''}
          </span>
          <span className="text-xs">para &quot;{searchTerm}&quot;</span>
        </div>
      )}

      {/* Grid */}
      {filteredByCategory.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredByCategory.map((command) => (
            <CommandCard key={command.id} command={command} onSelect={onSelectCommand} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="h-16 w-16 rounded-2xl bg-secondary/50 border border-border/50 flex items-center justify-center mb-4">
            <Filter className="h-7 w-7 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-1">No se encontraron comandos</h3>
          <p className="text-sm text-muted-foreground max-w-xs">
            Intenta con otro término de búsqueda o selecciona una categoría diferente.
          </p>
        </div>
      )}
    </div>
  );
}
