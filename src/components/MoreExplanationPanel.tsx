import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpenText,
  Code2,
  Loader2,
  MessageSquare,
  Play,
  Send,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { getLessonDeepDive } from '../data/lessonDeepDives';
import type { Lesson, LevelInfo } from '../types/curriculum';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface MoreExplanationPanelProps {
  lesson: Lesson;
  level: LevelInfo;
  userCode: string;
  onLoadCodeInEditor: (code: string) => void;
  onClose: () => void;
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('`') && token.endsWith('`') && token.length >= 2) {
      return (
        <code
          key={idx}
          className="rounded bg-slate-200/80 dark:bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-slate-900 dark:text-slate-100"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith('**') && token.endsWith('**') && token.length >= 4) {
      return (
        <strong key={idx} className="font-semibold text-slate-900 dark:text-white">
          {token.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{token}</span>;
  });
}

function FormattedReply({
  text,
  onLoadCodeInEditor,
}: {
  text: string;
  onLoadCodeInEditor: (code: string) => void;
}) {
  const parts = text.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-2.5 text-xs leading-relaxed">
      {parts.map((part, idx) => {
        if (part.startsWith('```') && part.endsWith('```')) {
          const inner = part.slice(3, -3);
          const firstNewline = inner.indexOf('\n');
          const lang = firstNewline >= 0 ? inner.slice(0, firstNewline).trim().toLowerCase() : '';
          const codeBody = (firstNewline >= 0 ? inner.slice(firstNewline + 1) : inner).trim();
          const isPython = !lang || lang === 'python' || lang === 'py';

          if (!codeBody) return null;

          return (
            <div
              key={idx}
              className="overflow-hidden rounded-lg border border-slate-800 dark:border-slate-700 bg-[#0F172A]"
            >
              <div className="flex items-center justify-between border-b border-slate-800 px-3 py-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  {lang || 'python'}
                </span>
                {isPython && (
                  <button
                    type="button"
                    onClick={() => onLoadCodeInEditor(codeBody)}
                    className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium text-blue-300 transition-colors hover:bg-slate-800 hover:text-blue-200"
                  >
                    <Play className="h-3 w-3" />
                    Testar no editor
                  </button>
                )}
              </div>
              <pre className="overflow-x-auto p-3 font-mono text-[11px] leading-relaxed text-emerald-300">
                {codeBody}
              </pre>
            </div>
          );
        }

        const paragraphs = part
          .split(/\n{2,}/)
          .map((p) => p.trim())
          .filter(Boolean);

        return paragraphs.map((para, pIdx) => {
          const lines = para.split('\n');
          return (
            <div key={`${idx}-${pIdx}`} className="space-y-1">
              {lines.map((line, lIdx) => (
                <p key={lIdx}>{renderInlineFormatting(line)}</p>
              ))}
            </div>
          );
        });
      })}
    </div>
  );
}

