import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, Loader2, Play, RotateCcw, Terminal } from 'lucide-react';
import { SANDBOX_TEMPLATES } from '../data/curriculum';
import { analyzeCodeRealtime } from '../engine/errorTranslator';
import {
  executePythonCode,
  preloadPythonRuntime,
  subscribeRuntimeStatus,
  type RuntimeStatus,
} from '../engine/pythonRuntime';
import type { ExecutionResult } from '../types/curriculum';
import { CodeEditor } from './CodeEditor';

interface SandboxPlaygroundProps {
  code: string;
  onCodeChange: (nextCode: string) => void;
}

export function SandboxPlayground({ code, onCodeChange }: SandboxPlaygroundProps) {
  const [runtimeStatus, setRuntimeStatus] = useState<RuntimeStatus>('idle');
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);

  useEffect(() => {
    const unsub = subscribeRuntimeStatus(setRuntimeStatus);
    preloadPythonRuntime();
    return unsub;
  }, []);

  const liveDiagnostics = useMemo(() => analyzeCodeRealtime(code), [code]);

  const handleRun = async () => {
    setIsRunning(true);
    try {
      const execResult = await executePythonCode(code);
      setResult(execResult);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Laboratório Livre de Python
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Experimente qualquer ideia em Python real com tradução instantânea de erros para
            português.
          </p>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {runtimeStatus === 'loading'
            ? 'Preparando motor Python...'
            : 'Motor Python pronto · Ctrl + Enter executa'}
        </p>
      </div>

      {/* Ready-to-run templates */}
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {SANDBOX_TEMPLATES.map((tpl) => (
          <button
            key={tpl.id}
            type="button"
            onClick={() => {
              onCodeChange(tpl.code);
              setResult(null);
            }}
            className="rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/60"
          >
            <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
              {tpl.levelLabel}
            </div>
            <div className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-white">
              {tpl.title}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {tpl.description}
            </p>
          </button>
        ))}
      </div>

      {/* Split Editor + Output */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Seu código
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onCodeChange('');
                  setResult(null);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Limpar
              </button>
              <button
                type="button"
                onClick={handleRun}
                disabled={isRunning}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 dark:hover:bg-blue-500 disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                {isRunning ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Executando...
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    Executar código
                  </>
                )}
              </button>
            </div>
          </div>

          <CodeEditor
            value={code}
            onChange={onCodeChange}
            onRun={handleRun}
            errorLine={result?.error?.lineNumber ?? null}
            liveDiagnostics={liveDiagnostics}
            minHeightClass="min-h-[360px]"
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-slate-600 dark:text-slate-400" />
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Resultado na tela
              </h2>
            </div>
            {result && (
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                {result.durationMs} ms
              </span>
            )}
          </div>

          {!result ? (
            <div className="py-12 text-center text-xs text-slate-500 dark:text-slate-400">
              Escolha um modelo acima ou escreva seu próprio código e clique em &quot;Executar
              código&quot;.
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              {result.error && (
                <div className="rounded-xl border border-red-200 bg-red-50/70 p-4 dark:border-red-900/60 dark:bg-red-950/30">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                    <div className="space-y-1.5 text-xs">
                      <div className="font-semibold text-red-950 dark:text-red-200">
                        {result.error.title}
                        {result.error.lineNumber ? ` · Linha ${result.error.lineNumber}` : ''}
                      </div>
                      <p className="leading-relaxed text-red-900 dark:text-red-200/90">
                        {result.error.explanation}
                      </p>
                      <p className="rounded border border-red-200/70 bg-white px-2.5 py-1.5 text-slate-700 dark:border-red-900/50 dark:bg-slate-900 dark:text-slate-200">
                        <strong className="text-slate-900 dark:text-white">Como corrigir: </strong>
                        {result.error.howToFix}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="min-h-[180px] rounded-lg border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100 whitespace-pre-wrap">
                {result.stdout ? (
                  result.stdout
                ) : (
                  <span className="text-slate-500">
                    (Seu programa rodou sem exibir texto com print)
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
