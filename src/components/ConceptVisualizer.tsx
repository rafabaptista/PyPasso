import { useState } from 'react';
import { ArrowRight, CheckCircle2, Play, RotateCcw, XCircle } from 'lucide-react';
import type { VisualizerType } from '../types/curriculum';

interface ConceptVisualizerProps {
  type: VisualizerType;
}

export function ConceptVisualizer({ type }: ConceptVisualizerProps) {
  switch (type) {
    case 'print-screen':
      return <PrintScreenDemo />;
    case 'variable-boxes':
      return <VariableBoxesDemo />;
    case 'data-types':
      return <DataTypesDemo />;
    case 'fstring-builder':
      return <FStringBuilderDemo />;
    case 'if-traffic-light':
      return <TrafficLightDemo />;
    case 'boolean-gates':
      return <BooleanGatesDemo />;
    case 'for-loop-stepper':
      return <ForLoopStepperDemo />;
    case 'while-battery':
      return <WhileBatteryDemo />;
    case 'list-indices':
      return <ListIndicesDemo />;
    case 'dict-phonebook':
      return <DictPhonebookDemo />;
    case 'function-blender':
      return <FunctionBlenderDemo />;
    case 'try-safety-net':
      return <TrySafetyNetDemo />;
    case 'comprehension-filter':
      return <ComprehensionFilterDemo />;
    case 'flexible-args':
      return <FlexibleArgsDemo />;
    case 'class-blueprint':
      return <ClassBlueprintDemo />;
    case 'inheritance-tree':
      return <InheritanceTreeDemo />;
    case 'generator-tickets':
      return <GeneratorTicketsDemo />;
    case 'decorator-gift':
      return <DecoratorGiftDemo />;
  }
}

