export type SkillLevelId =
  | 'primeiros-passos'
  | 'decisoes-e-repeticao'
  | 'estruturas-e-funcoes'
  | 'python-avancado'
  | 'especialista';

export interface LevelInfo {
  id: SkillLevelId;
  order: number;
  title: string;
  tierLabel: string;
  description: string;
}

export interface CodeLineExplanation {
  code: string;
  explanation: string;
}

export type VisualizerType =
  | 'print-screen'
  | 'variable-boxes'
  | 'data-types'
  | 'fstring-builder'
  | 'if-traffic-light'
  | 'boolean-gates'
  | 'for-loop-stepper'
  | 'while-battery'
  | 'list-indices'
  | 'dict-phonebook'
  | 'function-blender'
  | 'try-safety-net'
  | 'comprehension-filter'
  | 'flexible-args'
  | 'class-blueprint'
  | 'inheritance-tree'
  | 'generator-tickets'
  | 'decorator-gift';

export interface LiveCheckRule {
  id: string;
  label: string;
  check: (code: string) => boolean;
}

export interface ChallengeSpec {
  title: string;
  instruction: string;
  expectedSummary: string;
  starterCode: string;
  solutionCode: string;
  solutionExplanation: string;
  hints: [string, string];
  liveChecks: LiveCheckRule[];
  /**
   * Python verification script executed in the same namespace after the user's code.
   * Must populate a list variable named `__test_results__` with dicts:
   * `{"name": "...", "passed": True/False, "feedback": "..."}`.
   * The user's captured stdout is available in `__user_stdout__` (string)
   * and raw source code in `__user_code__` (string).
   */
  pythonTestScript: string;
}

export interface Lesson {
  id: string;
  number: number;
  levelId: SkillLevelId;
  title: string;
  subtitle: string;
  durationMinutes: number;
  conceptSummary: string;
  analogyTitle: string;
  analogyText: string;
  keyRule: string;
  visualizer: VisualizerType;
  exampleTitle: string;
  exampleCode: string;
  exampleLines: CodeLineExplanation[];
  challenge: ChallengeSpec;
}

export interface TestCaseResult {
  name: string;
  passed: boolean;
  feedback: string;
}

export interface FriendlyError {
  errorType: string;
  title: string;
  explanation: string;
  howToFix: string;
  lineNumber: number | null;
  rawMessage: string;
}

export interface ExecutionResult {
  stdout: string;
  error: FriendlyError | null;
  testResults: TestCaseResult[];
  allPassed: boolean;
  engine: 'pyodide' | 'local';
  durationMs: number;
}

export interface LiveDiagnostic {
  severity: 'warning' | 'tip';
  lineNumber: number | null;
  message: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  englishOrigin?: string;
  category: 'Fundamentos' | 'Lógica' | 'Estruturas' | 'Avançado';
  simpleMeaning: string;
  analogy: string;
  example: string;
}

export interface SandboxTemplate {
  id: string;
  title: string;
  levelLabel: string;
  description: string;
  code: string;
}
