import { useState } from 'react';
import { ArrowRight, CheckCircle2, Play } from 'lucide-react';
import { ALL_LESSONS, LEVELS } from '../data/curriculum';
import type { SkillLevelId } from '../types/curriculum';
import { DynamicLearningPath } from './DynamicLearningPath';

interface CurriculumMapProps {
  completedIds: Set<string>;
  currentLessonId: string;
  onStartLesson: (lessonId: string) => void;
  onOpenSandbox: () => void;
  isDark?: boolean;
}

export function CurriculumMap({
  completedIds,
  currentLessonId,
  onStartLesson,
  onOpenSandbox,
  isDark = false,
}: CurriculumMapProps) {
  const [selectedLevel, setSelectedLevel] = useState<'all' | SkillLevelId>('all');

  const visibleLevels =
    selectedLevel === 'all'
      ? LEVELS
      : LEVELS.filter((lv) => lv.id === selectedLevel);

  const completedCount = completedIds.size;
  const totalCount = ALL_LESSONS.length;
  const nextRecommended =
    ALL_LESSONS.find((l) => !completedIds.has(l.id)) ?? ALL_LESSONS[0];

  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      {/* Editorial 2-Column Hero Section */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
              Curso interativo de Python em português · Do zero ao especialista
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl leading-[1.12]">
              Aprenda a programar em Python, mesmo nunca tendo visto código na vida.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Cada conceito é explicado em português simples, com analogias do cotidiano,
              simulações interativas e desafios práticos corrigidos em tempo real direto no
              navegador — sem precisar instalar nada.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onStartLesson(nextRecommended.id)}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
            >
              <Play className="h-4 w-4" />
              {completedCount === 0
                ? 'Começar na Aula 01'
                : `Continuar: Aula ${String(nextRecommended.number).padStart(2, '0')}`}
            </button>

            <button
              type="button"
              onClick={onOpenSandbox}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-5 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              Abrir Laboratório Livre
            </button>
          </div>
        </div>

        {/* Dynamic Isometric Learning Path (grey by default, paints green per completed lesson) */}
        <div className="lg:col-span-5">
          <DynamicLearningPath
            completedIds={completedIds}
            currentLessonId={currentLessonId}
            onSelectLesson={onStartLesson}
            isDark={isDark}
          />
        </div>
      </section>

      {/* Clean Full-Width Summary Row (No pill clutter, tabular figures) */}
      <section className="mt-10 grid grid-cols-2 gap-6 border-y border-slate-200 dark:border-slate-800 py-6 sm:grid-cols-4">
        <div>
          <div className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {completedCount}/{totalCount}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Aulas concluídas
          </div>
        </div>
        <div>
          <div className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            5 níveis
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Do absoluto zero ao especialista
          </div>
        </div>
        <div>
          <div className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Python real
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Executado ao vivo no navegador
          </div>
        </div>
        <div>
          <div className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            100% pt-BR
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Erros traduzidos sem jargão
          </div>
        </div>
      </section>

      {/* Level Filter Tabs (Interactive Filter Control) */}
      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Trilha de Aprendizado
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Siga em ordem ou escolha qualquer módulo abaixo para praticar imediatamente.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar módulos por nível"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-transparent dark:border-slate-800 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedLevel === 'all'}
              onClick={() => setSelectedLevel('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedLevel === 'all'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Todos (18)
            </button>
            {LEVELS.map((lv) => (
              <button
                key={lv.id}
                type="button"
                role="tab"
                aria-selected={selectedLevel === lv.id}
                onClick={() => setSelectedLevel(lv.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedLevel === lv.id
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {lv.order}. {lv.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Progressive Modules List */}
        <div className="mt-8 space-y-10">
          {visibleLevels.map((lv) => {
            const lessonsInLevel = ALL_LESSONS.filter((l) => l.levelId === lv.id);
            const doneInLevel = lessonsInLevel.filter((l) => completedIds.has(l.id)).length;

            return (
              <div key={lv.id}>
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-blue-700 dark:text-blue-400">
                        Módulo {lv.order}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{lv.tierLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {doneInLevel} de {lessonsInLevel.length} concluídas
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                      {lv.title}
                    </h3>
                    <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-400">
                      {lv.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {lessonsInLevel.map((lesson) => {
                    const isDone = completedIds.has(lesson.id);
                    const isCurrent = currentLessonId === lesson.id;

                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => onStartLesson(lesson.id)}
                        className={`group flex flex-col justify-between rounded-xl border p-5 text-left transition-colors ${
                          isCurrent
                            ? 'border-blue-300 dark:border-blue-600/80 bg-white dark:bg-slate-900'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                            <span className="font-mono font-medium text-slate-600 dark:text-slate-400 tabular-nums">
                              Aula {String(lesson.number).padStart(2, '0')} ·{' '}
                              {lesson.durationMinutes} min
                            </span>
                            {isDone ? (
                              <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Concluída
                              </span>
                            ) : isCurrent ? (
                              <span className="font-semibold text-blue-700 dark:text-blue-400">
                                Em andamento
                              </span>
                            ) : (
                              <span>Disponível</span>
                            )}
                          </div>

                          <h4 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                            {lesson.title}
                          </h4>
                          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            {lesson.subtitle}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-3 text-xs font-medium text-blue-700 dark:text-blue-400">
                          <span>{isDone ? 'Revisar desafio' : 'Abrir aula interativa'}</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
