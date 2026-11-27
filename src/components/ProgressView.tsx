import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { ALL_LESSONS, LEVELS } from '../data/curriculum';

interface ProgressViewProps {
  completedIds: Set<string>;
  onOpenLesson: (lessonId: string) => void;
  onResetProgress: () => void;
}

export function ProgressView({
  completedIds,
  onOpenLesson,
  onResetProgress,
}: ProgressViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const total = ALL_LESSONS.length;
  const completed = completedIds.size;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  const nextLesson = ALL_LESSONS.find((l) => !completedIds.has(l.id)) ?? ALL_LESSONS[0];

  const currentRank =
    completed === 0
      ? 'Recém-chegado'
      : completed < 4
        ? 'Explorador de Fundamentos'
        : completed < 8
          ? 'Construtor de Lógica'
          : completed < 12
            ? 'Desenvolvedor Intermediário'
            : completed < 16
              ? 'Programador Python Avançado'
              : completed < total
                ? 'Candidato a Especialista'
                : 'Especialista em Python';

  return (
    <main className="mx-auto w-full max-w-[1000px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
            Seu avanço real salvo neste navegador
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Progresso na Trilha
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Estágio atual:{' '}
            <strong className="text-slate-900 dark:text-white">{currentRank}</strong>
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenLesson(nextLesson.id)}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:hover:bg-blue-500 whitespace-nowrap shrink-0"
        >
          {completed === total
            ? 'Revisar Aula 01'
            : `Ir para próxima: Aula ${String(nextLesson.number).padStart(2, '0')}`}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Overall progress bar */}
      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Conclusão geral do curso
          </h2>
          <span className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
            {completed} de {total} aulas ({percent}%)
          </span>
        </div>
        <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full bg-emerald-600 transition-transform duration-300 origin-left dark:bg-emerald-500"
            style={{ transform: `scaleX(${completed / total})` }}
          />
        </div>
      </section>

      {/* Progress by Module */}
      <section className="mt-8 space-y-5">
        {LEVELS.map((lv) => {
          const lvLessons = ALL_LESSONS.filter((l) => l.levelId === lv.id);
          const lvDone = lvLessons.filter((l) => completedIds.has(l.id)).length;
          const lvPct = Math.round((lvDone / lvLessons.length) * 100);

          return (
            <div
              key={lv.id}
              className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Módulo {lv.order} · {lv.tierLabel}
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {lv.title}
                  </h3>
                </div>
                <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                  {lvDone}/{lvLessons.length} ({lvPct}%)
                </span>
              </div>

              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full bg-blue-600 transition-transform duration-300 origin-left dark:bg-blue-500"
                  style={{ transform: `scaleX(${lvDone / lvLessons.length})` }}
                />
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {lvLessons.map((lesson) => {
                  const done = completedIds.has(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => onOpenLesson(lesson.id)}
                      className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 px-3.5 py-2.5 text-left text-xs transition-colors hover:border-blue-300 hover:bg-slate-50 dark:border-slate-800 dark:hover:border-blue-500/60 dark:hover:bg-slate-800/70"
                    >
                      <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                        {String(lesson.number).padStart(2, '0')}. {lesson.title}
                      </span>
                      {done ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Concluída
                        </span>
                      ) : (
                        <span className="text-slate-400 dark:text-slate-500 shrink-0">
                          Pendente
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      {/* Safe inline reset progress option */}
      <section className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Deseja recomeçar a trilha do zero? Isso limpa as marcações de aulas concluídas e códigos
          salvos.
        </p>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:border-red-200 hover:text-red-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-red-800 dark:hover:text-red-400 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reiniciar progresso
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-red-700 dark:text-red-400">
              Confirmar reinício?
            </span>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 whitespace-nowrap shrink-0"
            >
              Sim, zerar tudo
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
            >
              Cancelar
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
