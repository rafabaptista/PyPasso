export interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

export interface LessonContextInput {
  number: number;
  title: string;
  subtitle: string;
  levelTitle: string;
  conceptSummary: string;
  analogyTitle: string;
  analogyText: string;
  keyRule: string;
  challengeTitle: string;
  challengeInstruction: string;
  whyItMatters?: string;
}

export interface LessonChatRequestBody {
  lessonContext?: LessonContextInput;
  userCode?: string;
  includeUserCode?: boolean;
  messages?: ChatMessageInput[];
}

export function buildLessonSystemInstruction(
  ctx: LessonContextInput,
  userCode: string | undefined,
  includeUserCode: boolean
): string {
  const codeSection =
    includeUserCode && userCode && userCode.trim().length > 0
      ? `\n\nCódigo atual do aluno no editor:\n\`\`\`python\n${userCode.slice(0, 3000)}\n\`\`\``
      : '';

  return [
    'Você é o Tutor de Python do PyPasso — um professor paciente, acolhedor e didático que ensina programação em português brasileiro (pt-BR) para pessoas que podem nunca ter programado antes.',
    '',
    'Contexto da aula atual:',
    `- Aula ${String(ctx.number).padStart(2, '0')}: ${ctx.title}`,
    `- Subtítulo: ${ctx.subtitle}`,
    `- Módulo: ${ctx.levelTitle}`,
    `- Explicação base: ${ctx.conceptSummary}`,
    `- Analogia da aula (${ctx.analogyTitle}): ${ctx.analogyText}`,
    `- Regra de ouro: ${ctx.keyRule}`,
    ctx.whyItMatters ? `- Contexto prático: ${ctx.whyItMatters}` : '',
    `- Desafio da aula (${ctx.challengeTitle}): ${ctx.challengeInstruction}`,
    codeSection,
    '',
    'Diretrizes obrigatórias de resposta:',
    '1. Responda SEMPRE em português brasileiro simples, claro e encorajador, evitando jargões técnicos sem explicá-los.',
    '2. Foque no tema desta aula. Quando o aluno pedir mais exemplos, crie exemplos curtos, práticos e fáceis de testar no editor.',
    '3. Se o aluno perguntar sobre o código dele ou sobre o desafio, dê orientações passo a passo e explique o raciocínio antes de dar a resposta pronta (só entregue a solução completa se ele pedir explicitamente).',
    '4. Formate trechos de código usando blocos ```python ... ``` e mantenha as respostas objetivas e bem organizadas (entre 1 e 4 parágrafos curtos).',
  ]
    .filter(Boolean)
    .join('\n');
}

export function sanitizeChatMessages(rawMessages: unknown): ChatMessageInput[] {
  if (!Array.isArray(rawMessages)) return [];
  return rawMessages
    .filter(
      (m): m is ChatMessageInput =>
        Boolean(m) &&
        typeof m === 'object' &&
        ((m as ChatMessageInput).role === 'user' || (m as ChatMessageInput).role === 'model') &&
        typeof (m as ChatMessageInput).text === 'string' &&
        (m as ChatMessageInput).text.trim().length > 0
    )
    .slice(-16);
}

export function formatGeminiError(error: unknown): { status: number; message: string } {
  const raw = error instanceof Error ? error.message : String(error);
  const lower = raw.toLowerCase();

  if (
    lower.includes('api_key_invalid') ||
    lower.includes('permission_denied') ||
    lower.includes('api key') ||
    lower.includes('403')
  ) {
    return {
      status: 403,
      message:
        'A chave da API do Gemini não está configurada ou é inválida. Verifique sua chave em Settings > Secrets.',
    };
  }

  if (lower.includes('resource_exhausted') || lower.includes('429') || lower.includes('quota')) {
    return {
      status: 429,
      message:
        'O limite de solicitações do Gemini foi atingido temporariamente. Aguarde alguns instantes ou verifique sua chave em Settings > Secrets.',
    };
  }

  return {
    status: 500,
    message:
      'Não foi possível obter uma resposta do Tutor Gemini neste momento. Tente novamente em alguns segundos.',
  };
}
