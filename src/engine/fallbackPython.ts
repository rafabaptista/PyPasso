import type { ExecutionResult, TestCaseResult } from '../types/curriculum';
import { translatePythonError } from './errorTranslator';

/**
 * Fallback leve em JavaScript caso a CDN do Pyodide esteja indisponível
 * em um ambiente completamente offline. Suporta comandos básicos (print,
 * variáveis, operações aritméticas, f-strings) e exibe aviso claro para recursos
 * avançados que exigem o motor CPython completo.
 */
export function runFallbackPython(
  userCode: string,
  hasTests: boolean
): ExecutionResult {
  const start = performance.now();
  const stdoutLines: string[] = [];
  const env: Record<string, unknown> = {};

  const lines = userCode.split('\n');

  try {
    for (let i = 0; i < lines.length; i++) {
      const lineNum = i + 1;
      const trimmed = lines[i].trim();
      if (!trimmed || trimmed.startsWith('#')) continue;

      // Print statement
      const printMatch = trimmed.match(/^print\((.*)\)$/);
      if (printMatch) {
        const inner = printMatch[1].trim();
        if (!inner) {
          stdoutLines.push('');
        } else {
          const val = evalSimpleExpression(inner, env, lineNum);
          stdoutLines.push(formatPyValue(val));
        }
        continue;
      }

      // Simple assignment: var = expr
      const assignMatch = trimmed.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(.+)$/);
      if (assignMatch) {
        const [, varName, expr] = assignMatch;
        env[varName] = evalSimpleExpression(expr.trim(), env, lineNum);
        continue;
      }
    }

    const testResults: TestCaseResult[] = hasTests
      ? [
          {
            name: 'Execução local básica',
            passed: stdoutLines.length > 0 || Object.keys(env).length > 0,
            feedback:
              'O motor Python completo (Pyodide) ainda está carregando ou sem conexão externa. Assim que carregar, todos os testes automáticos serão verificados integralmente.',
          },
        ]
      : [];

    return {
      stdout: stdoutLines.join('\n'),
      error: null,
      testResults,
      allPassed: false,
      engine: 'local',
      durationMs: Math.round(performance.now() - start),
    };
  } catch (err) {
    const e = err as { type?: string; message?: string; line?: number };
    return {
      stdout: stdoutLines.join('\n'),
      error: translatePythonError(
        e.type || 'SyntaxError',
        e.message || String(err),
        e.line ?? null
      ),
      testResults: [],
      allPassed: false,
      engine: 'local',
      durationMs: Math.round(performance.now() - start),
    };
  }
}

function evalSimpleExpression(
  expr: string,
  env: Record<string, unknown>,
  line: number
): unknown {
  // f-string
  const fstrMatch = expr.match(/^f(["'])(.*)\1$/);
  if (fstrMatch) {
    const template = fstrMatch[2];
    return template.replace(/\{([^}]+)\}/g, (_, innerExpr: string) => {
      const val = evalSimpleExpression(innerExpr.trim(), env, line);
      return formatPyValue(val);
    });
  }

  // String literal
  const strMatch = expr.match(/^(["'])(.*)\1$/);
  if (strMatch) {
    return strMatch[2];
  }

  // Boolean / None
  if (expr === 'True') return true;
  if (expr === 'False') return false;
  if (expr === 'None') return null;

  // Number literal
  if (/^-?\d+(\.\d+)?$/.test(expr)) {
    return Number(expr);
  }

  // Variable lookup
  if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(expr)) {
    if (expr in env) return env[expr];
    throw { type: 'NameError', message: `name '${expr}' is not defined`, line };
  }

  // Basic arithmetic expression substituting variables
  const substituted = expr.replace(/\b([a-zA-Z_][a-zA-Z0-9_]*)\b/g, (name) => {
    if (name in env) {
      const v = env[name];
      return typeof v === 'string' ? JSON.stringify(v) : String(v);
    }
    throw { type: 'NameError', message: `name '${name}' is not defined`, line };
  });

  if (/^[\d\s+\-*/%().'"]+$/.test(substituted)) {
    // Safe arithmetic evaluation without arbitrary JS access
    const fn = new Function(`"use strict"; return (${substituted});`);
    return fn();
  }

  return expr;
}

function formatPyValue(val: unknown): string {
  if (val === true) return 'True';
  if (val === false) return 'False';
  if (val === null || val === undefined) return 'None';
  return String(val);
}
