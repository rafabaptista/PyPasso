import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Check, Copy, Lightbulb } from 'lucide-react';
import type { LiveDiagnostic } from '../types/curriculum';

interface CodeEditorProps {
  value: string;
  onChange: (next: string) => void;
  onRun: () => void;
  errorLine: number | null;
  liveDiagnostics: LiveDiagnostic[];
  minHeightClass?: string;
}

const PYTHON_KEYWORDS = new Set([
  'False',
  'None',
  'True',
  'and',
  'as',
  'assert',
  'async',
  'await',
  'break',
  'class',
  'continue',
  'def',
  'del',
  'elif',
  'else',
  'except',
  'finally',
  'for',
  'from',
  'global',
  'if',
  'import',
  'in',
  'is',
  'lambda',
  'nonlocal',
  'not',
  'or',
  'pass',
  'raise',
  'return',
  'try',
  'while',
  'with',
  'yield',
]);

const PYTHON_BUILTINS = new Set([
  'print',
  'len',
  'range',
  'int',
  'float',
  'str',
  'bool',
  'list',
  'dict',
  'set',
  'tuple',
  'sum',
  'min',
  'max',
  'abs',
  'round',
  'type',
  'next',
  'super',
  'input',
  'enumerate',
  'zip',
  'sorted',
]);

interface Token {
  type: 'plain' | 'keyword' | 'builtin' | 'string' | 'comment' | 'number' | 'decorator';
  text: string;
}

