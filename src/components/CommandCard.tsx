import { useState } from 'react';
import type { LinuxCommand } from '@/types/commands';
import { Terminal, ArrowRight } from 'lucide-react';

interface CommandCardProps {
  command: LinuxCommand;
  onSelect: (command: LinuxCommand) => void;
}

export default function CommandCard({ command, onSelect }: CommandCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const categoryColors: Record<string, string> = {
    'Archivos/Directorios': 'text-blue-400 border-blue-400/20 bg-blue-400/5',
    'Permisos/Sistema': 'text-amber-400 border-amber-400/20 bg-amber-400/5',
    'Procesamiento de texto': 'text-purple-400 border-purple-400/20 bg-purple-400/5',
    'Procesos': 'text-rose-400 border-rose-400/20 bg-rose-400/5',
    'Red': 'text-cyan-400 border-cyan-400/20 bg-cyan-400/5',
  };

  const categoryColor = categoryColors[command.category] || 'text-primary border-primary/20 bg-primary/5';

  return (
    <div
      className="group relative cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(command)}
    >
      {/* Glow Effect */}
      <div
        className={`absolute -inset-0.5 rounded-2xl bg-primary/20 blur-lg transition-all duration-500 ${
          isHovered ? 'opacity-60 scale-105' : 'opacity-0 scale-95'
        }`}
      />

      {/* Card */}
      <div
        className={`relative overflow-hidden rounded-xl border bg-card p-5 transition-all duration-300 card-glow ${
          isHovered
            ? 'border-primary/40 shadow-lg shadow-primary/5 translate-y-[-2px]'
            : 'border-border/50 shadow-sm'
        }`}
      >
        {/* Top Row: Icon + Category Badge */}
        <div className="flex items-start justify-between mb-4">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-lg border ${categoryColor} transition-transform duration-300 ${
              isHovered ? 'scale-110' : ''
            }`}
          >
            <Terminal className="h-5 w-5" />
          </div>
          <span
            className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md border ${categoryColor}`}
          >
            {command.category}
          </span>
        </div>

        {/* Command Name */}
        <h3 className="text-2xl font-bold font-mono text-foreground mb-1 tracking-tight">
          <span className={isHovered ? 'text-primary transition-colors duration-300' : ''}>
            {command.name}
          </span>
        </h3>

        {/* Short Description - Always visible */}
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {command.shortDescription}
        </p>

        {/* Expanded Info on Hover */}
        <div
          className={`overflow-hidden transition-all duration-300 ${
            isHovered ? 'max-h-24 opacity-100 mt-3 pt-3 border-t border-border/50' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5">
              {command.flags.slice(0, 3).map((f) => (
                <span
                  key={f.flag}
                  className="text-[10px] font-mono bg-secondary px-2 py-0.5 rounded text-muted-foreground"
                >
                  {f.flag}
                </span>
              ))}
              {command.flags.length > 3 && (
                <span className="text-[10px] text-muted-foreground px-1">+{command.flags.length - 3}</span>
              )}
            </div>
            <div className="flex items-center gap-1 text-primary text-xs font-medium">
              <span>Ver detalle</span>
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
