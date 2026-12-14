import { useState, useEffect, useRef } from 'react';
import { Copy, Check, Power } from 'lucide-react';

interface TerminalProps {
  command: string;
  output: string;
}

export default function Terminal({ command, output }: TerminalProps) {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [typingCommand, setTypingCommand] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [copied, setCopied] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);

  const outputLines = output.split('\n');
  const prompt = 'usuario@linux:~$ ';

  // Typewriter effect for command
  useEffect(() => {
    setTypingCommand('');
    setDisplayedLines([]);
    setCurrentLineIndex(0);
    setIsTyping(true);

    let charIndex = 0;
    const typeInterval = setInterval(() => {
      if (charIndex <= command.length) {
        setTypingCommand(command.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setIsTyping(false);
      }
    }, 40);

    return () => clearInterval(typeInterval);
  }, [command]);

  // Reveal output lines one by one
  useEffect(() => {
    if (isTyping) return;

    if (currentLineIndex < outputLines.length) {
      const timeout = setTimeout(() => {
        setDisplayedLines((prev) => [...prev, outputLines[currentLineIndex]]);
        setCurrentLineIndex((prev) => prev + 1);
      }, 80);
      return () => clearTimeout(timeout);
    }
  }, [isTyping, currentLineIndex]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [displayedLines, typingCommand]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = command;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="rounded-xl overflow-hidden border border-primary/20 terminal-glow bg-black">
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0d1117] border-b border-primary/10">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <div className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <div className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="ml-3 text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
            Terminal
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground hover:text-primary transition-colors px-2 py-1 rounded-md hover:bg-primary/10"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3" />
              <span>Copiado</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copiar</span>
            </>
          )}
        </button>
      </div>

      {/* Terminal Body */}
      <div
        ref={terminalRef}
        className="p-4 font-mono text-sm min-h-[200px] max-h-[320px] overflow-y-auto scrollbar-thin"
        style={{ background: '#000000' }}
      >
        {/* Prompt + Command with typing effect */}
        <div className="flex items-start gap-1 mb-2">
          <span className="text-primary shrink-0">
            <Power className="h-3 w-3 inline mr-1" />
            {prompt}
          </span>
          <span className="text-green-400">{typingCommand}</span>
          {isTyping && (
            <span className="inline-block w-2 h-4 bg-primary ml-0.5 animate-pulse" />
          )}
        </div>

        {/* Output lines */}
        {!isTyping &&
          displayedLines.map((line, index) => (
            <div
              key={index}
              className={`${
                line.startsWith('drwx') || line.startsWith('-rw') || line.startsWith('-rwx')
                  ? 'text-cyan-300'
                  : line.includes('error') || line.includes('Error')
                  ? 'text-red-400'
                  : line.includes('warning') || line.includes('Warning')
                  ? 'text-yellow-400'
                  : line.startsWith('total')
                  ? 'text-muted-foreground'
                  : 'text-gray-300'
              }`}
              style={{
                animation: 'fadeInUp 0.2s ease-out forwards',
                animationDelay: `${index * 0.02}s`,
              }}
            >
              {line}
            </div>
          ))}

        {/* Cursor at end */}
        {!isTyping && currentLineIndex >= outputLines.length && (
          <div className="flex items-center gap-1 mt-1">
            <span className="text-primary">
              <Power className="h-3 w-3 inline mr-1" />
              {prompt}
            </span>
            <span className="inline-block w-2 h-4 bg-primary animate-pulse" />
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(4px);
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
