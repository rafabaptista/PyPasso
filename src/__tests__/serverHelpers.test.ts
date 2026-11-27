import { describe, expect, it } from 'vitest';
import {
  buildLessonSystemInstruction,
  formatGeminiError,
  sanitizeChatMessages,
  type LessonContextInput,
} from '../../serverHelpers';

const SAMPLE_CONTEXT: LessonContextInput = {
  number: 5,
  title: 'Caminhos diferentes (if, elif, else)',
  subtitle: 'Ensinando o programa a tomar decisões sozinho',
  levelTitle: 'Decisões e Repetição',
  conceptSummary: 'if/elif/else permitem escolher caminhos conforme uma condição.',
  analogyTitle: 'O semáforo de trânsito',
  analogyText: 'Verde siga, amarelo reduza, vermelho pare.',
  keyRule: 'Sempre termine com : e use 4 espaços.',
  challengeTitle: 'Desafio: Verificador de maioridade',
  challengeInstruction: 'Verifique se idade >= 18.',
  whyItMatters: 'Programas reais precisam tomar decisões.',
};

describe('serverHelpers', () => {
  describe('buildLessonSystemInstruction', () => {
    it('includes lesson metadata and user code when includeUserCode is true', () => {
      const prompt = buildLessonSystemInstruction(
        SAMPLE_CONTEXT,
        'idade = 20\nif idade >= 18:\n    print("Maior")',
        true
      );

      expect(prompt).toContain('Aula 05: Caminhos diferentes (if, elif, else)');
      expect(prompt).toContain('O semáforo de trânsito');
      expect(prompt).toContain('Código atual do aluno no editor:');
      expect(prompt).toContain('idade = 20');
    });

    it('omits user code when includeUserCode is false or code is blank', () => {
      const promptFalse = buildLessonSystemInstruction(SAMPLE_CONTEXT, 'x = 1', false);
      expect(promptFalse).not.toContain('Código atual do aluno no editor:');

      const promptBlank = buildLessonSystemInstruction(SAMPLE_CONTEXT, '   ', true);
      expect(promptBlank).not.toContain('Código atual do aluno no editor:');
    });
  });

  describe('sanitizeChatMessages', () => {
    it('filters invalid entries and keeps only the last 16 valid messages', () => {
      const raw = [
        null,
        { role: 'system', text: 'ignored' },
        { role: 'user', text: '   ' },
        ...Array.from({ length: 20 }, (_, i) => ({
          role: i % 2 === 0 ? 'user' : 'model',
          text: `msg-${i + 1}`,
        })),
      ];

      const clean = sanitizeChatMessages(raw);
      expect(clean).toHaveLength(16);
      expect(clean[0].text).toBe('msg-5');
      expect(clean[15].text).toBe('msg-20');
    });

    it('returns empty array for non-array input', () => {
      expect(sanitizeChatMessages('not-an-array')).toEqual([]);
      expect(sanitizeChatMessages(undefined)).toEqual([]);
    });
  });

  describe('formatGeminiError', () => {
    it('maps invalid API key errors to HTTP 403 with Settings > Secrets guidance', () => {
      const err = formatGeminiError(new Error('API_KEY_INVALID: key rejected'));
      expect(err.status).toBe(403);
      expect(err.message).toContain('Settings > Secrets');
    });

    it('maps quota errors to HTTP 429', () => {
      const err = formatGeminiError(new Error('429 RESOURCE_EXHAUSTED'));
      expect(err.status).toBe(429);
      expect(err.message).toContain('limite');
    });

    it('maps unexpected errors to HTTP 500 with a friendly pt-BR message', () => {
      const err = formatGeminiError(new Error('socket hang up'));
      expect(err.status).toBe(500);
      expect(err.message).toContain('Tutor Gemini');
    });
  });
});
