import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/curriculum';
import type { GlossaryTerm } from '../types/curriculum';

interface GlossaryViewProps {
  onTryInSandbox: (code: string) => void;
}

const CATEGORIES: Array<'Todos' | GlossaryTerm['category']> = [
  'Todos',
  'Fundamentos',
  'Lógica',
  'Estruturas',
  'Avançado',
];

export function GlossaryView({ onTryInSandbox }: GlossaryViewProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'Todos' | GlossaryTerm['category']>('Todos');

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const catMatch = category === 'Todos' || item.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.simpleMeaning.toLowerCase().includes(q) ||
        item.analogy.toLowerCase().includes(q) ||
        (item.englishOrigin && item.englishOrigin.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Glossário sem jargão
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Esqueceu o significado de alguma palavra em inglês ou termo técnico? Consulte aqui uma
          explicação direta em português do dia a dia e teste o exemplo na hora.
        </p>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar termo (ex: variável, loop, yield)..."
            aria-label="Buscar termo no glossário"
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>

        <div
          role="tablist"
          aria-label="Filtrar termos por categoria"
          className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800/80"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              onClick={() => setCategory(cat)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredTerms.length === 0 ? (
        <div className="mt-10 rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Nenhum termo encontrado para &quot;{query}&quot;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('Todos');
            }}
            className="mt-3 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
          >
            Limpar busca
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredTerms.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-medium text-blue-700 dark:text-blue-400">
                    {item.category}
                  </span>
                  {item.englishOrigin && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Do inglês: {item.englishOrigin}</span>
                    </>
                  )}
                </div>

                <h2 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {item.term}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.simpleMeaning}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  <strong className="font-semibold text-slate-700 dark:text-slate-200">
                    Na vida real:{' '}
                  </strong>
                  {item.analogy}
                </p>

                <pre className="mt-3 overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2.5 font-mono text-xs text-emerald-300">
                  {item.example}
                </pre>
              </div>

              <div className="mt-4 flex justify-end border-t border-slate-100 pt-3 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => onTryInSandbox(item.example + '\n')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 whitespace-nowrap shrink-0"
                >
                  Testar no Laboratório
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