function DemoFrame({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
      <div className="mb-4">
        <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
          {title}
        </h4>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

function PrintScreenDemo() {
  const [text, setText] = useState('Olá, Brasil!');
  return (
    <DemoFrame
      title="Experimente ver como o print() funciona"
      subtitle="Digite qualquer frase na caixa abaixo e veja o comando Python e o resultado na tela."
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-transparent dark:border-slate-800 bg-slate-900 dark:bg-slate-950 px-3.5 py-2.5 font-mono text-sm text-slate-100">
          <span className="text-sky-400">print</span>
          <span className="text-slate-400">(&quot;</span>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={32}
            aria-label="Mensagem dentro do print"
            className="min-w-[140px] flex-1 rounded bg-slate-800 px-2 py-0.5 text-emerald-300 focus:outline-none focus:ring-1 focus:ring-blue-400"
          />
          <span className="text-slate-400">&quot;)</span>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-3.5 py-2.5">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 shrink-0">
            Tela do computador:
          </span>
          <span className="font-mono text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
            {text || '(linha vazia)'}
          </span>
        </div>
      </div>
    </DemoFrame>
  );
}

function VariableBoxesDemo() {
  const [nome, setNome] = useState('Clara');
  const [idade, setIdade] = useState(28);
  return (
    <DemoFrame
      title="Veja as caixinhas na memória"
      subtitle="Clique nos botões para trocar o conteúdo guardado dentro de cada variável."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
              nome
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">texto (str)</span>
          </div>
          <div className="mt-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono text-sm font-medium text-slate-900 dark:text-slate-100">
            &quot;{nome}&quot;
          </div>
          <div className="mt-2.5 flex gap-1.5">
            {['Clara', 'Pedro', 'Bia'].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setNome(opt)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  nome === opt
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
              idade
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">número (int)</span>
          </div>
          <div className="mt-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono text-sm font-medium text-slate-900 dark:text-slate-100 tabular-nums">
            {idade}
          </div>
          <div className="mt-2.5 flex gap-1.5">
            {[18, 28, 42].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setIdade(opt)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  idade === opt
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}

function DataTypesDemo() {
  const [mode, setMode] = useState<'int' | 'float' | 'str'>('int');
  const data = {
    int: {
      label: 'Números inteiros (int)',
      expr: '10 + 10',
      result: '20',
      note: 'Sem aspas e sem ponto: o Python soma matematicamente.',
    },
    float: {
      label: 'Decimais com ponto (float)',
      expr: '4.50 * 2',
      result: '9.0',
      note: 'Use ponto para centavos. O resultado mantém casa decimal.',
    },
    str: {
      label: 'Textos com aspas (str)',
      expr: '"10" + "10"',
      result: '"1010"',
      note: 'Com aspas, o Python trata como texto e gruda um no outro em vez de somar!',
    },
  }[mode];

  return (
    <DemoFrame
      title="Compare como o Python trata cada tipo"
      subtitle="Alterne os tipos para notar a diferença entre texto e número."
    >
      <div className="mb-3 flex flex-wrap gap-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
        {(
          [
            ['int', 'Inteiro (int)'],
            ['float', 'Decimal (float)'],
            ['str', 'Texto (str)'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            className={`flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              mode === id
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-transparent dark:border-slate-800 bg-slate-900 dark:bg-slate-950 px-4 py-3 font-mono text-sm">
        <span className="text-slate-200">{data.expr}</span>
        <div className="flex items-center gap-2 text-emerald-400">
          <ArrowRight className="h-4 w-4 text-slate-500" />
          <span className="font-semibold">{data.result}</span>
        </div>
      </div>
      <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
        {data.note}
      </p>
    </DemoFrame>
  );
}

function FStringBuilderDemo() {
  const [nome, setNome] = useState('Marina');
  const [cidade, setCidade] = useState('Recife');
  return (
    <DemoFrame
      title="Monte uma f-string ao vivo"
      subtitle="Troque os valores e observe as lacunas entre {chaves} sendo preenchidas."
    >
      <div className="mb-3 flex flex-wrap gap-2">
        {['Marina', 'Diego', 'Sofia'].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setNome(n)}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              nome === n
                ? 'bg-blue-600 text-white'
                : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            nome = &quot;{n}&quot;
          </button>
        ))}
        {['Recife', 'Curitiba', 'Manaus'].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCidade(c)}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              cidade === c
                ? 'bg-emerald-600 text-white'
                : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            cidade = &quot;{c}&quot;
          </button>
        ))}
      </div>
      <div className="rounded-lg border border-transparent dark:border-slate-800 bg-slate-900 dark:bg-slate-950 px-3.5 py-2.5 font-mono text-xs text-slate-200">
        <span className="text-amber-300">f</span>&quot;Olá,{' '}
        <span className="text-blue-300">{'{nome}'}</span>! Tudo bem em{' '}
        <span className="text-emerald-300">{'{cidade}'}</span>?&quot;
      </div>
      <div className="mt-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:text-slate-100">
        Olá, <span className="text-blue-700 dark:text-blue-400">{nome}</span>! Tudo bem em{' '}
        <span className="text-emerald-700 dark:text-emerald-400">{cidade}</span>?
      </div>
    </DemoFrame>
  );
}

function TrafficLightDemo() {
  const [cor, setCor] = useState<'verde' | 'amarelo' | 'vermelho'>('verde');
  const branches = [
    {
      key: 'verde' as const,
      code: 'if cor == "verde":',
      action: 'print("Siga em frente")',
    },
    {
      key: 'amarelo' as const,
      code: 'elif cor == "amarelo":',
      action: 'print("Reduza a velocidade")',
    },
    {
      key: 'vermelho' as const,
      code: 'else:',
      action: 'print("Pare o carro")',
    },
  ];
  return (
    <DemoFrame
      title="Simulador de decisão (if / elif / else)"
      subtitle="Escolha a cor do semáforo e veja qual único bloco o Python executa."
    >
      <div className="mb-3 flex flex-wrap gap-2">
        {(
          [
            ['verde', 'Verde'],
            ['amarelo', 'Amarelo'],
            ['vermelho', 'Vermelho'],
          ] as const
        ).map(([val, label]) => (
          <button
            key={val}
            type="button"
            onClick={() => setCor(val)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              cor === val
                ? 'bg-slate-900 dark:bg-blue-600 text-white'
                : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            cor = &quot;{label.toLowerCase()}&quot;
          </button>
        ))}
      </div>
      <div className="space-y-2">
        {branches.map((b) => {
          const active = cor === b.key;
          return (
            <div
              key={b.key}
              className={`rounded-lg border px-3.5 py-2 font-mono text-xs transition-colors ${
                active
                  ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-200'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-slate-400 dark:text-slate-500'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span>{b.code}</span>
                <span className="font-sans text-[11px] font-semibold">
                  {active ? 'Executado' : 'Ignorado'}
                </span>
              </div>
              <div className="pl-4 pt-0.5">{b.action}</div>
            </div>
          );
        })}
      </div>
    </DemoFrame>
  );
}

function BooleanGatesDemo() {
  const [temIngresso, setTemIngresso] = useState(true);
  const [maior18, setMaior18] = useState(false);
  const resAnd = temIngresso && maior18;
  const resOr = temIngresso || maior18;

  return (
    <DemoFrame
      title="Compare AND vs OR ao vivo"
      subtitle="Ligue ou desligue cada condição e veja o resultado lógico."
    >
      <div className="mb-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTemIngresso((v) => !v)}
          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            temIngresso
              ? 'border-blue-600 bg-blue-600 text-white'
              : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          tem_ingresso = {temIngresso ? 'True' : 'False'}
        </button>
        <button
          type="button"
          onClick={() => setMaior18((v) => !v)}
          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            maior18
              ? 'border-blue-600 bg-blue-600 text-white'
              : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          maior_18 = {maior18 ? 'True' : 'False'}
        </button>
      </div>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-3.5 py-2.5 text-xs">
          <span className="font-mono text-slate-700 dark:text-slate-300">
            ingresso and maior_18
          </span>
          <span
            className={`inline-flex items-center gap-1 font-semibold ${
              resAnd
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-red-700 dark:text-red-400'
            }`}
          >
            {resAnd ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
            {resAnd ? 'True' : 'False'}
          </span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-3.5 py-2.5 text-xs">
          <span className="font-mono text-slate-700 dark:text-slate-300">
            ingresso or maior_18
          </span>
          <span
            className={`inline-flex items-center gap-1 font-semibold ${
              resOr
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-red-700 dark:text-red-400'
            }`}
          >
            {resOr ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
            {resOr ? 'True' : 'False'}
          </span>
        </div>
      </div>
    </DemoFrame>
  );
}

function ForLoopStepperDemo() {
  const [step, setStep] = useState(0);
  const numbers = [1, 2, 3, 4, 5];
  const soma = numbers.slice(0, step).reduce((acc, n) => acc + n, 0);

  return (
    <DemoFrame
      title="Acompanhe cada volta do laço for"
      subtitle="Clique em Próxima volta para ver numero e soma mudarem passo a passo."
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {numbers.map((n, idx) => {
          const isCurrent = idx === step - 1;
          const isDone = idx < step - 1;
          return (
            <div
              key={n}
              className={`flex h-9 w-9 items-center justify-center rounded-lg border font-mono text-sm font-semibold tabular-nums transition-colors ${
                isCurrent
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : isDone
                    ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500'
              }`}
            >
              {n}
            </div>
          );
        })}
        <div className="ml-auto font-mono text-xs text-slate-700 dark:text-slate-300 tabular-nums">
          soma = <strong className="text-slate-900 dark:text-white">{soma}</strong>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setStep((s) => (s < numbers.length ? s + 1 : s))}
          disabled={step >= numbers.length}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 disabled:opacity-40 whitespace-nowrap shrink-0"
        >
          <Play className="h-3.5 w-3.5" />
          {step >= numbers.length ? 'Loop finalizado' : `Próxima volta (n = ${numbers[step]})`}
        </button>
        <button
          type="button"
          onClick={() => setStep(0)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reiniciar
        </button>
      </div>
    </DemoFrame>
  );
}

function WhileBatteryDemo() {
  const [saldo, setSaldo] = useState(0);
  const [meses, setMeses] = useState(0);
  const running = saldo < 200;

  return (
    <DemoFrame
      title="Veja a condição do while em ação"
      subtitle="Enquanto saldo < 200 for True, o loop continua guardando R$ 50."
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-3.5 py-2.5 text-xs">
        <span className="font-mono text-slate-800 dark:text-slate-200 tabular-nums">
          saldo = {saldo} · meses = {meses}
        </span>
        <span
          className={`font-semibold ${
            running ? 'text-blue-700 dark:text-blue-400' : 'text-emerald-700 dark:text-emerald-400'
          }`}
        >
          {running ? 'saldo < 200 é True (continua)' : 'saldo < 200 é False (parou!)'}
        </span>
      </div>
      <div className="mb-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full bg-blue-600 transition-transform duration-200 origin-left"
          style={{ transform: `scaleX(${Math.min(saldo / 200, 1)})` }}
        />
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={!running}
          onClick={() => {
            setSaldo((s) => s + 50);
            setMeses((m) => m + 1);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 disabled:opacity-40 whitespace-nowrap shrink-0"
        >
          <Play className="h-3.5 w-3.5" />
          Guardar +50 (próximo mês)
        </button>
        <button
          type="button"
          onClick={() => {
            setSaldo(0);
            setMeses(0);
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Zerar
        </button>
      </div>
    </DemoFrame>
  );
}

function ListIndicesDemo() {
  const [itens, setItens] = useState(['maçã', 'banana', 'uva']);
  const [selected, setSelected] = useState(0);
  const extras = ['manga', 'kiwi', 'pera'];

  return (
    <DemoFrame
      title="Explore os índices de uma lista"
      subtitle="Clique em qualquer vagão para ver qual índice Python acessa aquele item."
    >
      <div className="mb-3 flex flex-wrap gap-2">
        {itens.map((item, idx) => (
          <button
            key={`${item}-${idx}`}
            type="button"
            onClick={() => setSelected(idx)}
            className={`rounded-lg border px-3 py-2 text-left font-mono text-xs transition-colors ${
              selected === idx
                ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/50 text-blue-950 dark:text-blue-200'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
              [{idx}]
            </div>
            <div className="font-semibold">&quot;{item}&quot;</div>
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <code className="rounded border border-transparent dark:border-slate-800 bg-slate-900 dark:bg-slate-950 px-2.5 py-1 text-emerald-300">
          frutas[{selected}] → &quot;{itens[selected]}&quot;
        </code>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={itens.length >= 6}
            onClick={() => {
              const next = extras[itens.length - 3];
              if (next) setItens((prev) => [...prev, next]);
            }}
            className="rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1 font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            .append() item
          </button>
          {itens.length > 3 && (
            <button
              type="button"
              onClick={() => {
                setItens(['maçã', 'banana', 'uva']);
                setSelected(0);
              }}
              className="rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1 font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
            >
              Resetar
            </button>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}

function DictPhonebookDemo() {
  const entries = [
    { key: 'nome', val: '"Rafael"' },
    { key: 'cidade', val: '"Salvador"' },
    { key: 'nivel', val: '3' },
  ];
  const [activeKey, setActiveKey] = useState('nome');
  const current = entries.find((e) => e.key === activeKey) ?? entries[0];

  return (
    <DemoFrame
      title="Buscando diretamente pela chave"
      subtitle="Clique em uma chave para ver como o dicionário entrega o valor instantaneamente."
    >
      <div className="mb-3 flex flex-wrap gap-2">
        {entries.map((entry) => (
          <button
            key={entry.key}
            type="button"
            onClick={() => setActiveKey(entry.key)}
            className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 ${
              activeKey === entry.key
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            &quot;{entry.key}&quot;
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-lg border border-transparent dark:border-slate-800 bg-slate-900 dark:bg-slate-950 px-3.5 py-2.5 font-mono text-xs text-slate-200">
        <span>perfil[&quot;{current.key}&quot;]</span>
        <span className="font-semibold text-emerald-400">→ {current.val}</span>
      </div>
    </DemoFrame>
  );
}

function FunctionBlenderDemo() {
  const [inputVal, setInputVal] = useState(7);
  return (
    <DemoFrame
      title="A máquina de entrada e saída (def + return)"
      subtitle="Escolha um número de entrada para passar por dobrar(numero)."
    >
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1.5">
          {[3, 7, 12, 25].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setInputVal(n)}
              className={`rounded-md px-2.5 py-1.5 font-mono text-xs font-medium tabular-nums transition-colors ${
                inputVal === n
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
        <ArrowRight className="h-4 w-4 text-slate-400 dark:text-slate-500 shrink-0" />
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-3 py-1.5 font-mono text-xs text-slate-800 dark:text-slate-200">
          dobrar({inputVal}) → {inputVal} * 2
        </div>
        <ArrowRight className="h-4 w-4 text-slate-400 dark:text-slate-500 shrink-0" />
        <div className="rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300 tabular-nums">
          return {inputVal * 2}
        </div>
      </div>
    </DemoFrame>
  );
}

function TrySafetyNetDemo() {
  const [divisor, setDivisor] = useState<2 | 0>(2);
  const safe = divisor !== 0;

  return (
    <DemoFrame
      title="Teste a rede de proteção try / except"
      subtitle="Alterne o divisor entre 2 e 0 para ver quando o except entra em ação."
    >
      <div className="mb-3 flex gap-2">
        <button
          type="button"
          onClick={() => setDivisor(2)}
          className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium ${
            divisor === 2
              ? 'bg-blue-600 text-white'
              : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          dividir(10, 2)
        </button>
        <button
          type="button"
          onClick={() => setDivisor(0)}
          className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium ${
            divisor === 0
              ? 'bg-amber-600 text-white'
              : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          dividir(10, 0)
        </button>
      </div>
      <div
        className={`rounded-lg border px-3.5 py-2.5 text-xs ${
          safe
            ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
            : 'border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-200'
        }`}
      >
        {safe ? (
          <span>
            <strong>Bloco try venceu:</strong> 10 / 2 = <code className="font-mono">5.0</code> — o
            except nem precisou rodar.
          </span>
        ) : (
          <span>
            <strong>Rede except ativada:</strong> 10 / 0 gerou{' '}
            <code className="font-mono">ZeroDivisionError</code>, mas o programa não travou e
            respondeu com educação!
          </span>
        )}
      </div>
    </DemoFrame>
  );
}

function ComprehensionFilterDemo() {
  const [minimo, setMinimo] = useState(7);
  const notas = [4, 7, 5, 9, 8, 3];
  const resultado = notas.filter((n) => n >= minimo).map((n) => n + 1);

  return (
    <DemoFrame
      title="Esteira de List Comprehension"
      subtitle="Ajuste a nota de corte e veja quais itens passam pelo filtro e recebem +1."
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <label
          htmlFor="min-nota"
          className="text-xs font-medium text-slate-700 dark:text-slate-300"
        >
          Nota mínima (if n &gt;= {minimo}):
        </label>
        <input
          id="min-nota"
          type="range"
          min={4}
          max={9}
          value={minimo}
          onChange={(e) => setMinimo(Number(e.target.value))}
          className="w-36 accent-blue-600"
        />
      </div>
      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
        {notas.map((n, i) => {
          const passes = n >= minimo;
          return (
            <span
              key={i}
              className={`rounded-md border px-2 py-1 tabular-nums ${
                passes
                  ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-300 font-semibold'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500 line-through'
              }`}
            >
              {n}
              {passes ? `→${n + 1}` : ''}
            </span>
          );
        })}
        <span className="ml-auto text-slate-700 dark:text-slate-300">
          Saída: <strong className="text-slate-900 dark:text-white">[{resultado.join(', ')}]</strong>
        </span>
      </div>
    </DemoFrame>
  );
}

function FlexibleArgsDemo() {
  const presets = [
    { label: '2 notas', vals: [10, 8] },
    { label: '4 notas', vals: [6, 7, 8, 9] },
    { label: '0 notas', vals: [] },
  ];
  const [idx, setIdx] = useState(0);
  const current = presets[idx];
  const avg = current.vals.length
    ? (current.vals.reduce((a, b) => a + b, 0) / current.vals.length).toFixed(1)
    : '0';

  return (
    <DemoFrame
      title="Empacotamento automático com *args"
      subtitle="Veja a mesma função aceitar quantidades diferentes de argumentos."
    >
      <div className="mb-3 flex gap-2">
        {presets.map((p, i) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
              idx === i
                ? 'bg-blue-600 text-white'
                : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="rounded-lg border border-transparent dark:border-slate-800 bg-slate-900 dark:bg-slate-950 px-3.5 py-2.5 font-mono text-xs text-slate-200">
        <div>
          calcular_media({current.vals.join(', ')}) → notas = ({current.vals.join(', ')})
        </div>
        <div className="mt-1 text-emerald-400">return {avg}</div>
      </div>
    </DemoFrame>
  );
}

function ClassBlueprintDemo() {
  const [saldoAna, setSaldoAna] = useState(100);
  const [saldoJoao, setSaldoJoao] = useState(250);

  return (
    <DemoFrame
      title="Um molde (Classe), dois objetos independentes"
      subtitle="Deposite em uma conta e observe que o saldo da outra não muda (cada self é único)."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3">
          <div className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
            conta_ana
          </div>
          <div className="mt-1 font-mono text-sm text-slate-700 dark:text-slate-300 tabular-nums">
            self.saldo = R$ {saldoAna}
          </div>
          <button
            type="button"
            onClick={() => setSaldoAna((s) => s + 50)}
            className="mt-2 rounded-md bg-blue-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-blue-700"
          >
            conta_ana.depositar(50)
          </button>
        </div>
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3">
          <div className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
            conta_joao
          </div>
          <div className="mt-1 font-mono text-sm text-slate-700 dark:text-slate-300 tabular-nums">
            self.saldo = R$ {saldoJoao}
          </div>
          <button
            type="button"
            onClick={() => setSaldoJoao((s) => s + 50)}
            className="mt-2 rounded-md bg-blue-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-blue-700"
          >
            conta_joao.depositar(50)
          </button>
        </div>
      </div>
    </DemoFrame>
  );
}

function InheritanceTreeDemo() {
  const [salario, setSalario] = useState(10000);
  return (
    <DemoFrame
      title="Herança e sobrescrita de métodos"
      subtitle="Mesmo salário, mas Gerente sobrescreve bonus() para 25%."
    >
      <div className="mb-3 flex items-center gap-2">
        {[4000, 10000, 16000].map((val) => (
          <button
            key={val}
            type="button"
            onClick={() => setSalario(val)}
            className={`rounded-md px-2.5 py-1 font-mono text-xs tabular-nums ${
              salario === val
                ? 'bg-blue-600 text-white'
                : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            R$ {val}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-xs">
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3">
          <div className="font-mono font-semibold text-slate-800 dark:text-slate-100">
            Funcionario (Pai)
          </div>
          <div className="mt-1 text-slate-600 dark:text-slate-300 tabular-nums">
            bonus() 10% → <strong>R$ {(salario * 0.1).toFixed(0)}</strong>
          </div>
        </div>
        <div className="rounded-lg border border-blue-200 dark:border-blue-900/60 bg-blue-50/70 dark:bg-blue-950/30 p-3">
          <div className="font-mono font-semibold text-blue-900 dark:text-blue-200">
            Gerente(Funcionario)
          </div>
          <div className="mt-1 text-blue-800 dark:text-blue-300 tabular-nums">
            bonus() 25% → <strong>R$ {(salario * 0.25).toFixed(0)}</strong>
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}

function GeneratorTicketsDemo() {
  const [current, setCurrent] = useState(0);
  const max = 4;

  return (
    <DemoFrame
      title="Máquina de senhas sob demanda (yield)"
      subtitle="Cada clique em next() produz apenas 1 item e pausa a função até o próximo pedido."
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="rounded-lg border border-transparent dark:border-slate-800 bg-slate-900 dark:bg-slate-950 px-4 py-2.5 font-mono text-sm text-emerald-400 tabular-nums">
          {current === 0
            ? 'Aguardando next()...'
            : `Senha emitida: A-00${current}`}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={current >= max}
            onClick={() => setCurrent((c) => c + 1)}
            className="rounded-lg bg-blue-600 px-3 py-1.5 font-mono text-xs font-medium text-white hover:bg-blue-700 disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            {current >= max ? 'Fim (StopIteration)' : 'next(maquina)'}
          </button>
          <button
            type="button"
            onClick={() => setCurrent(0)}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
          >
            Reiniciar
          </button>
        </div>
      </div>
    </DemoFrame>
  );
}

function DecoratorGiftDemo() {
  const [decorated, setDecorated] = useState(true);
  const raw = 'parabéns, especialista!';
  const output = decorated ? raw.toUpperCase() : raw;

  return (
    <DemoFrame
      title="Ative ou desative o decorador @em_maiusculas"
      subtitle="Veja a saída mudar sem tocar em uma única linha da função original."
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setDecorated((d) => !d)}
          className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            decorated
              ? 'bg-blue-600 text-white'
              : 'border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          @em_maiusculas: {decorated ? 'Ativado' : 'Desativado'}
        </button>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Função interna inalterada
        </span>
      </div>
      <div className="rounded-lg border border-transparent dark:border-slate-800 bg-slate-900 dark:bg-slate-950 px-3.5 py-2.5 font-mono text-xs">
        <div className="text-slate-400">return f&quot;parabéns, especialista!&quot;</div>
        <div className="mt-1.5 text-emerald-400">Saída final → &quot;{output}&quot;</div>
      </div>
    </DemoFrame>
  );
}
