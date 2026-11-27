import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  buildLessonSystemInstruction,
  formatGeminiError,
  sanitizeChatMessages,
  type LessonChatRequestBody,
} from './serverHelpers.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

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

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/lesson-chat', async (req, res) => {
    try {
      const body = req.body as LessonChatRequestBody;
      const lessonContext = body?.lessonContext;

      if (!lessonContext || typeof lessonContext.title !== 'string') {
        res.status(400).json({ error: 'Contexto da aula ausente ou inválido.' });
        return;
      }

      const cleanMessages = sanitizeChatMessages(body?.messages);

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
