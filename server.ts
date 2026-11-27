import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

interface LessonContextInput {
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

interface LessonChatRequestBody {
  lessonContext?: LessonContextInput;
  userCode?: string;
  includeUserCode?: boolean;
  messages?: ChatMessageInput[];
}

function createGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function buildLessonSystemInstruction(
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

function formatGeminiError(error: unknown): { status: number; message: string } {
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

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/lesson-chat', async (req, res) => {
    try {
      const body = req.body as LessonChatRequestBody;
      const lessonContext = body?.lessonContext;
      const rawMessages = Array.isArray(body?.messages) ? body.messages : [];

      if (!lessonContext || typeof lessonContext.title !== 'string') {
        res.status(400).json({ error: 'Contexto da aula ausente ou inválido.' });
        return;
      }

      const cleanMessages = rawMessages
        .filter(
          (m): m is ChatMessageInput =>
            Boolean(m) &&
            (m.role === 'user' || m.role === 'model') &&
            typeof m.text === 'string' &&
            m.text.trim().length > 0
        )
        .slice(-16);

      if (cleanMessages.length === 0) {
        res.status(400).json({ error: 'Digite uma pergunta para enviar ao Tutor Gemini.' });
        return;
      }

      const lastMessage = cleanMessages[cleanMessages.length - 1];
      if (lastMessage.role !== 'user') {
        res.status(400).json({ error: 'A última mensagem precisa ser do aluno.' });
        return;
      }

      const ai = createGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'A chave da API do Gemini ainda não está disponível no servidor. Verifique Settings > Secrets.',
        });
        return;
      }

      const systemInstruction = buildLessonSystemInstruction(
        lessonContext,
        typeof body.userCode === 'string' ? body.userCode : undefined,
        body.includeUserCode !== false
      );

      const history = cleanMessages.slice(0, -1).map((m) => ({
        role: m.role,
        parts: [{ text: m.text.slice(0, 4000) }],
      }));

      let replyText = '';
      let lastErr: unknown = null;

      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const chat = ai.chats.create({
            model: MODEL_NAME,
            history,
            config: {
              systemInstruction,
            },
          });

          const response = await chat.sendMessage({
            message: lastMessage.text.slice(0, 2000),
          });
          replyText = (response.text ?? '').trim();
          lastErr = null;
          break;
        } catch (err) {
          lastErr = err;
          const msg = err instanceof Error ? err.message : String(err);
          const isTransient = msg.includes('503') || msg.includes('500') || msg.includes('fetch');
          if (!isTransient || attempt === 1) break;
          await new Promise((resolve) => setTimeout(resolve, 600));
        }
      }

      if (lastErr) {
        const formatted = formatGeminiError(lastErr);
        res.status(formatted.status).json({ error: formatted.message });
        return;
      }

      if (!replyText) {
        res.status(502).json({
          error: 'O Tutor Gemini retornou uma resposta vazia. Tente reformular sua pergunta.',
        });
        return;
      }

      res.json({ reply: replyText });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PyPasso server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
