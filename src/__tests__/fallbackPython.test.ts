import { describe, expect, it } from 'vitest';
import { runFallbackPython } from '../engine/fallbackPython';

describe('fallbackPython', () => {
  it('executes print statements, variables, arithmetic, and f-strings', () => {
    const code = [
      '# Programa simples',
      'nome = "Clara"',
      'preco = 12.5',
      'qtd = 2',
      'total = preco * qtd',
      'print(f"{nome} vai pagar R$ {total}")',
      'print()',
      'print(True)',
      'print(False)',
      'print(None)',
    ].join('\n');

    const result = runFallbackPython(code, false);

    expect(result.error).toBeNull();
    expect(result.engine).toBe('local');
    expect(result.stdout).toBe('Clara vai pagar R$ 25\n\nTrue\nFalse\nNone');
    expect(result.testResults).toEqual([]);
    expect(result.allPassed).toBe(false);
  });

  it('returns a friendly translated NameError for undefined variables', () => {
    const result = runFallbackPython('print(nao_existe)', false);

    expect(result.error).not.toBeNull();
    expect(result.error?.errorType).toBe('NameError');
    expect(result.error?.title).toContain('nao_existe');
    expect(result.error?.lineNumber).toBe(1);
  });

  it('populates a basic local test result when hasTests is true', () => {
    const result = runFallbackPython('x = 10\nprint(x)', true);

    expect(result.error).toBeNull();
    expect(result.testResults).toHaveLength(1);
    expect(result.testResults[0].passed).toBe(true);
    expect(result.allPassed).toBe(false);
  });
});
