import { useState, useEffect, useCallback } from 'react';
import { operatorExamples } from '@/data/operators';
import { Play, RotateCcw, CheckCircle, XCircle, ArrowRight, SkipForward, CircleDot } from 'lucide-react';

export default function OperatorFlow() {
  const [selectedExampleIdx, setSelectedExampleIdx] = useState(1); // Default to 'and'
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [stepStatuses, setStepStatuses] = useState<Array<'pending' | 'success' | 'fail' | 'skipped'>>([]);
  const [logMessages, setLogMessages] = useState<string[]>([]);

  const example = operatorExamples[selectedExampleIdx];

  const reset = useCallback(() => {
    setCurrentStep(0);
    setIsPlaying(false);
    setStepStatuses(example.steps.map(() => 'pending'));
    setLogMessages([]);
  }, [example]);

  // Reset when changing example
  useEffect(() => {
    reset();
  }, [reset]);

  const addLog = useCallback((msg: string) => {
    setLogMessages((prev) => [...prev, msg]);
  }, []);

  const executeStep = useCallback(() => {
    if (currentStep >= example.steps.length) return;

    const step = example.steps[currentStep];
    const newStatuses = [...stepStatuses];

    // Determine if this step should execute based on previous operator
    let shouldExecute = true;

    if (currentStep > 0) {
      const prevStatus = newStatuses[currentStep - 1];

      // Simple operator logic for visualization
      const operators = example.operator.split(' ');
      const relevantOp = operators[Math.min(currentStep - 1, operators.length - 1)];

      if (relevantOp === '&&' && prevStatus === 'fail') {
        shouldExecute = false;
      }
      if (relevantOp === '||' && prevStatus === 'success') {
        shouldExecute = false;
      }
      if (relevantOp === '&&' && prevStatus === 'skipped') {
        shouldExecute = false;
      }
    }

    if (!shouldExecute) {
      newStatuses[currentStep] = 'skipped';
      setStepStatuses(newStatuses);
      addLog(`> ${step.command}`);
      addLog(`  [OMITIDO] — operador anterior bloqueo la ejecucion`);
      setCurrentStep((prev) => prev + 1);
      return;
    }

    // Execute the step
    newStatuses[currentStep] = step.status;
    setStepStatuses(newStatuses);
    addLog(`> ${step.command}`);

    if (step.status === 'success') {
      addLog(`  [OK] ${step.description}`);
    } else {
      addLog(`  [FALLO] ${step.description}`);
    }

    setCurrentStep((prev) => prev + 1);
  }, [currentStep, example, stepStatuses, addLog]);

  // Auto-play
  useEffect(() => {
    if (!isPlaying) return;
    if (currentStep >= example.steps.length) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(executeStep, 1200);
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, executeStep]);

  const statusConfig = {
    pending: { icon: CircleDot, color: 'text-muted-foreground', bg: 'bg-secondary/30', border: 'border-border/30' },
    success: { icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-400/30' },
    fail: { icon: XCircle, color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/30' },
    skipped: { icon: SkipForward, color: 'text-amber-400', bg: 'bg-amber-400/5', border: 'border-amber-400/20' },
  };

  const operatorColors: Record<string, string> = {
    ';': 'text-blue-400 bg-blue-400/10 border-blue-400/20',
    '&&': 'text-green-400 bg-green-400/10 border-green-400/20',
    '||': 'text-orange-400 bg-orange-400/10 border-orange-400/20',
    '&': 'text-purple-400 bg-purple-400/10 border-purple-400/20',
    '&& ||': 'text-pink-400 bg-pink-400/10 border-pink-400/20',
  };

  return (
    <div className="rounded-2xl border border-primary/20 bg-black/50 overflow-hidden terminal-glow">
      {/* Header */}
      <div className="px-5 py-4 border-b border-primary/10 bg-[#0d1117]">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
            <Play className="h-4 w-4 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-foreground">Simulador de Flujo</h3>
            <p className="text-[11px] text-muted-foreground">
              Visualiza paso a paso como los operadores controlan la ejecucion
            </p>
          </div>
        </div>

        {/* Example Selector */}
        <div className="flex flex-wrap gap-1.5">
          {operatorExamples.map((ex, idx) => (
            <button
              key={ex.id}
              onClick={() => setSelectedExampleIdx(idx)}
              className={`text-[10px] font-medium px-2.5 py-1.5 rounded-lg border transition-all ${
                selectedExampleIdx === idx
                  ? 'bg-primary/20 border-primary/40 text-primary'
                  : 'bg-secondary/30 border-border/30 text-muted-foreground hover:text-foreground'
              }`}
            >
              {ex.operatorName}
            </button>
          ))}
        </div>
      </div>

      {/* Flow Visualization */}
      <div className="px-5 py-5">
        <div className="flex flex-col gap-3">
          {example.steps.map((step, idx) => {
            const status = stepStatuses[idx] ?? 'pending';
            const config = statusConfig[status];
            const Icon = config.icon;
            const isLast = idx === example.steps.length - 1;
            const showOperator = !isLast;

            return (
              <div key={step.id} className="flex flex-col gap-3">
                {/* Step Node */}
                <div
                  className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition-all duration-500 ${config.bg} ${config.border} ${
                    status === 'pending' ? 'opacity-60' : 'opacity-100'
                  }`}
                >
                  <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${config.bg} border ${config.border}`}>
                    <Icon className={`h-4 w-4 ${config.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <code className={`text-xs font-mono font-semibold ${config.color}`}>
                      {step.command}
                    </code>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{step.description}</p>
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${config.color}`}>
                    {status === 'pending' ? 'Pendiente' : status === 'success' ? 'Exito' : status === 'fail' ? 'Fallo' : 'Omitido'}
                  </span>
                </div>

                {/* Operator Connector */}
                {showOperator && (
                  <div className="flex items-center justify-center py-1">
                    <div className={`flex items-center gap-2 px-3 py-1 rounded-lg border text-xs font-mono font-bold ${operatorColors[example.operator] || 'text-primary bg-primary/10 border-primary/20'}`}>
                      <ArrowRight className="h-3 w-3" />
                      {example.operator === '&& ||' && idx === 0 ? '&&' : example.operator === '&& ||' && idx === 1 ? '||' : example.operator}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Terminal Log */}
      <div className="border-t border-primary/10 px-5 py-3 bg-black/40">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Log de ejecucion
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                reset();
                setIsPlaying(true);
              }}
              className="flex items-center gap-1 text-[10px] font-medium px-2.5 py-1.5 rounded-md bg-primary/15 text-primary hover:bg-primary/25 transition-all border border-primary/20"
            >
              <Play className="h-3 w-3" />
              Auto-play
            </button>
            <button
              onClick={executeStep}
              disabled={currentStep >= example.steps.length}
              className="flex items-center gap-1 text-[10px] font-medium px-2.5 py-1.5 rounded-md bg-secondary/50 text-foreground hover:bg-secondary transition-all border border-border/30 disabled:opacity-30"
            >
              <SkipForward className="h-3 w-3" />
              Paso
            </button>
            <button
              onClick={reset}
              className="flex items-center gap-1 text-[10px] font-medium px-2.5 py-1.5 rounded-md bg-secondary/50 text-muted-foreground hover:text-foreground transition-all border border-border/30"
            >
              <RotateCcw className="h-3 w-3" />
              Reiniciar
            </button>
          </div>
        </div>
        <div className="rounded-lg border border-primary/10 bg-black/60 p-3 min-h-[100px] max-h-[160px] overflow-y-auto scrollbar-thin">
          {logMessages.length === 0 ? (
            <p className="text-[11px] text-muted-foreground/50 italic">
              Presiona "Auto-play" o "Paso" para comenzar la simulacion...
            </p>
          ) : (
            logMessages.map((msg, i) => (
              <div
                key={i}
                className={`text-[11px] font-mono leading-relaxed ${
                  msg.startsWith('>') ? 'text-green-400' : msg.includes('[OK]') ? 'text-green-300' : msg.includes('[FALLO]') ? 'text-red-300' : msg.includes('[OMITIDO]') ? 'text-amber-300' : 'text-muted-foreground'
                }`}
              >
                {msg}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
