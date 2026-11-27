import type { ExecutionResult, TestCaseResult } from '../types/curriculum';
import { translatePythonError } from './errorTranslator';
import { runFallbackPython } from './fallbackPython';

interface PyodideInstance {
  runPythonAsync: (code: string) => Promise<unknown>;
  globals: {
    set: (key: string, value: unknown) => void;
    delete: (key: string) => void;
  };
}

declare global {
  interface Window {
    loadPyodide?: (config?: { indexURL?: string }) => Promise<PyodideInstance>;
  }
}

export type RuntimeStatus = 'idle' | 'loading' | 'ready' | 'fallback';

const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
const PYODIDE_SCRIPT_URL = `${PYODIDE_INDEX_URL}pyodide.js`;

let pyodideInstance: PyodideInstance | null = null;
let loadPromise: Promise<PyodideInstance | null> | null = null;
let currentStatus: RuntimeStatus = 'idle';
const statusListeners = new Set<(status: RuntimeStatus) => void>();

function setStatus(next: RuntimeStatus) {
  currentStatus = next;
  statusListeners.forEach((listener) => listener(next));
}

export function getRuntimeStatus(): RuntimeStatus {
  return currentStatus;
}

export function subscribeRuntimeStatus(
  listener: (status: RuntimeStatus) => void
): () => void {
  statusListeners.add(listener);
  listener(currentStatus);
  return () => statusListeners.delete(listener);
}

function loadPyodideScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.loadPyodide) {
      resolve();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${PYODIDE_SCRIPT_URL}"]`
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Falha ao carregar script Pyodide')), {
        once: true,
      });
      return;
    }

    const script = document.createElement('script');
    script.src = PYODIDE_SCRIPT_URL;
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Não foi possível baixar o motor Python.'));
    document.head.appendChild(script);
  });
}

export function preloadPythonRuntime(): Promise<PyodideInstance | null> {
  if (pyodideInstance) return Promise.resolve(pyodideInstance);
  if (loadPromise) return loadPromise;

  setStatus('loading');

  loadPromise = (async () => {
    try {
      await loadPyodideScript();
      if (!window.loadPyodide) {
        throw new Error('loadPyodide indisponível');
      }
      const instance = await window.loadPyodide({
        indexURL: PYODIDE_INDEX_URL,
      });
      pyodideInstance = instance;
      setStatus('ready');
      return instance;
    } catch {
      setStatus('fallback');
      return null;
    }
  })();

  return loadPromise;
}

/**
 * Executa código Python real no navegador via Pyodide (CPython 3.12 WebAssembly),
 * captura a saída de tela (stdout), traduz qualquer erro para português simples
 * e roda a suíte de testes interativos da aula quando fornecida.
 */
export async function executePythonCode(
  userCode: string,
  pythonTestScript?: string
): Promise<ExecutionResult> {
  const start = performance.now();
  const py = await preloadPythonRuntime();

  if (!py) {
    return runFallbackPython(userCode, Boolean(pythonTestScript));
  }

  // Passa código e testes via globals para evitar qualquer problema de escape de strings
  py.globals.set('__pypasso_user_code__', userCode);
  py.globals.set('__pypasso_test_script__', pythonTestScript || '');

  const harness = `
import io
import json
import sys
import traceback

def __pypasso_run__():
    user_code = __pypasso_user_code__
    test_script = __pypasso_test_script__

    stdout_buffer = io.StringIO()
    old_stdout = sys.stdout
    old_stderr = sys.stderr

    # Substitui input() para nunca travar no navegador
    def safe_input(prompt=""):
        if prompt:
            stdout_buffer.write(str(prompt))
        return "PyPasso"

    # Proteção contra loops infinitos acidentais de iniciantes via trace simples
    step_counter = [0]
    MAX_STEPS = 40000

    class InfiniteLoopError(Exception):
        pass

    def tracer(frame, event, arg):
        if frame.f_code.co_filename == "<seu_codigo>":
            step_counter[0] += 1
            if step_counter[0] > MAX_STEPS:
                raise InfiniteLoopError("O loop rodou muitas vezes seguidas sem parar.")
        return tracer

    namespace = {
        "__name__": "__main__",
        "input": safe_input,
    }

    error_info = None
    test_results = []

    try:
        compiled = compile(user_code, "<seu_codigo>", "exec")
        sys.stdout = stdout_buffer
        sys.stderr = stdout_buffer
        sys.settrace(tracer)
        try:
            exec(compiled, namespace)
        finally:
            sys.settrace(None)
    except SyntaxError as exc:
        error_info = {
            "type": type(exc).__name__,
            "message": str(exc.msg) if getattr(exc, "msg", None) else str(exc),
            "line": exc.lineno,
        }
    except InfiniteLoopError as exc:
        error_info = {
            "type": "InfiniteLoopError",
            "message": str(exc),
            "line": None,
        }
    except Exception as exc:
        tb = traceback.extract_tb(exc.__traceback__)
        user_line = None
        for frame in reversed(tb):
            if frame.filename == "<seu_codigo>":
                user_line = frame.lineno
                break
        error_info = {
            "type": type(exc).__name__,
            "message": str(exc),
            "line": user_line,
        }
    finally:
        sys.stdout = old_stdout
        sys.stderr = old_stderr

    user_stdout = stdout_buffer.getvalue()

    if error_info is None and test_script.strip():
        test_ns = dict(namespace)
        test_ns["__user_stdout__"] = user_stdout
        test_ns["__user_code__"] = user_code
        test_ns["__test_results__"] = []

        test_stdout_buf = io.StringIO()
        sys.stdout = test_stdout_buf
        try:
            exec(compile(test_script, "<verificacao>", "exec"), test_ns)
            raw_results = test_ns.get("__test_results__", [])
            for item in raw_results:
                test_results.append({
                    "name": str(item.get("name", "Verificação")),
                    "passed": bool(item.get("passed", False)),
                    "feedback": str(item.get("feedback", "")),
                })
        except Exception as exc:
            test_results.append({
                "name": "Verificação automática",
                "passed": False,
                "feedback": f"Não foi possível testar sua solução ainda: {type(exc).__name__}: {exc}",
            })
        finally:
            sys.stdout = old_stdout

    return json.dumps({
        "stdout": user_stdout,
        "error": error_info,
        "testResults": test_results,
    })

__pypasso_run__()
`;

  try {
    const rawJson = (await py.runPythonAsync(harness)) as string;
    const parsed = JSON.parse(rawJson) as {
      stdout: string;
      error: { type: string; message: string; line: number | null } | null;
      testResults: TestCaseResult[];
    };

    const friendlyError = parsed.error
      ? translatePythonError(parsed.error.type, parsed.error.message, parsed.error.line)
      : null;

    const allPassed =
      friendlyError === null &&
      parsed.testResults.length > 0 &&
      parsed.testResults.every((t) => t.passed);

    return {
      stdout: parsed.stdout.replace(/\n$/, ''),
      error: friendlyError,
      testResults: parsed.testResults,
      allPassed,
      engine: 'pyodide',
      durationMs: Math.round(performance.now() - start),
    };
  } catch (err) {
    return {
      stdout: '',
      error: translatePythonError('RuntimeError', String(err), null),
      testResults: [],
      allPassed: false,
      engine: 'pyodide',
      durationMs: Math.round(performance.now() - start),
    };
  } finally {
    try {
      py.globals.delete('__pypasso_user_code__');
      py.globals.delete('__pypasso_test_script__');
    } catch {
      // ignore cleanup issues
    }
  }
}