export function MoreExplanationPanel({
  lesson,
  level,
  userCode,
  onLoadCodeInEditor,
  onClose,
}: MoreExplanationPanelProps) {
  const deepDive = getLessonDeepDive(lesson.id);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [includeUserCode, setIncludeUserCode] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([]);
    setInput('');
    setChatError(null);
  }, [lesson.id]);

  useEffect(() => {
    if (messages.length > 0) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages, isSending]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isSending) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setChatError(null);
    setIsSending(true);

    try {
      const response = await fetch('/api/lesson-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonContext: {
            number: lesson.number,
            title: lesson.title,
            subtitle: lesson.subtitle,
            levelTitle: level.title,
            conceptSummary: lesson.conceptSummary,
            analogyTitle: lesson.analogyTitle,
            analogyText: lesson.analogyText,
            keyRule: lesson.keyRule,
            challengeTitle: lesson.challenge.title,
            challengeInstruction: lesson.challenge.instruction,
            whyItMatters: deepDive.whyItMatters,
          },
          userCode,
          includeUserCode,
          messages: nextMessages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(
          data.error || 'Não foi possível conversar com o Tutor Gemini agora. Tente novamente.'
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: data.reply as string,
        },
      ]);
    } catch (err) {
      setChatError(
        err instanceof Error
          ? err.message
          : 'Erro de conexão ao falar com o Tutor Gemini. Tente novamente.'
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div
      role="region"
      aria-label={`Mais explicação da Aula ${lesson.number}`}
      className="rounded-xl border border-blue-200 dark:border-blue-900/70 bg-white dark:bg-slate-900 p-6 space-y-6"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-start gap-2.5">
          <BookOpenText className="mt-0.5 h-5 w-5 shrink-0 text-blue-700 dark:text-blue-400" />
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Mais explicação · Aula {String(lesson.number).padStart(2, '0')}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Aprofundamento do tema, exemplos extras para testar agora e chat com Gemini sobre
              esta aula.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar mais explicação"
          className="rounded-lg p-1.5 text-slate-500 dark:text-slate-400 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* PRIORITY 1: Deeper Conceptual Explanation */}
      <div className="space-y-4">
        <div>
          <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            Por que isso importa na prática?
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {deepDive.whyItMatters}
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-4">
          <h3 className="font-display text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-400">
            Como o Python pensa por baixo dos panos
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {deepDive.mentalModel}
          </p>
        </div>
      </div>

      {/* PRIORITY 2: Extra Runnable Practical Examples */}
      {deepDive.extraExamples.length > 0 && (
        <div className="space-y-3.5 border-t border-slate-100 dark:border-slate-800 pt-5">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Mais exemplos práticos ({deepDive.extraExamples.length})
            </h3>
          </div>

          <div className="space-y-4">
            {deepDive.extraExamples.map((ex, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      Exemplo {idx + 1}: {ex.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                      {ex.scenario}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onLoadCodeInEditor(ex.code)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-blue-700 dark:text-blue-400 transition-colors hover:bg-blue-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Testar no editor
                  </button>
                </div>

                <pre className="mt-3 overflow-x-auto rounded-lg border border-slate-800 dark:border-slate-700 bg-[#0F172A] p-3 font-mono text-xs leading-relaxed text-slate-100">
                  {ex.code}
                </pre>

                <div className="mt-2.5 rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2">
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Saída na tela:
                  </div>
                  <pre className="mt-0.5 overflow-x-auto font-mono text-xs text-emerald-700 dark:text-emerald-400 whitespace-pre-wrap">
                    {ex.output}
                  </pre>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {ex.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PRIORITY 3: Common Mistakes to Avoid */}
      {deepDive.commonMistakes.length > 0 && (
        <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-5">
          <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
            Erros comuns para evitar
          </h3>
          <div className="space-y-3">
            {deepDive.commonMistakes.map((mistake, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3.5"
              >
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div className="rounded-md border border-red-100 dark:border-red-900/50 bg-red-50/50 dark:bg-red-950/30 px-2.5 py-2">
                    <div className="text-[11px] font-medium text-red-700 dark:text-red-400">
                      Evite assim
                    </div>
                    <pre className="mt-0.5 overflow-x-auto font-mono text-[11px] text-red-950 dark:text-red-200">
                      {mistake.wrong}
                    </pre>
                  </div>
                  <div className="rounded-md border border-emerald-100 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-950/30 px-2.5 py-2">
                    <div className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                      Faça assim
                    </div>
                    <pre className="mt-0.5 overflow-x-auto font-mono text-[11px] text-emerald-950 dark:text-emerald-200">
                      {mistake.right}
                    </pre>
                  </div>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {mistake.why}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PART 4 (AFTER ADDITIONAL EXPLANATION): Contextual Gemini Tutor Chat */}
      <div className="border-t border-slate-200 dark:border-slate-800 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Ficou com alguma dúvida? Converse com o Gemini
            </h3>
          </div>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setMessages([]);
                setChatError(null);
              }}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-slate-500 dark:text-slate-400 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Limpar conversa
            </button>
          )}
        </div>

        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          O chat já conhece o conteúdo da Aula {String(lesson.number).padStart(2, '0')} (
          {lesson.title}). Pergunte qualquer detalhe, peça uma nova analogia ou tire dúvidas sobre
          o seu código.
        </p>

        {/* Suggested starter prompts */}
        <div className="mt-3 flex flex-wrap gap-2">
          {deepDive.suggestedQuestions.map((question) => (
            <button
              key={question}
              type="button"
              disabled={isSending}
              onClick={() => void sendMessage(question)}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-left text-xs text-slate-700 dark:text-slate-200 transition-colors hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50/60 dark:hover:bg-slate-700 disabled:opacity-50"
            >
              {question}
            </button>
          ))}
        </div>

        {/* Conversation History */}
        {messages.length > 0 && (
          <div className="mt-4 max-h-80 space-y-3 overflow-y-auto rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50 p-3.5 custom-scroll">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-xl px-3.5 py-2.5 ${
                      isUser
                        ? 'bg-blue-600 text-xs leading-relaxed text-white'
                        : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {!isUser && (
                      <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-blue-700 dark:text-blue-400">
                        <MessageSquare className="h-3 w-3" />
                        Tutor Gemini
                      </div>
                    )}
                    {isUser ? (
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    ) : (
                      <FormattedReply
                        text={msg.text}
                        onLoadCodeInEditor={onLoadCodeInEditor}
                      />
                    )}
                  </div>
                </div>
              );
            })}

            {isSending && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-xs text-slate-600 dark:text-slate-300">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-600 dark:text-blue-400" />
                  Tutor Gemini está escrevendo...
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        )}

        {/* Error feedback */}
        {chatError && (
          <div
            role="alert"
            className="mt-3 flex items-start gap-2 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/30 p-3 text-xs text-red-900 dark:text-red-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
            <span>{chatError}</span>
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isSending}
              placeholder="Pergunte algo sobre esta aula ou sobre seu código..."
              aria-label="Pergunta para o Tutor Gemini sobre esta aula"
              className="flex-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isSending || !input.trim()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              {isSending ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
              Enviar
            </button>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includeUserCode}
              onChange={(e) => setIncludeUserCode(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-slate-300 dark:border-slate-600 accent-blue-600"
            />
            Incluir meu código atual do editor como contexto para o Gemini
          </label>
        </form>
      </div>
    </div>
  );
}
