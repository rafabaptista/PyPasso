import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  BookOpenText,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  HelpCircle,
  Lightbulb,
  List,
  Loader2,
  Play,
  RotateCcw,
  Terminal,
  X,
  XCircle,
} from 'lucide-react';
import { ALL_LESSONS, LEVELS, getLevelById } from '../data/curriculum';
import { analyzeCodeRealtime, detectCommonSyntaxTips } from '../engine/errorTranslator';
import { analyzePythonicStyle } from '../engine/pythonicCoach';
import {
  executePythonCode,
  preloadPythonRuntime,
  subscribeRuntimeStatus,
  type RuntimeStatus,
} from '../engine/pythonRuntime';
import { playSoundEffect, selectCompletionSound } from '../engine/soundEffects';
import type { ExecutionResult, Lesson } from '../types/curriculum';
import { CodeEditor } from './CodeEditor';
import { ConceptVisualizer } from './ConceptVisualizer';
import { MoreExplanationPanel } from './MoreExplanationPanel';

interface LessonWorkspaceProps {
  lesson: Lesson;
  code: string;
  onCodeChange: (lessonId: string, nextCode: string) => void;
  completedIds: Set<string>;
  soundEnabled: boolean;
  onMarkCompleted: (lessonId: string) => void;
  onSelectLesson: (lessonId: string) => void;
  onBackToMap: () => void;
}