function tokenizePythonLine(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < line.length) {
    const ch = line[i];

    // Comment
    if (ch === '#') {
      tokens.push({ type: 'comment', text: line.slice(i) });
      break;
    }

    // Decorator
    if (ch === '@' && line.slice(0, i).trim() === '') {
      let j = i + 1;
      while (j < line.length && /[a-zA-Z0-9_.]/.test(line[j])) j++;
      tokens.push({ type: 'decorator', text: line.slice(i, j) });
      i = j;
      continue;
    }

    // String (including f-strings)
    if (
      ch === '"' ||
      ch === "'" ||
      ((ch === 'f' || ch === 'F' || ch === 'r' || ch === 'R') &&
        (line[i + 1] === '"' || line[i + 1] === "'"))
    ) {
      const start = i;
      if (ch !== '"' && ch !== "'") i++;
      const quote = line[i];
      i++;
      while (i < line.length) {
        if (line[i] === '\\') {
          i += 2;
          continue;
        }
        if (line[i] === quote) {
          i++;
          break;
        }
        i++;
      }
      tokens.push({ type: 'string', text: line.slice(start, i) });
      continue;
    }

    // Number
    if (/[0-9]/.test(ch) && (i === 0 || !/[a-zA-Z0-9_]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[0-9._]/.test(line[j])) j++;
      tokens.push({ type: 'number', text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifier / Keyword / Builtin
    if (/[a-zA-Z_À-ÿ]/.test(ch)) {
      let j = i;
      while (j < line.length && /[a-zA-Z0-9_À-ÿ]/.test(line[j])) j++;
      const word = line.slice(i, j);
      if (PYTHON_KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', text: word });
      } else if (PYTHON_BUILTINS.has(word)) {
        tokens.push({ type: 'builtin', text: word });
      } else {
        tokens.push({ type: 'plain', text: word });
      }
      i = j;
      continue;
    }

    tokens.push({ type: 'plain', text: ch });
    i++;
  }

  return tokens;
}

const TOKEN_COLORS: Record<Token['type'], string> = {
  plain: 'text-slate-100',
  keyword: 'text-sky-400 font-medium',
  builtin: 'text-amber-300',
  string: 'text-emerald-300',
  comment: 'text-slate-500 italic',
  number: 'text-orange-300',
  decorator: 'text-cyan-300',
};

export function CodeEditor({
  value,
  onChange,
  onRun,
  errorLine,
  liveDiagnostics,
  minHeightClass = 'min-h-[260px]',
}: CodeEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    let success = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const temp = document.createElement('textarea');
        temp.value = value;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        success = document.execCommand('copy');
        document.body.removeChild(temp);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    }
  };

  const lines = useMemo(() => value.split('\n'), [value]);
  const highlightedLines = useMemo(
    () => lines.map((line) => tokenizePythonLine(line)),
    [lines]
  );

  const syncScroll = () => {
    const ta = textareaRef.current;
    if (!ta) return;
    if (preRef.current) {
      preRef.current.scrollTop = ta.scrollTop;
      preRef.current.scrollLeft = ta.scrollLeft;
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = ta.scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const ta = e.currentTarget;

    // Ctrl+Enter / Cmd+Enter -> Executar código
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onRun();
      return;
    }

    // Tab -> inserir 4 espaços
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const nextValue = value.slice(0, start) + '    ' + value.slice(end);
      onChange(nextValue);
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = start + 4;
      });
      return;
    }

    // Enter -> manter indentação e adicionar +4 espaços se linha termina com ":"
    if (e.key === 'Enter') {
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const beforeCursor = value.slice(0, start);
      const currentLineStart = beforeCursor.lastIndexOf('\n') + 1;
      const currentLine = beforeCursor.slice(currentLineStart);
      const indentMatch = currentLine.match(/^(\s*)/);
      const baseIndent = indentMatch ? indentMatch[1] : '';
      const extraIndent = currentLine.trimEnd().endsWith(':') ? '    ' : '';
      const insertion = '\n' + baseIndent + extraIndent;

      e.preventDefault();
      const nextValue = value.slice(0, start) + insertion + value.slice(end);
      onChange(nextValue);
      requestAnimationFrame(() => {
        const nextPos = start + insertion.length;
        ta.selectionStart = ta.selectionEnd = nextPos;
      });
    }
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-slate-800 dark:border-slate-700 bg-[#0F172A]">
      {/* Compact editor top bar with Copy to Clipboard */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-[#0B1120] px-3.5 py-2">
        <span className="font-mono text-[11px] font-medium text-slate-400">main.py</span>
        <button
          type="button"
          onClick={() => void handleCopy()}
          disabled={!value}
          aria-label={copied ? 'Código copiado para a área de transferência' : 'Copiar código'}
          className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors disabled:opacity-40 whitespace-nowrap shrink-0 ${
            copied
              ? 'bg-emerald-500/15 text-emerald-300'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Copiado!
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copiar código
            </>
          )}
        </button>
      </div>

      {/* Editor area */}
      <div className={`relative flex flex-1 overflow-hidden ${minHeightClass}`}>
        {/* Line numbers gutter */}
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="select-none overflow-hidden border-r border-slate-800 bg-[#0B1120] py-4 text-right font-mono text-xs text-slate-500 tabular-nums"
          style={{ width: '44px' }}
        >
          {lines.map((_, idx) => {
            const lineNum = idx + 1;
            const isErr = errorLine === lineNum;
            return (
              <div
                key={lineNum}
                className={`pr-2.5 leading-[23.1px] ${
                  isErr ? 'bg-red-500/20 font-semibold text-red-400' : ''
                }`}
              >
                {lineNum}
              </div>
            );
          })}
        </div>

        {/* Highlight layer + editable textarea */}
        <div className="relative flex-1 overflow-hidden">
          <pre
            ref={preRef}
            aria-hidden="true"
            className="code-editor-layer pointer-events-none absolute inset-0 m-0 overflow-hidden p-4"
          >
            {highlightedLines.map((tokens, idx) => {
              const lineNum = idx + 1;
              const isErr = errorLine === lineNum;
              return (
                <div
                  key={lineNum}
                  className={isErr ? '-mx-4 bg-red-500/15 px-4' : undefined}
                >
                  {tokens.length === 0 ? (
                    '\u200B'
                  ) : (
                    tokens.map((tok, tIdx) => (
                      <span key={tIdx} className={TOKEN_COLORS[tok.type]}>
                        {tok.text}
                      </span>
                    ))
                  )}
                </div>
              );
            })}
          </pre>

          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onScroll={syncScroll}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            aria-label="Editor de código Python"
            className="code-editor-layer custom-scroll relative z-10 h-full w-full resize-none bg-transparent p-4 text-transparent caret-white focus:outline-none"
          />
        </div>
      </div>

      {/* Real-time beginner diagnostics bar */}
      {liveDiagnostics.length > 0 && (
        <div className="border-t border-slate-800 bg-slate-900/95 px-4 py-2.5">
          <div className="space-y-1.5">
            {liveDiagnostics.map((diag, idx) => (
              <div
                key={`${diag.lineNumber}-${idx}`}
                className="flex items-start gap-2 text-xs leading-relaxed text-amber-200"
              >
                {diag.severity === 'warning' ? (
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                ) : (
                  <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                )}
                <span>{diag.message}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
