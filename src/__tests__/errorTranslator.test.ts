import { describe, expect, it } from 'vitest';
import {
  analyzeCodeRealtime,
  detectCommonSyntaxTips,
  translatePythonError,
} from '../engine/errorTranslator';

describe('errorTranslator', () => {
  describe('analyzeCodeRealtime', () => {
    it('returns no diagnostics for clean Python code', () => {
      const code = [
        '# Comentário de teste',
        'nome = "Clara"',
        'idade = 28',
        'if idade >= 18:',
        '    print(f"Olá, {nome}!")',
      ].join('\n');

      expect(analyzeCodeRealtime(code)).toEqual([]);
    });

    it('detects unclosed quotes, print without parentheses, and missing colon', () => {
      const diags = analyzeCodeRealtime('print("Olá)\nprint "Oi"\nif x > 10');
      expect(diags.length).toBe(3);
      expect(diags[0].lineNumber).toBe(1);
      expect(diags[0].message).toContain('fechar as aspas');
      expect(diags[1].lineNumber).toBe(2);
      expect(diags[1].message).toContain('parênteses');
      expect(diags[2].lineNumber).toBe(3);
      expect(diags[2].message).toContain('dois-pontos');
    });

    it('detects single equals inside if condition and lowercase true/false', () => {
      const diags = analyzeCodeRealtime('if idade = 18:\n    ativo = true');
      expect(diags.some((d) => d.message.includes('dois sinais de igual (==)'))).toBe(true);
      expect(diags.some((d) => d.severity === 'tip' && d.message.includes('True e False'))).toBe(
        true
      );
    });

    it('detects capitalized keywords and unbalanced parentheses', () => {
      const diags = analyzeCodeRealtime('Print("oi")\nprint("abc"))');
      expect(diags.some((d) => d.message.includes('"print" tudo em minúsculas'))).toBe(true);
      expect(diags.some((d) => d.message.includes('fechando a mais'))).toBe(true);
    });

    it('caps returned diagnostics at 3 items', () => {
      const code = ['if a', 'for x in y', 'while b', 'def f()'].join('\n');
      expect(analyzeCodeRealtime(code).length).toBe(3);
    });
  });

  describe('detectCommonSyntaxTips', () => {
    it('returns empty array for valid Python snippets', () => {
      const code = [
        'def dobrar(n):',
        '    return n * 2',
        '',
        'resultado = dobrar(5)',
        'print(f"Dobro: {resultado}")',
      ].join('\n');

      expect(detectCommonSyntaxTips(code)).toEqual([]);
    });

    it('detects unclosed quote and reports correct line number', () => {
      const tips = detectCommonSyntaxTips('x = 1\nprint("sem fechar)');
      expect(tips).toHaveLength(1);
      expect(tips[0].id).toBe('unclosed-quote');
      expect(tips[0].lineNumber).toBe(2);
    });

    it('detects missing indentation directly after a block header', () => {
      const tips = detectCommonSyntaxTips('if nota >= 7:\nprint("Aprovado")');
      expect(tips.some((t) => t.id === 'missing-indent' && t.lineNumber === 2)).toBe(true);
    });

    it('detects comma decimals, variable starting with number, and variable with space', () => {
      const commaTips = detectCommonSyntaxTips('preco = 4,50');
      expect(commaTips.some((t) => t.id === 'comma-decimal')).toBe(true);

      const numVarTips = detectCommonSyntaxTips('1nome = "Ana"');
      expect(numVarTips.some((t) => t.id === 'var-starts-number')).toBe(true);

      const spaceVarTips = detectCommonSyntaxTips('meu nome = "Ana"');
      expect(spaceVarTips.some((t) => t.id === 'var-with-space')).toBe(true);
    });

    it('detects empty assignment and unbalanced brackets', () => {
      const emptyTips = detectCommonSyntaxTips('cidade =');
      expect(emptyTips.some((t) => t.id === 'empty-assignment')).toBe(true);

      const bracketTips = detectCommonSyntaxTips('frutas = ["maçã", "uva"');
      expect(bracketTips.some((t) => t.id === 'unclosed-bracket')).toBe(true);
    });

    it('ignores syntax-like patterns inside strings and inline comments', () => {
      const code = 'msg = "if idade = 18" # Print("nao e erro")';
      expect(detectCommonSyntaxTips(code)).toEqual([]);
    });
  });

  describe('translatePythonError', () => {
    it('translates specific SyntaxError variants into friendly pt-BR messages', () => {
      const quoteErr = translatePythonError('SyntaxError', 'unterminated string literal', 3);
      expect(quoteErr.title).toContain('aspas');
      expect(quoteErr.lineNumber).toBe(3);

      const colonErr = translatePythonError('SyntaxError', "expected ':'", 5);
      expect(colonErr.title).toContain('dois-pontos');

      const printErr = translatePythonError(
        'SyntaxError',
        "Missing parentheses in call to 'print'",
        1
      );
      expect(printErr.title).toContain('parênteses');

      const closedErr = translatePythonError('SyntaxError', "'(' was never closed", 2);
      expect(closedErr.title).toContain('aberto');
    });

    it('extracts missing symbol name for NameError and KeyError', () => {
      const nameErr = translatePythonError('NameError', "name 'idade' is not defined", 4);
      expect(nameErr.title).toContain('idade');
      expect(nameErr.explanation).toContain('Na linha 4');

      const keyErr = translatePythonError('KeyError', "'telefone'", 7);
      expect(keyErr.title).toContain('telefone');
    });

    it('translates TypeError, ZeroDivisionError, IndexError, IndentationError, and InfiniteLoopError', () => {
      expect(
        translatePythonError('TypeError', 'can only concatenate str (not "int") to str', 2).title
      ).toContain('Mistura de tipos');

      expect(
        translatePythonError('TypeError', "missing 1 required positional argument: 'b'", 6).title
      ).toContain('Faltou enviar');

      expect(translatePythonError('TypeError', "'int' object is not callable", 8).title).toContain(
        'não é função'
      );

      expect(translatePythonError('ZeroDivisionError', 'division by zero', 3).title).toContain(
        'Divisão por zero'
      );
      expect(translatePythonError('IndexError', 'list index out of range', 5).title).toContain(
        'fora do tamanho'
      );
      expect(translatePythonError('IndentationError', 'unexpected indent', 2).title).toContain(
        'Indentação'
      );
      expect(translatePythonError('InfiniteLoopError', 'too many steps', null).title).toContain(
        'Loop infinito'
      );
    });

    it('provides a clean fallback translation for unknown error types', () => {
      const custom = translatePythonError('CustomError', 'something happened', null);
      expect(custom.errorType).toBe('CustomError');
      expect(custom.explanation).toContain('No seu código');
      expect(custom.rawMessage).toBe('CustomError: something happened');
    });
  });
});