export function LessonWorkspace({
  lesson,
  code,
  onCodeChange,
  completedIds,
  soundEnabled,
  onMarkCompleted,
  onSelectLesson,
  onBackToMap,
}: LessonWorkspaceProps) {
  const [runtimeStatus, setRuntimeStatus] = useState<RuntimeStatus>('idle');
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [selectedExampleLine, setSelectedExampleLine] = useState(0);
  const [hintLevel, setHintLevel] = useState(0); // 0 = fechado, 1 = dica 1, 2 = dica 2, 3 = solução
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showMoreExplanation, setShowMoreExplanation] = useState(false);
  const moreExplanationRef = useRef<HTMLDivElement>(null);

  const level = getLevelById(lesson.levelId);
  const currentIndex = ALL_LESSONS.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIndex > 0 ? ALL_LESSONS[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < ALL_LESSONS.length - 1
      ? ALL_LESSONS[currentIndex + 1]
      : null;

  useEffect(() => {
    const unsub = subscribeRuntimeStatus(setRuntimeStatus);
    preloadPythonRuntime();
    return unsub;
  }, []);

  // Reseta estado visual da aula quando troca de lição
  useEffect(() => {
    setResult(null);
    setSelectedExampleLine(0);
    setHintLevel(0);
    setShowMoreExplanation(false);
  }, [lesson.id]);

  // Análise estática em tempo real (sem atraso) enquanto digita
  const liveDiagnostics = useMemo(() => analyzeCodeRealtime(code), [code]);
  const syntaxTips = useMemo(() => detectCommonSyntaxTips(code), [code]);
  const pythonicTips = useMemo(
    () => (result?.allPassed ? analyzePythonicStyle(code) : []),
    [result?.allPassed, code]
  );

  const liveChecksStatus = useMemo(
    () =>
      lesson.challenge.liveChecks.map((rule) => ({
        ...rule,
        matched: rule.check(code),
      })),
    [lesson.challenge.liveChecks, code]
  );

  const handleRun = async () => {
    setIsRunning(true);
    try {
      const execResult = await executePythonCode(code, lesson.challenge.pythonTestScript);
      setResult(execResult);
      if (execResult.allPassed) {
        const wasAlreadyCompleted = completedIds.has(lesson.id);
        const completedCountAfter = wasAlreadyCompleted
          ? completedIds.size
          : completedIds.size + 1;
        const soundEffect = selectCompletionSound({
          wasAlreadyCompleted,
          completedCountAfter,
          totalLessonsCount: ALL_LESSONS.length,
        });
        playSoundEffect(soundEffect, { enabled: soundEnabled });
        onMarkCompleted(lesson.id);
      }
    } finally {
      setIsRunning(false);
    }
  };

  const handleLoadExample = () => {
    onCodeChange(lesson.id, lesson.exampleCode);
    setResult(null);
  };

  const handleResetStarter = () => {
    onCodeChange(lesson.id, lesson.challenge.starterCode);
    setResult(null);
  };

  const handleApplySolution = () => {
    onCodeChange(lesson.id, lesson.challenge.solutionCode);
    setResult(null);
  };

  const handleLoadSnippetInEditor = (snippet: string) => {
    onCodeChange(lesson.id, snippet);
    setResult(null);
  };

  const handleToggleMoreExplanation = () => {
    setShowMoreExplanation((prev) => {
      const next = !prev;
      if (next) {
        requestAnimationFrame(() => {
          moreExplanationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
      return next;
    });
  };

  const isCompleted = completedIds.has(lesson.id);

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 py-5 sm:px-6 lg:px-8">
      {/* Compact Workspace Sub-toolbar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Trilha
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <List className="h-3.5 w-3.5" />
            Todas as aulas ({completedIds.size}/{ALL_LESSONS.length})
          </button>

          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium text-slate-700 dark:text-slate-200">
              Aula {String(lesson.number).padStart(2, '0')} de {ALL_LESSONS.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>{level.tierLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{lesson.durationMinutes} min</span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Concluída
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!prevLesson}
            onClick={() => prevLesson && onSelectLesson(prevLesson.id)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Anterior
          </button>
          <button
            type="button"
            disabled={!nextLesson}
            onClick={() => nextLesson && onSelectLesson(nextLesson.id)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            Próxima
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Main Two-Zone Interactive Learning Layout */}
      <div className="grid flex-1 grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* LEFT COLUMN: Simple Explanation + Analogy + Interactive Visualizer + Annotated Example + Challenge */}
        <section className="space-y-6 lg:col-span-6 lg:max-h-[calc(100vh-160px)] lg:overflow-y-auto lg:pr-2 custom-scroll">
          {/* Lesson Title & Plain Concept */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
            <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
              Módulo {level.order} · {level.title}
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {String(lesson.number).padStart(2, '0')}. {lesson.title}
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{lesson.subtitle}</p>

            <div className="mt-5 border-t border-slate-100 dark:border-slate-800 pt-5">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                Explicação simples
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                {lesson.conceptSummary}
              </p>
            </div>

            {/* Everyday Analogy (Clean hairline surface, no border-l-4 cliché) */}
            <div className="mt-5 rounded-lg border border-blue-100 dark:border-blue-900/60 bg-blue-50/50 dark:bg-blue-950/30 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-900 dark:text-blue-200">
                <BookOpen className="h-4 w-4 text-blue-700 dark:text-blue-400 shrink-0" />
                <span>{lesson.analogyTitle}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {lesson.analogyText}
              </p>
            </div>

            <div className="mt-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 px-4 py-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <strong className="font-semibold text-slate-900 dark:text-white">
                Regra de ouro:{' '}
              </strong>
              {lesson.keyRule}
            </div>

            {/* More Explanation Trigger Button */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800 pt-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Quer entender ainda melhor com mais exemplos e tirar dúvidas?
              </p>
              <button
                type="button"
                aria-expanded={showMoreExplanation}
                onClick={handleToggleMoreExplanation}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  showMoreExplanation
                    ? 'border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/50 text-blue-800 dark:text-blue-200 hover:bg-blue-100 dark:hover:bg-blue-950/70'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                <BookOpenText className="h-4 w-4" />
                {showMoreExplanation ? 'Ocultar mais explicação' : 'Mais explicação'}
                {showMoreExplanation ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Expanded Additional Explanation + Extra Examples + Contextual Gemini Chat */}
          {showMoreExplanation && (
            <div ref={moreExplanationRef}>
              <MoreExplanationPanel
                lesson={lesson}
                level={level}
                userCode={code}
                onLoadCodeInEditor={handleLoadSnippetInEditor}
                onClose={() => setShowMoreExplanation(false)}
              />
            </div>
          )}

          {/* Interactive Concept Simulator */}
          <ConceptVisualizer type={lesson.visualizer} />

          {/* Line-by-line interactive code explanation */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                  {lesson.exampleTitle}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Clique em qualquer linha do exemplo para entender o que ela faz.
                </p>
              </div>
              <button
                type="button"
                onClick={handleLoadExample}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors hover:bg-slate-100 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
              >
                Carregar exemplo no editor
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-lg border border-slate-800 dark:border-slate-700 bg-[#0F172A]">
              {lesson.exampleLines.map((item, idx) => {
                const isSelected = selectedExampleLine === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedExampleLine(idx)}
                    className={`flex w-full items-center gap-3 px-4 py-2 text-left font-mono text-xs transition-colors ${
                      isSelected
                        ? 'bg-blue-600/25 text-white'
                        : 'text-slate-300 hover:bg-slate-800/70'
                    }`}
                  >
                    <span className="w-4 text-right text-[11px] text-slate-500 tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="whitespace-pre">{item.code}</span>
                  </button>
                );
              })}
            </div>

            {lesson.exampleLines[selectedExampleLine] && (
              <div className="mt-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 px-4 py-3 text-sm text-slate-700 dark:text-slate-300">
                <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                  Linha {selectedExampleLine + 1}:{' '}
                </span>
                {lesson.exampleLines[selectedExampleLine].explanation}
              </div>
            )}
          </div>

          {/* Challenge Briefing & Progressive Hints */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              {lesson.challenge.title}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
              {lesson.challenge.instruction}
            </p>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              <strong className="font-semibold text-slate-700 dark:text-slate-200">
                Resultado esperado:{' '}
              </strong>
              {lesson.challenge.expectedSummary}
            </p>

            {/* Live structural checklist while typing */}
            <div className="mt-4 border-t border-slate-100 dark:border-slate-800 pt-4">
              <p className="mb-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                Guia em tempo real enquanto você digita:
              </p>
              <ul className="space-y-1.5">
                {liveChecksStatus.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400"
                  >
                    {item.matched ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <span className="h-4 w-4 shrink-0 rounded-full border border-slate-300 dark:border-slate-600" />
                    )}
                    <span
                      className={
                        item.matched ? 'font-medium text-emerald-800 dark:text-emerald-300' : ''
                      }
                    >
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Progressive Hints */}
            <div className="mt-5 border-t border-slate-100 dark:border-slate-800 pt-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setHintLevel((h) => (h < 1 ? 1 : h === 1 ? 2 : 0))}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
                >
                  <HelpCircle className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                  {hintLevel === 0
                    ? 'Preciso de uma dica'
                    : hintLevel === 1
                      ? 'Mostrar segunda dica'
                      : 'Esconder dicas'}
                </button>
                <button
                  type="button"
                  onClick={() => setHintLevel((h) => (h === 3 ? 0 : 3))}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 transition-colors hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
                >
                  {hintLevel === 3 ? 'Ocultar solução' : 'Ver solução explicada'}
                </button>
              </div>

              {hintLevel >= 1 && hintLevel < 3 && (
                <div className="mt-3 space-y-2">
                  <div className="rounded-lg border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
                    <strong>Dica 1: </strong>
                    {lesson.challenge.hints[0]}
                  </div>
                  {hintLevel >= 2 && (
                    <div className="rounded-lg border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
                      <strong>Dica 2: </strong>
                      {lesson.challenge.hints[1]}
                    </div>
                  )}
                </div>
              )}

              {hintLevel === 3 && (
                <div className="mt-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                      Solução de referência
                    </span>
                    <button
                      type="button"
                      onClick={handleApplySolution}
                      className="rounded-md bg-slate-900 dark:bg-blue-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-slate-800 dark:hover:bg-blue-700 whitespace-nowrap shrink-0"
                    >
                      Copiar para o editor
                    </button>
                  </div>
                  <pre className="mt-2 overflow-x-auto rounded-lg border border-transparent dark:border-slate-800 bg-slate-900 dark:bg-slate-950 p-3 font-mono text-xs text-emerald-300">
                    {lesson.challenge.solutionCode}
                  </pre>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {lesson.challenge.solutionExplanation}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: Code Editor + Run Controls + Real-Time Console & Feedback */}
        <section className="flex flex-col gap-4 lg:col-span-6 lg:sticky lg:top-20">
          {/* Editor Header & Action Bar */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  Editor Python interativo
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {runtimeStatus === 'loading'
                    ? 'Preparando interpretador Python no navegador...'
                    : runtimeStatus === 'fallback'
                      ? 'Modo local básico ativo'
                      : 'Pronto · Atalho: Ctrl + Enter para executar'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetStarter}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Restaurar
                </button>
                <button
                  type="button"
                  onClick={handleRun}
                  disabled={isRunning}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  {isRunning ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Executando...
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      Executar e verificar
                    </>
                  )}
                </button>
              </div>
            </div>

            <CodeEditor
              value={code}
              onChange={(next) => onCodeChange(lesson.id, next)}
              onRun={handleRun}
              errorLine={result?.error?.lineNumber ?? null}
              liveDiagnostics={liveDiagnostics}
              minHeightClass="min-h-[280px]"
            />
          </div>

          {/* Output & Real-Time Feedback Panel */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-slate-600 dark:text-slate-400" />
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  Saída e feedback em tempo real
                </h3>
              </div>
              {result && (
                <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                  {result.durationMs} ms
                </span>
              )}
            </div>

            {!result ? (
              <div className="py-8 text-center">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  Clique em &quot;Executar e verificar&quot; para testar seu código.
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Você verá o resultado do seu programa e a correção automática de cada critério.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                {/* Success Celebration Banner */}
                {result.allPassed && (
                  <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/30 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <div>
                          <p className="text-sm font-semibold text-emerald-950 dark:text-emerald-200">
                            Desafio concluído com sucesso!
                          </p>
                          <p className="mt-0.5 text-xs text-emerald-800 dark:text-emerald-300">
                            Seu código passou em todas as verificações reais de Python.
                          </p>
                        </div>
                      </div>
                      {nextLesson && (
                        <button
                          type="button"
                          onClick={() => onSelectLesson(nextLesson.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0"
                        >
                          Ir para Aula {nextLesson.number}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Friendly Translated Error Box */}
                {result.error && (
                  <div className="rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/30 p-4">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
                      <div className="flex-1 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-sm font-semibold text-red-950 dark:text-red-200">
                            {result.error.title}
                          </h4>
                          {result.error.lineNumber && (
                            <span className="font-mono text-xs font-medium text-red-700 dark:text-red-400 tabular-nums">
                              · Linha {result.error.lineNumber}
                            </span>
                          )}
                        </div>
                        <p className="text-xs leading-relaxed text-red-900 dark:text-red-200/90">
                          {result.error.explanation}
                        </p>
                        <div className="rounded-lg border border-red-200/80 dark:border-red-900/50 bg-white dark:bg-slate-900 px-3 py-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                          <strong className="font-semibold text-slate-900 dark:text-white">
                            Como resolver:{' '}
                          </strong>
                          {result.error.howToFix}
                        </div>
                        <details className="text-[11px] text-red-800/80 dark:text-red-300/80">
                          <summary className="cursor-pointer font-medium hover:text-red-950 dark:hover:text-red-200">
                            Ver mensagem original do Python
                          </summary>
                          <code className="mt-1 block rounded bg-red-100/70 dark:bg-red-950/60 px-2 py-1 font-mono">
                            {result.error.rawMessage}
                          </code>
                        </details>
                      </div>
                    </div>
                  </div>
                )}

                {/* Terminal Output */}
                <div>
                  <p className="mb-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Tela de saída (print)
                  </p>
                  <div className="min-h-[64px] rounded-lg border border-transparent dark:border-slate-800 bg-slate-950 p-3.5 font-mono text-xs leading-relaxed text-slate-100 whitespace-pre-wrap">
                    {result.stdout ? (
                      result.stdout
                    ) : (
                      <span className="text-slate-500">
                        (Nenhuma saída exibida com print nesta execução)
                      </span>
                    )}
                  </div>
                </div>

                {/* Automated Test Case Feedback */}
                {result.testResults.length > 0 && (
                  <div>
                    <p className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
                      Verificação automática do desafio
                    </p>
                    <div className="space-y-2">
                      {result.testResults.map((test, idx) => (
                        <div
                          key={idx}
                          className={`rounded-lg border p-3 text-xs ${
                            test.passed
                              ? 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/30'
                              : 'border-amber-200 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/30'
                          }`}
                        >
                          <div className="flex items-center gap-2 font-semibold">
                            {test.passed ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <XCircle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                            )}
                            <span
                              className={
                                test.passed
                                  ? 'text-emerald-950 dark:text-emerald-200'
                                  : 'text-amber-950 dark:text-amber-200'
                              }
                            >
                              {test.name}
                            </span>
                          </div>
                          <p
                            className={`mt-1 pl-6 leading-relaxed ${
                              test.passed
                                ? 'text-emerald-800 dark:text-emerald-300'
                                : 'text-amber-900 dark:text-amber-300'
                            }`}
                          >
                            {test.feedback}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Pythonic Code & PEP 8 Readability Tips (shown after passing a challenge) */}
          {result?.allPassed && (
            <div
              role="region"
              aria-label="Dicas de Código Pythônico (PEP 8)"
              className="rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/50 dark:bg-blue-950/25 p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-200/70 dark:border-blue-900/50 pb-3">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    Dicas de Código Pythônico (PEP 8)
                  </h3>
                </div>
                <span className="text-xs font-medium text-blue-800 dark:text-blue-300 tabular-nums">
                  {pythonicTips.length === 0
                    ? 'Estilo exemplar'
                    : pythonicTips.length === 1
                      ? '1 sugestão de legibilidade'
                      : `${pythonicTips.length} sugestões de legibilidade`}
                </span>
              </div>

              {pythonicTips.length === 0 ? (
                <div className="mt-3.5 flex items-start gap-2.5 rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-slate-900 p-3.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <div className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    <strong className="font-semibold text-slate-900 dark:text-white">
                      Parabéns — seu código já está super pythônico!{' '}
                    </strong>
                    Espaçamento limpo, boa legibilidade e aderente ao guia oficial PEP 8 do Python.
                  </div>
                </div>
              ) : (
                <div className="mt-3.5 space-y-3">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    Seu código já funciona perfeitamente! Agora, que tal deixá-lo ainda mais limpo
                    e profissional seguindo o padrão <strong>PEP 8</strong> do Python?
                  </p>

                  {pythonicTips.map((tip) => (
                    <div
                      key={tip.id}
                      className="rounded-lg border border-blue-200/80 dark:border-blue-900/60 bg-white dark:bg-slate-900 p-4"
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-blue-700 dark:text-blue-400">
                          {tip.category}
                        </span>
                        {tip.lineNumber && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">Linha {tip.lineNumber}</span>
                          </>
                        )}
                      </div>

                      <h4 className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {tip.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        {tip.explanation}
                      </p>

                      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <div className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-2.5 py-2">
                          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            Como está agora
                          </div>
                          <pre className="mt-0.5 overflow-x-auto font-mono text-[11px] text-slate-800 dark:text-slate-200">
                            {tip.before}
                          </pre>
                        </div>
                        <div className="rounded-md border border-blue-200/70 dark:border-blue-900/60 bg-blue-50/50 dark:bg-blue-950/40 px-2.5 py-2">
                          <div className="text-[11px] font-medium text-blue-800 dark:text-blue-300">
                            Jeito mais pythônico (PEP 8)
                          </div>
                          <pre className="mt-0.5 overflow-x-auto font-mono text-[11px] text-blue-950 dark:text-blue-200">
                            {tip.after}
                          </pre>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Friendly Beginner Syntax Hint Panel (rendered right below the feedback panel) */}
          {syntaxTips.length > 0 && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/25 p-5"
            >
              <div className="flex items-center justify-between gap-2 border-b border-amber-200/70 dark:border-amber-900/50 pb-3">
                <div className="flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <h3 className="font-display text-sm font-semibold text-amber-950 dark:text-amber-200">
                    Dica amigável de sintaxe
                  </h3>
                </div>
                <span className="text-xs font-medium text-amber-800 dark:text-amber-300 tabular-nums">
                  {syntaxTips.length === 1
                    ? '1 ajuste sugerido'
                    : `${syntaxTips.length} ajustes sugeridos`}
                </span>
              </div>

              <div className="mt-3.5 space-y-3">
                {syntaxTips.map((tip) => (
                  <div
                    key={`${tip.id}-${tip.lineNumber}`}
                    className="rounded-lg border border-amber-200/80 dark:border-amber-900/50 bg-white dark:bg-slate-900 p-3.5"
                  >
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-mono text-xs font-semibold text-amber-700 dark:text-amber-400 tabular-nums">
                        Linha {tip.lineNumber}
                      </span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                        ·
                      </span>
                      <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {tip.title}
                      </h4>
                    </div>

                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {tip.explanation}
                    </p>

                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <div className="rounded-md border border-red-100 dark:border-red-900/50 bg-red-50/50 dark:bg-red-950/30 px-2.5 py-2">
                        <div className="text-[11px] font-medium text-red-700 dark:text-red-400">
                          Evite assim
                        </div>
                        <pre className="mt-0.5 overflow-x-auto font-mono text-[11px] text-red-950 dark:text-red-200">
                          {tip.exampleWrong}
                        </pre>
                      </div>
                      <div className="rounded-md border border-emerald-100 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-950/30 px-2.5 py-2">
                        <div className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                          Prefira assim
                        </div>
                        <pre className="mt-0.5 overflow-x-auto font-mono text-[11px] text-emerald-950 dark:text-emerald-200">
                          {tip.exampleRight}
                        </pre>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Slide-over Lesson Index Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-start bg-slate-900/40 dark:bg-slate-950/70 backdrop-blur-[1px]"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="flex h-full w-full max-w-md flex-col border-r border-transparent dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-5 py-4">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Todas as 18 aulas
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {completedIds.size} de {ALL_LESSONS.length} concluídas
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Fechar índice de aulas"
                className="rounded-lg p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 custom-scroll">
              {LEVELS.map((lv) => {
                const lvLessons = ALL_LESSONS.filter((l) => l.levelId === lv.id);
                return (
                  <div key={lv.id} className="mb-5">
                    <div className="mb-2 px-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Módulo {lv.order} · {lv.title}
                    </div>
                    <div className="space-y-1">
                      {lvLessons.map((item) => {
                        const active = item.id === lesson.id;
                        const done = completedIds.has(item.id);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              onSelectLesson(item.id);
                              setDrawerOpen(false);
                            }}
                            className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-xs transition-colors ${
                              active
                                ? 'bg-blue-50 dark:bg-blue-950/50 font-semibold text-blue-900 dark:text-blue-200'
                                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-mono tabular-nums ${
                                  done
                                    ? 'bg-emerald-600 text-white'
                                    : active
                                      ? 'bg-blue-600 text-white'
                                      : 'border border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-400'
                                }`}
                              >
                                {done ? <Check className="h-3 w-3" /> : item.number}
                              </span>
                              <span className="truncate">{item.title}</span>
                            </div>
                            {active ? (
                              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
                            ) : (
                              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
