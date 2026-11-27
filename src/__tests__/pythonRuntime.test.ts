import { afterEach, describe, expect, it, vi } from 'vitest';

describe('pythonRuntime', () => {
  afterEach(() => {
    vi.resetModules();
    vi.unstubAllGlobals();
  });

  it('starts in idle status and notifies subscribers immediately', async () => {
    const runtime = await import('../engine/pythonRuntime');
    const seen: string[] = [];

    expect(runtime.getRuntimeStatus()).toBe('idle');
    const unsub = runtime.subscribeRuntimeStatus((status) => seen.push(status));
    expect(seen).toEqual(['idle']);
    unsub();
  });

  it('executes code via Pyodide, evaluates tests, and cleans up globals', async () => {
    const globalsStore = new Map<string, unknown>();
    const deleteSpy = vi.fn((key: string) => {
      globalsStore.delete(key);
    });

    const mockPyodide = {
      globals: {
        set: vi.fn((key: string, value: unknown) => {
          globalsStore.set(key, value);
        }),
        delete: deleteSpy,
      },
      runPythonAsync: vi.fn(async () =>
        JSON.stringify({
          stdout: 'Olá, Python!\n',
          error: null,
          testResults: [
            { name: 'Usa print', passed: true, feedback: 'Perfeito!' },
          ],
        })
      ),
    };

    vi.stubGlobal('window', {
      loadPyodide: vi.fn(async () => mockPyodide),
    });

    const runtime = await import('../engine/pythonRuntime');
    const result = await runtime.executePythonCode('print("Olá, Python!")', '__test_results__ = []');

    expect(runtime.getRuntimeStatus()).toBe('ready');
    expect(result.engine).toBe('pyodide');
    expect(result.stdout).toBe('Olá, Python!');
    expect(result.error).toBeNull();
    expect(result.allPassed).toBe(true);
    expect(result.testResults).toHaveLength(1);
    expect(deleteSpy).toHaveBeenCalledWith('__pypasso_user_code__');
    expect(deleteSpy).toHaveBeenCalledWith('__pypasso_test_script__');
  });

  it('translates Python errors returned by Pyodide into friendly pt-BR objects', async () => {
    const mockPyodide = {
      globals: {
        set: vi.fn(),
        delete: vi.fn(),
      },
      runPythonAsync: vi.fn(async () =>
        JSON.stringify({
          stdout: '',
          error: { type: 'ZeroDivisionError', message: 'division by zero', line: 2 },
          testResults: [],
        })
      ),
    };

    vi.stubGlobal('window', {
      loadPyodide: vi.fn(async () => mockPyodide),
    });

    const runtime = await import('../engine/pythonRuntime');
    const result = await runtime.executePythonCode('x = 1 / 0');

    expect(result.allPassed).toBe(false);
    expect(result.error?.errorType).toBe('ZeroDivisionError');
    expect(result.error?.lineNumber).toBe(2);
    expect(result.error?.title).toContain('Divisão por zero');
  });

  it('gracefully falls back to local Python execution when Pyodide fails to initialize', async () => {
    vi.stubGlobal('window', {
      loadPyodide: vi.fn(async () => {
        throw new Error('offline');
      }),
    });

    const runtime = await import('../engine/pythonRuntime');
    const result = await runtime.executePythonCode('x = 2 + 3\nprint(x)');

    expect(runtime.getRuntimeStatus()).toBe('fallback');
    expect(result.engine).toBe('local');
    expect(result.stdout).toBe('5');
    expect(result.error).toBeNull();
  });
});
