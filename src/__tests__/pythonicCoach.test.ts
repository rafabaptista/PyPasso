import { describe, expect, it } from 'vitest';
import { analyzePythonicStyle } from '../engine/pythonicCoach';

describe('pythonicCoach', () => {
  it('returns an empty list for clean, PEP 8 compliant Python code', () => {
    const cleanCode = [
      'def calcular_media(*notas):',
      '    if not notas:',
      '        return 0',
      '    return sum(notas) / len(notas)',
      '',
      'resultado = calcular_media(8, 9, 10)',
      'print(f"Média: {resultado:.1f}")',
    ].join('\n');

    expect(analyzePythonicStyle(cleanCode)).toEqual([]);
  });

  it('suggests List Comprehension for empty list + for + append pattern', () => {
    const code = [
      'dobros = []',
      'for n in [1, 2, 3]:',
      '    dobros.append(n * 2)',
    ].join('\n');

    const tips = analyzePythonicStyle(code);
    const tip = tips.find((t) => t.id === 'list-comprehension');
    expect(tip).toBeDefined();
    expect(tip?.after).toBe('dobros = [n * 2 for n in [1, 2, 3]]');
  });

  it('suggests direct boolean assignment and direct boolean return', () => {
    const assignCode = [
      'if idade >= 18:',
      '    pode_entrar = True',
      'else:',
      '    pode_entrar = False',
    ].join('\n');
    expect(analyzePythonicStyle(assignCode).some((t) => t.id === 'direct-bool-assign')).toBe(true);

    const returnCode = [
      'def maior(idade):',
      '    if idade >= 18:',
      '        return True',
      '    else:',
      '        return False',
    ].join('\n');
    expect(analyzePythonicStyle(returnCode).some((t) => t.id === 'direct-bool-return')).toBe(true);
  });

  it('detects augmented assignment, explicit bool comparison, and len(x) == 0', () => {
    const code = [
      'soma = soma + 1',
      'if ativo == True:',
      '    pass',
      'if len(itens) == 0:',
      '    pass',
    ].join('\n');

    const ids = analyzePythonicStyle(code).map((t) => t.id);
    expect(ids).toContain('augmented-assign');
    expect(ids).toContain('bool-comparison');
    expect(ids).toContain('truthy-empty-check');
  });

  it('detects PEP 8 formatting issues (comma spacing, assign spacing, camelCase, semicolon, indent)', () => {
    expect(
      analyzePythonicStyle('frutas = ["maçã","banana"]').some((t) => t.id === 'space-after-comma')
    ).toBe(true);

    expect(
      analyzePythonicStyle('idade=25').some((t) => t.id === 'spaces-around-assign')
    ).toBe(true);

    expect(
      analyzePythonicStyle('nomeCompleto = "Ana"').some((t) => t.id === 'snake-case-naming')
    ).toBe(true);

    expect(
      analyzePythonicStyle('print("Oi");').some((t) => t.id === 'trailing-semicolon')
    ).toBe(true);

    expect(
      analyzePythonicStyle('if True:\n  print("2 espacos")').some(
        (t) => t.id === 'four-space-indent'
      )
    ).toBe(true);
  });

  it('detects string concatenation with str() and lines longer than 79 chars', () => {
    expect(
      analyzePythonicStyle('print("Idade: " + str(idade))').some((t) => t.id === 'prefer-fstring')
    ).toBe(true);

    const longLine = `texto = "${'a'.repeat(80)}"`;
    expect(analyzePythonicStyle(longLine).some((t) => t.id === 'line-length-pep8')).toBe(true);
  });

  it('does not flag named keyword arguments inside parentheses as missing spaces around "="', () => {
    const code = 'def saudar(nome="Visitante", ativo=True):\n    return nome';
    expect(analyzePythonicStyle(code)).toEqual([]);
  });

  it('caps returned suggestions at 3 tips', () => {
    const messy = [
      'meuValor=10;',
      'if ativo == True:',
      '  print("x" + str(meuValor))',
      'lista = [1,2,3]',
    ].join('\n');

    expect(analyzePythonicStyle(messy).length).toBeLessThanOrEqual(3);
  });
});
